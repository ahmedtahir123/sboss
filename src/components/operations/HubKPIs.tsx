import { useEffect, useState } from "react";
import { Globe, Users, FileText, Database, type LucideIcon } from "lucide-react";
import { operationsApi } from "@/lib/api-client";

function Sparkline({ data }: { data: number[] }) {
  const w = 110;
  const h = 36;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const points = data
    .map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * (h - 4) - 2}`)
    .join(" ");
  const stroke = "#D4AF37";
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="overflow-visible">
      <polygon points={`0,${h} ${points} ${w},${h}`} fill={stroke} fillOpacity={0.18} />
      <polyline points={points} fill="none" stroke={stroke} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

interface MetricCardProps {
  label: string;
  value: string;
  subtext: string;
  change: string;
  positive?: boolean;
  icon: LucideIcon;
  spark: number[];
}

interface OperationKPI {
  label: string;
  value: string | number;
  subtext: string;
  change: number;
  changeType: "positive" | "negative" | "neutral";
}

function formatSpark(value: number, points = 12): number[] {
  const start = Math.max(0, value * 0.65);
  const diff = Math.max(1, value - start);
  return Array.from({ length: points }, (_, i) => {
    const ratio = i / (points - 1);
    return Math.round(start + diff * ratio + Math.sin(i * 0.8) * diff * 0.04);
  });
}

function MetricCard({ label, value, subtext, change, positive = true, icon: Icon, spark }: MetricCardProps) {
  return (
    <div
      className="group relative overflow-hidden rounded-xl p-5 text-primary-foreground border border-primary/40 shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl hover:ring-1 hover:ring-accent/50"
      style={{
        background:
          "linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(152 65% 22%) 60%, hsl(152 70% 16%) 100%)",
      }}
    >
      <span className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-accent/20 blur-2xl transition-opacity group-hover:opacity-80" />

      <div className="relative flex items-start justify-between mb-3">
        <p className="text-[11px] text-primary-foreground/85 uppercase tracking-wider font-medium">{label}</p>
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 ring-1 ring-accent/30">
          <Icon className="h-4 w-4 text-accent" />
        </span>
      </div>

      <div className="relative">
        <p className="text-2xl font-bold text-primary-foreground tracking-tight leading-tight truncate">{value}</p>
        <p className="text-[11px] text-primary-foreground/70 mt-0.5 truncate">{subtext}</p>
      </div>

      <div className="relative mt-3 flex items-end justify-between gap-2">
        <span className="inline-flex items-center gap-1 rounded-md bg-accent/15 px-2 py-0.5 text-[10px] font-semibold text-accent ring-1 ring-accent/30">
          {positive ? "↑" : "↓"} {change}
        </span>
        <Sparkline data={spark} />
      </div>
    </div>
  );
}

function relTime(date: Date): string {
  const s = Math.floor((Date.now() - date.getTime()) / 1000);
  if (s < 60) return `${s}s ago`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.floor(m / 60);
  return `${h} hr ago`;
}

function ConnectionSyncCard() {
  const [sbossSyncedAt, setSbossSyncedAt] = useState(() => new Date(Date.now() - 2 * 60 * 1000));
  const [, force] = useState(0);

  useEffect(() => {
    const tick = setInterval(() => force((n) => n + 1), 15_000);
    const sync = setInterval(() => setSbossSyncedAt(new Date()), 120_000);
    return () => {
      clearInterval(tick);
      clearInterval(sync);
    };
  }, []);

  return (
    <div
      className="group relative overflow-hidden rounded-xl p-5 text-primary-foreground border border-primary/40 shadow-lg"
      style={{ background: "linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(152 65% 22%) 60%, hsl(152 70% 16%) 100%)" }}
    >
      <span className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-accent/20 blur-2xl" />
      <div className="relative flex items-start justify-between mb-3">
        <p className="text-[11px] text-primary-foreground/85 uppercase tracking-wider font-medium">Connection Sync</p>
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 ring-1 ring-accent/30">
          <Database className="h-4 w-4 text-accent" />
        </span>
      </div>
      <div className="relative space-y-3">
        <div className="flex items-center justify-between rounded-lg bg-primary-foreground/5 px-3 py-2 ring-1 ring-primary-foreground/10">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-primary-foreground/70">SBOSS Sync</p>
            <p className="text-sm font-semibold">{relTime(sbossSyncedAt)}</p>
          </div>
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
          </span>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-primary-foreground/5 px-3 py-2 ring-1 ring-primary-foreground/10">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-primary-foreground/70">Census Data</p>
            <p className="text-sm font-semibold">DBS 2023 · Latest</p>
          </div>
          <span className="relative flex h-2.5 w-2.5">
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
          </span>
        </div>
      </div>
    </div>
  );
}

export function HubKPIs() {
  const [kpis, setKpis] = useState<OperationKPI[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    operationsApi.getKPIs().then((response) => {
      if (!mounted) return;
      if (response.success && response.data) {
        setKpis(response.data);
      }
      setLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return <div className="text-sm text-muted-foreground">Loading dashboard metrics...</div>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {kpis.map((metric, index) => {
        const label = metric.label;
        const value = typeof metric.value === "number" ? metric.value.toLocaleString() : metric.value;
        const positive = metric.changeType === "positive";
        const change = `${positive ? "+" : ""}${metric.change}%`;
        return (
          <MetricCard
            key={metric.label}
            label={label}
            value={value}
            subtext={metric.subtext}
            change={change}
            positive={positive}
            icon={[Globe, Users, FileText][index % 3]}
            spark={formatSpark(typeof metric.value === "number" ? metric.value : parseFloat(String(metric.value).replace(/[^0-9.-]/g, "")) || 100)}
          />
        );
      })}
      <ConnectionSyncCard />
    </div>
  );
}
