"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@atlas/database";
import { contentStatusSchema } from "@atlas/domain";
import { requireAdmin } from "@/features/administration";

const read = (formData: FormData, key: string): string => {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
};

const fail = (message: string): never => {
  redirect(`/universes?error=${encodeURIComponent(message)}`);
};

export const setUniverseStatusAction = async (formData: FormData): Promise<void> => {
  await requireAdmin();
  const universeSlug = read(formData, "universeSlug");
  const parsed = contentStatusSchema.safeParse(read(formData, "status"));
  if (!parsed.success) return fail("Unknown universe status.");
  const universe = await prisma.universe.findUnique({ where: { slug: universeSlug }, select: { id: true, slug: true } });
  if (!universe) return fail("That universe no longer exists.");
  await prisma.universe.update({ where: { id: universe.id }, data: { status: parsed.data } });
  revalidatePath(`/${universe.slug}`, "layout");
  revalidatePath("/universes");
  redirect(`/universes?saved=${parsed.data.toLowerCase()}`);
};
