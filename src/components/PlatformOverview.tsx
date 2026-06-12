import { GlassCard } from "@/components/GlassCard";

interface PlatformOverviewProps {
  narrative: string;
}

export function PlatformOverview({ narrative }: PlatformOverviewProps) {
  return (
    <GlassCard className="border-l-4 border-l-primary bg-card">
      <p className="text-xs text-primary uppercase tracking-wider font-semibold mb-1">Platform Overview</p>
      <p className="text-sm text-muted-foreground leading-relaxed">{narrative}</p>
    </GlassCard>
  );
}
