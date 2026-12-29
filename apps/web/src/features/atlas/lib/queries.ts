import { prisma } from "@atlas/database";
import type {
  AtlasMapRecord,
  EntitySourceRecord,
  GraphEdge,
  GraphNode,
  LandingUniverse,
  LocationRecord,
  RelationView,
  SearchGroup,
  UniverseRecord
} from "../types";
import {
  entityHref,
  normalizeSearchQuery,
  type EntityType,
  type SearchHit
} from "@atlas/domain";

export const getLandingUniverses = async (): Promise<LandingUniverse[]> =>
  prisma.universe.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { ordinal: "asc" },
    select: {
      id: true,
      slug: true,
      title: true,
      author: true,
      tagline: true,
      editionLabel: true,
      ordinal: true,
      themeKey: true,
      overview: true,
      overviewTitle: true,
      primaryWorks: true,
      _count: {
        select: {
          characters: true,
          locations: true,
          events: true,
          factions: true,
          relationships: true,
          sources: true,
          stories: true
        }
      }
    }
  });


export const getUniverse = async (slug: string): Promise<UniverseRecord | null> =>
  prisma.universe.findFirst({
    where: { slug, status: "PUBLISHED" },
    include: {
      _count: {
        select: {
          characters: true,
          locations: true,
          factions: true,
          events: true,
          eras: true,
          artifacts: true,
          species: true,
          stories: true,
          relationships: true,
          sources: true
        }
      }
    }
  });

export const getPublishedUniverses = async (): Promise<
  Array<{ id: string; slug: string; title: string; themeKey: string; ordinal: number }>
> =>
  prisma.universe.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { ordinal: "asc" },
    select: { id: true, slug: true, title: true, themeKey: true, ordinal: true }
  });

type EntityLabel = { id: string; slug: string; name: string };

const fetchLabels = async (universeId: string, type: EntityType, ids: string[]): Promise<Map<string, EntityLabel>> => {
  if (ids.length === 0) return new Map();
  const where = { universeId, id: { in: ids } };
  const select = { id: true, slug: true, name: true };
  let rows: EntityLabel[] = [];
  switch (type) {
    case "CHARACTER":
      rows = await prisma.character.findMany({ where, select });
      break;
    case "LOCATION":
      rows = await prisma.location.findMany({ where, select });
      break;
    case "FACTION":
      rows = await prisma.faction.findMany({ where, select });
      break;
    case "EVENT":
      rows = await prisma.event.findMany({ where, select });
      break;
    case "ERA":
      rows = await prisma.era.findMany({ where, select });
      break;
    case "ARTIFACT":
      rows = await prisma.artifact.findMany({ where, select });
      break;
    case "SPECIES":
      rows = await prisma.species.findMany({ where, select });
      break;
    case "STORY":
      rows = await prisma.story.findMany({ where, select });
      break;
  }
  return new Map(rows.map((row) => [row.id, row]));
};

export const getRelationsFor = async (
  universeSlug: string,
  universeId: string,
  type: EntityType,
  entityId: string
): Promise<RelationView[]> => {
  const relationships = await prisma.relationship.findMany({
    where: {
      universeId,
      status: "PUBLISHED",
      OR: [
        { fromType: type, fromId: entityId },
        { toType: type, toId: entityId }
      ]
    },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }]
  });

  type Pending = {
    relation: (typeof relationships)[number];
    direction: "out" | "in";
    otherType: EntityType;
    otherId: string;
  };

  const pending: Pending[] = [];
  for (const relation of relationships) {
    const outgoing = relation.fromType === type && relation.fromId === entityId;
    const incoming = relation.toType === type && relation.toId === entityId;
    if (outgoing && !incoming) {
      pending.push({ relation, direction: "out", otherType: relation.toType, otherId: relation.toId });
    } else if (incoming && !outgoing) {
      pending.push({ relation, direction: "in", otherType: relation.fromType, otherId: relation.fromId });
    }
  }

  const idsByType = new Map<EntityType, Set<string>>();
  for (const item of pending) {
    const set = idsByType.get(item.otherType) ?? new Set<string>();
    set.add(item.otherId);
    idsByType.set(item.otherType, set);
  }

  const labelsByType = new Map<EntityType, Map<string, EntityLabel>>();
  for (const [otherType, ids] of idsByType) {
    labelsByType.set(otherType, await fetchLabels(universeId, otherType, [...ids]));
  }

  const views: RelationView[] = [];
  for (const item of pending) {
    const label = labelsByType.get(item.otherType)?.get(item.otherId);
    if (!label) continue;
    views.push({
      id: item.relation.id,
      direction: item.direction,
      kind: item.relation.kind,
      label: item.relation.label,
      description: item.relation.description,
      certainty: item.relation.certainty,
      other: {
        id: label.id,
        type: item.otherType,
        slug: label.slug,
        name: label.name,
        href: entityHref(universeSlug, item.otherType, label.slug)
      }
    });
  }
  return views;
};

export const getSourcesForEntity = async (
  universeId: string,
  type: EntityType,
  entityId: string
): Promise<EntitySourceRecord[]> => {
  const links = await prisma.entitySource.findMany({
    where: { universeId, entityType: type, entityId },
    include: { source: true },
    orderBy: { createdAt: "asc" }
  });
  return links.map((link) => ({ ...link.source, note: link.note }));
};

