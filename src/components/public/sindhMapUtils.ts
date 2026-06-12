export const GEO_URL = "/sindh-districts.geojson?v=5";
export const PAKISTAN_URL = "/pakistan-outline.geojson";
export const WORLD_URL = "/world-countries.geojson";

export const MAP_VIEWBOX = { width: 1400, height: 1000, padding: 24 } as const;

// Tight lon/lat window — zoomed in on Sindh with a slim halo of Pakistan
// and neighbors (Balochistan to the west, Punjab to the north, India to the east)
// so the province reads as the unmistakable focal point.
export const WORLD_BOUNDS = {
  minX: 65.5,
  maxX: 72.5,
  minY: 23.2,
  maxY: 29.2,
} as const;

type Coordinate = [number, number];

type PolygonGeometry = {
  type: "Polygon";
  coordinates: Coordinate[][];
};

type MultiPolygonGeometry = {
  type: "MultiPolygon";
  coordinates: Coordinate[][][];
};

type GeoGeometry = PolygonGeometry | MultiPolygonGeometry;

export type GeoFeature = {
  properties?: {
    district?: string;
    sourceName?: string;
    iso?: string;
    name?: string;
  };
  geometry?: GeoGeometry;
};

export type GeoCollection = {
  features?: GeoFeature[];
};

export type HeatFeature = {
  district: string;
  density: number;
  growth: number;
  path: string;
};

export type Bounds = {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
};

export type Projector = (coordinate: Coordinate) => readonly [number, number];

export function createProjectorFromBounds(bounds: Bounds): Projector {
  const spanX = Math.max(bounds.maxX - bounds.minX, 1);
  const spanY = Math.max(bounds.maxY - bounds.minY, 1);
  const drawableWidth = MAP_VIEWBOX.width - MAP_VIEWBOX.padding * 2;
  const drawableHeight = MAP_VIEWBOX.height - MAP_VIEWBOX.padding * 2;
  const scale = Math.min(drawableWidth / spanX, drawableHeight / spanY);
  const offsetX = (MAP_VIEWBOX.width - spanX * scale) / 2;
  const offsetY = (MAP_VIEWBOX.height - spanY * scale) / 2;

  return ([x, y]: Coordinate) => {
    const projectedX = offsetX + (x - bounds.minX) * scale;
    const projectedY = MAP_VIEWBOX.height - (offsetY + (y - bounds.minY) * scale);
    return [projectedX, projectedY] as const;
  };
}

function ringToPath(ring: Coordinate[], project: Projector) {
  if (!ring.length) return "";
  // Clamp far-away coordinates so wild world-geometry doesn't blow up the SVG.
  const clamp = (v: number, min: number, max: number) =>
    v < min ? min : v > max ? max : v;
  return ring
    .map((coordinate, index) => {
      const [x, y] = project(coordinate);
      const cx = clamp(x, -2000, MAP_VIEWBOX.width + 2000);
      const cy = clamp(y, -2000, MAP_VIEWBOX.height + 2000);
      return `${index === 0 ? "M" : "L"}${cx.toFixed(2)} ${cy.toFixed(2)}`;
    })
    .join(" ");
}

export function geometryToPath(geometry: GeoGeometry, project: Projector) {
  const polygons = geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates;
  return polygons
    .flatMap((polygon) => polygon.map((ring) => `${ringToPath(ring, project)} Z`))
    .join(" ");
}

export function featuresToPath(collection: GeoCollection | null, project: Projector) {
  const features = collection?.features ?? [];
  return features
    .map((f) => (f.geometry ? geometryToPath(f.geometry, project) : ""))
    .filter(Boolean)
    .join(" ");
}

export function createQuantileBreaks(values: number[], bucketCount: number) {
  const sorted = values.filter((value) => value > 0).sort((a, b) => a - b);
  if (sorted.length === 0) return [];

  const breaks: number[] = [];
  for (let bucket = 1; bucket < bucketCount; bucket += 1) {
    const index = ((sorted.length - 1) * bucket) / bucketCount;
    const lowerIndex = Math.floor(index);
    const upperIndex = Math.ceil(index);
    const lower = sorted[lowerIndex];
    const upper = sorted[upperIndex];
    const interpolated = lower + (upper - lower) * (index - lowerIndex);
    const rounded = Math.round(interpolated);
    if (breaks[breaks.length - 1] !== rounded) {
      breaks.push(rounded);
    }
  }
  return breaks;
}

