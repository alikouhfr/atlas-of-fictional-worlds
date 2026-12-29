import type { ReactNode } from "react";
import type { Certainty } from "@atlas/domain";
import type { RelationView } from "@/features/atlas";

export type ProseProps = {
  body: string;
  lede?: boolean;
  className?: string;
};

export type CertaintyBadgeProps = {
  certainty: Certainty;
  className?: string;
};

export type RelationGroupProps = {
  title: string;
  direction: "out" | "in";
  items: RelationView[];
};

export type RelationsListProps = {
  relations: RelationView[];
  emptyText?: string;
};

export type SourceItem = {
  id: string;
  title: string;
  author: string | null;
  kind: string;
  year: string | null;
  publisher: string | null;
  url: string | null;
  note: string | null;
};

export type SourcesListProps = {
  sources: SourceItem[];
  emptyText?: string;
};

export type RecordPageProps = {
  universeSlug: string;
  universeTitle: string;
  backHref: string;
  backLabel: string;
  kindLabel: string;
  record: { name: string; summary: string; body: string };
  meta: Array<[string, string]>;
  relations: RelationView[];
  sources: SourceItem[];
  focusType: "ARTIFACT" | "SPECIES" | "STORY";
  focusSlug: string;
  aside?: ReactNode;
};

export type UniverseTabsProps = {
  slug: string;
};

export type UniverseTab = {
  label: string;
  href: string;
};
