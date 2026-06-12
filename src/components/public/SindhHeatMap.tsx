import { useEffect, useMemo, useState } from "react";
import { GlassCard } from "@/components/GlassCard";
import { useEstablishments } from "@/hooks/useEstablishments";
import {
  GEO_URL,
  PAKISTAN_URL,
  WORLD_URL,
  WORLD_BOUNDS,
  MAP_VIEWBOX,
  buildHeatFeatures,
  buildMergedGroupPath,
  createProjectorFromBounds,
  createQuantileBreaks,
  featuresToPath,
  type GeoCollection,
} from "./sindhMapUtils";
// removed Select + FileBadge imports — license type overlay is gone

// Multi-shaded green ramp — light lime → very dark forest
const RAMP = [
  "#D9F99D",
  "#A7F3A0",
  "#6EE7A0",
  "#34D399",
  "#10B981",
  "#047857",
  "#064E3B",
];

const WORLD_FILL = "#2A2F37";
const WORLD_STROKE = "#11161D";
const PAKISTAN_FILL = "#161B22";
const PAKISTAN_STROKE = "rgba(255,255,255,0.35)";
const SINDH_BORDER = "rgba(255,255,255,0.7)";
const EMPTY_SINDH = "#94A3B8";

// Approx neighbor labels (lon, lat) — kept faint, positioned at the slim halo
// surrounding Sindh so they orient the viewer without competing with the data.
const PROVINCE_LABELS: { name: string; lon: number; lat: number }[] = [
  { name: "Punjab", lon: 71.2, lat: 28.8 },
  { name: "Balochistan", lon: 66.0, lat: 27.4 },
  { name: "India", lon: 72.0, lat: 24.2 },
  { name: "Arabian Sea", lon: 66.4, lat: 23.6 },
];

// Sindh district labels (lon, lat) — rendered over the choropleth.
// Centroids derived from the geojson; Karachi sub-districts share a centroid
// in source data, so we fan them out manually with offsets.
const SINDH_CITY_LABELS: {
  name: string;
  lon: number;
  lat: number;
  anchor?: "start" | "middle" | "end";
  dx?: number;
  dy?: number;
  major?: boolean;
}[] = [
  // Karachi metro — single label for the whole city cluster
  { name: "Karachi", lon: 67.20, lat: 25.05, anchor: "middle", dy: 4, major: true },

  // Rest of Sindh — true centroids
  { name: "Hyderabad", lon: 68.51, lat: 25.34, anchor: "middle", dx: 0, dy: 4, major: true },
  { name: "Sukkur", lon: 69.17, lat: 27.47, anchor: "middle", dx: 0, dy: 4, major: true },
  { name: "Khairpur", lon: 69.09, lat: 26.78 },
  { name: "Larkana", lon: 68.21, lat: 27.56 },
  { name: "Kambar Shahdadkot", lon: 67.89, lat: 27.54, anchor: "end", dx: -6, dy: 0 },
  { name: "Shikarpur", lon: 68.65, lat: 27.89 },
  { name: "Jacobabad", lon: 68.55, lat: 28.15 },
  { name: "Kashmore", lon: 69.33, lat: 28.24 },
  { name: "Ghotki", lon: 69.64, lat: 27.79 },
  { name: "Naushahro Feroze", lon: 68.16, lat: 26.81, anchor: "end", dx: -6, dy: 0 },
  { name: "Shaheed Benazirabad", lon: 68.37, lat: 26.31, anchor: "middle", dy: -8 },
  { name: "Sanghar", lon: 69.29, lat: 25.91 },
  { name: "Matiari", lon: 68.41, lat: 25.84, anchor: "end", dx: -6 },
  { name: "Tando Allahyar", lon: 68.80, lat: 25.42, anchor: "start", dx: 6 },
  { name: "Tando M. Khan", lon: 68.48, lat: 24.91, anchor: "start", dx: 6 },
  { name: "Mirpurkhas", lon: 69.18, lat: 25.23 },
  { name: "Umerkot", lon: 69.78, lat: 25.35 },
  { name: "Tharparkar", lon: 70.19, lat: 24.76 },
  { name: "Badin", lon: 68.86, lat: 24.68 },
  { name: "Thatta", lon: 67.94, lat: 24.44 },
  { name: "Jamshoro", lon: 67.83, lat: 25.67, anchor: "end", dx: -6 },
  { name: "Dadu", lon: 67.55, lat: 26.80, anchor: "end", dx: -6 },
];

