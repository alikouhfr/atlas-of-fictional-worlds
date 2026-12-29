import type { SeedUniverse } from "./types";
import { universeSeedSchema } from "@atlas/domain";

const slugSets = (seed: SeedUniverse): Array<{ label: string; slugs: string[] }> => [
  { label: "characters", slugs: seed.characters.map((x) => x.slug) },
  { label: "locations", slugs: seed.locations.map((x) => x.slug) },
  { label: "factions", slugs: seed.factions.map((x) => x.slug) },
  { label: "events", slugs: seed.events.map((x) => x.slug) },
  { label: "eras", slugs: seed.eras.map((x) => x.slug) },
  { label: "artifacts", slugs: seed.artifacts.map((x) => x.slug) },
  { label: "species", slugs: seed.species.map((x) => x.slug) },
  { label: "stories", slugs: seed.stories.map((x) => x.slug) },
  { label: "sources", slugs: seed.sources.map((x) => x.slug) }
];

export const validateSeed = (seed: SeedUniverse): string[] => {
  const errors: string[] = [];
  const parsed = universeSeedSchema.safeParse(seed);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      errors.push(`schema ${issue.path.join(".")}: ${issue.message}`);
    }
    return errors;
  }

  const sets = slugSets(seed);
  for (const set of sets) {
    const seen = new Set<string>();
    for (const slug of set.slugs) {
      if (seen.has(slug)) errors.push(`duplicate ${set.label} slug: ${slug}`);
      seen.add(slug);
    }
  }

  const has = (type: string, slug: string): boolean => {
    switch (type) {
      case "CHARACTER":
        return seed.characters.some((x) => x.slug === slug);
      case "LOCATION":
        return seed.locations.some((x) => x.slug === slug);
      case "FACTION":
        return seed.factions.some((x) => x.slug === slug);
      case "EVENT":
        return seed.events.some((x) => x.slug === slug);
      case "ERA":
        return seed.eras.some((x) => x.slug === slug);
      case "ARTIFACT":
        return seed.artifacts.some((x) => x.slug === slug);
      case "SPECIES":
        return seed.species.some((x) => x.slug === slug);
      case "STORY":
        return seed.stories.some((x) => x.slug === slug);
      default:
        return false;
    }
  };

  const locationSlugs = new Set(seed.locations.map((x) => x.slug));
  const eraSlugs = new Set(seed.eras.map((x) => x.slug));
  const sourceSlugs = new Set(seed.sources.map((x) => x.slug));

  for (const location of seed.locations) {
    if (location.parentSlug && !locationSlugs.has(location.parentSlug)) {
      errors.push(`location ${location.slug}: unknown parent ${location.parentSlug}`);
    }
    if (location.parentSlug === location.slug) {
      errors.push(`location ${location.slug}: is its own parent`);
    }
  }
  for (const event of seed.events) {
    if (event.eraSlug && !eraSlugs.has(event.eraSlug)) {
      errors.push(`event ${event.slug}: unknown era ${event.eraSlug}`);
    }
  }
  for (const feature of seed.map.features) {
    if (feature.locationSlug && !locationSlugs.has(feature.locationSlug)) {
      errors.push(`map feature ${feature.name}: unknown location ${feature.locationSlug}`);
    }
  }

  const relKeys = new Set<string>();
  for (const relation of seed.relationships) {
    if (!has(relation.fromType, relation.fromSlug)) {
      errors.push(`relation ${relation.fromSlug} -> ${relation.toSlug}: missing ${relation.fromType} ${relation.fromSlug}`);
    }
    if (!has(relation.toType, relation.toSlug)) {
      errors.push(`relation ${relation.fromSlug} -> ${relation.toSlug}: missing ${relation.toType} ${relation.toSlug}`);
    }
    if (relation.fromType === relation.toType && relation.fromSlug === relation.toSlug) {
      errors.push(`relation ${relation.fromSlug}: self relation (${relation.label})`);
    }
    const key = [relation.fromType, relation.fromSlug, relation.toType, relation.toSlug, relation.label].join("|");
    if (relKeys.has(key)) errors.push(`duplicate relation: ${key}`);
    relKeys.add(key);
  }

  const entities: Array<{ type: string; items: Array<{ slug: string; sources?: Array<{ slug: string }> }> }> = [
    { type: "CHARACTER", items: seed.characters },
    { type: "LOCATION", items: seed.locations },
    { type: "FACTION", items: seed.factions },
    { type: "EVENT", items: seed.events },
    { type: "ERA", items: seed.eras },
    { type: "ARTIFACT", items: seed.artifacts },
    { type: "SPECIES", items: seed.species },
    { type: "STORY", items: seed.stories }
  ];
  const primarySlugs = new Set(seed.sources.filter((x) => x.kind === "PRIMARY").map((x) => x.slug));
  for (const group of entities) {
    for (const item of group.items) {
      const sources = item.sources ?? [];
      if (sources.length === 0) {
        errors.push(`${group.type} ${item.slug}: no sources cited`);
      } else if (!sources.some((src) => primarySlugs.has(src.slug))) {
        errors.push(`${group.type} ${item.slug}: no primary source cited`);
      }
      for (const src of sources) {
        if (!sourceSlugs.has(src.slug)) {
          errors.push(`${group.type} ${item.slug}: unknown source ${src.slug}`);
        }
      }
    }
  }

  const paragraphCount = (value: string): number => value.split(/\n\s*\n/).filter((part) => part.trim().length > 0).length;
  const requireFilled = (label: string, value: string | undefined): void => {
    if (!value || value.trim().length === 0) errors.push(label);
  };

  for (const character of seed.characters) {
    if (!character.epithet || character.epithet.trim().length === 0) errors.push(`character ${character.slug}: no epithet`);
    requireFilled(`character ${character.slug}: no born value`, character.born);
    requireFilled(`character ${character.slug}: no died value`, character.died);
    requireFilled(`character ${character.slug}: no people value`, character.people);
    requireFilled(`character ${character.slug}: no role value`, character.role);
  }
  for (const faction of seed.factions) {
    requireFilled(`faction ${faction.slug}: no seat`, faction.seat);
    requireFilled(`faction ${faction.slug}: no motto`, faction.motto);
    if (!faction.accent || !/^#[0-9a-fA-F]{6}$/.test(faction.accent)) {
      errors.push(`faction ${faction.slug}: no six-digit accent colour`);
    }
  }
  for (const era of seed.eras) {
    requireFilled(`era ${era.slug}: no start label`, era.startLabel);
    requireFilled(`era ${era.slug}: no end label`, era.endLabel);
    if (paragraphCount(era.body) < 2) errors.push(`era ${era.slug}: body needs at least two paragraphs`);
    if (!seed.events.some((event) => event.eraSlug === era.slug)) errors.push(`era ${era.slug}: no events assigned`);
  }
  const eraOrders = seed.eras.map((era) => era.order).sort((a, b) => a - b);
  eraOrders.forEach((order, index) => {
    if (order !== index + 1) errors.push(`eras: order values must run 1..${seed.eras.length}`);
  });
  for (const event of seed.events) {
    requireFilled(`event ${event.slug}: no era assigned`, event.eraSlug);
    if (paragraphCount(event.body) < 2) errors.push(`event ${event.slug}: body needs at least two paragraphs`);
  }
  for (const artifact of seed.artifacts) {
    if (paragraphCount(artifact.body) < 2) errors.push(`artifact ${artifact.slug}: body needs at least two paragraphs`);
  }
  for (const species of seed.species) {
    if (paragraphCount(species.body) < 2) errors.push(`species ${species.slug}: body needs at least two paragraphs`);
  }
  for (const story of seed.stories) {
    if (paragraphCount(story.body) < 2) errors.push(`story ${story.slug}: body needs at least two paragraphs`);
  }
  const storyOrders = seed.stories.map((story) => story.order).sort((a, b) => a - b);
  storyOrders.forEach((order, index) => {
    if (order !== index + 1) errors.push(`stories: order values must run 1..${seed.stories.length}`);
  });
  if (seed.stories.length < seed.primaryWorks.length) {
    errors.push(`stories: ${seed.stories.length} < primary works ${seed.primaryWorks.length}`);
  }
  for (const source of seed.sources) {
    for (const field of ["title", "author", "year", "publisher", "note"] as const) {
      requireFilled(`source ${source.slug}: no ${field}`, source[field]);
    }
    if (source.kind === "SECONDARY") requireFilled(`source ${source.slug}: no url`, source.url);
  }
  for (const location of seed.locations) {
    if (!seed.map.features.some((feature) => feature.locationSlug === location.slug && feature.geometry.type === "Point")) {
      errors.push(`location ${location.slug}: no point feature on the map`);
    }
  }
  for (const feature of seed.map.features) {
    if (feature.geometry.type === "Point" && typeof feature.properties?.label !== "string") {
      errors.push(`map feature ${feature.name}: point feature has no label`);
    }
  }
  const linked = new Set<string>();
  for (const relation of seed.relationships) {
    linked.add(`${relation.fromType}:${relation.fromSlug}`);
    linked.add(`${relation.toType}:${relation.toSlug}`);
  }
  for (const group of entities) {
    for (const item of group.items) {
      if (!linked.has(`${group.type}:${item.slug}`)) errors.push(`${group.type} ${item.slug}: not connected by any relation`);
    }
  }

  const counts = [
    ["characters", seed.characters.length, 10],
    ["locations", seed.locations.length, 8],
    ["factions", seed.factions.length, 4],
    ["events", seed.events.length, 7],
    ["eras", seed.eras.length, 4],
    ["artifacts", seed.artifacts.length, 4],
    ["species", seed.species.length, 3],
    ["stories", seed.stories.length, 3],
    ["sources", seed.sources.length, 3],
    ["relationships", seed.relationships.length, 35],
    ["map features", seed.map.features.length, 12]
  ] as const;
  for (const [label, actual, minimum] of counts) {
    if (actual < minimum) errors.push(`${label}: ${actual} < required ${minimum}`);
  }
  if (seed.overview.length < 1500) errors.push("overview: shorter than 1500 characters");
  return errors;
};
