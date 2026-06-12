import { useEstablishments } from "@/hooks/useEstablishments";
import { Database } from "lucide-react";

export function CensusDataTable() {
  const { filteredDistricts, densityByDistrict, loading } = useEstablishments();

  const rows = filteredDistricts
    .map((d) => ({
      district: d.district,
      division: d.division,
      population: d.population ?? 0,
      area: d.area_km2 ?? 0,
      establishments: densityByDistrict[d.district] ?? 0,
      growth: d.yoy_growth ?? 0,
    }))
    .sort((a, b) => b.population - a.population);

  return (
    <div className="flat-card overflow-hidden h-full flex flex-col">
      <div className="flex items-center gap-2 border-b border-border bg-muted/40 px-4 py-3">
        <Database className="h-4 w-4 text-primary" />
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">Census 2023</h3>
          <p className="text-[10px] text-muted-foreground">District-level population & density</p>
        </div>
      </div>
      <div className="flex-1 overflow-auto max-h-[28rem]">
        <table className="w-full text-xs">
          <thead className="sticky top-0 bg-card border-b border-border">
            <tr className="text-left text-[10px] uppercase tracking-wider text-muted-foreground">
              <th className="px-3 py-2 font-semibold">District</th>
              <th className="px-3 py-2 font-semibold text-right">Pop.</th>
              <th className="px-3 py-2 font-semibold text-right">Estab.</th>
              <th className="px-3 py-2 font-semibold text-right">YoY</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr><td colSpan={4} className="px-3 py-8 text-center text-muted-foreground">Loading…</td></tr>
            )}
            {!loading && rows.map((r, i) => (
              <tr key={r.district} className={i % 2 ? "bg-muted/20" : ""}>
                <td className="px-3 py-2">
                  <div className="font-semibold text-foreground">{r.district}</div>
                  <div className="text-[10px] text-muted-foreground">{r.division}</div>
                </td>
                <td className="px-3 py-2 text-right tabular-nums">
                  {(r.population / 1_000_000).toFixed(2)}M
                </td>
                <td className="px-3 py-2 text-right tabular-nums font-semibold text-primary">
                  {r.establishments.toLocaleString()}
                </td>
                <td className="px-3 py-2 text-right tabular-nums text-success font-semibold">
                  +{r.growth.toFixed(1)}%
                </td>
              </tr>
            ))}
            {!loading && rows.length === 0 && (
              <tr><td colSpan={4} className="px-3 py-8 text-center text-muted-foreground">No districts in selection.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
