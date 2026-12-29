import { prisma } from "@atlas/database";

import type { RevisionInput } from "../types";

export const recordRevision = async (input: RevisionInput): Promise<void> => {
  await prisma.revision.create({
    data: {
      universeId: input.universeId,
      entityType: input.entityType,
      entityId: input.entityId,
      entityLabel: input.entityLabel,
      action: input.action,
      snapshot: JSON.parse(JSON.stringify(input.snapshot)),
      authorId: input.authorId,
      note: input.note ?? null
    }
  });
};
