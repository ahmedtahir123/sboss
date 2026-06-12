import { GlassCard } from "@/components/GlassCard";
import { useState, useMemo } from "react";
import { useEstablishments } from "@/hooks/useEstablishments";

const baseDistricts = [
  { name: "Karachi South", path: "M 38,58 L 50,52 L 55,58 L 52,68 L 40,70 Z" },
  { name: "Karachi East", path: "M 55,30 L 70,28 L 75,42 L 68,50 L 55,48 Z" },
  { name: "Karachi West", path: "M 20,38 L 38,32 L 42,48 L 38,58 L 22,55 Z" },
  { name: "Karachi Central", path: "M 38,32 L 55,30 L 55,48 L 42,48 Z" },
  { name: "Malir", path: "M 68,50 L 85,45 L 90,60 L 80,70 L 65,65 Z" },
  { name: "Keamari", path: "M 12,55 L 22,55 L 38,58 L 40,70 L 30,75 L 12,68 Z" },
  { name: "Korangi", path: "M 55,48 L 68,50 L 65,65 L 52,68 L 55,58 L 50,52 Z" },
];

function getDensityColor(density: number): string {
  const lightness = 65 - (density / 100) * 45;
  const saturation = 40 + (density / 100) * 55;
  return `hsl(152, ${saturation}%, ${lightness}%)`;
}

function getTooltipCenter(path: string) {
  const coords = path.match(/([\d.]+),([\d.]+)/g);
  if (!coords) return { cx: 50, cy: 50 };
  let sumX = 0, sumY = 0;
  coords.forEach(c => {
    const [x, y] = c.split(",").map(Number);
    sumX += x;
    sumY += y;
  });
  return { cx: sumX / coords.length, cy: sumY / coords.length };
}

export function KarachiHeatMap() {
  const { licenseByDistrict, districts } = useEstablishments();
  const [selectedLicense, setSelectedLicense] = useState("All Types");
  const [hoveredDistrict, setHoveredDistrict] = useState<string | null>(null);

  // Build district rows by mapping the existing vector paths to the live
  // license counts provided by the public API. We normalize to a 0-100
  // percentage for the simple choropleth shown in this widget.
  const districtsWithCounts = useMemo(() => {
    const karachiNames = new Set(baseDistricts.map((d) => d.name));
    const counts: number[] = [];
    const rows = baseDistricts.map((d) => {
      const raw = licenseByDistrict[d.name] ?? 0;
      counts.push(raw);
      return { ...d, raw };
    });
    const max = Math.max(...counts, 1);
    return rows.map((r) => ({
      ...r,
      density: Math.min(100, Math.round((r.raw / max) * 100)),
      trend: "", // trend derived elsewhere if needed
    }));
  }, [licenseByDistrict]);

  const top3 = useMemo(() => [...districtsWithCounts].sort((a, b) => b.density - a.density).slice(0, 3), [districtsWithCounts]);

  return (
    <GlassCard className="h-full">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Karachi District Choropleth</p>
          <p className="text-xs text-muted-foreground italic">
            "Karachi East currently outperforms the provincial approval baseline by 15%."
          </p>
        </div>
        <select
          value={selectedLicense}
          onChange={(e) => setSelectedLicense(e.target.value)}
          className="glass-card text-xs text-foreground bg-transparent px-3 py-1.5 rounded-lg border border-border focus:outline-none focus:ring-1 focus:ring-primary"
        >
          {licenseTypes.map((type) => (
            <option key={type} value={type} className="bg-card text-card-foreground">{type}</option>
          ))}
        </select>
      </div>

      <div className="relative w-full aspect-[4/3] bg-secondary/20 rounded-xl overflow-hidden">
        <svg viewBox="0 0 100 85" className="w-full h-full">
          {/* Ocean / coastline */}
          <path d="M0,72 Q25,68 50,72 Q75,76 100,70 L100,85 L0,85 Z" fill="hsl(200, 80%, 25%)" opacity="0.2" />

          {districts.map((d) => {
            const { cx, cy } = getTooltipCenter(d.path);
            return (
              <g
                key={d.name}
                onMouseEnter={() => setHoveredDistrict(d.name)}
                onMouseLeave={() => setHoveredDistrict(null)}
                className="cursor-pointer"
              >
                <path
                  d={d.path}
                  fill={getDensityColor(d.density)}
                  stroke={hoveredDistrict === d.name ? "hsl(43, 76%, 52%)" : "hsl(152, 20%, 25%)"}
                  strokeWidth={hoveredDistrict === d.name ? "1.2" : "0.5"}
                  opacity={hoveredDistrict === d.name ? 1 : 0.85}
                  className="transition-all duration-300"
                />
                {/* Default label */}
                {hoveredDistrict !== d.name && (
                  <text x={cx} y={cy} textAnchor="middle" fill="hsl(0, 0%, 95%)" fontSize="2.6" fontWeight="500" pointerEvents="none" opacity="0.8">
                    {d.name.replace("Karachi ", "")}
                  </text>
                )}
                {/* Tooltip - light, compact, with trend */}
                {hoveredDistrict === d.name && (
                  <g>
                    <rect
                      x={cx - 18}
                      y={cy - 10}
                      width="36"
                      height="12"
                      rx="2"
                      fill="rgba(255,255,255,0.95)"
                      stroke="hsl(0,0%,75%)"
                      strokeWidth="0.3"
                    />
                    <text x={cx} y={cy - 5.5} textAnchor="middle" fill="hsl(0,0%,15%)" fontSize="2.6" fontWeight="700">
                      {d.name}
                    </text>
                    <text x={cx} y={cy - 2} textAnchor="middle" fill="hsl(0,0%,40%)" fontSize="2.2" fontWeight="400">
                      {d.density}% Density ({d.trend} this month)
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>

        {/* Legend */}
        <div className="absolute bottom-3 left-3 glass-card p-2 rounded-lg">
          <p className="text-[10px] text-muted-foreground mb-1">Approval Density</p>
          <div className="flex items-center gap-1">
            <div className="w-8 h-2 rounded-sm" style={{ background: "linear-gradient(to right, hsl(152, 40%, 65%), hsl(152, 95%, 20%))" }} />
            <span className="text-[9px] text-muted-foreground ml-1">Low → High</span>
          </div>
        </div>

        {/* Top Performing Districts */}
        <div className="absolute bottom-3 right-3 glass-card p-2 rounded-lg">
          <p className="text-[10px] text-muted-foreground mb-1.5 font-semibold">Top Performing Districts</p>
          {top3.map((d, i) => (
            <div key={d.name} className="flex items-center justify-between gap-3 text-[10px]">
              <span className="text-muted-foreground">{i + 1}. {d.name.replace("Karachi ", "")}</span>
              <span className="font-bold text-primary">{d.density}%</span>
            </div>
          ))}
        </div>
      </div>
    </GlassCard>
  );
}
