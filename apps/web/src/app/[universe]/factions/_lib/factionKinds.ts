import type { FactionKind } from "@atlas/domain";

export const factionKindOrder: FactionKind[] = ["HOUSE", "REALM", "ORDER", "INSTITUTION", "ORGANIZATION", "OTHER"];

export const factionKindTitle: Record<FactionKind, string> = {
  HOUSE: "Houses",
  REALM: "Realms & crowns",
  ORDER: "Orders",
  INSTITUTION: "Institutions",
  ORGANIZATION: "Organizations",
  OTHER: "Other bodies"
};
