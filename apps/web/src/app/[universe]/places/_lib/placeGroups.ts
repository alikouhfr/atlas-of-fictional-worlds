import type { PlaceGroup } from "../_types/page";

export const placeGroups: PlaceGroup[] = [
  { kind: "REGION", label: "Regions", note: "Territories and lands that hold other places." },
  { kind: "SETTLEMENT", label: "Settlements", note: "Cities, towns, houses and strongholds." },
  { kind: "LANDMARK", label: "Landmarks", note: "Single sites that carry their own history." }
];
