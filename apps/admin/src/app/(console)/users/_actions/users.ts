"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { hash } from "bcryptjs";
import { prisma } from "@atlas/database";
import { userCreateSchema, userUpdateSchema, type Role } from "@atlas/domain";
import { requireAdmin } from "@/features/administration";

const read = (formData: FormData, key: string): string => {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
};

const fail = (message: string): never => {
  redirect(`/users?error=${encodeURIComponent(message)}`);
};

export const createUserAction = async (formData: FormData): Promise<void> => {
  await requireAdmin();
  const parsed = userCreateSchema.safeParse({
    name: read(formData, "name"),
    email: read(formData, "email").toLowerCase(),
    password: read(formData, "password"),
    role: read(formData, "role")
  });
  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message ?? "Check the account fields.");
  }
  const existing = await prisma.user.findUnique({ where: { email: parsed.data.email }, select: { id: true } });
  if (existing) return fail("An account with that email already exists.");
  const passwordHash = await hash(parsed.data.password, 10);
  await prisma.user.create({
    data: {
      email: parsed.data.email,
      name: parsed.data.name,
      passwordHash,
      role: parsed.data.role
    }
  });
  revalidatePath("/users");
  redirect("/users?saved=created");
};

export const updateUserAction = async (formData: FormData): Promise<void> => {
  const admin = await requireAdmin();
  const userId = read(formData, "userId");
  const parsed = userUpdateSchema.safeParse({
    name: read(formData, "name"),
    role: read(formData, "role"),
    active: formData.get("active") === "on"
  });
  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message ?? "Check the account fields.");
  }
  const target = await prisma.user.findUnique({ where: { id: userId } });
  if (!target) return fail("That account no longer exists.");

  const losingAdmin = target.role === "ADMIN" && target.active && (parsed.data.role !== "ADMIN" || !parsed.data.active);
  if (losingAdmin) {
    if (target.id === admin.id) {
      return fail("You cannot deactivate or demote your own administrator account.");
    }
    const otherAdmins = await prisma.user.count({
      where: { id: { not: target.id }, role: "ADMIN", active: true }
    });
    if (otherAdmins === 0) {
      return fail("At least one active administrator must remain.");
    }
  }

  await prisma.user.update({
    where: { id: target.id },
    data: {
      name: parsed.data.name,
      role: parsed.data.role as Role,
      active: parsed.data.active
    }
  });
  revalidatePath("/users");
  redirect("/users?saved=updated");
};
