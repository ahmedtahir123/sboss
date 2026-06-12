import { TrendingUp, MapPin, Layers, Activity, type LucideIcon } from "lucide-react";
import { useEstablishments } from "@/hooks/useEstablishments";

// Resolve the icon key returned by the SBOSS API to a lucide icon.
const ICONS: Record<string, LucideIcon> = {
  "trending-up": TrendingUp,
  "map-pin": MapPin,
  layers: Layers,
  activity: Activity,
};

function buildSpark(seed: number, growth: number, points = 12): number[] {
  if (seed <= 0) return new Array(points).fill(0);
  const end = seed;
  const start = end / (1 + growth / 100);
  const arr: number[] = [];
  for (let i = 0; i < points; i++) {
    const t = i / (points - 1);
    const base = start + (end - start) * t;
    const wobble = Math.sin((i + 1) * ((seed % 7) || 1)) * (end - start) * 0.07;
    arr.push(Math.max(0, base + wobble));
  }
  return arr;
}

function Sparkline({ data }: { data: number[] }) {
  const w = 110;
  const h = 36;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const points = data
    .map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * (h - 4) - 2}`)
    .join(" ");
  const area = `0,${h} ${points} ${w},${h}`;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="overflow-visible">
      <polygon points={area} fill="hsl(var(--accent) / 0.18)" />
      <polyline
        points={points}
        fill="none"
        stroke="hsl(var(--accent))"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeroKPIs() {
  const { heroKpis } = useEstablishments();

  console.log("Rendering HeroKPIs with data:", heroKpis);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {heroKpis.map((k) => {
        const Icon = ICONS[k.icon] ?? Activity;
        const spark = buildSpark(k.seed || 1000, k.growth);
        return (
          <div
            key={k.label}
            className="group relative overflow-hidden rounded-xl p-5 text-primary-foreground border border-primary/40 shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl hover:ring-1 hover:ring-accent/50"
            style={{
              background:
                "linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(152 65% 22%) 60%, hsl(152 70% 16%) 100%)",
            }}
          >
            <span className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-accent/20 blur-2xl transition-opacity group-hover:opacity-80" />

            <div className="relative flex items-start justify-between mb-3">
              <p className="text-[11px] text-primary-foreground/85 uppercase tracking-wider font-medium">
                {k.label}
              </p>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 ring-1 ring-accent/30">
                <Icon className="h-4 w-4 text-accent" />
              </span>
            </div>

            <div className="relative">
              <p className="text-2xl font-bold text-primary-foreground tracking-tight leading-tight truncate">
                {k.value}
              </p>
              <p className="text-[11px] text-primary-foreground/70 mt-0.5 truncate">{k.subtext}</p>
            </div>

            <div className="relative mt-3 flex items-end justify-between gap-2">
              <span className="inline-flex items-center gap-1 rounded-md bg-accent/15 px-2 py-0.5 text-[10px] font-semibold text-accent ring-1 ring-accent/30">
                {k.positive ? "↑" : "↓"} {k.change}
              </span>
              <Sparkline data={spark} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
