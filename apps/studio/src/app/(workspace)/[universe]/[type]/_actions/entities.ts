"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@atlas/database";
import {
  artifactSchema,
  characterSchema,
  entityTypeSchema,
  eraSchema,
  eventSchema,
  factionSchema,
  locationSchema,
  speciesSchema,
  storySchema,
  type EntityType
} from "@atlas/domain";
import { recordRevision } from "@/features/authoring";
import { requireEditor } from "@/features/authoring";
import type { EntitySaveResult } from "../_types/editor";

const read = (formData: FormData, key: string): string => {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
};

const optional = (value: string): string | undefined => (value.length > 0 ? value : undefined);

const issuesToResult = (issues: Array<{ path: PropertyKey[]; message: string }>): EntitySaveResult => {
  const fieldErrors: Record<string, string> = {};
  for (const issue of issues) {
    const key = String(issue.path[0] ?? "form");
    if (!fieldErrors[key]) fieldErrors[key] = issue.message;
  }
  return { ok: false, error: Object.values(fieldErrors)[0] ?? "The entry could not be saved.", fieldErrors };
};

const fieldError = (field: string, message: string): EntitySaveResult => ({
  ok: false,
  error: message,
  fieldErrors: { [field]: message }
});

const baseFromForm = (formData: FormData) => ({
  slug: read(formData, "slug"),
  name: read(formData, "name"),
  summary: read(formData, "summary"),
  body: read(formData, "body"),
  status: read(formData, "status") || "DRAFT"
});

const syncSources = async (universeId: string, type: EntityType, entityId: string, formData: FormData): Promise<void> => {
  const requested = formData
    .getAll("sources")
    .map((value) => (typeof value === "string" ? value : ""))
    .filter((value) => value.length > 0);
  await prisma.entitySource.deleteMany({ where: { universeId, entityType: type, entityId } });
  if (requested.length === 0) return;
  const valid = await prisma.source.findMany({
    where: { universeId, id: { in: requested } },
    select: { id: true }
  });
  if (valid.length > 0) {
    await prisma.entitySource.createMany({
      data: valid.map((source) => ({ universeId, sourceId: source.id, entityType: type, entityId }))
    });
  }
};

const slugTaken = async (universal: { universeId: string; type: EntityType; slug: string }): Promise<boolean> => {
  const where = { universeId_slug: { universeId: universal.universeId, slug: universal.slug } };
  switch (universal.type) {
    case "CHARACTER":
      return Boolean(await prisma.character.findUnique({ where, select: { id: true } }));
    case "LOCATION":
      return Boolean(await prisma.location.findUnique({ where, select: { id: true } }));
    case "FACTION":
      return Boolean(await prisma.faction.findUnique({ where, select: { id: true } }));
    case "EVENT":
      return Boolean(await prisma.event.findUnique({ where, select: { id: true } }));
    case "ERA":
      return Boolean(await prisma.era.findUnique({ where, select: { id: true } }));
    case "ARTIFACT":
      return Boolean(await prisma.artifact.findUnique({ where, select: { id: true } }));
    case "SPECIES":
      return Boolean(await prisma.species.findUnique({ where, select: { id: true } }));
    case "STORY":
      return Boolean(await prisma.story.findUnique({ where, select: { id: true } }));
  }
};

const pathFor = (universeSlug: string, type: EntityType, adminPath: string, slug?: string): string =>
  slug ? `/${universeSlug}/${adminPath}/${slug}` : `/${universeSlug}/${adminPath}`;

const adminPathOf = (type: EntityType): string => {
  switch (type) {
    case "CHARACTER":
      return "characters";
    case "LOCATION":
      return "locations";
    case "FACTION":
      return "factions";
    case "EVENT":
      return "events";
    case "ERA":
      return "eras";
    case "ARTIFACT":
      return "artifacts";
    case "SPECIES":
      return "species";
    case "STORY":
      return "stories";
  }
};

