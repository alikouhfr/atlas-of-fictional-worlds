"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@atlas/database";
import { splitLines, universeInputSchema } from "@atlas/domain";
import { readField, optionalField } from "@/features/authoring";
import { requireEditor } from "@/features/authoring";

export const saveUniverseAction = async (formData: FormData): Promise<void> => {
  await requireEditor();
  const slug = readField(formData, "slug");
  const parsed = universeInputSchema.safeParse({
    title: readField(formData, "title"),
    author: readField(formData, "author"),
    tagline: readField(formData, "tagline"),
    editionLabel: readField(formData, "editionLabel"),
    overviewTitle: readField(formData, "overviewTitle"),
    overview: readField(formData, "overview"),
    timelineNote: optionalField(readField(formData, "timelineNote")),
    primaryWorks: splitLines(readField(formData, "primaryWorks")),
    status: readField(formData, "status") || "PUBLISHED"
  });
  if (!parsed.success) {
    const message = parsed.error.issues[0]?.message ?? "Check the values in the form.";
    redirect(`/${slug}?error=${encodeURIComponent(message)}`);
  }
  const universe = await prisma.universe.findUnique({ where: { slug }, select: { id: true } });
  if (!universe) redirect("/?error=universe-missing");
  await prisma.universe.update({
    where: { id: universe.id },
    data: {
      title: parsed.data.title,
      author: parsed.data.author,
      tagline: parsed.data.tagline,
      editionLabel: parsed.data.editionLabel,
      overviewTitle: parsed.data.overviewTitle,
      overview: parsed.data.overview,
      timelineNote: parsed.data.timelineNote ?? null,
      primaryWorks: parsed.data.primaryWorks,
      status: parsed.data.status
    }
  });
  revalidatePath(`/${slug}`, "layout");
  redirect(`/${slug}?saved=1`);
};
