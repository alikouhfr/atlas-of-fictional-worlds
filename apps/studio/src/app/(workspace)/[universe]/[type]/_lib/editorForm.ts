import type { ContentStatus } from "@atlas/domain";
import type { EntityFormRecord } from "@/features/authoring";
import type { FormValues } from "../_types/editor";

export const kindOptionLabels: Record<string, string> = {
  REGION: "Region",
  SETTLEMENT: "Settlement",
  LANDMARK: "Landmark",
  HOUSE: "House",
  REALM: "Realm",
  ORDER: "Order",
  INSTITUTION: "Institution",
  ORGANIZATION: "Organization",
  OTHER: "Other"
};

export const statusLabels: Record<ContentStatus, string> = {
  DRAFT: "Draft",
  REVIEW: "In review",
  PUBLISHED: "Published"
};

export const revisionActionTone = (action: string): "accent" | "outline" | "signal" | "draft" => {
  if (action === "CREATE") return "accent";
  if (action === "DELETE") return "signal";
  if (action === "RESTORE") return "outline";
  return "draft";
};

export const formatRevisionDate = (value: Date | string): string =>
  new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(
    new Date(value)
  );

export const toFormValues = (record: EntityFormRecord, sourceIds: string[]): FormValues => ({
  slug: record.slug,
  name: record.name,
  status: record.status,
  summary: record.summary,
  body: record.body,
  epithet: record.epithet,
  born: record.born,
  died: record.died,
  people: record.people,
  role: record.role,
  kind: record.kind,
  parentSlug: record.parentSlug,
  seat: record.seat,
  motto: record.motto,
  accent: record.accent,
  dateLabel: record.dateLabel,
  sortYear: String(record.sortYear),
  certainty: record.certainty,
  eraSlug: record.eraSlug,
  order: String(record.order),
  startLabel: record.startLabel,
  endLabel: record.endLabel,
  year: record.year,
  medium: record.medium,
  sources: sourceIds
});

export const entityTextFields: Array<keyof FormValues> = [
  "slug",
  "name",
  "status",
  "summary",
  "body",
  "epithet",
  "born",
  "died",
  "people",
  "role",
  "kind",
  "parentSlug",
  "seat",
  "motto",
  "accent",
  "dateLabel",
  "sortYear",
  "certainty",
  "eraSlug",
  "order",
  "startLabel",
  "endLabel",
  "year",
  "medium"
];