export const saveEntityAction = async (formData: FormData): Promise<EntitySaveResult> => {
  let user;
  try {
    user = await requireEditor();
  } catch {
    return { ok: false, error: "Your session has ended. Sign in again to save changes." };
  }

  const universeSlug = read(formData, "universeSlug");
  const typeParsed = entityTypeSchema.safeParse(read(formData, "type"));
  if (!typeParsed.success) return { ok: false, error: "Unknown entity type." };
  const type = typeParsed.data;
  const originalSlug = read(formData, "originalSlug");
  const isEdit = originalSlug.length > 0;

  const universe = await prisma.universe.findUnique({ where: { slug: universeSlug }, select: { id: true, slug: true } });
  if (!universe) return { ok: false, error: "This universe no longer exists." };

  const base = baseFromForm(formData);
  if (!isEdit) {
    const taken = await slugTaken({ universeId: universe.id, type, slug: base.slug });
    if (taken) return fieldError("slug", "That slug is already used by another entry in this universe.");
  } else if (base.slug !== originalSlug) {
    const taken = await slugTaken({ universeId: universe.id, type, slug: base.slug });
    if (taken) return fieldError("slug", "That slug is already used by another entry in this universe.");
  }

  const finish = async (
    entityId: string,
    slug: string,
    name: string,
    snapshot: object,
    sources: FormData
  ): Promise<EntitySaveResult> => {
    await syncSources(universe.id, type, entityId, sources);
    await recordRevision({
      universeId: universe.id,
      entityType: type,
      entityId,
      entityLabel: name,
      action: isEdit ? "UPDATE" : "CREATE",
      snapshot,
      authorId: user.id
    });
    revalidatePath(pathFor(universe.slug, type, adminPathOf(type)));
    if (isEdit) revalidatePath(pathFor(universe.slug, type, adminPathOf(type), slug));
    return { ok: true, slug };
  };

  if (type === "CHARACTER") {
    const parsed = characterSchema.safeParse({
      ...base,
      epithet: read(formData, "epithet"),
      born: optional(read(formData, "born")),
      died: optional(read(formData, "died")),
      people: optional(read(formData, "people")),
      role: optional(read(formData, "role"))
    });
    if (!parsed.success) return issuesToResult(parsed.error.issues);
    const data = {
      ...parsed.data,
      epithet: parsed.data.epithet ?? "",
      born: parsed.data.born ?? null,
      died: parsed.data.died ?? null,
      people: parsed.data.people ?? null,
      role: parsed.data.role ?? null
    };
    const record = isEdit
      ? await prisma.character.update({ where: { universeId_slug: { universeId: universe.id, slug: originalSlug } }, data })
      : await prisma.character.create({ data: { universeId: universe.id, ...data } });
    return finish(record.id, record.slug, record.name, record, formData);
  }

  if (type === "LOCATION") {
    const parsed = locationSchema.safeParse({
      ...base,
      kind: read(formData, "kind"),
      parentSlug: optional(read(formData, "parentSlug"))
    });
    if (!parsed.success) return issuesToResult(parsed.error.issues);
    let parentId: string | null = null;
    if (parsed.data.parentSlug) {
      if (parsed.data.parentSlug === parsed.data.slug) return fieldError("parentSlug", "A place cannot sit within itself.");
      const parent = await prisma.location.findUnique({
        where: { universeId_slug: { universeId: universe.id, slug: parsed.data.parentSlug } },
        select: { id: true }
      });
      if (!parent) return fieldError("parentSlug", "Choose an existing place as the parent.");
      parentId = parent.id;
    }
    const data = { slug: parsed.data.slug, name: parsed.data.name, summary: parsed.data.summary, body: parsed.data.body, status: parsed.data.status, kind: parsed.data.kind, parentId };
    const record = isEdit
      ? await prisma.location.update({ where: { universeId_slug: { universeId: universe.id, slug: originalSlug } }, data })
      : await prisma.location.create({ data: { universeId: universe.id, ...data } });
    return finish(record.id, record.slug, record.name, record, formData);
  }

  if (type === "FACTION") {
    const parsed = factionSchema.safeParse({
      ...base,
      kind: read(formData, "kind"),
      seat: optional(read(formData, "seat")),
      motto: optional(read(formData, "motto")),
      accent: optional(read(formData, "accent"))
    });
    if (!parsed.success) return issuesToResult(parsed.error.issues);
    const data = {
      slug: parsed.data.slug,
      name: parsed.data.name,
      summary: parsed.data.summary,
      body: parsed.data.body,
      status: parsed.data.status,
      kind: parsed.data.kind,
      seat: parsed.data.seat ?? null,
      motto: parsed.data.motto ?? null,
      accent: parsed.data.accent ?? null
    };
    const record = isEdit
      ? await prisma.faction.update({ where: { universeId_slug: { universeId: universe.id, slug: originalSlug } }, data })
      : await prisma.faction.create({ data: { universeId: universe.id, ...data } });
    return finish(record.id, record.slug, record.name, record, formData);
  }

  if (type === "EVENT") {
    const parsed = eventSchema.safeParse({
      ...base,
      dateLabel: read(formData, "dateLabel"),
      sortYear: Number(read(formData, "sortYear") || "NaN"),
      certainty: read(formData, "certainty") || "ESTABLISHED",
      eraSlug: optional(read(formData, "eraSlug"))
    });
    if (!parsed.success) return issuesToResult(parsed.error.issues);
    let eraId: string | null = null;
    if (parsed.data.eraSlug) {
      const era = await prisma.era.findUnique({
        where: { universeId_slug: { universeId: universe.id, slug: parsed.data.eraSlug } },
        select: { id: true }
      });
      if (!era) return fieldError("eraSlug", "Choose an existing era.");
      eraId = era.id;
    }
    const data = {
      slug: parsed.data.slug,
      name: parsed.data.name,
      summary: parsed.data.summary,
      body: parsed.data.body,
      status: parsed.data.status,
      dateLabel: parsed.data.dateLabel,
      sortYear: parsed.data.sortYear,
      certainty: parsed.data.certainty,
      eraId
    };
    const record = isEdit
      ? await prisma.event.update({ where: { universeId_slug: { universeId: universe.id, slug: originalSlug } }, data })
      : await prisma.event.create({ data: { universeId: universe.id, ...data } });
    return finish(record.id, record.slug, record.name, record, formData);
  }

  if (type === "ERA") {
    const parsed = eraSchema.safeParse({
      ...base,
      order: Number(read(formData, "order") || "NaN"),
      startLabel: optional(read(formData, "startLabel")),
      endLabel: optional(read(formData, "endLabel"))
    });
    if (!parsed.success) return issuesToResult(parsed.error.issues);
    const data = {
      slug: parsed.data.slug,
      name: parsed.data.name,
      summary: parsed.data.summary,
      body: parsed.data.body,
      status: parsed.data.status,
      order: parsed.data.order,
      startLabel: parsed.data.startLabel ?? null,
      endLabel: parsed.data.endLabel ?? null
    };
    const record = isEdit
      ? await prisma.era.update({ where: { universeId_slug: { universeId: universe.id, slug: originalSlug } }, data })
      : await prisma.era.create({ data: { universeId: universe.id, ...data } });
    return finish(record.id, record.slug, record.name, record, formData);
  }

  if (type === "ARTIFACT") {
    const parsed = artifactSchema.safeParse({ ...base, kind: read(formData, "kind") });
    if (!parsed.success) return issuesToResult(parsed.error.issues);
    const data = {
      slug: parsed.data.slug,
      name: parsed.data.name,
      summary: parsed.data.summary,
      body: parsed.data.body,
      status: parsed.data.status,
      kind: parsed.data.kind ?? ""
    };
    const record = isEdit
      ? await prisma.artifact.update({ where: { universeId_slug: { universeId: universe.id, slug: originalSlug } }, data })
      : await prisma.artifact.create({ data: { universeId: universe.id, ...data } });
    return finish(record.id, record.slug, record.name, record, formData);
  }

  if (type === "SPECIES") {
    const parsed = speciesSchema.safeParse({ ...base, kind: read(formData, "kind") });
    if (!parsed.success) return issuesToResult(parsed.error.issues);
    const data = {
      slug: parsed.data.slug,
      name: parsed.data.name,
      summary: parsed.data.summary,
      body: parsed.data.body,
      status: parsed.data.status,
      kind: parsed.data.kind ?? ""
    };
    const record = isEdit
      ? await prisma.species.update({ where: { universeId_slug: { universeId: universe.id, slug: originalSlug } }, data })
      : await prisma.species.create({ data: { universeId: universe.id, ...data } });
    return finish(record.id, record.slug, record.name, record, formData);
  }

  const parsed = storySchema.safeParse({
    ...base,
    year: read(formData, "year"),
    medium: read(formData, "medium") || "Novel",
    order: Number(read(formData, "order") || "NaN")
  });
  if (!parsed.success) return issuesToResult(parsed.error.issues);
  const data = {
    slug: parsed.data.slug,
    name: parsed.data.name,
    summary: parsed.data.summary,
    body: parsed.data.body,
    status: parsed.data.status,
    year: parsed.data.year,
    medium: parsed.data.medium ?? "Novel",
    order: parsed.data.order
  };
  const record = isEdit
    ? await prisma.story.update({ where: { universeId_slug: { universeId: universe.id, slug: originalSlug } }, data })
    : await prisma.story.create({ data: { universeId: universe.id, ...data } });
  return finish(record.id, record.slug, record.name, record, formData);
};

