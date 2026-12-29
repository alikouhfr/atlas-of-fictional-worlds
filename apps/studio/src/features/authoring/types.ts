import type { AtlasMap, MapFeature, Universe } from "@atlas/database";
import type { Certainty, ContentStatus, EntityType } from "@atlas/domain";

export type StudioUniverse = Universe & {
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
    revisions: number;
  };
};

export type EntityListRow = {
  id: string;
  slug: string;
  name: string;
  status: ContentStatus;
  updatedAt: Date;
  summary: string;
};

export type EntityFormRecord = {
  type: EntityType;
  slug: string;
  name: string;
  status: ContentStatus;
  summary: string;
  body: string;
  epithet: string;
  born: string;
  died: string;
  people: string;
  role: string;
  kind: string;
  parentSlug: string;
  seat: string;
  motto: string;
  accent: string;
  dateLabel: string;
  sortYear: number;
  certainty: Certainty;
  eraSlug: string;
  order: number;
  startLabel: string;
  endLabel: string;
  year: string;
  medium: string;
};

export type RevisionInput = {
  universeId: string;
  entityType: EntityType;
  entityId: string;
  entityLabel: string;
  action: "CREATE" | "UPDATE" | "DELETE" | "RESTORE";
  snapshot: object;
  authorId: string | null;
  note?: string;
};

export type SourceOption = { id: string; slug: string; title: string; kind: string };

export type EntityOptionGroup = {
  type: EntityType;
  label: string;
  items: Array<{ type: EntityType; slug: string; name: string }>;
};

export type RevisionRow = {
  id: string;
  entityType: EntityType;
  entityId: string;
  entityLabel: string | null;
  action: string;
  note: string | null;
  createdAt: Date;
  authorName: string | null;
};

export type StudioMap = AtlasMap & { features: MapFeature[] };

export type StudioMapFeature = StudioMap["features"][number];

export type LocationOption = { id: string; slug: string; name: string; kind: string };

export type EraOption = { slug: string; name: string };

export type StudioRelationRow = {
  id: string;
  fromType: EntityType;
  fromSlug: string;
  fromName: string;
  toType: EntityType;
  toSlug: string;
  toName: string;
  kind: string;
  label: string;
  description: string;
  certainty: Certainty;
  status: ContentStatus;
};

export type StudioEntityType = {
  type: EntityType;
  path: string;
  label: string;
  plural: string;
  publicSegment: string;
};


