import { useEffect, useState } from "react";
import { KarachiMap } from "@/components/wmi/KarachiMap";
import { Building2, FileCheck2, Landmark, Users2, ShieldCheck, Layers, Activity } from "lucide-react";
import { wmiApi } from "@/lib/api-client";
import type { Asset, AssetCategory, Authority } from "@/lib/wmi-data";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell, Legend } from "recharts";
import type { LucideIcon } from "lucide-react";

type PipelineStage = { stage: string; count: number };
type PlatformUsers = { superAdmins: number; curators: number; investors: number };
type Eoi = { id: string; investor: string; asset: string; submitted: string; status: string; value: number };

function KpiCard({
  icon: Icon,
  label,
  value,
  sub,
  tone = "emerald",
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  sub?: string;
  tone?: "emerald" | "gold" | "deep" | "info";
}) {
  const toneMap = {
    emerald: { ring: "ring-emerald/20", bg: "bg-emerald/10", text: "text-emerald", bar: "from-emerald to-emerald-deep" },
    gold: { ring: "ring-gold/30", bg: "bg-gold/15", text: "text-gold", bar: "from-gold to-gold/60" },
    deep: { ring: "ring-emerald-deep/20", bg: "bg-emerald-deep/10", text: "text-emerald-deep", bar: "from-emerald-deep to-emerald" },
    info: { ring: "ring-info/20", bg: "bg-info/10", text: "text-info", bar: "from-info to-emerald" },
  } as const;
  const t = toneMap[tone];
  return (
    <div className={`group relative bg-card/80 backdrop-blur-sm rounded-xl border border-border/70 ring-1 ${t.ring} shadow-card hover:shadow-elevated hover:-translate-y-0.5 transition-all overflow-hidden`}>
      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${t.bar}`} />
      <div className="p-5 flex items-start gap-4">
        <div className={`h-11 w-11 rounded-lg ${t.bg} ${t.text} flex items-center justify-center shrink-0`}>
          <Icon className="h-5 w-5" strokeWidth={1.75} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground font-bold">{label}</div>
          <div className="text-3xl font-bold text-emerald-deep mt-1.5 tabular-nums leading-none">{value}</div>
          {sub && <div className="text-xs text-muted-foreground mt-2 font-medium">{sub}</div>}
        </div>
      </div>
    </div>
  );
}

const PIE_COLORS = [
  "hsl(var(--info))",
  "hsl(var(--warning))",
  "hsl(var(--emerald))",
  "hsl(var(--success))",
  "hsl(var(--gold))",
];

export function WMIExecutiveSummary() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [pipeline, setPipeline] = useState<PipelineStage[]>([]);
  const [authorities, setAuthorities] = useState<Authority[]>([]);
  const [categories, setCategories] = useState<AssetCategory[]>([]);
  const [eois, setEois] = useState<Eoi[]>([]);
  const [platformUsers, setPlatformUsers] = useState<PlatformUsers>({ superAdmins: 0, curators: 0, investors: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    Promise.all([
      wmiApi.getAssets(),
      wmiApi.getPipeline(),
      wmiApi.getAuthorities(),
      wmiApi.getCategories(),
      wmiApi.getEOIs(),
      wmiApi.getPlatformUsers(),
    ]).then(([assetsRes, pipelineRes, authoritiesRes, categoriesRes, eoisRes, usersRes]) => {
      if (!mounted) return;
      if (assetsRes.success && assetsRes.data) setAssets(assetsRes.data);
      if (pipelineRes.success && pipelineRes.data) setPipeline(pipelineRes.data);
      if (authoritiesRes.success && authoritiesRes.data) setAuthorities(authoritiesRes.data);
      if (categoriesRes.success && categoriesRes.data) setCategories(categoriesRes.data);
      if (eoisRes.success && eoisRes.data) setEois(eoisRes.data);
      if (usersRes.success && usersRes.data) setPlatformUsers(usersRes.data);
      setLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="rounded-xl border border-border bg-card/80 p-6 text-sm text-muted-foreground">
        Loading executive summary...
      </div>
    );
  }

  const eoiOpen = assets.filter((a) => a.status === "EOI Open").length;
  const liveEois = eois.length;

  const byAuthority = authorities.map((auth) => ({
    name: auth.replace(" Dept.", "").replace(", Sindh", "").replace(" Authority", ""),
    assets: assets.filter((a) => a.authority === auth).length,
  }));

  const byCategory = categories.map((c) => ({
    name: c,
    count: assets.filter((a) => a.category === c).length,
  }));

  // Drop "Operational" stage — not represented in current dataset
  const pieData = pipeline
    .filter((p) => p.stage !== "Operational" && p.count > 0)
    .map((p) => ({ name: p.stage, value: p.count }));

  return (
    <div className="space-y-6">
      <section>
        <div className="flex items-baseline justify-between mb-4">
          <div>
            <h2 className="font-display text-xl font-bold text-emerald-deep flex items-center gap-2">
              <Activity className="h-4 w-4 text-emerald" />
              Macro Overview
            </h2>
            <p className="text-xs text-muted-foreground">Real-time program-level indicators sourced from the WMI registry</p>
          </div>
          <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold hidden sm:block">
            Live · {new Date().toLocaleDateString("en-PK", { dateStyle: "medium" })}
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <KpiCard icon={Building2} label="Total Assets Cataloged" value={assets.length.toString()} sub={`Across ${new Set(assets.map((a) => a.district)).size} Karachi districts`} tone="emerald" />
          <KpiCard icon={Layers} label="Asset Categories" value={categories.length.toString()} sub="Land · Building · Facility" tone="deep" />
          <KpiCard icon={FileCheck2} label="EOI Windows Open" value={eoiOpen.toString()} sub={`${liveEois} live submissions in pipeline`} tone="gold" />
        </div>
      </section>

      <section>
        <h2 className="font-display text-lg font-bold text-emerald-deep mb-3">Platform Participation</h2>
        <div className="grid grid-cols-3 gap-4">
          <KpiCard icon={Landmark} label="Owning Departments" value={authorities.length.toString()} sub={`${platformUsers.curators} Government Curators`} tone="info" />
          <KpiCard icon={Users2} label="Registered Investors" value={platformUsers.investors.toString()} sub="Local & international" tone="gold" />
          <KpiCard icon={ShieldCheck} label="System Administrators" value={platformUsers.superAdmins.toString()} sub="Platform governance & oversight" tone="deep" />
        </div>
      </section>

      <section className="grid lg:grid-cols-5 gap-5">
        <div className="lg:col-span-3 bg-card/80 border border-border rounded-xl p-5 shadow-card">
          <div className="mb-4">
            <h3 className="font-semibold text-emerald-deep flex items-center gap-2 text-sm">
              <Landmark className="h-4 w-4 text-emerald" /> Assets by Owning Department
            </h3>
            <p className="text-[11px] text-muted-foreground">Volume per government body</p>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={byAuthority} margin={{ top: 5, right: 10, bottom: 50, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" tick={{ fontSize: 10 }} interval={0} angle={-15} textAnchor="end" />
              <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
              <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid hsl(var(--border))", fontSize: 12 }} />
              <Bar dataKey="assets" fill="hsl(var(--emerald))" radius={[6, 6, 0, 0]} name="Assets" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="lg:col-span-2 bg-card/80 border border-border rounded-xl p-5 shadow-card">
          <h3 className="font-semibold text-emerald-deep flex items-center gap-2 text-sm">
            <Users2 className="h-4 w-4 text-emerald" /> Pipeline Distribution
          </h3>
          <p className="text-[11px] text-muted-foreground">CLICK lifecycle stages</p>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={45} outerRadius={85} paddingAngle={2}>
                {pieData.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid hsl(var(--border))", fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 10 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="bg-card/80 border border-border rounded-xl p-5 shadow-card">
        <h3 className="font-semibold text-emerald-deep mb-3 text-sm">Asset Composition by Category</h3>
        <div className="grid sm:grid-cols-3 gap-4">
          {byCategory.map((c) => {
            const pct = Math.round((c.count / assets.length) * 100);
            return (
              <div key={c.name} className="border border-border rounded-lg p-4 bg-gradient-to-br from-surface to-background">
                <div className="flex justify-between items-baseline">
                  <span className="font-display text-base font-bold text-emerald-deep">{c.name}</span>
                  <span className="text-2xl font-bold tabular-nums text-emerald">{c.count}</span>
                </div>
                <div className="mt-2 h-1.5 rounded-full bg-muted overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-emerald to-gold" style={{ width: `${pct}%` }} />
                </div>
                <div className="text-[11px] text-muted-foreground mt-1.5 font-medium">{pct}% of portfolio</div>
              </div>
            );
          })}
        </div>
      </section>

      <KarachiMap assets={assets} />
    </div>
  );
}
