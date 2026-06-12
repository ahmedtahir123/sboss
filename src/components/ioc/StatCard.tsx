import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: "up" | "down" | "neutral";
  accent?: boolean;
}

export function StatCard({ label, value, delta, deltaTone = "up", accent }: StatCardProps) {
  return (
    <div className={cn("flat-card p-5", accent && "border-t-2 border-t-primary")}>
      <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">{label}</div>
      <div className="stat-number mt-2">{value}</div>
      {delta && (
        <div
          className={cn(
            "mt-2 text-[11px] font-semibold",
            deltaTone === "up" && "text-success",
            deltaTone === "down" && "text-destructive",
            deltaTone === "neutral" && "text-muted-foreground",
          )}
        >
          {delta}
        </div>
      )}
    </div>
  );
}