function getRangeLabel(index: number, thresholds: number[]) {
  const lower = index === 0 ? 0 : (thresholds[index - 1] ?? 0) + 1;
  const upper = thresholds[index];
  return upper === undefined
    ? `${lower.toLocaleString()}+`
    : `${lower.toLocaleString()}–${upper.toLocaleString()}`;
}

export function SindhHeatMap() {
  const {
    districts,
    filters,
    licenseType,
    licenseByDistrict,
    licenseYoYByType,
    provinceLicenseTotal,
  } = useEstablishments();
  const [sindhGeo, setSindhGeo] = useState<GeoCollection | null>(null);
  const [pakistanGeo, setPakistanGeo] = useState<GeoCollection | null>(null);
  const [worldGeo, setWorldGeo] = useState<GeoCollection | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch(GEO_URL).then((r) => r.json()),
      fetch(PAKISTAN_URL).then((r) => r.json()).catch(() => null),
      fetch(WORLD_URL).then((r) => r.json()).catch(() => null),
    ]).then(([sindh, pak, world]) => {
      if (!active) return;
      setSindhGeo(sindh);
      setPakistanGeo(pak);
      setWorldGeo(world);
    });
    return () => {
      active = false;
    };
  }, []);

  const project = useMemo(() => createProjectorFromBounds(WORLD_BOUNDS), []);

  const districtMeta = useMemo(
    () => Object.fromEntries(districts.map((d) => [d.district, d])),
    [districts],
  );

  // license data + province total now sourced from context

  const growthByDistrict = useMemo(() => {
    const m: Record<string, number> = {};
    for (const d of districts) m[d.district] = d.yoy_growth;
    return m;
  }, [districts]);

  const features = useMemo(
    () => buildHeatFeatures(sindhGeo, licenseByDistrict, growthByDistrict, project),
    [sindhGeo, licenseByDistrict, growthByDistrict, project],
  );


  // World layer: filter Pakistan out so it isn't double-painted.
  const worldPath = useMemo(() => {
    if (!worldGeo?.features) return "";
    const filtered: GeoCollection = {
      features: worldGeo.features.filter(
        (f) => f.properties?.iso !== "PAK" && f.properties?.name !== "Pakistan",
      ),
    };
    return featuresToPath(filtered, project);
  }, [worldGeo, project]);

  const pakistanPath = useMemo(
    () => featuresToPath(pakistanGeo, project),
    [pakistanGeo, project],
  );

  const densityValues = useMemo(
    () => features.map((f) => f.density).filter((v) => v > 0),
    [features],
  );
  const thresholds = useMemo(
    () => createQuantileBreaks(densityValues, RAMP.length),
    [densityValues],
  );

  // Karachi metro aggregation — used for the synthetic "Karachi" hover key
  // so the focus card and tooltip both speak about the city as one unit.
  const KARACHI_DISTRICTS = useMemo(
    () =>
      new Set([
        "Karachi West",
        "Karachi Central",
        "Karachi East",
        "Karachi South",
        "Korangi",
        "Malir",
        "Kemari",
      ]),
    [],
  );

  const topDistricts = useMemo(() => {
    // Aggregate Karachi sub-districts into a single "Karachi" row so the
    // leaderboard speaks about the metro as one entity (matches the map).
    let karachiTotal = 0;
    const karachiGrowths: number[] = [];
    const others: { district: string; density: number; growth: number }[] = [];

    for (const [district, count] of Object.entries(licenseByDistrict)) {
      if (KARACHI_DISTRICTS.has(district)) {
        karachiTotal += count;
        const g = districtMeta[district]?.yoy_growth;
        if (typeof g === "number") karachiGrowths.push(g);
      } else {
        others.push({
          district,
          density: count,
          growth: districtMeta[district]?.yoy_growth ?? 0,
        });
      }
    }

    const rows = [...others];
    if (karachiTotal > 0) {
      rows.push({
        district: "Karachi",
        density: karachiTotal,
        growth: karachiGrowths.length
          ? karachiGrowths.reduce((a, b) => a + b, 0) / karachiGrowths.length
          : 0,
      });
    }

    return rows.sort((a, b) => b.density - a.density).slice(0, 5);
  }, [licenseByDistrict, districtMeta, KARACHI_DISTRICTS]);

  const karachiAggregate = useMemo(() => {
    const subs = Array.from(KARACHI_DISTRICTS);
    const density = subs.reduce((s, d) => s + (licenseByDistrict[d] ?? 0), 0);
    const growths = subs
      .map((d) => districtMeta[d]?.yoy_growth)
      .filter((g): g is number => typeof g === "number");
    const growth = growths.length ? growths.reduce((a, b) => a + b, 0) / growths.length : 0;
    return { density, growth };
  }, [KARACHI_DISTRICTS, licenseByDistrict, districtMeta]);

  const karachiMergedPath = useMemo(
    () => buildMergedGroupPath(sindhGeo, KARACHI_DISTRICTS, project),
    [sindhGeo, KARACHI_DISTRICTS, project],
  );

  // Sindh-wide aggregate — shown in the District Focus card whenever nothing
  // is hovered, so users always see the province total + average trend.
  const sindhAggregate = useMemo(() => {
    const growths = districts
      .map((d) => d.yoy_growth)
      .filter((g): g is number => typeof g === "number");
    const growth = growths.length
      ? growths.reduce((a, b) => a + b, 0) / growths.length
      : 0;
    return { density: provinceLicenseTotal, growth };
  }, [districts, provinceLicenseTotal]);

  const active = hovered
    ? hovered === "Karachi"
      ? { district: "Karachi", density: karachiAggregate.density, growth: karachiAggregate.growth, isProvince: false }
      : {
          district: hovered,
          density: licenseByDistrict[hovered] ?? 0,
          growth: districtMeta[hovered]?.yoy_growth ?? 0,
          isProvince: false,
        }
    : { district: "Sindh", density: sindhAggregate.density, growth: sindhAggregate.growth, isProvince: true };

  const getFill = (density: number) => {
    if (density <= 0) return EMPTY_SINDH;
    const i = thresholds.findIndex((t) => density <= t);
    return i === -1 ? RAMP[RAMP.length - 1] : RAMP[i];
  };

  const isHighlighted = (d: string) => {
    if (filters.district !== "all") return d === filters.district;
    if (filters.division !== "all") return districtMeta[d]?.division === filters.division;
    return true;
  };
  const isDimmed = (d: string) => {
    if (filters.district !== "all") return d !== filters.district;
    if (filters.division !== "all") return districtMeta[d]?.division !== filters.division;
    return false;
  };

  return (
    <GlassCard className="space-y-5 overflow-hidden">
      <div className="flex flex-col gap-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          Sindh Approved Licenses — Geographic Distribution
        </p>
        <p className="text-sm text-muted-foreground">
          District-level approved-licence density across Sindh ·{" "}
          <span className="font-semibold text-foreground">{provinceLicenseTotal.toLocaleString()}</span>{" "}
          licenses in current view ({licenseType}).
        </p>
      </div>

      <div
        id="sindh-heatmap"
        className="relative overflow-hidden rounded-xl border border-white/10 shadow-2xl"
        style={{ background: "radial-gradient(ellipse at 50% 40%, #0B1220 0%, #000000 75%)" }}
      >
        <svg
          viewBox={`0 0 ${MAP_VIEWBOX.width} ${MAP_VIEWBOX.height}`}
          className="block w-full h-auto"
          role="img"
          aria-label="Approved licenses across Sindh districts on a regional map"
        >
          <defs>
            <radialGradient id="sindh-glow" cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.18" />
              <stop offset="60%" stopColor="#10B981" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
            </radialGradient>
            <filter id="sindh-shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur in="SourceAlpha" stdDeviation="6" />
              <feOffset dx="0" dy="3" result="offset" />
              <feComponentTransfer><feFuncA type="linear" slope="0.45" /></feComponentTransfer>
              <feMerge>
                <feMergeNode />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Ambient glow centered on Sindh */}
          <rect
            x={0}
            y={0}
            width={MAP_VIEWBOX.width}
            height={MAP_VIEWBOX.height}
            fill="url(#sindh-glow)"
          />

          {/* World basemap */}
          {worldPath && (
            <g>
              <path
                d={worldPath}
                fill={WORLD_FILL}
                stroke={WORLD_STROKE}
                strokeWidth={0.5}
              />
            </g>
          )}

          {/* Pakistan silhouette */}
          {pakistanPath && (
            <g>
              <path
                d={pakistanPath}
                fill={PAKISTAN_FILL}
                stroke={PAKISTAN_STROKE}
                strokeWidth={1}
              />
            </g>
          )}

          {/* Neighbor / orientation labels */}
          <g style={{ pointerEvents: "none" }}>
            {PROVINCE_LABELS.map((label) => {
              const [x, y] = project([label.lon, label.lat]);
              const isWater = label.name === "Arabian Sea";
              return (
                <text
                  key={label.name}
                  x={x}
                  y={y}
                  textAnchor="middle"
                  fontSize={isWater ? 13 : 15}
                  fontWeight={600}
                  fill={isWater ? "rgba(125,211,252,0.35)" : "rgba(255,255,255,0.22)"}
                  fontStyle={isWater ? "italic" : "normal"}
                  style={{ letterSpacing: "0.14em", textTransform: "uppercase" }}
                >
                  {label.name}
                </text>
              );
            })}
          </g>

          {/* Sindh choropleth on top */}
          <g filter="url(#sindh-shadow)">
            {(() => {
              const karachiFeatures = features.filter((f) => KARACHI_DISTRICTS.has(f.district));
              const otherFeatures = features.filter((f) => !KARACHI_DISTRICTS.has(f.district));
              const karachiTotal = karachiAggregate.density;
              const karachiGrowth = karachiAggregate.growth;
              const karachiHovered = hovered === "Karachi";
              const karachiHi =
                filters.district === "all"
                  ? filters.division === "all" ||
                    karachiFeatures.some(
                      (f) => districtMeta[f.district]?.division === filters.division,
                    )
                  : KARACHI_DISTRICTS.has(filters.district);
              const karachiDim =
                filters.district !== "all" && !KARACHI_DISTRICTS.has(filters.district);
              const karachiPath = karachiMergedPath;

              return (
                <>
                  {/* Non-Karachi districts — normal per-district choropleth */}
                  {otherFeatures.map((f) => {
                    const dim = isDimmed(f.district);
                    const hi = isHighlighted(f.district);
                    const isHover = hovered === f.district;
                    return (
                      <path
                        key={f.district}
                        d={f.path}
                        fill={getFill(f.density)}
                        fillOpacity={dim ? 0.3 : isHover ? 1 : 0.96}
                        stroke={isHover || hi ? "#ffffff" : SINDH_BORDER}
                        strokeWidth={isHover ? 1.8 : hi ? 1.4 : 0.8}
                        onMouseEnter={() => setHovered(f.district)}
                        onMouseLeave={() => setHovered(null)}
                        style={{ cursor: "pointer", transition: "fill-opacity 200ms, stroke-width 150ms" }}
                      >
                        <title>{`${f.district}\n${licenseType}: ${f.density.toLocaleString()} approved\nTrend: +${f.growth}% YoY`}</title>
                      </path>
                    );
                  })}

                  {/* Karachi metro — render only the true merged outer boundary path.
                      No wedge paths are drawn, so there are no internal separators left. */}
                  {karachiPath && (
                    <path
                      d={karachiPath}
                      fill={getFill(karachiTotal)}
                      fillOpacity={karachiDim ? 0.3 : karachiHovered ? 1 : 0.96}
                      stroke={karachiHovered || karachiHi ? "#ffffff" : SINDH_BORDER}
                      strokeWidth={karachiHovered ? 1.8 : karachiHi ? 1.2 : 0.8}
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      shapeRendering="geometricPrecision"
                      onMouseEnter={() => setHovered("Karachi")}
                      onMouseLeave={() => setHovered(null)}
                      style={{ cursor: "pointer", transition: "fill-opacity 200ms, stroke-width 150ms" }}
                    >
                      <title>{`Karachi\n${licenseType}: ${karachiTotal.toLocaleString()} approved\nTrend: +${karachiGrowth.toFixed(1)}% YoY`}</title>
                    </path>
                  )}
                </>
              );
            })()}
          </g>

          {/* Sindh city labels */}
          <g style={{ pointerEvents: "none" }}>
            {SINDH_CITY_LABELS.map((city) => {
              const [x, y] = project([city.lon, city.lat]);
              const dx = city.dx ?? 6;
              const dy = city.dy ?? 4;
              const anchor = city.anchor ?? "start";
              const isMajor = city.major;
              return (
                <g key={city.name}>
                  {isMajor && (
                    <circle cx={x} cy={y} r={6} fill="#ffffff" opacity={0.18} />
                  )}
                  <circle
                    cx={x}
                    cy={y}
                    r={isMajor ? 3.2 : 2.2}
                    fill="#ffffff"
                    stroke="rgba(0,0,0,0.6)"
                    strokeWidth={0.8}
                  />
                  <text
                    x={x + dx}
                    y={y + dy}
                    textAnchor={anchor}
                    fontSize={isMajor ? 13 : 11}
                    fontWeight={isMajor ? 700 : 600}
                    fill="#ffffff"
                    stroke="rgba(0,0,0,0.9)"
                    strokeWidth={3}
                    paintOrder="stroke"
                    style={{ letterSpacing: "0.02em" }}
                  >
                    {city.name}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>

        {/* License Type filter removed per spec — type controlled globally */}
        {/* District focus — top left. Defaults to Sindh-wide totals when nothing is hovered. */}
        <div className="pointer-events-none absolute left-3 top-3 w-[220px] rounded-lg border border-white/15 bg-black/60 p-3 shadow-xl backdrop-blur-md">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-accent">
            {active.isProvince ? "Sindh Total" : "District Focus"}
          </p>
          <div className="space-y-1">
            <p className="text-sm font-semibold text-white">
              {active.isProvince ? "Total Licenses in Sindh" : active.district}
            </p>
            <p className="text-[11px] text-white/70">
              Approved Licenses{" "}
              <span className="font-semibold text-white">
                {active.density.toLocaleString()}
              </span>
            </p>
            <p className="text-[11px] text-white/70">
              Trend{" "}
              <span className="font-semibold text-emerald-300">
                +{(licenseYoYByType[licenseType] ?? active.growth).toFixed(1)}% YoY
              </span>
            </p>
            <p className="text-[10px] uppercase tracking-wider text-white/45">
              {licenseType}
            </p>
          </div>
        </div>

        {/* Density bands — top right */}
        <div className="pointer-events-none absolute right-3 top-3 w-[200px] rounded-lg border border-white/15 bg-black/60 p-3 shadow-xl backdrop-blur-md">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-accent">
            Approved Licenses
          </p>
          <div className="grid grid-cols-1 gap-1.5">
            {RAMP.map((color, index) => (
              <div
                key={`${color}-${index}`}
                className="flex items-center gap-2 text-[11px] text-white/80"
              >
                <span
                  className="h-3 w-3 rounded-sm border border-white/20"
                  style={{ backgroundColor: color }}
                />
                <span className="tabular-nums">{getRangeLabel(index, thresholds)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top districts — bottom right */}
        <div className="pointer-events-none absolute bottom-3 right-3 w-[240px] rounded-lg border border-white/15 bg-black/60 p-3 shadow-xl backdrop-blur-md">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-accent">
            District Leaderboard · {licenseType}
          </p>
          <div className="space-y-1.5">
            {topDistricts.map((d, i) => (
              <div
                key={d.district}
                className="flex items-center justify-between gap-2 text-[11px]"
              >
                <div className="flex min-w-0 items-center gap-1.5">
                  <span className="w-3 font-bold text-accent">{i + 1}.</span>
                  <span className="truncate text-white">{d.district}</span>
                </div>
                <span className="shrink-0 tabular-nums text-white/80">
                  {d.density.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