export const deleteEntityAction = async (formData: FormData): Promise<void> => {
  const user = await requireEditor();
  const universeSlug = read(formData, "universeSlug");
  const typeParsed = entityTypeSchema.safeParse(read(formData, "type"));
  const slug = read(formData, "slug");
  if (!typeParsed.success || !universeSlug || !slug) redirect("/?error=invalid-delete");
  const type = typeParsed.data;
  const universe = await prisma.universe.findUnique({ where: { slug: universeSlug }, select: { id: true, slug: true } });
  if (!universe) redirect("/?error=invalid-delete");
  const where = { universeId_slug: { universeId: universe.id, slug } };

  const removeRelations = async (entityId: string): Promise<void> => {
    await prisma.relationship.deleteMany({
      where: {
        universeId: universe.id,
        OR: [
          { fromType: type, fromId: entityId },
          { toType: type, toId: entityId }
        ]
      }
    });
    await prisma.entitySource.deleteMany({ where: { universeId: universe.id, entityType: type, entityId } });
  };

  switch (type) {
    case "CHARACTER": {
      const record = await prisma.character.findUnique({ where });
      if (!record) break;
      await removeRelations(record.id);
      await prisma.character.delete({ where });
      await recordRevision({ universeId: universe.id, entityType: type, entityId: record.id, entityLabel: record.name, action: "DELETE", snapshot: record, authorId: user.id });
      break;
    }
    case "LOCATION": {
      const record = await prisma.location.findUnique({ where });
      if (!record) break;
      await prisma.mapFeature.updateMany({ where: { locationId: record.id }, data: { locationId: null } });
      await removeRelations(record.id);
      await prisma.location.delete({ where });
      await recordRevision({ universeId: universe.id, entityType: type, entityId: record.id, entityLabel: record.name, action: "DELETE", snapshot: record, authorId: user.id });
      break;
    }
    case "FACTION": {
      const record = await prisma.faction.findUnique({ where });
      if (!record) break;
      await removeRelations(record.id);
      await prisma.faction.delete({ where });
      await recordRevision({ universeId: universe.id, entityType: type, entityId: record.id, entityLabel: record.name, action: "DELETE", snapshot: record, authorId: user.id });
      break;
    }
    case "EVENT": {
      const record = await prisma.event.findUnique({ where });
      if (!record) break;
      await removeRelations(record.id);
      await prisma.event.delete({ where });
      await recordRevision({ universeId: universe.id, entityType: type, entityId: record.id, entityLabel: record.name, action: "DELETE", snapshot: record, authorId: user.id });
      break;
    }
    case "ERA": {
      const record = await prisma.era.findUnique({ where });
      if (!record) break;
      await removeRelations(record.id);
      await prisma.era.delete({ where });
      await recordRevision({ universeId: universe.id, entityType: type, entityId: record.id, entityLabel: record.name, action: "DELETE", snapshot: record, authorId: user.id });
      break;
    }
    case "ARTIFACT": {
      const record = await prisma.artifact.findUnique({ where });
      if (!record) break;
      await removeRelations(record.id);
      await prisma.artifact.delete({ where });
      await recordRevision({ universeId: universe.id, entityType: type, entityId: record.id, entityLabel: record.name, action: "DELETE", snapshot: record, authorId: user.id });
      break;
    }
    case "SPECIES": {
      const record = await prisma.species.findUnique({ where });
      if (!record) break;
      await removeRelations(record.id);
      await prisma.species.delete({ where });
      await recordRevision({ universeId: universe.id, entityType: type, entityId: record.id, entityLabel: record.name, action: "DELETE", snapshot: record, authorId: user.id });
      break;
    }
    case "STORY": {
      const record = await prisma.story.findUnique({ where });
      if (!record) break;
      await removeRelations(record.id);
      await prisma.story.delete({ where });
      await recordRevision({ universeId: universe.id, entityType: type, entityId: record.id, entityLabel: record.name, action: "DELETE", snapshot: record, authorId: user.id });
      break;
    }
  }
  revalidatePath(pathFor(universe.slug, type, adminPathOf(type)));
  redirect(`${pathFor(universe.slug, type, adminPathOf(type))}?deleted=1`);
};

