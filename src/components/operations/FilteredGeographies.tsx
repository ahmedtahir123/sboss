import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ChartCard } from "@/components/ioc/ChartCard";
import { operationsApi } from "@/lib/api-client";

interface GeographyRecord {
  district: string;
  visitors: number;
  engagement: number;
  percentage: number;
}

export function FilteredGeographies() {
  const [data, setData] = useState<GeographyRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    operationsApi.getGeographies().then((response) => {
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

  return (
    <ChartCard title="Most Filtered Geographies" subtitle="Today · Sindh districts">
      <div className="h-80">
        {loading ? (
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">Loading geography metrics...</div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical" margin={{ top: 4, right: 24, bottom: 0, left: 0 }}>
              <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} stroke="hsl(var(--border))" />
              <YAxis type="category" dataKey="district" width={120} tick={{ fill: "hsl(var(--foreground))", fontSize: 11, fontWeight: 600 }} stroke="hsl(var(--border))" />
              <Tooltip
                cursor={{ fill: "hsl(var(--muted))" }}
                contentStyle={{
                  background: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
              <Bar dataKey="visitors" radius={[0, 6, 6, 0]}>
                {data.map((_, i) => (
                  <Cell key={i} fill={i < 3 ? "hsl(var(--primary))" : "hsl(var(--gold-dark))"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </ChartCard>
  );
}
