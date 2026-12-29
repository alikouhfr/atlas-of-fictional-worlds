import type { MapFeatureKind } from "@atlas/domain";

export const mapSavedCopy: Record<string, string> = {
  map: "Map plate details saved.",
  "map-created": "A new draft map plate was created. Add its first features below, then publish it.",
  feature: "Feature saved. The public map reads this geometry on the next request.",
  "feature-deleted": "Feature removed from the plate."
};

export const mapFeatureKindLabel: Record<MapFeatureKind, string> = {
  LAND: "Land",
  ISLAND: "Island",
  FOREST: "Forest",
  MOUNTAIN_RANGE: "Mountain range",
  RIVER: "River",
  ROAD: "Road",
  ROUTE: "Route",
  BORDER: "Border",
  SPECIAL: "Special feature",
  REGION: "Region"
};

export const mapGeometryTypeLabel = (geometry: unknown): string => {
  if (typeof geometry === "object" && geometry !== null && "type" in geometry) {
    const type = (geometry as { type?: string }).type;
    return type ?? "—";
  }
  return "—";
};

export const formatJsonBlock = (value: unknown): string => JSON.stringify(value, null, 2);
