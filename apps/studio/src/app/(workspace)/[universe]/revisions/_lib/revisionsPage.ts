export const revisionHistoryActionTone = (action: string): "accent" | "outline" | "signal" | "draft" => {
  if (action === "CREATE") return "accent";
  if (action === "DELETE") return "signal";
  if (action === "RESTORE") return "outline";
  return "draft";
};

export const formatRevisionHistoryDate = (value: Date): string =>
  new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(value);
