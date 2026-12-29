import type { Certainty, ContentStatus, EntityType } from "@atlas/domain";
import type { EntityFormRecord, RevisionRow, SourceOption } from "@/features/authoring";

export type FormOption = {
  slug: string;
  name: string;
};

export type FormValues = {
  slug: string;
  name: string;
  status: ContentStatus;
  summary: string;
  body: string;
  epithet: string;
  born: string;
  died: string;
  people: string;
  role: string;
  kind: string;
  parentSlug: string;
  seat: string;
  motto: string;
  accent: string;
  dateLabel: string;
  sortYear: string;
  certainty: Certainty;
  eraSlug: string;
  order: string;
  startLabel: string;
  endLabel: string;
  year: string;
  medium: string;
  sources: string[];
};

export type EntityEditorProps = {
  universeSlug: string;
  universeTitle: string;
  type: EntityType;
  adminPath: string;
  record: EntityFormRecord;
  isEdit: boolean;
  sources: SourceOption[];
  selectedSourceIds: string[];
  locationOptions: FormOption[];
  eraOptions: FormOption[];
  revisions: RevisionRow[];
  publicHref: string | null;
  initialError?: string;
  initialSaved?: boolean;
};

export type FieldErrorProps = {
  message?: string;
};

export type EntitySaveResult = {
  ok: boolean;
  slug?: string;
  error?: string;
  fieldErrors?: Record<string, string>;
};

export type EditorResult = {
  error?: string;
  fieldErrors?: Record<string, string>;
  saved?: boolean;
};
