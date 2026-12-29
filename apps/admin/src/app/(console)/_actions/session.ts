"use server";

import { signOut } from "@atlas/auth";

export const signOutAction = async (): Promise<void> => {
  await signOut({ redirectTo: "/login" });
};
