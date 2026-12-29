import type {
  Certainty,
  ContentStatus,
  FactionKind,
  GeoJsonGeometry,
  LocationKind,
  MapFeatureKind,
  MapFeatureProperties,
  RelationKind,
  SourceKind,
  ThemeKey
} from "@atlas/domain";

export type SeedSourceRef = {
  slug: string;
  note?: string;
};

export type SeedBase = {
  slug: string;
  name: string;
  summary: string;
  body: string;
  status?: ContentStatus;
  sources?: SeedSourceRef[];
};

export type SeedCharacter = SeedBase & {
  epithet?: string;
  born?: string;
  died?: string;
  people?: string;
  role?: string;
};

export type SeedLocation = SeedBase & {
  kind: LocationKind;
  parentSlug?: string;
};

export type SeedFaction = SeedBase & {
  kind: FactionKind;
  seat?: string;
  motto?: string;
  accent?: string;
};

export type SeedEra = SeedBase & {
  order: number;
  startLabel?: string;
  endLabel?: string;
};

export type SeedEvent = SeedBase & {
  dateLabel: string;
  sortYear: number;
  certainty: Certainty;
  eraSlug?: string;
};

export type SeedArtifact = SeedBase & {
  kind?: string;
};

export type SeedSpecies = SeedBase & {
  kind?: string;
};

export type SeedStory = SeedBase & {
  year: string;
  medium?: string;
  order: number;
};

export type SeedRelationship = {
  fromType: SeedEntityType;
  fromSlug: string;
  toType: SeedEntityType;
  toSlug: string;
  kind: RelationKind;
  label: string;
  description?: string;
  certainty?: Certainty;
};

export type SeedSource = {
  slug: string;
  title: string;
  author?: string;
  kind: SourceKind;
  year?: string;
  publisher?: string;
  url?: string;
  note?: string;
};

export type SeedMapFeature = {
  name: string;
  kind: MapFeatureKind;
  locationSlug?: string;
  geometry: GeoJsonGeometry;
  properties?: MapFeatureProperties;
  sortOrder?: number;
};

export type SeedMap = {
  slug: string;
  name: string;
  caption: string;
  summary: string;
  centerLon: number;
  centerLat: number;
  zoom: number;
  features: SeedMapFeature[];
};

export type SeedEntityType =
  | "CHARACTER"
  | "LOCATION"
  | "FACTION"
  | "EVENT"
  | "ERA"
  | "ARTIFACT"
  | "SPECIES"
  | "STORY";

export type SeedUniverse = {
  slug: ThemeKey;
  title: string;
  author: string;
  tagline: string;
  editionLabel: string;
  ordinal: number;
  themeKey: ThemeKey;
  overviewTitle: string;
  overview: string;
  timelineNote?: string;
  primaryWorks: string[];
  map: SeedMap;
  eras: SeedEra[];
  characters: SeedCharacter[];
  locations: SeedLocation[];
  factions: SeedFaction[];
  events: SeedEvent[];
  artifacts: SeedArtifact[];
  species: SeedSpecies[];
  stories: SeedStory[];
  sources: SeedSource[];
  relationships: SeedRelationship[];
};
