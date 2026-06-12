import { GlassCard } from "@/components/GlassCard";
import { TrendingUp, Target, CheckCircle, Activity } from "lucide-react";
import { useEstablishments } from "@/hooks/useEstablishments";

export function KPICards() {
  const { provinceLicenseTotal } = useEstablishments();

  const kpis = [
    {
      label: "Median Approval Time",
      value: "14.2",
      unit: "Days",
      icon: Activity,
      change: "-2.1 vs last quarter",
      positive: true,
    },
    {
      label: "Predictability Score",
      value: "82%",
      unit: "Confidence",
      icon: Target,
      change: "High reliability",
      positive: true,
      gauge: true,
    },
    {
      label: "Total Approved Licenses",
      value: provinceLicenseTotal ? provinceLicenseTotal.toLocaleString() : "—",
      unit: "",
      icon: CheckCircle,
      change: "+18% YoY",
      positive: true,
    },
    {
      label: "Active Submissions",
      value: provinceLicenseTotal ? Math.round(provinceLicenseTotal * 0.15).toLocaleString() : "—",
      unit: "30-day",
      icon: TrendingUp,
      change: "+124 this week",
      positive: true,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {kpis.map((kpi) => (
        <div
          key={kpi.label}
          className="group relative overflow-hidden rounded-xl p-5 text-primary-foreground border border-primary/40 shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl hover:ring-1 hover:ring-accent/50"
          style={{
            background:
              "linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(152 65% 22%) 60%, hsl(152 70% 16%) 100%)",
          }}
        >
          <span className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-accent/20 blur-2xl transition-opacity group-hover:opacity-80" />

          <div className="relative flex items-start justify-between mb-3">
            <p className="text-[11px] text-primary-foreground/85 uppercase tracking-wider font-medium">{kpi.label}</p>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 ring-1 ring-accent/30">
              <kpi.icon className="h-4 w-4 text-accent" />
            </span>
          </div>
          {kpi.gauge ? (
            <div className="relative flex items-center gap-3">
              <div className="relative w-16 h-16">
                <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                  <circle cx="18" cy="18" r="14" fill="none" stroke="hsl(var(--primary-foreground) / 0.2)" strokeWidth="3" />
                  <circle cx="18" cy="18" r="14" fill="none" stroke="hsl(var(--accent))" strokeWidth="3"
                    strokeDasharray={`${82 * 0.88} ${100 * 0.88}`} strokeLinecap="round" />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-accent">82%</span>
              </div>
              <div>
                <p className="text-lg font-bold text-primary-foreground">{kpi.value}</p>
                <p className="text-xs text-primary-foreground/70">{kpi.unit}</p>
              </div>
            </div>
          ) : (
            <div className="relative">
              <p className="text-3xl font-bold text-primary-foreground tracking-tight">{kpi.value}</p>
              {kpi.unit && <p className="text-xs text-primary-foreground/70 mt-0.5">{kpi.unit}</p>}
            </div>
          )}
          <p className="relative text-xs text-accent mt-3 font-medium">↑ {kpi.change}</p>
        </div>
      ))}
    </div>
  );
}
