import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { publicApi } from "@/lib/api-client";
import { type LicenseType } from "@/lib/licenseData";
import type { HeroKpiCard, SectorGroup, TrendingDepartment } from "@/lib/mock-data/public";

export type DistrictRow = {
  id: string;
  division: string;
  district: string;
  city: string;
  population: number;
  area_km2: number;
  yoy_growth: number;
};

export type CountRow = {
  district_id: string;
  category: string;
  count: number;
};

export const ESTABLISHMENT_CATEGORIES = [
  // Housing & Shelter
  { name: "Home", group: "Housing", icon: "Home" },
  { name: "Orphan/Old Home", group: "Housing", icon: "Heart" },
  { name: "Hostel", group: "Housing", icon: "BedDouble" },
  // Public Services
  { name: "Hospital", group: "Public", icon: "Stethoscope" },
  { name: "School", group: "Public", icon: "School" },
  { name: "College", group: "Public", icon: "GraduationCap" },
  { name: "University/Campus", group: "Public", icon: "Library" },
  { name: "Govt. Office", group: "Public", icon: "Landmark" },
  { name: "Police Station", group: "Public", icon: "Shield" },
  { name: "Post Office", group: "Public", icon: "Mail" },
  { name: "Jail", group: "Public", icon: "Lock" },
  // Economic & Retail
  { name: "Retail Shop", group: "Economic", icon: "Store" },
  { name: "Wholesale Shop", group: "Economic", icon: "Warehouse" },
  { name: "Service Shop", group: "Economic", icon: "Wrench" },
  { name: "Production Shop", group: "Economic", icon: "Hammer" },
  { name: "Factory", group: "Economic", icon: "Factory" },
  { name: "Bank", group: "Economic", icon: "Banknote" },
  // Community & Cultural
  { name: "Mosque", group: "Community", icon: "MoonStar" },
  { name: "Madrisah", group: "Community", icon: "BookOpen" },
  { name: "Hotel", group: "Community", icon: "Hotel" },
  { name: "Bara", group: "Community", icon: "Tent" },
  { name: "Otaq/Dera", group: "Community", icon: "Users" },
  // General
  { name: "Private Office", group: "General", icon: "Briefcase" },
  { name: "Other", group: "General", icon: "MoreHorizontal" },
] as const;

export type Filters = {
  division: string; // "all" or division name
  district: string; // "all" or district name
  city: string; // "all" or city name
};

export type FilterOptions = {
  divisions: string[];
  districts: { division: string; district: string; city: string }[];
  licenseTypes: string[];
};

type Ctx = {
  loading: boolean;
  districts: DistrictRow[];
  counts: CountRow[];
  filterOptions: FilterOptions;
  filters: Filters;
  setFilters: (f: Filters) => void;
  filteredDistricts: DistrictRow[];
  totalsByCategory: Record<string, number>;
  densityByDistrict: Record<string, number>; // total establishments per district
  // License layer (drives the heatmap + leaderboard + PDF memo). All values
  // now come from the SBOSS API rather than being synthesised on the client.
  licenseType: LicenseType;
  setLicenseType: (t: LicenseType) => void;
  licenseByDistrict: Record<string, number>;
  licenseTotalsByType: Record<string, number>;
  licenseYoYByType: Record<string, number>;
  provinceLicenseTotal: number;
  // Hero KPI cards, computed by the SBOSS API.
  heroKpis: HeroKpiCard[];
  // Trending licensing departments, computed by the SBOSS API.
  trendingDepartments: TrendingDepartment[];
  // Sector Intelligence grouping config, served by the census API.
  sectorGroups: SectorGroup[];
};

const EstablishmentContext = createContext<Ctx | null>(null);

