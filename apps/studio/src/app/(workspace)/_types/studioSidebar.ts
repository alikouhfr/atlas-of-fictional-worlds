import type { StudioEntityType } from "@/features/authoring";

export type SidebarUniverse = {
  slug: string;
  title: string;
  ordinal: number;
  editionLabel: string;
};

export type StudioSidebarProps = {
  universes: SidebarUniverse[];
  user: { name: string; role: string };
  isAdmin: boolean;
  adminUrl: string;
  webUrl: string;
  entityTypes: StudioEntityType[];
};
