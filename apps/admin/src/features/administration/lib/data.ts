import { prisma } from "@atlas/database";
import type {
  AdminRevisionRow,
  AdminStats,
  AdminUniverseRow,
  AdminUserRow,
  ModerationRow
} from "../types";
import type { ContentStatus, EntityType } from "@atlas/domain";

export const moderationTypes: EntityType[] = [
  "CHARACTER",
  "LOCATION",
  "FACTION",
  "EVENT",
  "ERA",
  "ARTIFACT",
  "SPECIES",
  "STORY"
];

export const fetchEntitiesByStatus = async (
  types: ContentStatus[],
  type: EntityType,
  universeId?: string
): Promise<ModerationRow[]> => {
  const where = { status: { in: types }, ...(universeId ? { universeId } : {}) };
  const args = {
    where,
    orderBy: { updatedAt: "desc" as const },
    select: {
      id: true,
      slug: true,
      name: true,
      status: true,
      updatedAt: true,
      universe: { select: { slug: true, title: true } }
    }
  };
  let rows: Array<{
    id: string;
    slug: string;
    name: string;
    status: ContentStatus;
    updatedAt: Date;
    universe: { slug: string; title: string };
  }> = [];
  switch (type) {
    case "CHARACTER":
      rows = await prisma.character.findMany(args);
      break;
    case "LOCATION":
      rows = await prisma.location.findMany(args);
      break;
    case "FACTION":
      rows = await prisma.faction.findMany(args);
      break;
    case "EVENT":
      rows = await prisma.event.findMany(args);
      break;
    case "ERA":
      rows = await prisma.era.findMany(args);
      break;
    case "ARTIFACT":
      rows = await prisma.artifact.findMany(args);
      break;
    case "SPECIES":
      rows = await prisma.species.findMany(args);
      break;
    case "STORY":
      rows = await prisma.story.findMany(args);
      break;
  }
  return rows.map((row) => ({
    id: row.id,
    type,
    slug: row.slug,
    name: row.name,
    status: row.status,
    updatedAt: row.updatedAt,
    universeSlug: row.universe.slug,
    universeTitle: row.universe.title
  }));
};

export const listModerationEntities = async (statusFilter: ContentStatus[], universeSlug?: string): Promise<ModerationRow[]> => {
  const universe = universeSlug ? await prisma.universe.findUnique({ where: { slug: universeSlug }, select: { id: true } }) : null;
  if (universeSlug && !universe) return [];
  const groups = await Promise.all(
    moderationTypes.map((type) => fetchEntitiesByStatus(statusFilter, type, universe?.id))
  );
  return groups.flat().sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
};

export const countModerationQueue = async (): Promise<number> => {
  const counts = await Promise.all(
    moderationTypes.map((type) => fetchEntitiesByStatus(["DRAFT", "REVIEW"], type))
  );
  return counts.reduce((sum, rows) => sum + rows.length, 0);
};

export const listUniverses = async (): Promise<AdminUniverseRow[]> =>
  prisma.universe.findMany({
    orderBy: { ordinal: "asc" },
    include: {
      _count: {
        select: {
          characters: true,
          locations: true,
          factions: true,
          events: true,
          sources: true,
          revisions: true
        }
      }
    }
  });

export const listUsers = async (): Promise<AdminUserRow[]> =>
  prisma.user.findMany({
    orderBy: [{ role: "asc" }, { name: "asc" }],
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      active: true,
      createdAt: true,
      _count: { select: { revisions: true } }
    }
  });

export const getAdminStats = async (): Promise<AdminStats> => {
  const [userCount, activeAdminCount, universeCount, publishedUniverseCount, sourceCount, revisionCount, queueCount] = await Promise.all([
    prisma.user.count(),
    prisma.user.count({ where: { role: "ADMIN", active: true } }),
    prisma.universe.count(),
    prisma.universe.count({ where: { status: "PUBLISHED" } }),
    prisma.source.count(),
    prisma.revision.count(),
    countModerationQueue()
  ]);
  return { userCount, activeAdminCount, universeCount, publishedUniverseCount, sourceCount, revisionCount, queueCount };
};

export const listAdminRevisions = async (limit = 120, universeSlug?: string): Promise<AdminRevisionRow[]> => {
  const rows = await prisma.revision.findMany({
    where: universeSlug ? { universe: { slug: universeSlug } } : undefined,
    orderBy: { createdAt: "desc" },
    take: limit,
    include: {
      universe: { select: { slug: true, title: true } },
      author: { select: { name: true } }
    }
  });
  return rows.map((row) => ({
    id: row.id,
    universeSlug: row.universe.slug,
    universeTitle: row.universe.title,
    entityType: row.entityType,
    entityLabel: row.entityLabel,
    action: row.action,
    note: row.note,
    createdAt: row.createdAt,
    authorName: row.author?.name ?? null
  }));
};

