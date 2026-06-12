import {
  Home, Heart, BedDouble, Stethoscope, School, GraduationCap, Library, Landmark, Shield, Mail, Lock,
  Store, Warehouse, Wrench, Hammer, Factory, Banknote, MoonStar, BookOpen, Hotel, Tent, Users,
  Briefcase, MoreHorizontal, type LucideIcon,
} from "lucide-react";
import { useEstablishments } from "@/hooks/useEstablishments";

const ICONS: Record<string, LucideIcon> = {
  Home, Heart, BedDouble, Stethoscope, School, GraduationCap, Library, Landmark, Shield, Mail, Lock,
  Store, Warehouse, Wrench, Hammer, Factory, Banknote, MoonStar, BookOpen, Hotel, Tent, Users,
  Briefcase, MoreHorizontal,
};

// Presentational styling per sector group. Kept in the frontend (not the API):
// the census endpoint only returns the group title + which categories belong to
// it, and the UI decides how each group is coloured.
type GroupStyle = {
  accent: string; // solid accent colour (hex)
  barFrom: string; // tailwind bar gradient start
  barTo: string; // tailwind bar gradient end
  iconBg: string; // icon chip background
  iconRing: string; // icon chip ring
};

const GROUP_STYLES: Record<string, GroupStyle> = {
  "Education & Health": {
    accent: "#10B981",
    barFrom: "from-emerald-300",
    barTo: "to-emerald-500",
    iconBg: "bg-emerald-500/10",
    iconRing: "ring-emerald-500/30",
  },
  "Commercial & Retail": {
    accent: "#059669",
    barFrom: "from-emerald-500",
    barTo: "to-emerald-700",
    iconBg: "bg-emerald-600/10",
    iconRing: "ring-emerald-600/30",
  },
  "Public & Social": {
    accent: "#064E3B",
    barFrom: "from-emerald-700",
    barTo: "to-emerald-900",
    iconBg: "bg-emerald-900/10",
    iconRing: "ring-emerald-900/30",
  },
  "Residential & Other": {
    accent: "#34D399",
    barFrom: "from-emerald-200",
    barTo: "to-emerald-400",
    iconBg: "bg-emerald-400/10",
    iconRing: "ring-emerald-400/30",
  },
};

const DEFAULT_GROUP_STYLE: GroupStyle = GROUP_STYLES["Education & Health"];

function fmt(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return n.toLocaleString();
}

export function CategoryGroups() {
  const { totalsByCategory, loading, sectorGroups } = useEstablishments();
  const groups = sectorGroups ?? [];

  return (
    <div className="space-y-3 h-full flex flex-col">
      <div className="flex items-baseline justify-between">
        <p className="text-xs uppercase tracking-wider text-primary font-semibold">Sector Intelligence</p>
        <span className="text-[10px] text-muted-foreground">24 categories · 4 groups</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
        {groups.map((group) => {
          const style = GROUP_STYLES[group.title] ?? DEFAULT_GROUP_STYLE;
          const enriched = group.items
            .map((it) => ({ ...it, value: totalsByCategory[it.name] ?? 0 }))
            .sort((a, b) => b.value - a.value);
          const groupTotal = enriched.reduce((s, it) => s + it.value, 0);
          const max = enriched[0]?.value || 1;

          return (
            <div
              key={group.title}
              className="relative overflow-hidden rounded-xl border border-border/60 bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md hover:border-primary/30"
            >
              {/* accent strip */}
              <span
                aria-hidden
                className="absolute left-0 top-0 h-full w-1"
                style={{ background: `linear-gradient(180deg, ${style.accent}, ${style.accent}55)` }}
              />
              {/* corner glow */}
              <span
                aria-hidden
                className="pointer-events-none absolute -top-12 -right-12 h-28 w-28 rounded-full opacity-20 blur-2xl"
                style={{ background: style.accent }}
              />

              <div className="relative flex items-start justify-between mb-3">
                <div className="min-w-0">
                  <p className="text-[9px] font-bold tracking-[0.2em] text-muted-foreground">{group.short}</p>
                  <p className="text-[13px] font-bold text-foreground leading-tight truncate">{group.title}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[9px] uppercase tracking-wider text-muted-foreground">Total</p>
                  <p
                    className="text-[15px] font-extrabold tabular-nums leading-tight"
                    style={{ color: style.accent }}
                  >
                    {loading ? "—" : fmt(groupTotal)}
                  </p>
                </div>
              </div>

              {/* Ranked sector list */}
              <div className="relative space-y-1.5">
                {enriched.map((item) => {
                  const Icon = ICONS[item.icon] ?? MoreHorizontal;
                  const pct = max > 0 ? Math.max(3, (item.value / max) * 100) : 0;
                  return (
                    <div key={item.name} className="group/item">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span
                          className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded ${style.iconBg} ring-1 ${style.iconRing}`}
                        >
                          <Icon className="h-3 w-3" style={{ color: style.accent }} strokeWidth={2.4} />
                        </span>
                        <span className="text-[11px] font-semibold text-foreground truncate flex-1">
                          {item.name}
                        </span>
                        <span className="text-[11px] font-bold tabular-nums text-foreground shrink-0">
                          {loading ? "—" : fmt(item.value)}
                        </span>
                      </div>
                      <div className="h-1 rounded-full bg-muted/60 overflow-hidden ml-7">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${style.barFrom} ${style.barTo} transition-all`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
