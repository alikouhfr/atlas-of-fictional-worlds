import type { ContentStatus, EntityType, RelationKind } from "./types";

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const slugify = (input: string): string =>
  input
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

export const isValidSlug = (value: string): boolean => SLUG_PATTERN.test(value);

export const toParagraphs = (body: string): string[] =>
  body
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter((paragraph) => paragraph.length > 0);

export const normalizeSearchQuery = (query: string): string =>
  query.trim().toLowerCase().replace(/\s+/g, " ");

export const isSafeRelativePath = (candidate: string | null | undefined): candidate is string =>
  typeof candidate === "string" &&
  candidate.startsWith("/") &&
  !candidate.startsWith("//") &&
  !candidate.includes("\\");

export const splitLines = (value: string): string[] =>
  value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

export const entityTypeMeta: Record<
  EntityType,
  { label: string; plural: string; segment: string; adminPath: string }
> = {
  CHARACTER: { label: "Character", plural: "Characters", segment: "people", adminPath: "characters" },
  LOCATION: { label: "Place & region", plural: "Places & regions", segment: "places", adminPath: "locations" },
  FACTION: { label: "Faction", plural: "Factions", segment: "factions", adminPath: "factions" },
  EVENT: { label: "Event", plural: "Events", segment: "events", adminPath: "events" },
  ERA: { label: "Era", plural: "Eras", segment: "eras", adminPath: "eras" },
  ARTIFACT: { label: "Artifact", plural: "Artifacts", segment: "artifacts", adminPath: "artifacts" },
  SPECIES: { label: "People & species", plural: "Peoples & species", segment: "species", adminPath: "species" },
  STORY: { label: "Story", plural: "Stories", segment: "stories", adminPath: "stories" }
};

export const relationKindLabels: Record<RelationKind, string> = {
  KINSHIP: "Kinship",
  ALLEGIANCE: "Allegiance",
  CONFLICT: "Conflict",
  ALLIANCE: "Alliance",
  GUIDANCE: "Guidance",
  RESIDENCE: "Residence",
  ORIGIN: "Origin",
  EVENT_PARTICIPATION: "Event",
  SUCCESSION: "Succession",
  ROMANCE: "Romance",
  OTHER: "Other"
};

export const statusLabels: Record<ContentStatus, string> = {
  DRAFT: "Draft",
  REVIEW: "In review",
  PUBLISHED: "Published"
};

export const entityHref = (universeSlug: string, type: EntityType, slug: string): string => {
  const base = `/${universeSlug}`;
  switch (type) {
    case "CHARACTER":
      return `${base}/people/${slug}`;
    case "LOCATION":
      return `${base}/places/${slug}`;
    case "FACTION":
      return `${base}/factions/${slug}`;
    case "EVENT":
      return `${base}/events/${slug}`;
    case "ERA":
      return `${base}/timeline#era-${slug}`;
    case "ARTIFACT":
      return `${base}/artifacts/${slug}`;
    case "SPECIES":
      return `${base}/species/${slug}`;
    case "STORY":
      return `${base}/stories/${slug}`;
  }
};

export const formatSortYear = (year: number): string => {
  if (year < 0) return `${Math.abs(year)} before`;
  return String(year);
};
