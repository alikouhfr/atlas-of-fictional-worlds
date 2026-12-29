import type { PropsWithChildren } from "react";
import type { Certainty, EntityType, RelationKind, SearchHit } from "@atlas/domain";
import type { AtlasMap, MapFeature, Source, Universe } from "@atlas/database";

export type LandingUniverse = {
  id: string;
  slug: string;
  title: string;
  author: string;
  tagline: string;
  editionLabel: string;
  ordinal: number;
  themeKey: string;
  overview: string;
  overviewTitle: string;
  primaryWorks: string[];
  _count: {
    characters: number;
    locations: number;
    events: number;
    factions: number;
    relationships: number;
    sources: number;
    stories: number;
  };
};

export type UniverseRecord = Universe & {
  _count: {
    characters: number;
    locations: number;
    factions: number;
    events: number;
    eras: number;
    artifacts: number;
    species: number;
    stories: number;
    relationships: number;
    sources: number;
  };
};

export type RelationView = {
  id: string;
  direction: "out" | "in";
  kind: RelationKind;
  label: string;
  description: string;
  certainty: Certainty;
  other: {
    id: string;
    type: EntityType;
    slug: string;
    name: string;
    href: string;
  };
};

export type EntitySourceRecord = Source & { note: string | null };

export type AtlasMapRecord = AtlasMap & { features: MapFeature[] };

export type MapFeatureRecord = MapFeature;

export type LocationRecord = {
  id: string;
  slug: string;
  name: string;
  kind: "REGION" | "SETTLEMENT" | "LANDMARK";
  summary: string;
  parentId: string | null;
};

export type GraphNode = {
  id: string;
  type: EntityType;
  slug: string;
  name: string;
  summary: string;
  href: string;
};

export type GraphEdge = {
  id: string;
  source: string;
  target: string;
  kind: string;
  label: string;
  description: string;
  certainty: string;
};

export type SearchGroup = {
  universe: { slug: string; title: string; themeKey: string };
  hits: SearchHit[];
};


export type UniversePageProps = {
  params: Promise<{ universe: string }>;
};

export type UniverseLayoutProps = PropsWithChildren<UniversePageProps>;

export type EntityRouteProps = {
  params: Promise<{ universe: string; slug: string }>;
};

export type SearchPageProps = {
  searchParams: Promise<{ q?: string | string[]; universe?: string | string[] }>;
};
