import type { EntityType } from "@atlas/domain";
import { entityTypeMeta } from "@atlas/domain";
import type { StudioEntityType } from "../types";

export const studioEntityTypes: StudioEntityType[] = (Object.keys(entityTypeMeta) as EntityType[]).map((type) => ({
  type,
  path: entityTypeMeta[type].adminPath,
  label: entityTypeMeta[type].label,
  plural: entityTypeMeta[type].plural,
  publicSegment: entityTypeMeta[type].segment
}));

export const resolveStudioType = (path: string): StudioEntityType | null =>
  studioEntityTypes.find((entry) => entry.path === path) ?? null;
