export const ENTITY_TYPES = [
  "CHARACTER",
  "LOCATION",
  "FACTION",
  "EVENT",
  "ERA",
  "ARTIFACT",
  "SPECIES",
  "STORY"
] as const;

export type EntityType = (typeof ENTITY_TYPES)[number];

export const CONTENT_STATUSES = ["DRAFT", "REVIEW", "PUBLISHED"] as const;
export type ContentStatus = (typeof CONTENT_STATUSES)[number];

export const RELATION_KINDS = [
  "KINSHIP",
  "ALLEGIANCE",
  "CONFLICT",
  "ALLIANCE",
  "GUIDANCE",
  "RESIDENCE",
  "ORIGIN",
  "EVENT_PARTICIPATION",
  "SUCCESSION",
  "ROMANCE",
  "OTHER"
] as const;
export type RelationKind = (typeof RELATION_KINDS)[number];

export const CERTAINTIES = ["ESTABLISHED", "APPROXIMATE", "DISPUTED", "RELATIVE"] as const;
export type Certainty = (typeof CERTAINTIES)[number];

export const LOCATION_KINDS = ["REGION", "SETTLEMENT", "LANDMARK"] as const;
export type LocationKind = (typeof LOCATION_KINDS)[number];

export const FACTION_KINDS = ["HOUSE", "ORDER", "REALM", "INSTITUTION", "ORGANIZATION", "OTHER"] as const;
export type FactionKind = (typeof FACTION_KINDS)[number];

export const MAP_FEATURE_KINDS = [
  "LAND",
  "ISLAND",
  "FOREST",
  "MOUNTAIN_RANGE",
  "RIVER",
  "ROAD",
  "ROUTE",
  "BORDER",
  "REGION",
  "SPECIAL"
] as const;
export type MapFeatureKind = (typeof MAP_FEATURE_KINDS)[number];

export const SOURCE_KINDS = ["PRIMARY", "SECONDARY", "REFERENCE"] as const;
export type SourceKind = (typeof SOURCE_KINDS)[number];

export const ROLES = ["ADMIN", "EDITOR", "VIEWER"] as const;
export type Role = (typeof ROLES)[number];

export const THEME_KEYS = ["lotr", "asoiaf", "harry-potter", "shadow-and-bone"] as const;
export type ThemeKey = (typeof THEME_KEYS)[number];

export type GeoJsonGeometryType =
  | "Point"
  | "MultiPoint"
  | "LineString"
  | "MultiLineString"
  | "Polygon"
  | "MultiPolygon";

export type GeoJsonCoordinates = number[] | number[][] | number[][][] | number[][][][];

export type GeoJsonGeometry = {
  type: GeoJsonGeometryType;
  coordinates: GeoJsonCoordinates;
};

export type MapFeatureProperties = {
  label?: string;
  labelLon?: number;
  labelLat?: number;
  [key: string]: string | number | boolean | undefined;
};

export type EntityOption = {
  type: EntityType;
  slug: string;
  name: string;
};

export type RelationDraft = {
  fromType: EntityType;
  fromSlug: string;
  toType: EntityType;
  toSlug: string;
  kind: RelationKind;
  label: string;
  description: string;
  certainty: Certainty;
};

export type SearchHit = {
  type: EntityType;
  slug: string;
  name: string;
  summary: string;
  href: string;
};