const snapshotField = (snapshot: object, key: string): string | null => {
  const record = snapshot as Record<string, string | number | boolean | null | undefined>;
  const value = record[key];
  return typeof value === "string" && value.length > 0 ? value : null;
};

export const restoreRevisionAction = async (formData: FormData): Promise<void> => {
  const user = await requireEditor();
  const universeSlug = read(formData, "universeSlug");
  const revisionId = read(formData, "revisionId");
  const returnPath = read(formData, "returnPath") || `/${universeSlug}`;
  const universe = await prisma.universe.findUnique({ where: { slug: universeSlug }, select: { id: true, slug: true } });
  if (!universe) redirect("/");
  const revision = await prisma.revision.findUnique({ where: { id: revisionId } });
  if (!revision || revision.universeId !== universe.id) redirect(`${returnPath}?error=revision-not-found`);
  const type = revision.entityType;
  const base = revision.snapshot;
  if (typeof base !== "object" || base === null || Array.isArray(base)) redirect(`${returnPath}?error=bad-snapshot`);
  const snapshotRecord = base as Record<string, string | number | boolean | null>;
  const baseData = {
    slug: String(snapshotRecord["slug"] ?? ""),
    name: String(snapshotRecord["name"] ?? ""),
    summary: String(snapshotRecord["summary"] ?? ""),
    body: String(snapshotRecord["body"] ?? ""),
    status: String(snapshotRecord["status"] ?? "DRAFT")
  };

  if (type === "CHARACTER") {
    const parsed = characterSchema.safeParse({
      ...baseData,
      epithet: String(snapshotRecord["epithet"] ?? ""),
      born: optional(String(snapshotRecord["born"] ?? "")),
      died: optional(String(snapshotRecord["died"] ?? "")),
      people: optional(String(snapshotRecord["people"] ?? "")),
      role: optional(String(snapshotRecord["role"] ?? ""))
    });
    if (!parsed.success) redirect(`${returnPath}?error=bad-snapshot`);
    const record = await prisma.character.update({
      where: { id: revision.entityId },
      data: { ...parsed.data, epithet: parsed.data.epithet ?? "", born: parsed.data.born ?? null, died: parsed.data.died ?? null, people: parsed.data.people ?? null, role: parsed.data.role ?? null }
    });
    await recordRevision({ universeId: universe.id, entityType: type, entityId: record.id, entityLabel: record.name, action: "RESTORE", snapshot: record, authorId: user.id, note: `Restored from revision ${revision.id.slice(0, 8)}` });
  } else if (type === "LOCATION") {
    const parsed = locationSchema.safeParse({ ...baseData, kind: String(snapshotRecord["kind"] ?? "LANDMARK"), parentSlug: snapshotField(snapshotRecord, "parentId") ? "placeholder" : undefined });
    if (!parsed.success) redirect(`${returnPath}?error=bad-snapshot`);
    const parentId = snapshotField(snapshotRecord, "parentId");
    const record = await prisma.location.update({
      where: { id: revision.entityId },
      data: { slug: parsed.data.slug, name: parsed.data.name, summary: parsed.data.summary, body: parsed.data.body, status: parsed.data.status, kind: parsed.data.kind, parentId: parentId && parentId !== revision.entityId ? parentId : null }
    });
    await recordRevision({ universeId: universe.id, entityType: type, entityId: record.id, entityLabel: record.name, action: "RESTORE", snapshot: record, authorId: user.id, note: `Restored from revision ${revision.id.slice(0, 8)}` });
  } else if (type === "FACTION") {
    const parsed = factionSchema.safeParse({
      ...baseData,
      kind: String(snapshotRecord["kind"] ?? "OTHER"),
      seat: optional(String(snapshotRecord["seat"] ?? "")),
      motto: optional(String(snapshotRecord["motto"] ?? "")),
      accent: optional(String(snapshotRecord["accent"] ?? ""))
    });
    if (!parsed.success) redirect(`${returnPath}?error=bad-snapshot`);
    const record = await prisma.faction.update({
      where: { id: revision.entityId },
      data: { slug: parsed.data.slug, name: parsed.data.name, summary: parsed.data.summary, body: parsed.data.body, status: parsed.data.status, kind: parsed.data.kind, seat: parsed.data.seat ?? null, motto: parsed.data.motto ?? null, accent: parsed.data.accent ?? null }
    });
    await recordRevision({ universeId: universe.id, entityType: type, entityId: record.id, entityLabel: record.name, action: "RESTORE", snapshot: record, authorId: user.id, note: `Restored from revision ${revision.id.slice(0, 8)}` });
  } else if (type === "EVENT") {
    const eraId = snapshotField(snapshotRecord, "eraId");
    const parsed = eventSchema.safeParse({
      ...baseData,
      dateLabel: String(snapshotRecord["dateLabel"] ?? ""),
      sortYear: Number(snapshotRecord["sortYear"] ?? 0),
      certainty: String(snapshotRecord["certainty"] ?? "ESTABLISHED"),
      eraSlug: eraId ? "placeholder" : undefined
    });
    if (!parsed.success) redirect(`${returnPath}?error=bad-snapshot`);
    const record = await prisma.event.update({
      where: { id: revision.entityId },
      data: { slug: parsed.data.slug, name: parsed.data.name, summary: parsed.data.summary, body: parsed.data.body, status: parsed.data.status, dateLabel: parsed.data.dateLabel, sortYear: parsed.data.sortYear, certainty: parsed.data.certainty, eraId: eraId ?? null }
    });
    await recordRevision({ universeId: universe.id, entityType: type, entityId: record.id, entityLabel: record.name, action: "RESTORE", snapshot: record, authorId: user.id, note: `Restored from revision ${revision.id.slice(0, 8)}` });
  } else if (type === "ERA") {
    const parsed = eraSchema.safeParse({
      ...baseData,
      order: Number(snapshotRecord["order"] ?? 0),
      startLabel: optional(String(snapshotRecord["startLabel"] ?? "")),
      endLabel: optional(String(snapshotRecord["endLabel"] ?? ""))
    });
    if (!parsed.success) redirect(`${returnPath}?error=bad-snapshot`);
    const record = await prisma.era.update({
      where: { id: revision.entityId },
      data: { slug: parsed.data.slug, name: parsed.data.name, summary: parsed.data.summary, body: parsed.data.body, status: parsed.data.status, order: parsed.data.order, startLabel: parsed.data.startLabel ?? null, endLabel: parsed.data.endLabel ?? null }
    });
    await recordRevision({ universeId: universe.id, entityType: type, entityId: record.id, entityLabel: record.name, action: "RESTORE", snapshot: record, authorId: user.id, note: `Restored from revision ${revision.id.slice(0, 8)}` });
  } else if (type === "ARTIFACT") {
    const parsed = artifactSchema.safeParse({ ...baseData, kind: String(snapshotRecord["kind"] ?? "") });
    if (!parsed.success) redirect(`${returnPath}?error=bad-snapshot`);
    const record = await prisma.artifact.update({
      where: { id: revision.entityId },
      data: { slug: parsed.data.slug, name: parsed.data.name, summary: parsed.data.summary, body: parsed.data.body, status: parsed.data.status, kind: parsed.data.kind ?? "" }
    });
    await recordRevision({ universeId: universe.id, entityType: type, entityId: record.id, entityLabel: record.name, action: "RESTORE", snapshot: record, authorId: user.id, note: `Restored from revision ${revision.id.slice(0, 8)}` });
  } else if (type === "SPECIES") {
    const parsed = speciesSchema.safeParse({ ...baseData, kind: String(snapshotRecord["kind"] ?? "") });
    if (!parsed.success) redirect(`${returnPath}?error=bad-snapshot`);
    const record = await prisma.species.update({
      where: { id: revision.entityId },
      data: { slug: parsed.data.slug, name: parsed.data.name, summary: parsed.data.summary, body: parsed.data.body, status: parsed.data.status, kind: parsed.data.kind ?? "" }
    });
    await recordRevision({ universeId: universe.id, entityType: type, entityId: record.id, entityLabel: record.name, action: "RESTORE", snapshot: record, authorId: user.id, note: `Restored from revision ${revision.id.slice(0, 8)}` });
  } else {
    const parsed = storySchema.safeParse({
      ...baseData,
      year: String(snapshotRecord["year"] ?? ""),
      medium: String(snapshotRecord["medium"] ?? "Novel"),
      order: Number(snapshotRecord["order"] ?? 0)
    });
    if (!parsed.success) redirect(`${returnPath}?error=bad-snapshot`);
    const record = await prisma.story.update({
      where: { id: revision.entityId },
      data: { slug: parsed.data.slug, name: parsed.data.name, summary: parsed.data.summary, body: parsed.data.body, status: parsed.data.status, year: parsed.data.year, medium: parsed.data.medium ?? "Novel", order: parsed.data.order }
    });
    await recordRevision({ universeId: universe.id, entityType: type, entityId: record.id, entityLabel: record.name, action: "RESTORE", snapshot: record, authorId: user.id, note: `Restored from revision ${revision.id.slice(0, 8)}` });
  }

  redirect(`${returnPath}${returnPath.includes("?") ? "&" : "?"}restored=1`);
};
