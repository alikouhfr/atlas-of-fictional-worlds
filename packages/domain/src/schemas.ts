import { z } from "zod";
import {
  CERTAINTIES,
  CONTENT_STATUSES,
  ENTITY_TYPES,
  FACTION_KINDS,
  LOCATION_KINDS,
  MAP_FEATURE_KINDS,
  RELATION_KINDS,
  ROLES,
  SOURCE_KINDS,
  THEME_KEYS
} from "./types";

export const slugSchema = z
  .string()
  .trim()
  .min(1)
  .max(80)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, digits and single hyphens.");

export const contentStatusSchema = z.enum(CONTENT_STATUSES);
export const entityTypeSchema = z.enum(ENTITY_TYPES);
export const relationKindSchema = z.enum(RELATION_KINDS);
export const certaintySchema = z.enum(CERTAINTIES);
export const locationKindSchema = z.enum(LOCATION_KINDS);
export const factionKindSchema = z.enum(FACTION_KINDS);
export const mapFeatureKindSchema = z.enum(MAP_FEATURE_KINDS);
export const sourceKindSchema = z.enum(SOURCE_KINDS);
export const roleSchema = z.enum(ROLES);
export const themeKeySchema = z.enum(THEME_KEYS);

const text = (max: number, min = 1) => z.string().trim().min(min).max(max);
const optionalText = (max: number) => z.string().trim().max(max).optional();
const hexColor = z.string().regex(/^#[0-9a-fA-F]{6}$/, "Use a six-digit hex colour.");

export const geoJsonGeometrySchema = z.object({
  type: z.enum(["Point", "MultiPoint", "LineString", "MultiLineString", "Polygon", "MultiPolygon"]),
  coordinates: z.union([
    z.array(z.number()),
    z.array(z.array(z.number())),
    z.array(z.array(z.array(z.number()))),
    z.array(z.array(z.array(z.array(z.number()))))
  ])
});

export const mapFeaturePropertiesSchema = z.record(
  z.string(),
  z.union([z.string(), z.number(), z.boolean()])
);

export const entityBaseSchema = z.object({
  slug: slugSchema,
  name: text(140),
  summary: text(700),
  body: text(14000),
  status: contentStatusSchema.default("PUBLISHED")
});

export const characterSchema = entityBaseSchema.extend({
  epithet: text(160, 0).default(""),
  born: optionalText(120),
  died: optionalText(120),
  people: optionalText(120),
  role: optionalText(160)
});

export const locationSchema = entityBaseSchema.extend({
  kind: locationKindSchema,
  parentSlug: slugSchema.optional()
});

export const factionSchema = entityBaseSchema.extend({
  kind: factionKindSchema,
  seat: optionalText(160),
  motto: optionalText(200),
  accent: hexColor.optional()
});

export const eventSchema = entityBaseSchema.extend({
  dateLabel: text(120),
  sortYear: z.number().int().min(-100000).max(100000),
  certainty: certaintySchema.default("ESTABLISHED"),
  eraSlug: slugSchema.optional()
});

export const eraSchema = entityBaseSchema.extend({
  order: z.number().int().min(0).max(999),
  startLabel: optionalText(120),
  endLabel: optionalText(120)
});

export const artifactSchema = entityBaseSchema.extend({
  kind: text(100, 0).default("")
});

export const speciesSchema = entityBaseSchema.extend({
  kind: text(100, 0).default("")
});

export const storySchema = entityBaseSchema.extend({
  year: text(60),
  medium: text(60, 0).default("Novel"),
  order: z.number().int().min(0).max(999)
});

export const relationshipSchema = z.object({
  fromType: entityTypeSchema,
  fromSlug: slugSchema,
  toType: entityTypeSchema,
  toSlug: slugSchema,
  kind: relationKindSchema.default("OTHER"),
  label: text(120),
  description: text(600, 0).default(""),
  certainty: certaintySchema.default("ESTABLISHED")
});

export const mapFeatureSchema = z.object({
  name: text(140),
  kind: mapFeatureKindSchema,
  locationSlug: slugSchema.optional(),
  geometry: geoJsonGeometrySchema,
  properties: mapFeaturePropertiesSchema.optional(),
  sortOrder: z.number().int().min(0).max(9999).default(0)
});

export const seedMapSchema = z.object({
  slug: slugSchema,
  name: text(160),
  caption: text(400),
  summary: text(700),
  centerLon: z.number().min(-180).max(180),
  centerLat: z.number().min(-80).max(80),
  zoom: z.number().min(0).max(20),
  features: z.array(mapFeatureSchema).min(1)
});

export const universeInputSchema = z.object({
  title: text(140),
  author: text(140),
  tagline: text(320),
  editionLabel: text(40),
  overviewTitle: text(160),
  overview: text(16000),
  timelineNote: optionalText(600),
  primaryWorks: z.array(text(200)).min(1).max(12),
  status: contentStatusSchema
});

export const universeSeedSchema = z.object({
  slug: slugSchema,
  title: text(140),
  author: text(140),
  tagline: text(320),
  editionLabel: text(40),
  ordinal: z.number().int().min(1).max(99),
  themeKey: themeKeySchema,
  overviewTitle: text(160),
  overview: text(16000),
  timelineNote: optionalText(600),
  primaryWorks: z.array(text(200)).min(1).max(12),
  map: seedMapSchema,
  eras: z.array(eraSchema).min(1),
  characters: z.array(characterSchema).min(1),
  locations: z.array(locationSchema).min(1),
  factions: z.array(factionSchema).min(1),
  events: z.array(eventSchema).min(1),
  artifacts: z.array(artifactSchema),
  species: z.array(speciesSchema),
  stories: z.array(storySchema),
  sources: z
    .array(
      z.object({
        slug: slugSchema,
        title: text(240),
        author: optionalText(160),
        kind: sourceKindSchema,
        year: optionalText(40),
        publisher: optionalText(160),
        url: z.string().trim().url().optional(),
        note: optionalText(400)
      })
    )
    .min(1),
  relationships: z.array(relationshipSchema)
});

export const sourceInputSchema = z.object({
  slug: slugSchema,
  title: text(240),
  author: optionalText(160),
  kind: sourceKindSchema,
  year: optionalText(40),
  publisher: optionalText(160),
  url: z.union([z.literal(""), z.string().trim().url()]).optional(),
  note: optionalText(400)
});

export const userCreateSchema = z.object({
  email: z.string().trim().min(5).max(200).email(),
  name: text(120),
  password: z.string().min(10).max(200),
  role: roleSchema
});

export const userUpdateSchema = z.object({
  name: text(120),
  role: roleSchema,
  active: z.boolean()
});

export const loginSchema = z.object({
  email: z.string().trim().min(5).max(200).email(),
  password: z.string().min(1).max(200)
});
