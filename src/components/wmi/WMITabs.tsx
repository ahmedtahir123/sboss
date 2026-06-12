import { cn } from "@/lib/utils";

export type WMITabId = "summary" | "assets" | "ops";

const TABS: { id: WMITabId; label: string; sub: string }[] = [
  { id: "summary", label: "Executive Summary", sub: "Macro Overview" },
  { id: "assets", label: "Asset Directory", sub: "Marketplace Registry" },
  { id: "ops", label: "CLICK Operations Hub", sub: "Lifecycle Funnel" },
];

export function WMITabs({ active, onChange }: { active: WMITabId; onChange: (id: WMITabId) => void }) {
  return (
    <nav className="border-b border-border bg-card rounded-t-xl">
      <div className="flex flex-wrap gap-0 px-4">
        {TABS.map((tab) => {
          const isActive = tab.id === active;
          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className={cn(
                "relative px-5 py-4 text-left transition-colors",
                isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              <div className="text-sm font-bold uppercase tracking-wide">{tab.label}</div>
              <div className="text-[11px] text-muted-foreground">{tab.sub}</div>
              {isActive && <span className="absolute inset-x-0 -bottom-px h-1 bg-primary" />}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
