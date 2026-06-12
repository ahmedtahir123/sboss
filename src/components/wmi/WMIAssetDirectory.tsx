import { useEffect, useMemo, useState } from "react";
import { KarachiMap } from "@/components/wmi/KarachiMap";
import { wmiApi } from "@/lib/api-client";
import { statusColor, type Asset, type AssetStatus, type Authority } from "@/lib/wmi-data";
import { Search, Filter, X, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

export function WMIAssetDirectory() {
  const [q, setQ] = useState("");
  const [auth, setAuth] = useState<Authority | "All">("All");
  const [district, setDistrict] = useState<string>("All");
  const [status, setStatus] = useState<AssetStatus | "All">("All");
  const [showMap, setShowMap] = useState(false);
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    wmiApi.getAssets().then((response) => {
      if (!mounted) return;
      if (response.success && response.data) {
        setAssets(response.data);
      }
      setLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const authorities = useMemo(() => Array.from(new Set(assets.map((a) => a.authority))), [assets]);
  const districts = useMemo(() => Array.from(new Set(assets.map((a) => a.district))).sort(), [assets]);
  const statuses = useMemo(() => Array.from(new Set(assets.map((a) => a.status))) as AssetStatus[], [assets]);

  const filtered = useMemo(() => {
    return assets.filter((a) => {
      if (q && !`${a.name} ${a.id} ${a.type}`.toLowerCase().includes(q.toLowerCase())) return false;
      if (auth !== "All" && a.authority !== auth) return false;
      if (district !== "All" && a.district !== district) return false;
      if (status !== "All" && a.status !== status) return false;
      return true;
    });
  }, [assets, q, auth, district, status]);

  const reset = () => {
    setQ("");
    setAuth("All");
    setDistrict("All");
    setStatus("All");
  };
  const activeFilters = [auth !== "All" && auth, district !== "All" && district, status !== "All" && status, q].filter(Boolean).length;

  return (
    <div className="space-y-6">
      <div className="bg-navy text-primary-foreground rounded-2xl border border-primary/30 shadow-elevated">
        <div className="px-6 py-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-widest text-gold">Marketplace</div>
            <h2 className="text-2xl md:text-3xl font-bold mt-1">Asset Registry</h2>
            <p className="text-sm opacity-80 mt-1">Government-owned assets available for partnership and investment</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowMap((s) => !s)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-white/10 border border-white/20 text-sm font-medium hover:bg-white/20 transition"
            >
              <MapPin className="h-4 w-4" />{showMap ? "Hide Map" : "Show Map"}
            </button>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-[260px_1fr] gap-6">
        <aside className="bg-card border border-border rounded-lg shadow-card h-fit lg:sticky lg:top-4">
          <div className="px-4 py-3 border-b border-border flex items-center justify-between bg-surface rounded-t-lg">
            <div className="flex items-center gap-2 text-sm font-semibold text-navy"><Filter className="h-4 w-4" /> Filters</div>
            {activeFilters > 0 && (
              <button onClick={reset} className="text-xs text-primary hover:underline flex items-center gap-1">
                <X className="h-3 w-3" />Clear ({activeFilters})
              </button>
            )}
          </div>
          <div className="p-4 space-y-5">
            <FilterGroup title="Administrative Jurisdiction">
              <RadioOpt label="All Authorities" checked={auth === "All"} onChange={() => setAuth("All")} />
              {authorities.map((a) => (
                <RadioOpt key={a} label={a} checked={auth === a} onChange={() => setAuth(a)} />
              ))}
            </FilterGroup>
            <FilterGroup title="District">
              <select value={district} onChange={(e) => setDistrict(e.target.value)} className="w-full px-3 py-2 rounded-md border border-input bg-background text-sm">
                <option value="All">All Districts</option>
                {districts.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </FilterGroup>
            <FilterGroup title="WMI Lifecycle Status">
              <select value={status} onChange={(e) => setStatus(e.target.value as AssetStatus | "All")} className="w-full px-3 py-2 rounded-md border border-input bg-background text-sm">
                <option value="All">All Statuses</option>
                {statuses.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </FilterGroup>
          </div>
        </aside>

        <section className="space-y-4 min-w-0">
          {loading ? (
            <div className="rounded-xl border border-border bg-card/80 p-6 text-sm text-muted-foreground">Loading asset directory...</div>
          ) : (
            <>
              {showMap && <KarachiMap assets={filtered} />}

              <div className="bg-card border border-border rounded-lg shadow-card">
                <div className="px-4 py-3 border-b border-border flex flex-wrap items-center gap-3">
                  <div className="relative flex-1 min-w-[220px]">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      value={q}
                      onChange={(e) => setQ(e.target.value)}
                      placeholder="Search by Asset ID, name or type…"
                      className="w-full pl-9 pr-3 py-2 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Showing <span className="font-semibold text-foreground">{filtered.length}</span> of {assets.length} assets
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-surface border-b border-border">
                      <tr className="text-left text-[11px] uppercase tracking-wider text-muted-foreground">
                        <th className="px-4 py-3 font-semibold">Asset ID</th>
                        <th className="px-4 py-3 font-semibold">Name & Type</th>
                        <th className="px-4 py-3 font-semibold">Controlling Dept.</th>
                        <th className="px-4 py-3 font-semibold">District</th>
                        <th className="px-4 py-3 font-semibold">Utilization</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((a, i) => (
                        <tr key={a.id} className={cn("border-b border-border last:border-0 hover:bg-surface/60 transition", i % 2 === 1 && "bg-surface/30")}>
                          <td className="px-4 py-3 font-mono text-xs text-primary font-semibold">{a.id}</td>
                          <td className="px-4 py-3">
                            <div className="font-medium text-navy">{a.name}</div>
                            <div className="text-xs text-muted-foreground">{a.type}</div>
                          </td>
                          <td className="px-4 py-3">
                            <span className="inline-flex px-2 py-0.5 rounded-md bg-accent text-accent-foreground text-xs font-medium border border-border">{a.authority}</span>
                          </td>
                          <td className="px-4 py-3 text-muted-foreground">{a.district}</td>
                          <td className="px-4 py-3">
                            <span className={cn("inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-xs font-medium", statusColor[a.status])}>
                              <span className="h-1.5 w-1.5 rounded-full bg-current" /> {a.status}
                            </span>
                            <div className="text-[11px] text-muted-foreground mt-0.5">{a.utilization} · {a.area}</div>
                          </td>
                        </tr>
                      ))}
                      {filtered.length === 0 && (
                        <tr>
                          <td colSpan={5} className="px-4 py-12 text-center text-muted-foreground">
                            No assets match the current filters.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground mb-2">{title}</div>
      <div className="space-y-1.5">{children}</div>
    </div>
  );
}

function RadioOpt({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className={cn("flex items-center gap-2 px-2 py-1.5 rounded-md cursor-pointer text-sm transition", checked ? "bg-primary/10 text-primary font-medium" : "hover:bg-surface text-foreground/80")}>
      <input type="radio" checked={checked} onChange={onChange} className="accent-primary" />
      <span className="truncate">{label}</span>
    </label>
  );
}
