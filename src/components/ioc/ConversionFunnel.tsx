import { SectionHeader } from "./SectionHeader";
import { StatCard } from "./StatCard";
import { useEffect, useState } from "react";
import { iocApi } from "@/lib/api-client";
import type {
  FunnelStage,
  FunnelStageId,
  FunnelSummaryCard,
  SectorEngagementRow,
} from "@/lib/mock-data/ioc";

export function ConversionFunnel() {
  const [summary, setSummary] = useState<FunnelSummaryCard[]>([]);
  const [stages, setStages] = useState<FunnelStage[]>([]);
  const [sectorEngagement, setSectorEngagement] = useState<SectorEngagementRow[]>([]);
  const [activeStage, setActiveStage] = useState<FunnelStageId>("submitted");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    Promise.all([iocApi.getFunnel(), iocApi.getSectorEngagement()]).then(([funnelRes, sectorRes]) => {
      if (!mounted) return;
      if (funnelRes.success && funnelRes.data) {
        setSummary(funnelRes.data.summary);
        setStages(funnelRes.data.stages);
        // setRecords(funnelRes.data.records);
      }
      if (sectorRes.success && sectorRes.data) {
        setSectorEngagement(sectorRes.data);
      }
      setLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, []);

  if (loading || stages.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-card/80 p-6 text-sm text-muted-foreground">
        Loading conversion funnel...
      </div>
    );
  }

  const max = stages[0].value;
  // const active = stages.find((s) => s.id === activeStage) ?? stages[0];
  // const activeRecords = records[activeStage] ?? [];

  return (
    <div>
      <SectionHeader
        eyebrow="Section 02 · Workflow Queue"
        title="Admin Operations"
        description="Conversion funnel and administrative workload — from registration to confirmed contact exchange, plus items requiring action."
      />

      <div className="grid grid-cols-3 gap-4">
        {summary.map((card) => (
          <StatCard
            key={card.label}
            label={card.label}
            value={card.value}
            delta={card.delta}
            deltaTone={card.deltaTone}
            accent={card.accent}
          />
        ))}
      </div>

      <div className="mt-6 flat-card p-8">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-2">
          {stages.map((stage, i) => {
            const widthPct = 55 + (stage.value / max) * 45;
            const conversion = i === 0 ? null : Math.round((stage.value / stages[i - 1].value) * 100);
            const isActive = stage.id === activeStage;
            return (
              <div key={stage.label} className="flex w-full flex-col items-center">
                <button
                  type="button"
                  onClick={() => setActiveStage(stage.id)}
                  aria-pressed={isActive}
                  className="relative flex cursor-pointer items-center justify-between gap-4 py-5 text-primary-foreground transition-all hover:brightness-110 focus:outline-none"
                  style={{
                    width: `${widthPct}%`,
                    background: isActive
                      ? "hsl(var(--accent))"
                      : i % 2 === 0
                        ? "hsl(var(--primary))"
                        : "hsl(var(--emerald-deep))",
                    color: isActive ? "hsl(var(--accent-foreground))" : undefined,
                    clipPath: "polygon(4% 0, 96% 0, 92% 100%, 8% 100%)",
                    minWidth: "420px",
                    paddingLeft: "8%",
                    paddingRight: "8%",
                    boxShadow: isActive ? "0 6px 24px -8px hsl(var(--accent))" : undefined,
                  }}
                >
                  <div className="min-w-0 flex-1 text-left">
                    <div className="text-[10px] font-bold uppercase tracking-[0.18em] opacity-80">Stage {i + 1}</div>
                    <div className="truncate text-base font-black leading-tight">{stage.label}</div>
                    <div className="truncate text-[11px] opacity-80">{stage.note}</div>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="text-2xl font-black tabular-nums">{stage.value.toLocaleString()}</div>
                    {conversion !== null && (
                      <div className="text-[11px] font-semibold uppercase tracking-wider opacity-90">{conversion}% retained</div>
                    )}
                  </div>
                </button>
                {i < stages.length - 1 && <div className="my-1 text-xs font-bold text-muted-foreground">▼</div>}
              </div>
            );
          })}
        </div>
        <p className="mt-6 text-center text-xs text-muted-foreground">Click any stage above to inspect the underlying records.</p>
      </div>

      {/* <div className="mt-6 flat-card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-emerald-deep px-5 py-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-primary-foreground">{active.label}</h3>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-primary-foreground/80">
            {activeRecords.length} of {active.value.toLocaleString()} shown
          </span>
        </div>
        {activeRecords.length === 0 ? (
          <div className="px-5 py-12 text-center text-sm text-muted-foreground">No records found for this stage.</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b border-border bg-muted/50 text-[10px] uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-2 text-left">ID</th>
                <th className="px-4 py-2 text-left">Applicant / Title</th>
                <th className="px-4 py-2 text-left">Type</th>
                <th className="px-4 py-2 text-right">Status / Waiting</th>
              </tr>
            </thead>
            <tbody>
              {activeRecords.map((r) => (
                <tr key={r.id} className="border-b border-border last:border-0">
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{r.id}</td>
                  <td className="px-4 py-3 font-semibold text-foreground">{r.applicant}</td>
                  <td className="px-4 py-3">
                    <span className="inline-block bg-muted px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">{r.type}</span>
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-foreground">{r.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div> */}

      {/* Sector engagement table */}
      <div className="mt-6 flat-card overflow-hidden">
        <div className="flex items-center justify-between border-b border-border bg-emerald-deep px-5 py-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-primary-foreground">
            Sector Engagement · This Quarter
          </h3>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-primary-foreground/80">
            Updated weekly
          </span>
        </div>
        <table className="w-full text-sm">
          <thead className="border-b border-border bg-muted/50 text-[10px] uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-4 py-2 text-left">Sector</th>
              <th className="px-4 py-2 text-right">Live Pitches</th>
              <th className="px-4 py-2 text-right">Investor</th>
              <th className="px-4 py-2 text-right">Queries</th>
              <th className="px-4 py-2 text-right">Interests Accepted</th>
              <th className="px-4 py-2 text-right">Conversion</th>
            </tr>
          </thead>
          <tbody>
            {sectorEngagement.map((r) => (
              <tr key={r.sector} className="border-b border-border last:border-0">
                <td className="px-4 py-3 font-semibold text-foreground">{r.sector}</td>
                <td className="px-4 py-3 text-right tabular-nums">{r.pitches}</td>
                <td className="px-4 py-3 text-right tabular-nums">{r.views?.toLocaleString()}</td>
                <td className="px-4 py-3 text-right tabular-nums">{r.queries}</td>
                <td className="px-4 py-3 text-right tabular-nums font-bold text-success">{r.accepted}</td>
                <td className="px-4 py-3 text-right font-semibold text-primary">{r.conv}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}