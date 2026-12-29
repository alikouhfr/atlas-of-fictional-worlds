import { prisma } from "@atlas/database";
import type { EntityType } from "@atlas/domain";

export const resolveEntityId = async (universeId: string, type: EntityType, slug: string): Promise<string | null> => {
  const where = { universeId_slug: { universeId, slug } };
  const select = { id: true };
  switch (type) {
    case "CHARACTER": {
      const row = await prisma.character.findUnique({ where, select });
      return row?.id ?? null;
    }
    case "LOCATION": {
      const row = await prisma.location.findUnique({ where, select });
      return row?.id ?? null;
    }
    case "FACTION": {
      const row = await prisma.faction.findUnique({ where, select });
      return row?.id ?? null;
    }
    case "EVENT": {
      const row = await prisma.event.findUnique({ where, select });
      return row?.id ?? null;
    }
    case "ERA": {
      const row = await prisma.era.findUnique({ where, select });
      return row?.id ?? null;
    }
    case "ARTIFACT": {
      const row = await prisma.artifact.findUnique({ where, select });
      return row?.id ?? null;
    }
    case "SPECIES": {
      const row = await prisma.species.findUnique({ where, select });
      return row?.id ?? null;
    }
    case "STORY": {
      const row = await prisma.story.findUnique({ where, select });
      return row?.id ?? null;
    }
  }
};

export const parseEntityRef = (raw: string): { type: EntityType; slug: string } | null => {
  const [type, slug] = raw.split(":");
  const allowed: EntityType[] = ["CHARACTER", "LOCATION", "FACTION", "EVENT", "ERA", "ARTIFACT", "SPECIES", "STORY"];
  if (!slug || !allowed.includes(type as EntityType)) return null;
  return { type: type as EntityType, slug };
};
