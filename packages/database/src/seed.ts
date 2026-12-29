import { hash } from "bcryptjs";
import { prisma } from "./client";
import { loadRootEnv } from "./env";
import { seedUniverses, type SeedUniverse } from "../content";
import type { EntityType, Prisma } from "./generated/prisma/client";

loadRootEnv();

const json = (value: unknown): Prisma.InputJsonValue => JSON.parse(JSON.stringify(value)) as Prisma.InputJsonValue;

const baseFields = (item: { slug: string; name: string; summary: string; body: string; status?: "DRAFT" | "REVIEW" | "PUBLISHED" }) => ({
  slug: item.slug,
  name: item.name,
  summary: item.summary,
  body: item.body,
  status: item.status ?? "PUBLISHED"
});

const seedUniverse = async (seed: SeedUniverse): Promise<void> => {
  console.log(`\nSeeding ${seed.title} (${seed.slug})`);

  const universe = await prisma.universe.upsert({
    where: { slug: seed.slug },
    update: {
      title: seed.title,
      author: seed.author,
      tagline: seed.tagline,
      editionLabel: seed.editionLabel,
      ordinal: seed.ordinal,
      themeKey: seed.themeKey,
      overviewTitle: seed.overviewTitle,
      overview: seed.overview,
      timelineNote: seed.timelineNote ?? null,
      primaryWorks: seed.primaryWorks,
      status: "PUBLISHED"
    },
    create: {
      slug: seed.slug,
      title: seed.title,
      author: seed.author,
      tagline: seed.tagline,
      editionLabel: seed.editionLabel,
      ordinal: seed.ordinal,
      themeKey: seed.themeKey,
      overviewTitle: seed.overviewTitle,
      overview: seed.overview,
      timelineNote: seed.timelineNote ?? null,
      primaryWorks: seed.primaryWorks
    }
  });
  const universeId = universe.id;

  for (const era of seed.eras) {
    await prisma.era.upsert({
      where: { universeId_slug: { universeId, slug: era.slug } },
      update: { ...baseFields(era), order: era.order, startLabel: era.startLabel ?? null, endLabel: era.endLabel ?? null },
      create: { universeId, ...baseFields(era), order: era.order, startLabel: era.startLabel ?? null, endLabel: era.endLabel ?? null }
    });
  }

  for (const character of seed.characters) {
    const fields = {
      ...baseFields(character),
      epithet: character.epithet ?? "",
      born: character.born ?? null,
      died: character.died ?? null,
      people: character.people ?? null,
      role: character.role ?? null
    };
    await prisma.character.upsert({
      where: { universeId_slug: { universeId, slug: character.slug } },
      update: fields,
      create: { universeId, ...fields }
    });
  }

  for (const location of seed.locations) {
    const fields = { ...baseFields(location), kind: location.kind };
    await prisma.location.upsert({
      where: { universeId_slug: { universeId, slug: location.slug } },
      update: fields,
      create: { universeId, ...fields }
    });
  }
  for (const location of seed.locations) {
    if (!location.parentSlug) continue;
    const parent = await prisma.location.findUnique({ where: { universeId_slug: { universeId, slug: location.parentSlug } } });
    if (!parent) throw new Error(`${seed.slug}: missing parent location ${location.parentSlug}`);
    await prisma.location.update({
      where: { universeId_slug: { universeId, slug: location.slug } },
      data: { parentId: parent.id }
    });
  }

  for (const faction of seed.factions) {
    const fields = {
      ...baseFields(faction),
      kind: faction.kind,
      seat: faction.seat ?? null,
      motto: faction.motto ?? null,
      accent: faction.accent ?? null
    };
    await prisma.faction.upsert({
      where: { universeId_slug: { universeId, slug: faction.slug } },
      update: fields,
      create: { universeId, ...fields }
    });
  }

  for (const artifact of seed.artifacts) {
    const fields = { ...baseFields(artifact), kind: artifact.kind ?? "" };
    await prisma.artifact.upsert({
      where: { universeId_slug: { universeId, slug: artifact.slug } },
      update: fields,
      create: { universeId, ...fields }
    });
  }

  for (const species of seed.species) {
    const fields = { ...baseFields(species), kind: species.kind ?? "" };
    await prisma.species.upsert({
      where: { universeId_slug: { universeId, slug: species.slug } },
      update: fields,
      create: { universeId, ...fields }
    });
  }

  for (const story of seed.stories) {
    const fields = { ...baseFields(story), year: story.year, medium: story.medium ?? "Novel", order: story.order };
    await prisma.story.upsert({
      where: { universeId_slug: { universeId, slug: story.slug } },
      update: fields,
      create: { universeId, ...fields }
    });
  }

  for (const event of seed.events) {
    const era = event.eraSlug
      ? await prisma.era.findUnique({ where: { universeId_slug: { universeId, slug: event.eraSlug } } })
      : null;
    if (event.eraSlug && !era) throw new Error(`${seed.slug}: missing era ${event.eraSlug}`);
    const fields = {
      ...baseFields(event),
      dateLabel: event.dateLabel,
      sortYear: event.sortYear,
      certainty: event.certainty,
      eraId: era?.id ?? null
    };
    await prisma.event.upsert({
      where: { universeId_slug: { universeId, slug: event.slug } },
      update: fields,
      create: { universeId, ...fields }
    });
  }

  const map = await prisma.atlasMap.upsert({
    where: { universeId_slug: { universeId, slug: seed.map.slug } },
    update: {
      name: seed.map.name,
      caption: seed.map.caption,
      summary: seed.map.summary,
      centerLon: seed.map.centerLon,
      centerLat: seed.map.centerLat,
      zoom: seed.map.zoom
    },
    create: {
      universeId,
      slug: seed.map.slug,
      name: seed.map.name,
      caption: seed.map.caption,
      summary: seed.map.summary,
      centerLon: seed.map.centerLon,
      centerLat: seed.map.centerLat,
      zoom: seed.map.zoom
    }
  });
  await prisma.mapFeature.deleteMany({ where: { mapId: map.id } });
  for (const feature of seed.map.features) {
    const location = feature.locationSlug
      ? await prisma.location.findUnique({ where: { universeId_slug: { universeId, slug: feature.locationSlug } } })
      : null;
    if (feature.locationSlug && !location) throw new Error(`${seed.slug}: map feature references missing location ${feature.locationSlug}`);
    await prisma.mapFeature.create({
      data: {
        mapId: map.id,
        locationId: location?.id ?? null,
        name: feature.name,
        kind: feature.kind,
        geometry: json(feature.geometry),
        properties: feature.properties ? json(feature.properties) : undefined,
        sortOrder: feature.sortOrder ?? 0
      }
    });
  }

  for (const source of seed.sources) {
    const fields = {
      slug: source.slug,
      title: source.title,
      author: source.author ?? null,
      kind: source.kind,
      year: source.year ?? null,
      publisher: source.publisher ?? null,
      url: source.url ?? null,
      note: source.note ?? null
    };
    await prisma.source.upsert({
      where: { universeId_slug: { universeId, slug: source.slug } },
      update: fields,
      create: { universeId, ...fields }
    });
  }

  const findId = async (type: EntityType, slug: string): Promise<string> => {
    const where = { universeId_slug: { universeId, slug } };
    let row: { id: string } | null = null;
    switch (type) {
      case "CHARACTER":
        row = await prisma.character.findUnique({ where, select: { id: true } });
        break;
      case "LOCATION":
        row = await prisma.location.findUnique({ where, select: { id: true } });
        break;
      case "FACTION":
        row = await prisma.faction.findUnique({ where, select: { id: true } });
        break;
      case "EVENT":
        row = await prisma.event.findUnique({ where, select: { id: true } });
        break;
      case "ERA":
        row = await prisma.era.findUnique({ where, select: { id: true } });
        break;
      case "ARTIFACT":
        row = await prisma.artifact.findUnique({ where, select: { id: true } });
        break;
      case "SPECIES":
        row = await prisma.species.findUnique({ where, select: { id: true } });
        break;
      case "STORY":
        row = await prisma.story.findUnique({ where, select: { id: true } });
        break;
    }
    if (!row) throw new Error(`${seed.slug}: relation references missing ${type} ${slug}`);
    return row.id;
  };

  const idCache = new Map<string, string>();
  const resolve = async (type: EntityType, slug: string): Promise<string> => {
    const key = `${type}:${slug}`;
    const cached = idCache.get(key);
    if (cached) return cached;
    const id = await findId(type, slug);
    idCache.set(key, id);
    return id;
  };

  await prisma.relationship.deleteMany({ where: { universeId } });
  for (const [index, relation] of seed.relationships.entries()) {
    await prisma.relationship.create({
      data: {
        universeId,
        fromType: relation.fromType,
        fromId: await resolve(relation.fromType, relation.fromSlug),
        toType: relation.toType,
        toId: await resolve(relation.toType, relation.toSlug),
        kind: relation.kind,
        label: relation.label,
        description: relation.description ?? "",
        certainty: relation.certainty ?? "ESTABLISHED",
        sortOrder: index
      }
    });
  }

  await prisma.entitySource.deleteMany({ where: { universeId } });
  const sourcesBySlug = new Map(seed.sources.map((source) => [source.slug, source.slug]));
  const entityGroups: Array<{ type: EntityType; items: Array<{ slug: string; sources?: Array<{ slug: string; note?: string }> }> }> = [
    { type: "CHARACTER", items: seed.characters },
    { type: "LOCATION", items: seed.locations },
    { type: "FACTION", items: seed.factions },
    { type: "EVENT", items: seed.events },
    { type: "ERA", items: seed.eras },
    { type: "ARTIFACT", items: seed.artifacts },
    { type: "SPECIES", items: seed.species },
    { type: "STORY", items: seed.stories }
  ];
  for (const group of entityGroups) {
    for (const item of group.items) {
      const entityId = await resolve(group.type, item.slug);
      for (const ref of item.sources ?? []) {
        if (!sourcesBySlug.has(ref.slug)) throw new Error(`${seed.slug}: ${item.slug} references missing source ${ref.slug}`);
        const source = await prisma.source.findUnique({ where: { universeId_slug: { universeId, slug: ref.slug } }, select: { id: true } });
        if (!source) throw new Error(`${seed.slug}: source ${ref.slug} not found`);
        await prisma.entitySource.upsert({
          where: { sourceId_entityType_entityId: { sourceId: source.id, entityType: group.type, entityId } },
          update: { note: ref.note ?? null },
          create: { universeId, sourceId: source.id, entityType: group.type, entityId, note: ref.note ?? null }
        });
      }
    }
  }

  console.log(
    `  done: ${seed.characters.length} characters, ${seed.locations.length} locations, ${seed.factions.length} factions, ${seed.events.length} events, ${seed.eras.length} eras, ${seed.artifacts.length} artifacts, ${seed.species.length} species, ${seed.stories.length} stories, ${seed.relationships.length} relations, ${seed.map.features.length} map features`
  );
};

const seedUsers = async (): Promise<void> => {
  const users = [
    {
      email: process.env["SEED_ADMIN_EMAIL"] ?? "admin@atlas.local",
      password: process.env["SEED_ADMIN_PASSWORD"] ?? "atlas-admin-local-2026",
      name: "Atlas Admin",
      role: "ADMIN" as const
    },
    {
      email: process.env["SEED_EDITOR_EMAIL"] ?? "editor@atlas.local",
      password: process.env["SEED_EDITOR_PASSWORD"] ?? "atlas-editor-local-2026",
      name: "Atlas Editor",
      role: "EDITOR" as const
    }
  ];
  for (const user of users) {
    const passwordHash = await hash(user.password, 10);
    await prisma.user.upsert({
      where: { email: user.email },
      update: { name: user.name, role: user.role, active: true, passwordHash },
      create: { email: user.email, name: user.name, role: user.role, passwordHash }
    });
    console.log(`  user ready: ${user.email} (${user.role})`);
  }
};

for (const seed of seedUniverses) {
  await seedUniverse(seed);
}
await seedUsers();
await prisma.$disconnect();
console.log("\nSeed complete.");
