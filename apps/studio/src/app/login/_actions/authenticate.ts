"use server";

import { redirect } from "next/navigation";
import { AuthError, signIn } from "@atlas/auth";
import { isSafeRelativePath, loginSchema } from "@atlas/domain";

export const authenticateAction = async (formData: FormData): Promise<void> => {
  const parsed = loginSchema.safeParse({
    email: String(formData.get("email") ?? "").toLowerCase(),
    password: String(formData.get("password") ?? "")
  });
  const nextValue = String(formData.get("next") ?? "/");
  const redirectTo = isSafeRelativePath(nextValue) ? nextValue : "/";
  if (!parsed.success) redirect(`/login?error=invalid&next=${encodeURIComponent(redirectTo)}`);
  try {
    await signIn("credentials", {
      email: parsed.data.email,
      password: parsed.data.password,
      redirectTo
    });
  } catch (caught) {
    if (caught instanceof AuthError) {
      redirect(`/login?error=invalid&next=${encodeURIComponent(redirectTo)}`);
    }
    throw caught;
  }
};
