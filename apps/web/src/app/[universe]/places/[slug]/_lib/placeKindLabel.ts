export const placeKindLabel = (kind: string): string => {
  if (kind === "REGION") return "Region";
  if (kind === "SETTLEMENT") return "Settlement";
  return "Landmark";
};