export function EstablishmentProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [districts, setDistricts] = useState<DistrictRow[]>([]);
  const [counts, setCounts] = useState<CountRow[]>([]);
  const [filterOptions, setFilterOptions] = useState<FilterOptions>({
    divisions: [],
    districts: [],
    licenseTypes: [],
  });
  // Category totals for the Sector Intelligence panel come from the census
  // endpoint, scoped server-side by the active filter.
  const [censusTotalsByCategory, setCensusTotalsByCategory] = useState<Record<string, number>>({});
  // License layer + KPI cards come from the SBOSS endpoint.
  const [licenseByDistrict, setLicenseByDistrict] = useState<Record<string, number>>({});
  const [licenseTotalsByType, setLicenseTotalsByType] = useState<Record<string, number>>({});
  const [licenseYoYByType, setLicenseYoYByType] = useState<Record<string, number>>({});
  const [provinceLicenseTotal, setProvinceLicenseTotal] = useState(0);
  const [heroKpis, setHeroKpis] = useState<HeroKpiCard[]>([]);
  const [trendingDepartments, setTrendingDepartments] = useState<TrendingDepartment[]>([]);
  const [sectorGroups, setSectorGroups] = useState<SectorGroup[]>([]);
  const [filters, setFilters] = useState<Filters>({ division: "all", district: "all", city: "all" });
  const [licenseType, setLicenseType] = useState<LicenseType>("All Types");

  // Filter dropdown options — fetched once.
  useEffect(() => {
    let mounted = true;
    (async () => {
      const filtersRes = await publicApi.getFilters();
      if (!mounted) return;
      if (filtersRes.data) setFilterOptions(filtersRes.data);
    })();
    return () => {
      mounted = false;
    };
  }, []);

  // Census (Sector Intelligence) + SBOSS (map / KPIs / trends / licenses) data.
  // The geographic filter is passed to both endpoints; SBOSS additionally
  // receives the active license type. The pair is refetched whenever the filter
  // or the license type changes.
  useEffect(() => {
    let mounted = true;
    setLoading(true);
    const scope = { division: filters.division, district: filters.district, city: filters.city };
    (async () => {
      const [censusRes, sbossRes] = await Promise.all([
        publicApi.getCensusData(scope),
        publicApi.getSbossData({ ...scope, licenseType }),
      ]);
      if (!mounted) return;

      // Sector Intelligence — category totals from census.
      const catMap: Record<string, number> = {};
      for (const cat of ESTABLISHMENT_CATEGORIES) catMap[cat.name] = 0;
      for (const ct of censusRes.data?.categoryTotals ?? []) catMap[ct.category] = ct.count;
      setCensusTotalsByCategory(catMap);
      setSectorGroups(censusRes.data?.sectorGroups ?? []);

      // Map / KPIs / trends / licenses — from sboss.
      const s = sbossRes.data;
      if (s) {
        setDistricts((s.districts ?? []) as DistrictRow[]);
        setCounts((s.establishmentCounts ?? []) as CountRow[]);
        setLicenseByDistrict(
          Object.fromEntries((s.licenseByDistrict ?? []).map((r) => [r.district, r.count])),
        );
        setLicenseTotalsByType(
          Object.fromEntries((s.licenseTotalsByType ?? []).map((r) => [r.type, r.total])),
        );
        setLicenseYoYByType(
          Object.fromEntries((s.licenseYoY ?? []).map((r) => [r.type, r.yoy])),
        );
        setProvinceLicenseTotal(s.provinceLicenseTotal ?? 0);
        setHeroKpis(s.kpis ?? []);
        setTrendingDepartments(s.trendingDepartments ?? []);
      }
      setLoading(false);
    })();
    return () => {
      mounted = false;
    };
  }, [filters, licenseType]);

  const filteredDistricts = useMemo(() => {
    return districts.filter((d) => {
      if (filters.division !== "all" && d.division !== filters.division) return false;
      if (filters.district !== "all" && d.district !== filters.district) return false;
      if (filters.city !== "all" && d.city !== filters.city) return false;
      return true;
    });
  }, [districts, filters]);

  // Sector Intelligence totals come straight from the census endpoint (scoped
  // by the active filter server-side).
  const totalsByCategory = censusTotalsByCategory;

  const densityByDistrict = useMemo(() => {
    const map: Record<string, number> = {};
    const idToName: Record<string, string> = Object.fromEntries(districts.map((d) => [d.id, d.district]));
    for (const c of counts) {
      const name = idToName[c.district_id];
      if (!name) continue;
      map[name] = (map[name] ?? 0) + c.count;
    }
    return map;
  }, [counts, districts]);

  return (
    <EstablishmentContext.Provider
      value={{
        loading,
        districts,
        counts,
        filterOptions,
        filters,
        setFilters,
        filteredDistricts,
        totalsByCategory,
        densityByDistrict,
        licenseType,
        setLicenseType,
        licenseByDistrict,
        licenseTotalsByType,
        licenseYoYByType,
        provinceLicenseTotal,
        heroKpis,
        trendingDepartments,
        sectorGroups,
      }}
    >
      {children}
    </EstablishmentContext.Provider>
  );
}

export function useEstablishments() {
  const ctx = useContext(EstablishmentContext);
  if (!ctx) throw new Error("useEstablishments must be used within EstablishmentProvider");
  return ctx;
}
