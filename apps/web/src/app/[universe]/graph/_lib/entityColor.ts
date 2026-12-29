import type { EntityType } from "@atlas/domain";

export const entityColor = (type: EntityType): string => {
  switch (type) {
    case "CHARACTER":
      return "var(--atlas-type-character)";
    case "FACTION":
      return "var(--atlas-type-faction)";
    case "LOCATION":
      return "var(--atlas-type-location)";
    case "EVENT":
      return "var(--atlas-type-event)";
    case "ARTIFACT":
      return "var(--atlas-type-artifact)";
    default:
      return "var(--atlas-type-lore)";
  }
};
