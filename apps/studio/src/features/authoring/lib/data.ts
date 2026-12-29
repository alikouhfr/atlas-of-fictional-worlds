import { prisma, type Source } from "@atlas/database";
import type {
  EntityFormRecord,
  EntityListRow,
  EntityOptionGroup,
  EraOption,
  LocationOption,
  RevisionRow,
  SourceOption,
  StudioMap,
  StudioRelationRow,
  StudioUniverse
} from "../types";
import type { ContentStatus, EntityType, FactionKind, LocationKind } from "@atlas/domain";

export const loadUniverses = async (): Promise<StudioUniverse[]> =>
  prisma.universe.findMany({
    orderBy: { ordinal: "asc" },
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
          sources: true,
          revisions: true
        }
      }
    }
  });

export const loadUniverse = async (slug: string): Promise<StudioUniverse | null> =>
  prisma.universe.findUnique({
    where: { slug },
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
          sources: true,
          revisions: true
        }
      }
    }
  });

const listSelect = { id: true, slug: true, name: true, status: true, updatedAt: true, summary: true } as const;
const listOrder = { name: "asc" as const };

export const listEntities = async (universeId: string, type: EntityType): Promise<EntityListRow[]> => {
  const where = { universeId };
  switch (type) {
    case "CHARACTER":
      return prisma.character.findMany({ where, orderBy: listOrder, select: listSelect });
    case "LOCATION":
      return prisma.location.findMany({ where, orderBy: listOrder, select: listSelect });
    case "FACTION":
      return prisma.faction.findMany({ where, orderBy: listOrder, select: listSelect });
    case "EVENT":
      return prisma.event.findMany({ where, orderBy: { sortYear: "asc" }, select: listSelect });
    case "ERA":
      return prisma.era.findMany({ where, orderBy: { order: "asc" }, select: listSelect });
    case "ARTIFACT":
      return prisma.artifact.findMany({ where, orderBy: listOrder, select: listSelect });
    case "SPECIES":
      return prisma.species.findMany({ where, orderBy: listOrder, select: listSelect });
    case "STORY":
      return prisma.story.findMany({ where, orderBy: { order: "asc" }, select: listSelect });
  }
};

export const emptyFormRecord = (type: EntityType): EntityFormRecord => ({
  type,
  slug: "",
  name: "",
  status: "DRAFT",
  summary: "",
  body: "",
  epithet: "",
  born: "",
  died: "",
  people: "",
  role: "",
  kind: "",
  parentSlug: "",
  seat: "",
  motto: "",
  accent: "",
  dateLabel: "",
  sortYear: 0,
  certainty: "ESTABLISHED",
  eraSlug: "",
  order: 0,
  startLabel: "",
  endLabel: "",
  year: "",
  medium: ""
});

const baseRecord = (type: EntityType, row: { slug: string; name: string; status: ContentStatus; summary: string; body: string }): EntityFormRecord => ({
  ...emptyFormRecord(type),
  slug: row.slug,
  name: row.name,
  status: row.status,
  summary: row.summary,
  body: row.body
});

export const loadEntityFormRecord = async (
  universeId: string,
  type: EntityType,
  slug: string
): Promise<EntityFormRecord | null> => {
  const where = { universeId_slug: { universeId, slug } };
  switch (type) {
    case "CHARACTER": {
      const row = await prisma.character.findUnique({ where });
      if (!row) return null;
      return {
        ...baseRecord(type, row),
        epithet: row.epithet,
        born: row.born ?? "",
        died: row.died ?? "",
        people: row.people ?? "",
        role: row.role ?? ""
      };
    }
    case "LOCATION": {
      const row = await prisma.location.findUnique({ where, include: { parent: { select: { slug: true } } } });
      if (!row) return null;
      return {
        ...baseRecord(type, row),
        kind: row.kind satisfies LocationKind,
        parentSlug: row.parent?.slug ?? ""
      };
    }
    case "FACTION": {
      const row = await prisma.faction.findUnique({ where });
      if (!row) return null;
      return {
        ...baseRecord(type, row),
        kind: row.kind satisfies FactionKind,
        seat: row.seat ?? "",
        motto: row.motto ?? "",
        accent: row.accent ?? ""
      };
    }
    case "EVENT": {
      const row = await prisma.event.findUnique({ where, include: { era: { select: { slug: true } } } });
      if (!row) return null;
      return {
        ...baseRecord(type, row),
        dateLabel: row.dateLabel,
        sortYear: row.sortYear,
        certainty: row.certainty,
        eraSlug: row.era?.slug ?? ""
      };
    }
    case "ERA": {
      const row = await prisma.era.findUnique({ where });
      if (!row) return null;
      return {
        ...baseRecord(type, row),
        order: row.order,
        startLabel: row.startLabel ?? "",
        endLabel: row.endLabel ?? ""
      };
    }
    case "ARTIFACT": {
      const row = await prisma.artifact.findUnique({ where });
      if (!row) return null;
      return { ...baseRecord(type, row), kind: row.kind };
    }
    case "SPECIES": {
      const row = await prisma.species.findUnique({ where });
      if (!row) return null;
      return { ...baseRecord(type, row), kind: row.kind };
    }
    case "STORY": {
      const row = await prisma.story.findUnique({ where });
      if (!row) return null;
      return { ...baseRecord(type, row), year: row.year, medium: row.medium, order: row.order };
    }
  }
};

export const getSourceOptions = async (universeId: string): Promise<SourceOption[]> =>
  prisma.source.findMany({
    where: { universeId },
    orderBy: [{ kind: "asc" }, { title: "asc" }],
    select: { id: true, slug: true, title: true, kind: true }
  });

