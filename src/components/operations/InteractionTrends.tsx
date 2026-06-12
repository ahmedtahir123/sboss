import { useEffect, useState } from "react";
import { Area, AreaChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ChartCard } from "@/components/ioc/ChartCard";
import { operationsApi } from "@/lib/api-client";

interface InteractionTrendPoint {
  week: string;
  [category: string]: string | number;
}

const getCategoryColor = (category: string): string => {
  const palette = [152, 43, 200, 0, 280, 330, 80, 110, 45, 170];
  const hash = Array.from(category).reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const hue = palette[hash % palette.length];
  return `hsl(${hue} 65% 55%)`;
};

// Category keys may contain spaces / "&" / "/" (e.g. "Health & Sanitation"),
// which are invalid in SVG element ids and url(#...) references. Slugify so the
// gradient fills resolve instead of falling back to a flat grey.
const getCategoryId = (category: string): string => category.replace(/[^a-zA-Z0-9]+/g, "-");

export function InteractionTrends() {
  const [data, setData] = useState<InteractionTrendPoint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    operationsApi.getInteractionTrends().then((response) => {
      if (!mounted) return;
      if (response.success && response.data) {
        setData(response.data);
      }
      setLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const categoryKeys = data.length > 0 ? Object.keys(data[0]).filter((key) => key !== "week") : [];

  return (
    <ChartCard title="Traffic Interest Trends" subtitle="Filter interactions · last 12 weeks">
      <div className="h-80">
        {loading ? (
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">Loading interaction trends...</div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 8, right: 16, bottom: 0, left: 0 }}>
              <defs>
                {categoryKeys.map((key) => {
                  const color = getCategoryColor(key);
                  return (
                    <linearGradient key={key} id={`grad-${getCategoryId(key)}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={color} stopOpacity={0.55} />
                      <stop offset="100%" stopColor={color} stopOpacity={0.05} />
                    </linearGradient>
                  );
                })}
              </defs>
              <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="week" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} stroke="hsl(var(--border))" />
              <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} stroke="hsl(var(--border))" />
              <Tooltip
                contentStyle={{
                  background: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
              <Legend wrapperStyle={{ fontSize: 11 }} iconType="circle" />
              {categoryKeys.map((key) => (
                <Area
                  key={key}
                  type="monotone"
                  dataKey={key}
                  stackId="1"
                  stroke={getCategoryColor(key)}
                  strokeWidth={1.6}
                  fill={`url(#grad-${getCategoryId(key)})`}
                />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </ChartCard>
  );
}
