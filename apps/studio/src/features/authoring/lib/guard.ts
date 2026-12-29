import { canAccessStudio, getSessionUser, type SessionUser } from "@atlas/auth";

export const requireEditor = async (): Promise<SessionUser> => {
  const user = await getSessionUser();
  if (!user || !canAccessStudio(user)) {
    throw new Error("Authoring access is required for this action.");
  }
  return user;
};
