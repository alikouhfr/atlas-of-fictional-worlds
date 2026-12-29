import type { ContentStatus } from "@atlas/domain";

export const entityStatusTone = (status: ContentStatus): "accent" | "outline" | "draft" => {
  if (status === "PUBLISHED") return "accent";
  if (status === "REVIEW") return "outline";
  return "draft";
};

export const formatEntityUpdated = (value: Date): string =>
  new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric" }).format(value);
