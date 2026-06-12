import { useMemo } from "react";
import { GlassCard } from "@/components/GlassCard";
import { useEstablishments } from "@/hooks/useEstablishments";

const KARACHI_SUBS = new Set([
  "Karachi West",
  "Karachi Central",
  "Karachi East",
  "Karachi South",
  "Korangi",
  "Malir",
  "Kemari",
]);

export function CensusInsights() {
  const { districts, densityByDistrict, filters } = useEstablishments();

  const rows = useMemo(() => {
    let karachiTotal = 0;
    const others: { district: string; division: string; total: number }[] = [];
    for (const d of districts) {
      if (filters.division !== "all" && d.division !== filters.division) continue;
      const v = densityByDistrict[d.district] ?? 0;
      if (KARACHI_SUBS.has(d.district)) {
        karachiTotal += v;
      } else {
        others.push({ district: d.district, division: d.division, total: v });
      }
    }
    if (karachiTotal > 0 && (filters.division === "all" || filters.division === "Karachi")) {
      others.push({ district: "Karachi (Metro)", division: "Karachi", total: karachiTotal });
    }
    return others.sort((a, b) => b.total - a.total).slice(0, 12);
  }, [districts, densityByDistrict, filters.division]);

  const max = rows[0]?.total ?? 1;
  const total = rows.reduce((s, r) => s + r.total, 0);

  return (
    <GlassCard className="bg-card border-l-4 border-l-primary h-full">
      <div className="flex items-baseline justify-between mb-1">
        <p className="text-xs uppercase tracking-wider text-primary font-semibold">Census Insights</p>
        <span className="text-[10px] text-muted-foreground">Sindh Digital Census 2023</span>
      </div>
      <p className="text-xs text-muted-foreground mb-3">
        Establishments by district · {total.toLocaleString()} mapped
      </p>
      <div className="space-y-1.5 max-h-[460px] overflow-y-auto pr-1">
        {rows.map((r, i) => (
          <div key={r.district} className="group">
            <div className="flex items-center justify-between text-[11px] mb-0.5">
              <span className="flex items-center gap-1.5 min-w-0">
                <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded bg-primary/10 text-[9px] font-bold text-primary">
                  {i + 1}
                </span>
                <span className="font-semibold text-foreground truncate">{r.district}</span>
              </span>
              <span className="tabular-nums font-semibold text-foreground shrink-0">
                {r.total.toLocaleString()}
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-muted overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-primary to-emerald-400 transition-all"
                style={{ width: `${Math.max(2, (r.total / max) * 100)}%` }}
              />
            </div>
          </div>
        ))}
        {rows.length === 0 && (
          <p className="text-xs text-muted-foreground py-6 text-center">No districts in current selection.</p>
        )}
      </div>
    </GlassCard>
  );
}
