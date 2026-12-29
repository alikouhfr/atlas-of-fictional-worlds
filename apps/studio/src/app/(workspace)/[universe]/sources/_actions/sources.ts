"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@atlas/database";
import { sourceInputSchema } from "@atlas/domain";
import { readField, optionalField } from "@/features/authoring";
import { requireEditor } from "@/features/authoring";

const fail = (universeSlug: string, message: string): never => {
  redirect(`/${universeSlug}/sources?error=${encodeURIComponent(message)}`);
};

export const saveSourceAction = async (formData: FormData): Promise<void> => {
  await requireEditor();
  const universeSlug = readField(formData, "universeSlug");
  const originalSlug = readField(formData, "originalSlug");
  const parsed = sourceInputSchema.safeParse({
    slug: readField(formData, "slug"),
    title: readField(formData, "title"),
    author: optionalField(readField(formData, "author")),
    kind: readField(formData, "kind") || "REFERENCE",
    year: optionalField(readField(formData, "year")),
    publisher: optionalField(readField(formData, "publisher")),
    url: readField(formData, "url") || undefined,
    note: optionalField(readField(formData, "note"))
  });
  if (!parsed.success) {
    const message = parsed.error.issues[0]?.message ?? "Check the source fields.";
    return fail(universeSlug, message);
  }
  const universe = await prisma.universe.findUnique({ where: { slug: universeSlug }, select: { id: true } });
  if (!universe) redirect("/");

  const data = {
    slug: parsed.data.slug,
    title: parsed.data.title,
    author: parsed.data.author ?? null,
    kind: parsed.data.kind,
    year: parsed.data.year ?? null,
    publisher: parsed.data.publisher ?? null,
    url: parsed.data.url && parsed.data.url.length > 0 ? parsed.data.url : null,
    note: parsed.data.note ?? null
  };

  if (originalSlug && originalSlug !== parsed.data.slug) {
    const taken = await prisma.source.findUnique({
      where: { universeId_slug: { universeId: universe.id, slug: parsed.data.slug } },
      select: { id: true }
    });
    if (taken) return fail(universeSlug, "That source slug is already in use.");
  }
  if (!originalSlug) {
    const taken = await prisma.source.findUnique({
      where: { universeId_slug: { universeId: universe.id, slug: parsed.data.slug } },
      select: { id: true }
    });
    if (taken) return fail(universeSlug, "That source slug is already in use.");
    await prisma.source.create({ data: { universeId: universe.id, ...data } });
  } else {
    await prisma.source.update({
      where: { universeId_slug: { universeId: universe.id, slug: originalSlug } },
      data
    });
  }
  revalidatePath(`/${universeSlug}/sources`);
  redirect(`/${universeSlug}/sources?saved=1`);
};

export const deleteSourceAction = async (formData: FormData): Promise<void> => {
  await requireEditor();
  const universeSlug = readField(formData, "universeSlug");
  const slug = readField(formData, "slug");
  const universe = await prisma.universe.findUnique({ where: { slug: universeSlug }, select: { id: true } });
  if (universe) {
    await prisma.source.deleteMany({ where: { universeId: universe.id, slug } });
  }
  revalidatePath(`/${universeSlug}/sources`);
  redirect(`/${universeSlug}/sources?saved=deleted`);
};
