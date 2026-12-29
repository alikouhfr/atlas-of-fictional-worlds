import { canAccessAdmin, getSessionUser, type SessionUser } from "@atlas/auth";

export const requireAdmin = async (): Promise<SessionUser> => {
  const user = await getSessionUser();
  if (!user || !canAccessAdmin(user)) {
    throw new Error("Administrator access is required for this action.");
  }
  return user;
};
