import { ESTABLISHMENT_CATEGORIES, useEstablishments } from "@/hooks/useEstablishments";
import {
  Home, Heart, BedDouble, Stethoscope, School, GraduationCap, Library, Landmark, Shield, Mail, Lock,
  Store, Warehouse, Wrench, Hammer, Factory, Banknote, MoonStar, BookOpen, Hotel, Tent, Users,
  Briefcase, MoreHorizontal, type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  Home, Heart, BedDouble, Stethoscope, School, GraduationCap, Library, Landmark, Shield, Mail, Lock,
  Store, Warehouse, Wrench, Hammer, Factory, Banknote, MoonStar, BookOpen, Hotel, Tent, Users,
  Briefcase, MoreHorizontal,
};

function formatNumber(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return n.toLocaleString();
}

export function EstablishmentGrid() {
  const { totalsByCategory, loading } = useEstablishments();

  return (
    <div>
      <div className="flex items-baseline justify-between mb-3">
        <p className="text-xs uppercase tracking-wider text-primary font-semibold">
          Sector Intelligence — 24 Categories
        </p>
        <p className="text-[10px] text-muted-foreground">
          Source: Geo-Economic Observatory · Census 2023
        </p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {ESTABLISHMENT_CATEGORIES.map((cat) => {
          const Icon = ICONS[cat.icon] ?? MoreHorizontal;
          const value = totalsByCategory[cat.name] ?? 0;
          return (
            <div
              key={cat.name}
              className="group relative overflow-hidden rounded-xl p-4 min-h-[120px] flex flex-col justify-between text-white border border-white/10 shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg hover:ring-1 hover:ring-accent/50"
              style={{
                background:
                  "linear-gradient(135deg, #10B981 0%, #059669 55%, #047857 100%)",
              }}
            >
              <span className="pointer-events-none absolute -top-8 -right-8 h-24 w-24 rounded-full bg-accent/20 blur-2xl" />
              <div className="relative flex items-start justify-between gap-2">
                <h3 className="text-sm font-semibold text-white leading-tight line-clamp-2 flex-1">
                  {cat.name}
                </h3>
                <span className="shrink-0 inline-flex items-center justify-center h-7 w-7 rounded-md bg-white/15 ring-1 ring-accent/30">
                  <Icon className="h-3.5 w-3.5 text-accent" strokeWidth={2} />
                </span>
              </div>
              <p className="relative text-3xl font-bold text-white leading-none tracking-tight">
                {loading ? "—" : formatNumber(value)}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
