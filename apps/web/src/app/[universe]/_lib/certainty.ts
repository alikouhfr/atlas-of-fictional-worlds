import type { Certainty } from "@atlas/domain";

export const certaintyLabel = (certainty: Certainty): string | null => {
  switch (certainty) {
    case "ESTABLISHED":
      return null;
    case "APPROXIMATE":
      return "Approximate";
    case "DISPUTED":
      return "Disputed account";
    case "RELATIVE":
      return "Relative sequence";
  }
};

export const certaintyTone = (certainty: Certainty): "outline" | "signal" | "neutral" => {
  switch (certainty) {
    case "DISPUTED":
      return "signal";
    case "APPROXIMATE":
      return "outline";
    default:
      return "neutral";
  }
};
