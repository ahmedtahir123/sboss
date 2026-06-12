import { useEffect, useState } from "react";
import { ChartCard } from "@/components/ioc/ChartCard";
import { operationsApi } from "@/lib/api-client";


interface Group {
  title: string;
  rows: { label: string; pct: number }[];
}

export function UserMix() {
  const [data, setData] = useState<Group[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    operationsApi.getUserMix().then((response) => {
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
    <ChartCard title="User Mix" subtitle="Today's audience composition">
      <div className="space-y-4 max-h-[18rem] overflow-y-auto pr-1">
        {data.map((g) => (
          <div key={g.title}>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground mb-1.5">{g.title}</p>
            <div className="space-y-1.5">
              {g.rows.map((r) => (
                <div key={r.label}>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-medium text-foreground">{r.label}</span>
                    <span className="tabular-nums text-muted-foreground">{r.pct}%</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${r.pct}%`,
                        background: "linear-gradient(90deg, hsl(var(--primary)), hsl(var(--accent)))",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </ChartCard>
  );
}