export function buildHeatFeatures(
  collection: GeoCollection | null,
  densityByDistrict: Record<string, number>,
  growthByDistrict: Record<string, number>,
  project: Projector,
) {
  const features = collection?.features ?? [];
  return features.flatMap((feature) => {
    const district = feature.properties?.district;
    const geometry = feature.geometry;
    if (!district || !geometry) return [];
    const path = geometryToPath(geometry, project);
    if (!path) return [];
    return {
      district,
      density: densityByDistrict[district] ?? 0,
      growth: growthByDistrict[district] ?? 0,
      path,
    };
  });
}

function pointKey([x, y]: Coordinate) {
  return `${x.toFixed(12)},${y.toFixed(12)}`;
}

function parsePointKey(key: string): Coordinate {
  const [x, y] = key.split(",").map(Number);
  return [x, y];
}

function ringArea(ring: Coordinate[]) {
  let area = 0;
  for (let i = 0; i < ring.length - 1; i += 1) {
    const [x1, y1] = ring[i];
    const [x2, y2] = ring[i + 1];
    area += x1 * y2 - x2 * y1;
  }
  return area / 2;
}

export function buildMergedGroupPath(
  collection: GeoCollection | null,
  districts: Iterable<string>,
  project: Projector,
) {
  const wanted = new Set(districts);
  const features = (collection?.features ?? []).filter((feature) => {
    const district = feature.properties?.district;
    return district ? wanted.has(district) : false;
  });

  const edgeCounts = new Map<string, number>();
  const adjacency = new Map<string, Set<string>>();

  const addEdge = (a: Coordinate, b: Coordinate) => {
    const aKey = pointKey(a);
    const bKey = pointKey(b);
    const edgeKey = aKey < bKey ? `${aKey}|${bKey}` : `${bKey}|${aKey}`;
    edgeCounts.set(edgeKey, (edgeCounts.get(edgeKey) ?? 0) + 1);
  };

  const polygons = features.flatMap((feature) => {
    const geometry = feature.geometry;
    if (!geometry) return [] as Coordinate[][][];
    return geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates;
  });

  for (const polygon of polygons) {
    const outerRing = polygon[0] ?? [];
    for (let i = 0; i < outerRing.length - 1; i += 1) {
      addEdge(outerRing[i], outerRing[i + 1]);
    }
  }

  for (const [edgeKey, count] of edgeCounts.entries()) {
    if (count !== 1) continue;
    const [aKey, bKey] = edgeKey.split("|");
    if (!adjacency.has(aKey)) adjacency.set(aKey, new Set());
    if (!adjacency.has(bKey)) adjacency.set(bKey, new Set());
    adjacency.get(aKey)?.add(bKey);
    adjacency.get(bKey)?.add(aKey);
  }

  const visitedEdges = new Set<string>();
  const rings: Coordinate[][] = [];

  const markVisited = (aKey: string, bKey: string) => {
    const edgeKey = aKey < bKey ? `${aKey}|${bKey}` : `${bKey}|${aKey}`;
    visitedEdges.add(edgeKey);
  };

  for (const startKey of adjacency.keys()) {
    const neighbors = Array.from(adjacency.get(startKey) ?? []);
    const nextStart = neighbors.find((neighbor) => {
      const edgeKey = startKey < neighbor ? `${startKey}|${neighbor}` : `${neighbor}|${startKey}`;
      return !visitedEdges.has(edgeKey);
    });
    if (!nextStart) continue;

    const ringKeys = [startKey];
    let previousKey: string | null = null;
    let currentKey = startKey;
    let nextKey: string | null = nextStart;

    while (nextKey) {
      markVisited(currentKey, nextKey);
      ringKeys.push(nextKey);
      if (nextKey === startKey) break;
      const candidates = Array.from(adjacency.get(nextKey) ?? []).filter(
        (candidate) => candidate !== currentKey,
      );
      previousKey = currentKey;
      currentKey = nextKey;
      nextKey =
        candidates.find((candidate) => {
          const edgeKey = currentKey < candidate ? `${currentKey}|${candidate}` : `${candidate}|${currentKey}`;
          return !visitedEdges.has(edgeKey);
        }) ?? (candidates[0] ?? previousKey);
      if (ringKeys.length > adjacency.size + 4) break;
    }

    if (ringKeys.length > 3 && ringKeys[ringKeys.length - 1] === startKey) {
      rings.push(ringKeys.map(parsePointKey));
    }
  }

  return rings
    .sort((a, b) => Math.abs(ringArea(b)) - Math.abs(ringArea(a)))
    .map((ring) => `${ringToPath(ring, project)} Z`)
    .join(" ");
}
