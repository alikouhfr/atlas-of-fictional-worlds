"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@atlas/database";
import { contentStatusSchema, entityTypeSchema, isSafeRelativePath, type EntityType } from "@atlas/domain";
import { requireAdmin } from "@/features/administration";

const read = (formData: FormData, key: string): string => {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
};

const findRow = async (type: EntityType, id: string): Promise<{ id: string } | null> => {
  const select = { id: true };
  switch (type) {
    case "CHARACTER":
      return prisma.character.findUnique({ where: { id }, select });
    case "LOCATION":
      return prisma.location.findUnique({ where: { id }, select });
    case "FACTION":
      return prisma.faction.findUnique({ where: { id }, select });
    case "EVENT":
      return prisma.event.findUnique({ where: { id }, select });
    case "ERA":
      return prisma.era.findUnique({ where: { id }, select });
    case "ARTIFACT":
      return prisma.artifact.findUnique({ where: { id }, select });
    case "SPECIES":
      return prisma.species.findUnique({ where: { id }, select });
    case "STORY":
      return prisma.story.findUnique({ where: { id }, select });
  }
};

const updateStatus = async (
  type: EntityType,
  id: string,
  status: "DRAFT" | "REVIEW" | "PUBLISHED"
): Promise<object> => {
  const data = { status };
  switch (type) {
    case "CHARACTER":
      return prisma.character.update({ where: { id }, data });
    case "LOCATION":
      return prisma.location.update({ where: { id }, data });
    case "FACTION":
      return prisma.faction.update({ where: { id }, data });
    case "EVENT":
      return prisma.event.update({ where: { id }, data });
    case "ERA":
      return prisma.era.update({ where: { id }, data });
    case "ARTIFACT":
      return prisma.artifact.update({ where: { id }, data });
    case "SPECIES":
      return prisma.species.update({ where: { id }, data });
    case "STORY":
      return prisma.story.update({ where: { id }, data });
  }
};

export const setEntityStatusAction = async (formData: FormData): Promise<void> => {
  const admin = await requireAdmin();
  const universeSlug = read(formData, "universeSlug");
  const typeParsed = entityTypeSchema.safeParse(read(formData, "type"));
  const statusParsed = contentStatusSchema.safeParse(read(formData, "status"));
  const entityId = read(formData, "entityId");
  const returnPathRaw = read(formData, "returnPath");
  const returnPath = isSafeRelativePath(returnPathRaw) ? returnPathRaw : "/moderation";
  const back = (message: string): never =>
    redirect(`${returnPath}${returnPath.includes("?") ? "&" : "?"}error=${encodeURIComponent(message)}`);

  if (!typeParsed.success || !statusParsed.success || !entityId) return back("Invalid moderation request.");
  const type = typeParsed.data;
  const row = await findRow(type, entityId);
  if (!row) return back("That record no longer exists.");
  const updated = await updateStatus(type, entityId, statusParsed.data);
  const label = typeof (updated as { name?: unknown }).name === "string" ? String((updated as { name?: string }).name) : "Untitled";
  const universe = await prisma.universe.findUnique({ where: { slug: universeSlug }, select: { id: true } });
  if (universe) {
    await prisma.revision.create({
      data: {
        universeId: universe.id,
        entityType: type,
        entityId,
        entityLabel: label,
        action: "UPDATE",
        snapshot: JSON.parse(JSON.stringify(updated)),
        authorId: admin.id,
        note: `Status set to ${statusParsed.data} in Administration`
      }
    });
  }
  revalidatePath(`/${universeSlug}`, "layout");
  revalidatePath("/moderation");
  redirect(`${returnPath}${returnPath.includes("?") ? "&" : "?"}saved=${statusParsed.data.toLowerCase()}`);
};

