import { useMemo } from "react";
import { Treemap, ResponsiveContainer } from "recharts";
import { GlassCard } from "@/components/GlassCard";
import { useEstablishments } from "@/hooks/useEstablishments";

const GOLD = "#D4AF37";

const FILLS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-6))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
];

interface TreemapNodeProps {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  name?: string;
  size?: number;
  fill?: string;
  yoy?: number;
}

function TreemapNode(props: TreemapNodeProps) {
  const { x = 0, y = 0, width = 0, height = 0, name, size, fill, yoy } = props;
  if (width < 2 || height < 2) return null;
  const showLabels = width > 70 && height > 44;
  const showValue = width > 60 && height > 30;
  const fontFamily = "inherit";
  return (
    <g style={{ fontFamily }}>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        style={{ fill, stroke: "hsl(var(--background))", strokeWidth: 3 }}
      />
      {showLabels && (
        <>
          <text
            x={x + 12}
            y={y + 26}
            fill="#ffffff"
            fontSize={14}
            fontWeight={700}
            fontFamily={fontFamily}
            style={{ paintOrder: "stroke", stroke: "rgba(0,0,0,0.35)", strokeWidth: 3, strokeLinejoin: "round", letterSpacing: "-0.01em" }}
          >
            {name}
          </text>
          <text
            x={x + 12}
            y={y + 46}
            fill="#ffffff"
            fontSize={12}
            fontWeight={500}
            fontFamily={fontFamily}
            style={{ paintOrder: "stroke", stroke: "rgba(0,0,0,0.3)", strokeWidth: 2.5, strokeLinejoin: "round", fontVariantNumeric: "tabular-nums" }}
          >
            {size?.toLocaleString()} licenses
          </text>
          {height > 64 && yoy !== undefined && (
            <text
              x={x + 12}
              y={y + 64}
              fill="#86efac"
              fontSize={11}
              fontWeight={600}
              fontFamily={fontFamily}
              style={{ paintOrder: "stroke", stroke: "rgba(0,0,0,0.35)", strokeWidth: 2.5, strokeLinejoin: "round", fontVariantNumeric: "tabular-nums" }}
            >
              +{yoy.toFixed(1)}% YoY
            </text>
          )}
        </>
      )}
      {!showLabels && showValue && (
        <text
          x={x + 6}
          y={y + 16}
          fill="#ffffff"
          fontSize={12}
          fontWeight={600}
          fontFamily={fontFamily}
          style={{ paintOrder: "stroke", stroke: "rgba(0,0,0,0.35)", strokeWidth: 2.5, strokeLinejoin: "round" }}
        >
          {name}
        </text>
      )}
    </g>
  );
}

export function LicenseTreeMap() {
  const { licenseTotalsByType, licenseYoYByType, filters } = useEstablishments();

  const data = useMemo(() => {
    return Object.entries(licenseTotalsByType)
      .map(([name, value], i) => ({
        name,
        size: value,
        yoy: licenseYoYByType[name] ?? 0,
        fill: FILLS[i % FILLS.length],
      }))
      .sort((a, b) => b.size - a.size);
  }, [licenseTotalsByType, licenseYoYByType]);

  const total = data.reduce((s, i) => s + i.size, 0);
  const leader = data[0];

  const scopeLabel =
    filters.district !== "all"
      ? filters.district
      : filters.division !== "all"
      ? `${filters.division} Division`
      : "Sindh Province";

  return (
    <GlassCard className="bg-card border-l-4 border-l-accent h-full flex flex-col">
      <div className="flex items-center justify-between mb-1">
        <p className="text-xs uppercase tracking-wider font-semibold" style={{ color: GOLD }}>
          License Distribution
        </p>
        <span className="text-[10px] text-muted-foreground">{scopeLabel}</span>
      </div>
      <p className="text-xs text-muted-foreground italic mb-3">
        {leader && total > 0
          ? `"${leader.name} leads licensing in ${scopeLabel} (${Math.round((leader.size / total) * 100)}% of total)."`
          : `"No licensing activity recorded for ${scopeLabel}."`}
      </p>

      {total === 0 ? (
        <div className="flex-1 rounded-lg border border-dashed border-border flex items-center justify-center text-xs text-muted-foreground">
          Adjust filters to view license distribution.
        </div>
      ) : (
        <div className="flex-1 min-h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <Treemap
              data={data}
              dataKey="size"
              stroke="hsl(var(--background))"
              content={<TreemapNode />}
            />
          </ResponsiveContainer>
        </div>
      )}
    </GlassCard>
  );
}
