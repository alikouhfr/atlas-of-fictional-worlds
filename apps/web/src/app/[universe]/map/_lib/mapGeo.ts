import type { GeoJsonCoordinates, GeoJsonGeometry } from "@atlas/domain";
import type { Bounds, LngLat } from "../_types/map";

export const collectPositions = (coordinates: GeoJsonCoordinates, out: LngLat[] = []): LngLat[] => {
  if (coordinates.length === 0) return out;
  if (typeof coordinates[0] === "number") {
    const flat = coordinates as number[];
    if (typeof flat[0] === "number" && typeof flat[1] === "number") out.push([flat[0], flat[1]]);
    return out;
  }
  for (const item of coordinates as GeoJsonCoordinates[]) {
    collectPositions(item, out);
  }
  return out;
};

export const boundsOfGeometries = (geometries: GeoJsonGeometry[]): Bounds | null => {
  const positions = geometries.flatMap((geometry) => collectPositions(geometry.coordinates));
  if (positions.length === 0) return null;
  let minLon = positions[0][0];
  let maxLon = positions[0][0];
  let minLat = positions[0][1];
  let maxLat = positions[0][1];
  for (const [lon, lat] of positions) {
    minLon = Math.min(minLon, lon);
    maxLon = Math.max(maxLon, lon);
    minLat = Math.min(minLat, lat);
    maxLat = Math.max(maxLat, lat);
  }
  const padLon = Math.max((maxLon - minLon) * 0.06, 0.8);
  const padLat = Math.max((maxLat - minLat) * 0.08, 0.8);
  return [
    [minLon - padLon, minLat - padLat],
    [maxLon + padLon, maxLat + padLat]
  ];
};

export const pointOf = (geometry: GeoJsonGeometry): LngLat | null => {
  if (geometry.type !== "Point") return null;
  const flat = geometry.coordinates as number[];
  if (typeof flat[0] !== "number" || typeof flat[1] !== "number") return null;
  return [flat[0], flat[1]];
};

export const isPolygonKind = (kind: string): boolean => kind === "LAND" || kind === "ISLAND" || kind === "REGION" || kind === "FOREST" || kind === "SPECIAL";
export const isLinearKind = (kind: string): boolean => kind === "RIVER" || kind === "ROAD" || kind === "ROUTE" || kind === "BORDER" || kind === "MOUNTAIN_RANGE";
