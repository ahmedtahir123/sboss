import { SectionHeader } from "/Users/mac/Documents/sboss-analytics/analytical-dashboard-sboss/src/components/ioc/SectionHeader";
import { StatCard } from "/Users/mac/Documents/sboss-analytics/analytical-dashboard-sboss/src/components/ioc/StatCard";
import { AlertTriangle, Clock } from "lucide-react";
import { useEffect, useState } from "react";
import { iocApi } from "/Users/mac/Documents/sboss-analytics/analytical-dashboard-sboss/src/lib/api-client";

export function AdminOperations() {
  const [adminOps, setAdminOps] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    iocApi.getAdminOperations().then((res) => {
      if (!mounted) return;
      if (res.success && res.data) setAdminOps(res.data);
      setLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const pendingRegistrations = adminOps.filter((o) => o.status === "pending").slice(0, 5);
  const stalePitches = adminOps.filter((o) => o.type.toLowerCase().includes("deal") || o.type.toLowerCase().includes("opportunity")).slice(0, 5);

  return (
    <div>
      <SectionHeader
        eyebrow="Section 04 · Workflow Queue"
        title="Admin Operations"
        description="Items requiring direct action from the CLICK administrative team to keep the matchmaking engine flowing."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <StatCard label="Pending Reviews >48h" value={String(pendingRegistrations.length)} accent />
        <StatCard label="Unanswered Queries" value="14" />
        <StatCard label="Stale Live Pitches >14 days" value={String(stalePitches.length)} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="flat-card overflow-hidden">
          <div className="flex items-center gap-2 border-b border-border bg-emerald-deep px-5 py-3">
            <AlertTriangle className="h-4 w-4 text-primary-foreground" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-primary-foreground">
              Pending Vetting Queue · &gt;48h
            </h3>
          </div>
          <table className="w-full text-sm">
            <thead className="border-b border-border bg-muted/50 text-[10px] uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-2 text-left">ID</th>
                <th className="px-4 py-2 text-left">Applicant</th>
                <th className="px-4 py-2 text-left">Type</th>
                <th className="px-4 py-2 text-right">Waiting</th>
              </tr>
            </thead>
            <tbody>
              {pendingRegistrations.map((r) => (
                <tr key={r.id} className="border-b border-border last:border-0">
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{r.id}</td>
                  <td className="px-4 py-3 font-semibold text-foreground">{r.operator || r.type}</td>
                  <td className="px-4 py-3">
                    <span className="inline-block bg-muted px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">{r.type}</span>
                  </td>
                  <td className="px-4 py-3 text-right font-bold text-destructive">{new Date(r.date).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flat-card overflow-hidden">
          <div className="flex items-center gap-2 border-b border-border gold-gradient px-5 py-3">
            <Clock className="h-4 w-4 text-secondary-foreground" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-secondary-foreground">
              Stale Live Pitches · No activity &gt;14 days
            </h3>
          </div>
          <table className="w-full text-sm">
            <thead className="border-b border-border bg-muted/50 text-[10px] uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-2 text-left">ID</th>
                <th className="px-4 py-2 text-left">Pitch</th>
                <th className="px-4 py-2 text-right">Last Touch</th>
                <th className="px-4 py-2 text-right">Views</th>
              </tr>
            </thead>
            <tbody>
              {stalePitches.map((p) => (
                <tr key={p.id} className="border-b border-border last:border-0">
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{p.id}</td>
                  <td className="px-4 py-3 font-semibold text-foreground">{p.type}</td>
                  <td className="px-4 py-3 text-right text-muted-foreground">{new Date(p.date).toLocaleDateString()}</td>
                  <td className="px-4 py-3 text-right font-bold tabular-nums">{p.id ? 0 : 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
