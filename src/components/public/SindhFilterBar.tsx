import { useMemo } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Filter } from "lucide-react";
import { useEstablishments } from "@/hooks/useEstablishments";

export function SindhFilterBar() {
  const { filterOptions, filters, setFilters, licenseType, setLicenseType } = useEstablishments();

  const divisions = filterOptions.divisions;

  const districtsForDivision = useMemo(() => {
    const list =
      filters.division === "all"
        ? filterOptions.districts
        : filterOptions.districts.filter((d) => d.division === filters.division);
    return Array.from(new Set(list.map((d) => d.district))).sort();
  }, [filterOptions.districts, filters.division]);

  const licenseTypes = filterOptions.licenseTypes;

  return (
    <div className="sticky top-0 z-30 -mx-4 md:-mx-6 px-4 md:px-6 py-3 backdrop-blur-xl bg-card/80 border-b border-primary/15 shadow-sm">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 mr-2">
          <Filter className="h-4 w-4 text-primary" />
          <p className="text-xs uppercase tracking-wider text-primary font-semibold">Filter</p>
        </div>

        <Select
          value={filters.division}
          onValueChange={(v) => setFilters({ division: v, district: "all", city: "all" })}
        >
          <SelectTrigger className="w-[180px] glass-card border-primary/20 text-foreground">
            <SelectValue placeholder="Division" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Divisions</SelectItem>
            {divisions.map((d) => (
              <SelectItem key={d} value={d}>
                {d}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={filters.district}
          onValueChange={(v) => setFilters({ ...filters, district: v, city: "all" })}
        >
          <SelectTrigger className="w-[200px] glass-card border-primary/20 text-foreground">
            <SelectValue placeholder="District" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Districts</SelectItem>
            {districtsForDivision.map((d) => (
              <SelectItem key={d} value={d}>
                {d}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={licenseType} onValueChange={(v) => setLicenseType(v as typeof licenseType)}>
          <SelectTrigger className="w-[200px] glass-card border-primary/20 text-foreground">
            <SelectValue placeholder="License Type" />
          </SelectTrigger>
          <SelectContent>
            {licenseTypes.map((t) => (
              <SelectItem key={t} value={t}>
                {t}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {(filters.division !== "all" || filters.district !== "all" || licenseType !== "All Types") && (
          <button
            onClick={() => { setFilters({ division: "all", district: "all", city: "all" }); setLicenseType("All Types"); }}
            className="text-xs text-muted-foreground hover:text-primary underline-offset-2 hover:underline ml-auto"
          >
            Reset
          </button>
        )}
      </div>
    </div>
  );
}
