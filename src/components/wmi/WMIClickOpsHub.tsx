import { useEffect, useState } from "react";
import { Workflow, MessageSquare, Send, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { wmiApi } from "@/lib/api-client";
import type { Asset } from "@/lib/wmi-data";

const statusBadge: Record<string, string> = {
  "Under Evaluation": "bg-warning/10 text-warning border-warning/30",
  "Shortlisted": "bg-primary/10 text-primary border-primary/30",
  "Awaiting Documents": "bg-info/10 text-info border-info/30",
  Awarded: "bg-success/10 text-success border-success/30",
};

export function WMIClickOpsHub() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [eois, setEois] = useState<Array<{ id: string; investor: string; asset: string; submitted: string; status: string }>>([]);
  const [queries, setQueries] = useState<Array<{ id: string; topic: string; status: string; date: string }>>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    Promise.all([wmiApi.getAssets(), wmiApi.getEOIs(), wmiApi.getQueries()]).then(
      ([assetsRes, eoisRes, queriesRes]) => {
        if (!mounted) return;
        if (assetsRes.success && assetsRes.data) setAssets(assetsRes.data);
        if (eoisRes.success && eoisRes.data) setEois(eoisRes.data);
        if (queriesRes.success && queriesRes.data) setQueries(queriesRes.data);
        setLoading(false);
      },
    );
    return () => {
      mounted = false;
    };
  }, []);

  const funnelStages = [
    { label: "Asset Listed", count: assets.length, hint: "All curated assets in the registry" },
    {
      label: "Under Review",
      count: assets.filter((a) => a.status === "Under Review").length + assets.filter((a) => a.status === "Available").length,
      hint: "Available + under due diligence",
    },
    { label: "EOI Open", count: assets.filter((a) => a.status === "EOI Open").length, hint: "Open for investor expressions" },
    { label: "Address Queries", count: queries.length, hint: "Active investor queries in flight" },
    {
      label: "EOI Accepted / Adopted",
      count: assets.filter((a) => a.status === "Adopted").length + eois.filter((e) => e.status === "Awarded").length,
      hint: "Awarded & operational PPPs",
    },
  ];

  const max = Math.max(...funnelStages.map((s) => s.count), 1);

  if (loading) {
    return <div className="rounded-xl border border-border bg-card/80 p-6 text-sm text-muted-foreground">Loading WMI operations hub...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="bg-navy text-primary-foreground rounded-2xl border border-primary/30 shadow-elevated">
        <div className="px-6 py-6">
          <div className="text-xs uppercase tracking-widest text-gold">Restricted Area · Officials Only</div>
          <h2 className="text-2xl md:text-3xl font-bold mt-1">CLICK Operations Hub</h2>
          <p className="text-sm opacity-80 mt-1">Lifecycle funnel and investor engagement tracking for the Wider Markets Initiative</p>
        </div>
      </div>

      <section className="relative bg-card/80 backdrop-blur-md border border-border/70 rounded-2xl shadow-elevated ring-1 ring-emerald/10 p-6 md:p-8 overflow-hidden">
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-emerald/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-gold/10 blur-3xl pointer-events-none" />

        <div className="relative flex items-center gap-2 mb-1">
          <Workflow className="h-4 w-4 text-emerald" />
          <h2 className="font-semibold text-emerald-deep">WMI Lifecycle Funnel</h2>
        </div>
        <p className="relative text-xs text-muted-foreground mb-8">From asset identification to private party adoption</p>

        <div className="relative space-y-3">
          {funnelStages.map((s, i) => {
            const widthPct = 35 + (s.count / max) * 65;
            const intensity = 1 - i * 0.12;
            return (
              <div key={s.label} className="flex flex-col items-center">
                <div
                  className="relative flex items-center justify-between px-6 py-4 rounded-xl shadow-card ring-1 ring-emerald/20 transition-all hover:shadow-elevated"
                  style={{
                    width: `${widthPct}%`,
                    background: `linear-gradient(135deg, hsl(var(--emerald) / ${intensity * 0.85}), hsl(var(--emerald-deep) / ${intensity * 0.9}))`,
                  }}
                >
                  <div className="flex items-center gap-3 text-primary-foreground">
                    <div className="h-8 w-8 rounded-full bg-gold/90 text-emerald-deep flex items-center justify-center text-xs font-black shadow">
                      {i + 1}
                    </div>
                    <div className="leading-tight">
                      <div className="text-sm md:text-base font-bold tracking-tight">{s.label}</div>
                      <div className="text-[11px] opacity-80">{s.hint}</div>
                    </div>
                  </div>
                  <div className="text-right text-primary-foreground">
                    <div className="text-2xl md:text-3xl font-black tabular-nums leading-none">{s.count}</div>
                    <div className="text-[10px] uppercase tracking-wider opacity-80">items</div>
                  </div>
                </div>
                {i < funnelStages.length - 1 && <div className="h-3 w-px bg-gradient-to-b from-emerald/50 to-transparent" />}
              </div>
            );
          })}
        </div>
      </section>

      <div className="grid lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 bg-card/80 backdrop-blur-md border border-border/70 rounded-2xl shadow-card ring-1 ring-emerald/10">
          <div className="px-6 py-4 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-emerald" />
              <h2 className="font-semibold text-emerald-deep">Submitted EOIs</h2>
            </div>
            {/* <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-br from-emerald to-emerald-deep text-primary-foreground text-xs font-semibold hover:opacity-95 transition shadow-card">
              <Send className="h-3.5 w-3.5" /> New EOI
            </button> */}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-surface border-b border-border">
                <tr className="text-left text-[11px] uppercase tracking-wider text-muted-foreground">
                  <th className="px-5 py-3">EOI Ref</th>
                  <th className="px-5 py-3">Asset</th>
                  <th className="px-5 py-3">Submitted</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {eois.map((e) => {
                  const asset = assets.find((a) => a.id === e.asset);
                  return (
                    <tr key={e.id} className="border-b border-border last:border-0 hover:bg-surface/60">
                      <td className="px-5 py-3 font-mono text-xs text-emerald font-semibold">{e.id}</td>
                      <td className="px-5 py-3">
                        <div className="font-medium text-emerald-deep">{asset?.name || e.asset}</div>
                        <div className="text-xs text-muted-foreground">{e.investor}</div>
                      </td>
                      <td className="px-5 py-3 text-muted-foreground">{e.submitted}</td>
                      <td className="px-5 py-3">
                        <span className={cn("inline-flex px-2 py-0.5 rounded-full border text-xs font-medium", statusBadge[e.status])}>{e.status}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section className="bg-card/80 backdrop-blur-md border border-border/70 rounded-2xl shadow-card ring-1 ring-emerald/10">
          <div className="px-6 py-4 border-b border-border flex items-center gap-2">
            <MessageSquare className="h-4 w-4 text-emerald" />
            <h2 className="font-semibold text-emerald-deep">Query Status</h2>
          </div>
          <ul className="divide-y divide-border">
            {queries.map((q) => (
              <li key={q.id} className="p-5 hover:bg-surface/60">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-emerald font-semibold">{q.id}</span>
                  <span className={cn(
                    "text-[10px] px-2 py-0.5 rounded-full border font-medium",
                    q.status === "Resolved" ? "bg-success/10 text-success border-success/30" :
                    q.status === "In Progress" ? "bg-info/10 text-info border-info/30" :
                    "bg-warning/10 text-warning border-warning/30",
                  )}>{q.status}</span>
                </div>
                <div className="text-sm text-foreground mt-1">{q.topic}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{q.date}</div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
