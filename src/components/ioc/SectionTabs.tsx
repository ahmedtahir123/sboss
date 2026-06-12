import { cn } from "@/lib/utils";

export type SectionId = "oversight" | "funnel";

const TABS: { id: SectionId; label: string; sub: string }[] = [
  { id: "oversight", label: "Executive Oversight", sub: "Ecosystem Pulse" },
  { id: "funnel", label: "Admin Operations", sub: "Workflow & Funnel" },
];

export function SectionTabs({
  active,
  onChange,
}: {
  active: SectionId;
  onChange: (id: SectionId) => void;
}) {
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
