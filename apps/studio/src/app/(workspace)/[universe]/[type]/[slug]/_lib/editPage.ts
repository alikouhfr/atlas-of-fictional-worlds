export const editErrorCopy = (code: string): string | undefined => {
  if (code === "bad-snapshot") return "That revision could not be read back into the current entry shape.";
  if (code === "revision-not-found") return "The selected revision no longer exists.";
  return code ? "The requested action could not be completed." : undefined;
};
