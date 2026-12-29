import type { SourceKind } from "@atlas/domain";

export const sourceKindLabel: Record<SourceKind, string> = {
  PRIMARY: "Primary work",
  SECONDARY: "Secondary",
  REFERENCE: "Reference"
};

export const sourceHost = (url: string | null): string => {
  if (!url) return "—";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
};
