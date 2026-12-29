import type { Certainty } from "@atlas/domain";

export const relationCertaintyLabels: Record<Certainty, string> = {
  ESTABLISHED: "Established",
  APPROXIMATE: "Approximate",
  DISPUTED: "Disputed account",
  RELATIVE: "Relative sequence"
};

export const relationStatusTone = (status: string): "accent" | "outline" | "draft" => {
  if (status === "PUBLISHED") return "accent";
  if (status === "REVIEW") return "outline";
  return "draft";
};
