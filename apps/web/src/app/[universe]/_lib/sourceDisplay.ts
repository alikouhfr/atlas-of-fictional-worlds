export const kindTone = (kind: string): "accent" | "neutral" | "draft" => {
  if (kind === "PRIMARY") return "accent";
  if (kind === "SECONDARY") return "neutral";
  return "draft";
};

export const kindLabel = (kind: string): string => {
  if (kind === "PRIMARY") return "Primary";
  if (kind === "SECONDARY") return "Secondary";
  return "Reference";
};

export const hostOf = (url: string): string => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
};
