"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@atlas/database";
import { certaintySchema, relationKindSchema } from "@atlas/domain";
import { parseEntityRef, resolveEntityId } from "@/features/authoring";
import { readField } from "@/features/authoring";
import { requireEditor } from "@/features/authoring";
import { recordRevision } from "@/features/authoring";

const fail = (universeSlug: string, message: string): never => {
  redirect(`/${universeSlug}/relations?error=${encodeURIComponent(message)}`);
};

export const saveRelationshipAction = async (formData: FormData): Promise<void> => {
  const user = await requireEditor();
  const universeSlug = readField(formData, "universeSlug");
  const relationId = readField(formData, "relationId");
  const fromRef = parseEntityRef(readField(formData, "from"));
  const toRef = parseEntityRef(readField(formData, "to"));
  if (!fromRef || !toRef) return fail(universeSlug, "Choose both an origin and a destination entry.");
  const kindParsed = relationKindSchema.safeParse(readField(formData, "kind"));
  const certaintyParsed = certaintySchema.safeParse(readField(formData, "certainty") || "ESTABLISHED");
  if (!kindParsed.success) return fail(universeSlug, "Choose a valid relation kind.");
  if (!certaintyParsed.success) return fail(universeSlug, "Choose a valid certainty.");
  const label = readField(formData, "label");
  const description = readField(formData, "description");
  const status = readField(formData, "status") || "PUBLISHED";
  if (!label) return fail(universeSlug, "Give the thread a short label.");
  if (fromRef.type === toRef.type && fromRef.slug === toRef.slug) return fail(universeSlug, "A thread cannot join an entry to itself.");
  if (!["DRAFT", "REVIEW", "PUBLISHED"].includes(status)) return fail(universeSlug, "Unknown status.");

  const universe = await prisma.universe.findUnique({ where: { slug: universeSlug }, select: { id: true, slug: true } });
  if (!universe) redirect("/");
  const fromId = await resolveEntityId(universe.id, fromRef.type, fromRef.slug);
  const toId = await resolveEntityId(universe.id, toRef.type, toRef.slug);
  if (!fromId || !toId) return fail(universeSlug, "One of the chosen entries no longer exists.");

  const data = {
    universeId: universe.id,
    fromType: fromRef.type,
    fromId: fromId as string,
    toType: toRef.type,
    toId: toId as string,
    kind: kindParsed.data,
    label,
    description,
    certainty: certaintyParsed.data,
    status: status as "DRAFT" | "REVIEW" | "PUBLISHED"
  };

  try {
    if (relationId) {
      await prisma.relationship.update({ where: { id: relationId }, data });
    } else {
      const created = await prisma.relationship.create({ data });
      await recordRevision({
        universeId: universe.id,
        entityType: toRef.type,
        entityId: toId as string,
        entityLabel: label,
        action: "UPDATE",
        snapshot: created,
        authorId: user.id,
        note: `Added thread from ${fromRef.slug}`
      });
    }
  } catch {
    return fail(universeSlug, "That exact thread already exists. Change the label or the endpoints.");
  }
  revalidatePath(`/${universeSlug}/relations`);
  redirect(`/${universeSlug}/relations?saved=1`);
};

export const deleteRelationshipAction = async (formData: FormData): Promise<void> => {
  await requireEditor();
  const universeSlug = readField(formData, "universeSlug");
  const relationId = readField(formData, "relationId");
  const relation = await prisma.relationship.findUnique({ where: { id: relationId }, select: { universeId: true } });
  if (relation) {
    const universe = await prisma.universe.findUnique({ where: { id: relation.universeId }, select: { slug: true } });
    if (universe && universe.slug === universeSlug) {
      await prisma.relationship.delete({ where: { id: relationId } });
    }
  }
  revalidatePath(`/${universeSlug}/relations`);
  redirect(`/${universeSlug}/relations?saved=deleted`);
};
