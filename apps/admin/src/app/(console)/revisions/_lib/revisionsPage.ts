export const adminRevisionActionTone = (action: string): "accent" | "outline" | "signal" | "draft" => {
  if (action === "CREATE") return "accent";
  if (action === "DELETE") return "signal";
  if (action === "RESTORE") return "outline";
  return "draft";
};
