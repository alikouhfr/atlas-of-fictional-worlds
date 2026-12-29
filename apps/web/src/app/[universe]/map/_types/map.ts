import type { GeoJsonGeometry, LocationKind, MapFeatureKind } from "@atlas/domain";
import type { ThemeMapPalette } from "@atlas/themes";
import type { RealmKey, RealmPlace } from "./realms";

export type PlateExplorerProps = {
  world: RealmKey;
  entryHrefs: Record<string, string>;
};

export type LabelLayout = RealmPlace & {
  x: number;
  y: number;
  width: number;
};

export type MapFeatureDTO = {
  id: string;
  name: string;
  kind: MapFeatureKind;
  geometry: GeoJsonGeometry;
  locationId: string | null;
  label: string | null;
  labelLon: number | null;
  labelLat: number | null;
};

export type MapLocationDTO = {
  id: string;
  slug: string;
  name: string;
  kind: LocationKind;
  summary: string;
};

export type MapExplorerProps = {
  universeSlug: string;
  mapName: string;
  palette: ThemeMapPalette;
  features: MapFeatureDTO[];
  locations: MapLocationDTO[];
  initialPlace: string | null;
};

export type MapLegendItem = [string, string, "fill" | "line" | "dot"];

export type LngLat = [number, number];

export type Bounds = [[number, number], [number, number]];

export type MapLabelFields = {
  label: string | null;
  labelLon: number | null;
  labelLat: number | null;
};

export type LabelRect = {
  x: number;
  y: number;
  w: number;
  h: number;
};
