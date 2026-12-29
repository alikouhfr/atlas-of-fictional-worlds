export const formatAdminDateTime = (value: Date): string =>
  new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(value);

export const formatAdminShortDateTime = (value: Date): string =>
  new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }).format(value);

export const adminStatusTone = (status: string): "accent" | "outline" | "draft" => {
  if (status === "PUBLISHED") return "accent";
  if (status === "REVIEW") return "outline";
  return "draft";
};
