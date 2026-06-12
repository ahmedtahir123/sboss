import { useEffect, useState } from "react";
import { Treemap, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import { StatCard } from "./StatCard";
import { ChartCard } from "./ChartCard";
import { SectionHeader } from "./SectionHeader";
import { iocApi } from "@/lib/api-client";
import type { SectorHeatmapEntry, SectorMatchmakingRow } from "@/lib/mock-data/ioc";

interface TreemapNodeProps {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  name?: string;
  size?: number;
  fill?: string;
}

function TreemapNode(props: TreemapNodeProps) {
  const { x = 0, y = 0, width = 0, height = 0, name, size, fill } = props;
  if (width < 2 || height < 2) return null;
  const showLabels = width > 70 && height > 44;
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} style={{ fill, stroke: "hsl(var(--background))", strokeWidth: 3 }} />
      {showLabels && (
        <>
          <text x={x + 12} y={y + 26} fill="#ffffff" fontSize={15} fontWeight={900} style={{ paintOrder: "stroke", stroke: "rgba(0,0,0,0.35)", strokeWidth: 3, strokeLinejoin: "round" }}>
            {name}
          </text>
          <text x={x + 12} y={y + 46} fill="#ffffff" fontSize={12} fontWeight={700} style={{ paintOrder: "stroke", stroke: "rgba(0,0,0,0.3)", strokeWidth: 2.5, strokeLinejoin: "round" }}>
            {size} startups
          </text>
        </>
      )}
    </g>
  );
}

interface MarketTrendPoint {
  month: string;
  startups: number;
  investors: number;
}

export function ExecutiveOversight() {
  const [metrics, setMetrics] = useState<Array<{ label: string; value: string | number; change: number; status: "up" | "down" | "stable" }>>([]);
  const [trendData, setTrendData] = useState<MarketTrendPoint[]>([]);
  const [sectorData, setSectorData] = useState<SectorHeatmapEntry[]>([]);
  const [matchmakingData, setMatchmakingData] = useState<SectorMatchmakingRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    Promise.all([iocApi.getOversight(), iocApi.getTrends(), iocApi.getSectorActivity()]).then(([metricsRes, trendsRes, sectorRes]) => {
      if (!mounted) return;
      if (metricsRes.success && metricsRes.data) setMetrics(metricsRes.data);
      if (trendsRes.success && trendsRes.data) setTrendData(trendsRes.data);
      if (sectorRes.success && sectorRes.data) {
        setSectorData(sectorRes.data.heatmap);
        setMatchmakingData(sectorRes.data.matchmaking);
      }
      setLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return <div className="rounded-xl border border-border bg-card/80 p-6 text-sm text-muted-foreground">Loading executive oversight...</div>;
  }

  const metricLookup = Object.fromEntries(metrics.map((metric) => [metric.label, metric]));

  return (
    <div>
      <SectionHeader
        eyebrow="Section 01 · Ecosystem Pulse"
        title="Executive Oversight"
        description="High-level snapshot of Karachi's investment ecosystem — matchmaking velocity, growth trajectory, and sectoral concentration."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Live Pitches", accent: true },
          { label: "Registered Startups", accent: false },
          { label: "Registered Investors", accent: false },
          { label: "Interests Accepted", accent: false },
        ].map((item) => {
          const metric = metricLookup[item.label];
          return (
            <StatCard
              key={item.label}
              label={item.label}
              value={metric ? String(metric.value) : "—"}
              delta={metric ? `${metric.change >= 0 ? "↑" : "↓"} ${Math.abs(metric.change)}% ${metric.status}` : "Loading..."}
              accent={item.accent}
            />
          );
        })}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <ChartCard title="User Traffic — Signups" subtitle="Startup vs investor onboarding velocity (last 7 months)" className="lg:col-span-1">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData} margin={{ top: 10, right: 12, bottom: 0, left: -10 }}>
                <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="investors" name="Investor Signups" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="startups" name="Startup Signups" stroke="hsl(var(--gold-dark))" strokeWidth={2.5} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Sector Heatmap" subtitle="Karachi startup activity by vertical" className="lg:col-span-2">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <Treemap data={sectorData} dataKey="size" stroke="hsl(var(--background))" content={<TreemapNode />} />
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>

      <div className="mt-6 flat-card p-5">
        <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
          Matchmaking Activity by Sector (EOI vs. Q&A)
        </h3>
        <p className="mt-1 mb-4 text-xs italic text-muted-foreground">
          "FinTech and AgriTech show the highest cross-over of investor queries and sector interest."
        </p>
        <div className="overflow-hidden rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead className="border-b border-border bg-muted/50 text-[10px] uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left">Category</th>
                <th className="px-4 py-3 text-center">Express Interest (EOI)</th>
                <th className="px-4 py-3 text-center">Q&A Interactions</th>
                <th className="px-4 py-3 text-center">Trend</th>
              </tr>
            </thead>
            <tbody>
              {matchmakingData.map((r) => (
                <tr key={r.category} className="border-b border-border last:border-0">
                  <td className="px-4 py-3 font-semibold text-foreground">{r.category}</td>
                  <td className="px-4 py-3 text-center tabular-nums">{r.eoi}</td>
                  <td className="px-4 py-3 text-center tabular-nums">{r.qa}</td>
                  <td className="px-4 py-3 text-center font-bold text-success">{r.trend}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
