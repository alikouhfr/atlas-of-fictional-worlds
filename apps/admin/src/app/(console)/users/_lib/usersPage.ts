export const userSavedCopy: Record<string, string> = {
  created: "Account created. Share the temporary password with its owner through a secure channel.",
  updated: "Account updated. Role and access changes take effect on the user’s next request."
};

export const userRoleLabel: Record<string, string> = {
  ADMIN: "Admin",
  EDITOR: "Editor",
  VIEWER: "Viewer"
};

export const userRoleHelp = (role: string): string => {
  if (role === "ADMIN") return "Administration + World Studio";
  if (role === "EDITOR") return "World Studio only";
  return "No authoring access";
};
