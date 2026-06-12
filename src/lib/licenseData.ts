// License dataset — synthesised from district establishment density so that
// the province-wide total of "All Types" lands at ~12,000 approved licences,
// matching the "Total Approved Licenses" KPI on the dashboard.
//
// Each license type owns a deterministic slice of every district's licenses,
// and the per-district totals are proportional to that district's
// establishment density. Switching the License Type filter recolours the
// choropleth and reorders the leaderboard live.

export const LICENSE_TYPES = [
  "All Types",
  "Trade License",
  "Industrial License",
  "Health & Sanitation",
  "Construction Permit",
  "Signage / Outdoor Ad",
  "Food & Hospitality",
] as const;

export type LicenseType = (typeof LICENSE_TYPES)[number];

// Province-wide approved licenses (anchor for the KPI).
export const PROVINCE_LICENSE_TARGET = 12_400;

// Share of total licenses per type — Trade License intentionally dominates
// (it is the most common municipal licence in Sindh).
const TYPE_SHARES: Record<Exclude<LicenseType, "All Types">, number> = {
  "Trade License": 0.42,
  "Industrial License": 0.11,
  "Health & Sanitation": 0.13,
  "Construction Permit": 0.14,
  "Signage / Outdoor Ad": 0.09,
  "Food & Hospitality": 0.11,
};

// Year-on-year growth signal per type (used in tooltip / leaderboard).
export const TYPE_YOY: Record<LicenseType, number> = {
  "All Types": 18.4,
  "Trade License": 21.6,
  "Industrial License": 9.2,
  "Health & Sanitation": 14.8,
  "Construction Permit": 17.1,
  "Signage / Outdoor Ad": 6.4,
  "Food & Hospitality": 23.9,
};

/**
 * Build a license matrix: { [district]: { [type]: count } } and
 * { [district]: totalLicenses }. Total of all districts × all types ≈ 12,400.
 */
export function buildLicenseMatrix(densityByDistrict: Record<string, number>) {
  const districts = Object.keys(densityByDistrict);
  if (districts.length === 0) {
    return { byDistrict: {} as Record<string, Record<LicenseType, number>>, totalsByDistrict: {} as Record<string, number> };
  }

  const totalDensity = Object.values(densityByDistrict).reduce((a, b) => a + b, 0) || 1;

  // First pass — per-district total proportional to density, summing to PROVINCE_LICENSE_TARGET.
  const totalsByDistrict: Record<string, number> = {};
  let allocated = 0;
  for (const d of districts) {
    const share = densityByDistrict[d] / totalDensity;
    const value = Math.max(8, Math.round(share * PROVINCE_LICENSE_TARGET));
    totalsByDistrict[d] = value;
    allocated += value;
  }
  // Adjust the largest district so the total exactly equals the target.
  const drift = PROVINCE_LICENSE_TARGET - allocated;
  if (drift !== 0) {
    const largest = districts.reduce((a, b) => (totalsByDistrict[a] >= totalsByDistrict[b] ? a : b));
    totalsByDistrict[largest] += drift;
  }

  // Second pass — split each district's total across license types.
  const byDistrict: Record<string, Record<LicenseType, number>> = {};
  for (const d of districts) {
    const total = totalsByDistrict[d];
    const row: Record<LicenseType, number> = {
      "All Types": total,
      "Trade License": 0,
      "Industrial License": 0,
      "Health & Sanitation": 0,
      "Construction Permit": 0,
      "Signage / Outdoor Ad": 0,
      "Food & Hospitality": 0,
    };
    let typeAllocated = 0;
    const typeKeys = Object.keys(TYPE_SHARES) as Exclude<LicenseType, "All Types">[];
    typeKeys.forEach((t, i) => {
      if (i === typeKeys.length - 1) {
        row[t] = total - typeAllocated; // remainder goes to last type
      } else {
        const v = Math.round(total * TYPE_SHARES[t]);
        row[t] = v;
        typeAllocated += v;
      }
    });
    byDistrict[d] = row;
  }

  return { byDistrict, totalsByDistrict };
}

/** Helper — pick the per-district count for a given license type. */
export function selectLicenseCounts(
  matrix: Record<string, Record<LicenseType, number>>,
  type: LicenseType,
): Record<string, number> {
  const out: Record<string, number> = {};
  for (const [district, row] of Object.entries(matrix)) {
    out[district] = row[type] ?? 0;
  }
  return out;
}
