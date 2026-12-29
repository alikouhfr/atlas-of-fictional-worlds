import type { LocationKind } from "@atlas/domain";

export const locationKindLabel: Record<LocationKind, string> = {
  REGION: "Region",
  SETTLEMENT: "Settlement",
  LANDMARK: "Landmark"
};

export const locationKindOrder: LocationKind[] = ["REGION", "SETTLEMENT", "LANDMARK"];
