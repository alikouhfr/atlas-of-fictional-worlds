import type { Universe } from "@atlas/database";
import type { ContentStatus, EntityType, Role } from "@atlas/domain";

export type ModerationRow = {
  id: string;
  type: EntityType;
  slug: string;
  name: string;
  status: ContentStatus;
  updatedAt: Date;
  universeSlug: string;
  universeTitle: string;
};

export type AdminUniverseRow = Universe & {
  _count: {
    characters: number;
    locations: number;
    factions: number;
    events: number;
    sources: number;
    revisions: number;
  };
};

export type AdminUserRow = {
  id: string;
  name: string;
  email: string;
  role: Role;
  active: boolean;
  createdAt: Date;
  _count: { revisions: number };
};

export type AdminStats = {
  userCount: number;
  activeAdminCount: number;
  universeCount: number;
  publishedUniverseCount: number;
  sourceCount: number;
  revisionCount: number;
  queueCount: number;
};

export type AdminRevisionRow = {
  id: string;
  universeSlug: string;
  universeTitle: string;
  entityType: EntityType;
  entityLabel: string | null;
  action: string;
  note: string | null;
  createdAt: Date;
  authorName: string | null;
};