export const getAtlasMap = async (universeId: string, slug?: string): Promise<AtlasMapRecord | null> =>
  prisma.atlasMap.findFirst({
    where: { universeId, status: "PUBLISHED", ...(slug ? { slug } : {}) },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    include: {
      features: {
        orderBy: [{ sortOrder: "asc" }, { name: "asc" }]
      }
    }
  });

export const getLocations = async (universeId: string): Promise<LocationRecord[]> =>
  prisma.location.findMany({
    where: { universeId, status: "PUBLISHED" },
    orderBy: [{ name: "asc" }],
    select: { id: true, slug: true, name: true, kind: true, summary: true, parentId: true }
  });

export const getGraphData = async (
  universeSlug: string,
  universeId: string
): Promise<{ nodes: GraphNode[]; edges: GraphEdge[] }> => {
  const live = { universeId, status: "PUBLISHED" as const };
  const pick = { id: true, slug: true, name: true, summary: true };
  const [characters, locations, factions, events, eras, artifacts, species, stories, relationships] = await Promise.all([
    prisma.character.findMany({ where: live, select: pick, orderBy: { name: "asc" } }),
    prisma.location.findMany({ where: live, select: pick, orderBy: { name: "asc" } }),
    prisma.faction.findMany({ where: live, select: pick, orderBy: { name: "asc" } }),
    prisma.event.findMany({ where: live, select: pick, orderBy: { sortYear: "asc" } }),
    prisma.era.findMany({ where: live, select: pick, orderBy: { order: "asc" } }),
    prisma.artifact.findMany({ where: live, select: pick, orderBy: { name: "asc" } }),
    prisma.species.findMany({ where: live, select: pick, orderBy: { name: "asc" } }),
    prisma.story.findMany({ where: live, select: pick, orderBy: { order: "asc" } }),
    prisma.relationship.findMany({ where: { universeId, status: "PUBLISHED" }, orderBy: [{ sortOrder: "asc" }] })
  ]);

  const toNode = (type: EntityType, rows: typeof characters): GraphNode[] =>
    rows.map((row) => ({
      id: row.id,
      type,
      slug: row.slug,
      name: row.name,
      summary: row.summary,
      href: entityHref(universeSlug, type, row.slug)
    }));

  const nodes: GraphNode[] = [
    ...toNode("CHARACTER", characters),
    ...toNode("LOCATION", locations),
    ...toNode("FACTION", factions),
    ...toNode("EVENT", events),
    ...toNode("ERA", eras),
    ...toNode("ARTIFACT", artifacts),
    ...toNode("SPECIES", species),
    ...toNode("STORY", stories)
  ];

  const edges: GraphEdge[] = relationships.map((relation) => ({
    id: relation.id,
    source: relation.fromId,
    target: relation.toId,
    kind: relation.kind,
    label: relation.label,
    description: relation.description,
    certainty: relation.certainty
  }));

  return { nodes, edges };
};

export const searchAtlas = async (
  rawQuery: string,
  universeSlug?: string | null
): Promise<{ query: string; groups: SearchGroup[]; total: number }> => {
  const query = normalizeSearchQuery(rawQuery);
  if (query.length < 2) return { query, groups: [], total: 0 };

  const universes = await prisma.universe.findMany({
    where: { status: "PUBLISHED", ...(universeSlug ? { slug: universeSlug } : {}) },
    orderBy: { ordinal: "asc" },
    select: { id: true, slug: true, title: true, themeKey: true }
  });

  const term = { contains: query, mode: "insensitive" as const };
  const whereBase = (universeId: string) => ({
    universeId,
    status: "PUBLISHED" as const,
    OR: [{ name: term }, { summary: term }]
  });

  const groups: SearchGroup[] = [];
  let total = 0;

  for (const universe of universes) {
    const where = whereBase(universe.id);
    const select = { slug: true, name: true, summary: true };
    const [characters, locations, factions, events, artifacts, species, stories] = await Promise.all([
      prisma.character.findMany({ where, select, take: 6 }),
      prisma.location.findMany({ where, select, take: 6 }),
      prisma.faction.findMany({ where, select, take: 6 }),
      prisma.event.findMany({ where, select, take: 6 }),
      prisma.artifact.findMany({ where, select, take: 4 }),
      prisma.species.findMany({ where, select, take: 4 }),
      prisma.story.findMany({ where, select, take: 4 })
    ]);

    const toHit = (type: EntityType, rows: typeof characters): SearchHit[] =>
      rows.map((row) => ({
        type,
        slug: row.slug,
        name: row.name,
        summary: row.summary,
        href: entityHref(universe.slug, type, row.slug)
      }));

    const hits = [
      ...toHit("CHARACTER", characters),
      ...toHit("LOCATION", locations),
      ...toHit("FACTION", factions),
      ...toHit("EVENT", events),
      ...toHit("ARTIFACT", artifacts),
      ...toHit("SPECIES", species),
      ...toHit("STORY", stories)
    ].sort((a, b) => {
      const aStarts = a.name.toLowerCase().startsWith(query) ? 0 : 1;
      const bStarts = b.name.toLowerCase().startsWith(query) ? 0 : 1;
      return aStarts - bStarts || a.name.localeCompare(b.name);
    });

    total += hits.length;
    if (hits.length > 0) {
      groups.push({
        universe: { slug: universe.slug, title: universe.title, themeKey: universe.themeKey },
        hits: hits.slice(0, 12)
      });
    }
  }

  return { query, groups, total };
};