export const getEntitySourceIds = async (
  universeId: string,
  type: EntityType,
  entityId: string
): Promise<string[]> => {
  const rows = await prisma.entitySource.findMany({
    where: { universeId, entityType: type, entityId },
    select: { sourceId: true }
  });
  return rows.map((row) => row.sourceId);
};

export const getEntityOptions = async (universeId: string): Promise<EntityOptionGroup[]> => {
  const where = { universeId };
  const pick = { slug: true, name: true };
  const order = { name: "asc" as const };
  const [characters, locations, factions, events, eras, artifacts, species, stories] = await Promise.all([
    prisma.character.findMany({ where, orderBy: order, select: pick }),
    prisma.location.findMany({ where, orderBy: order, select: pick }),
    prisma.faction.findMany({ where, orderBy: order, select: pick }),
    prisma.event.findMany({ where, orderBy: order, select: pick }),
    prisma.era.findMany({ where, orderBy: { order: "asc" }, select: pick }),
    prisma.artifact.findMany({ where, orderBy: order, select: pick }),
    prisma.species.findMany({ where, orderBy: order, select: pick }),
    prisma.story.findMany({ where, orderBy: { order: "asc" }, select: pick })
  ]);

  const group = (
    type: EntityType,
    label: string,
    rows: Array<{ slug: string; name: string }>
  ): EntityOptionGroup => ({
    type,
    label,
    items: rows.map((row) => ({ type, slug: row.slug, name: row.name }))
  });

  return [
    group("CHARACTER", "Characters", characters),
    group("LOCATION", "Places & regions", locations),
    group("FACTION", "Factions", factions),
    group("EVENT", "Events", events),
    group("ERA", "Eras", eras),
    group("ARTIFACT", "Artifacts", artifacts),
    group("SPECIES", "Peoples & species", species),
    group("STORY", "Stories", stories)
  ].filter((entry) => entry.items.length > 0);
};

export const getRevisionsForEntity = async (
  universeId: string,
  type: EntityType,
  entityId: string,
  take = 12
): Promise<RevisionRow[]> => {
  const rows = await prisma.revision.findMany({
    where: { universeId, entityType: type, entityId },
    orderBy: { createdAt: "desc" },
    take,
    include: { author: { select: { name: true } } }
  });
  return rows.map((row) => ({
    id: row.id,
    entityType: row.entityType,
    entityId: row.entityId,
    entityLabel: row.entityLabel,
    action: row.action,
    note: row.note,
    createdAt: row.createdAt,
    authorName: row.author?.name ?? null
  }));
};

export const getUniverseRevisions = async (universeId: string, take = 80): Promise<RevisionRow[]> => {
  const rows = await prisma.revision.findMany({
    where: { universeId },
    orderBy: { createdAt: "desc" },
    take,
    include: { author: { select: { name: true } } }
  });
  return rows.map((row) => ({
    id: row.id,
    entityType: row.entityType,
    entityId: row.entityId,
    entityLabel: row.entityLabel,
    action: row.action,
    note: row.note,
    createdAt: row.createdAt,
    authorName: row.author?.name ?? null
  }));
};

export const getMapWithFeatures = async (universeId: string): Promise<StudioMap | null> =>
  prisma.atlasMap.findFirst({
    where: { universeId },
    orderBy: { sortOrder: "asc" },
    include: {
      features: {
        orderBy: [{ sortOrder: "asc" }, { name: "asc" }]
      }
    }
  });

export const getLocationsForUniverse = async (universeId: string): Promise<LocationOption[]> =>
  prisma.location.findMany({
    where: { universeId },
    orderBy: { name: "asc" },
    select: { id: true, slug: true, name: true, kind: true }
  });

export const getErasForUniverse = async (universeId: string): Promise<EraOption[]> =>
  prisma.era.findMany({
    where: { universeId },
    orderBy: { order: "asc" },
    select: { slug: true, name: true }
  });

export const getSourcesForUniverse = async (universeId: string): Promise<Source[]> =>
  prisma.source.findMany({
    where: { universeId },
    orderBy: [{ kind: "asc" }, { title: "asc" }]
  });

type LabelRow = { id: string; slug: string; name: string };

const fetchEntityLabels = async (universeId: string, type: EntityType, ids: string[]): Promise<Map<string, LabelRow>> => {
  if (ids.length === 0) return new Map();
  const where = { universeId, id: { in: ids } };
  const select = { id: true, slug: true, name: true };
  let rows: LabelRow[] = [];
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

export const listRelations = async (universeId: string): Promise<StudioRelationRow[]> => {
  const relations = await prisma.relationship.findMany({
    where: { universeId },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }]
  });
  const idsByType = new Map<EntityType, Set<string>>();
  for (const relation of relations) {
    for (const [type, id] of [
      [relation.fromType, relation.fromId],
      [relation.toType, relation.toId]
    ] as Array<[EntityType, string]>) {
      const set = idsByType.get(type) ?? new Set<string>();
      set.add(id);
      idsByType.set(type, set);
    }
  }
  const maps = new Map<EntityType, Map<string, LabelRow>>();
  for (const [type, ids] of idsByType) {
    maps.set(type, await fetchEntityLabels(universeId, type, [...ids]));
  }
  return relations.map((relation) => {
    const from = maps.get(relation.fromType)?.get(relation.fromId);
    const to = maps.get(relation.toType)?.get(relation.toId);
    return {
      id: relation.id,
      fromType: relation.fromType,
      fromSlug: from?.slug ?? "unknown",
      fromName: from?.name ?? "Missing entry",
      toType: relation.toType,
      toSlug: to?.slug ?? "unknown",
      toName: to?.name ?? "Missing entry",
      kind: relation.kind,
      label: relation.label,
      description: relation.description,
      certainty: relation.certainty,
      status: relation.status
    };
  });
};
