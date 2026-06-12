import { useMemo } from "react";
import { GlassCard } from "@/components/GlassCard";
import { useEstablishments } from "@/hooks/useEstablishments";

function Sparkline({ data }: { data: number[] }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 80;
  const h = 24;

  const points = data
    .map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h}`)
    .join(" ");

  return (
    <svg width={w} height={h} className="shrink-0">
      <polyline
        points={points}
        fill="none"
        stroke="hsl(43, 76%, 52%)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function buildTrend(total: number, growth: number, points = 6): number[] {
  if (total <= 0) return new Array(points).fill(0);
  const end = total;
  const start = end / (1 + growth / 100);
  const arr: number[] = [];
  for (let i = 0; i < points; i++) {
    const t = i / (points - 1);
    const base = start + (end - start) * t;
    const wobble = Math.sin((i + 1) * (total % 7 || 1)) * (end - start) * 0.08;
    arr.push(Math.max(0, base + wobble));
  }
  return arr;
}

export function TrendingSectors() {
  const { trendingDepartments, licenseTotalsByType, filters } = useEstablishments();

  const scopeTotal = useMemo(
    () => Object.values(licenseTotalsByType).reduce((a, b) => a + b, 0),
    [licenseTotalsByType],
  );

  // The SBOSS API attributes the scoped license volume across the licensing
  // departments and returns them sorted; we render the top three and draw the
  // sparkline locally from the department's volume + growth.
  const departments = useMemo(
    () =>
      trendingDepartments.slice(0, 3).map((d) => ({
        ...d,
        data: buildTrend(d.total, d.growth),
      })),
    [trendingDepartments],
  );

  const scopeLabel =
    filters.district !== "all"
      ? filters.district
      : filters.division !== "all"
      ? `${filters.division} Division`
      : "Sindh Province";

  const leader = departments[0];

  return (
    <GlassCard className="bg-card border-l-4 border-l-primary h-full flex flex-col">
      <div className="flex items-center justify-between mb-1">
        <p className="text-xs text-primary uppercase tracking-wider font-semibold">Trending Departments</p>
        <span className="text-[10px] text-muted-foreground">{scopeLabel}</span>
      </div>
      <p className="text-xs text-muted-foreground italic mb-4">
        {leader && leader.total > 0
          ? `"${leader.fullName} (${leader.name}) leads licensing activity in ${scopeLabel} with ${leader.total.toLocaleString()} approvals."`
          : `"No departmental licensing activity recorded for ${scopeLabel}."`}
      </p>
      <div className="space-y-3">
        {departments.length === 0 || scopeTotal === 0 ? (
          <p className="text-sm text-muted-foreground">Adjust filters to view department trends.</p>
        ) : (
          departments.map((dept, idx) => (
            <div
              key={dept.name}
              title={dept.fullName}
              className="flex items-center justify-between gap-3 rounded-lg border border-border/60 bg-background/40 px-3 py-2 hover:border-primary/40 hover:bg-primary/5 transition-colors"
            >
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-primary/10 text-[11px] font-bold text-primary">
                  {idx + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground truncate">{dept.name}</p>
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-bold text-success">+{dept.growth}%</p>
                    <span className="text-[10px] text-muted-foreground tabular-nums">
                      {dept.total.toLocaleString()} licenses
                    </span>
                  </div>
                </div>
              </div>
              <Sparkline data={dept.data} />
            </div>
          ))
        )}
      </div>
    </GlassCard>
  );
}
