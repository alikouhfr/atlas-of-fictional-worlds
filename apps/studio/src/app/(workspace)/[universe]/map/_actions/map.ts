"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@atlas/database";
import { geoJsonGeometrySchema, mapFeatureKindSchema } from "@atlas/domain";
import { readField } from "@/features/authoring";
import { requireEditor } from "@/features/authoring";

const fail = (universeSlug: string, message: string): never => {
  redirect(`/${universeSlug}/map?error=${encodeURIComponent(message)}`);
};

const parseJson = (raw: string): object | null => {
  try {
    const value = JSON.parse(raw) as object | null;
    return typeof value === "object" ? value : null;
  } catch {
    return null;
  }
};

export const createMapAction = async (formData: FormData): Promise<void> => {
  await requireEditor();
  const universeSlug = readField(formData, "universeSlug");
  const name = readField(formData, "name");
  const caption = readField(formData, "caption");
  const summary = readField(formData, "summary");
  if (!name || !caption || !summary) return fail(universeSlug, "Name, caption and summary are required to create a map plate.");
  const universe = await prisma.universe.findUnique({ where: { slug: universeSlug }, select: { id: true, _count: { select: { maps: true } } } });
  if (!universe) redirect("/");
  if (universe._count.maps > 0) return fail(universeSlug, "This universe already has a map plate.");
  await prisma.atlasMap.create({
    data: {
      universeId: universe.id,
      slug: `map-${Date.now()}`,
      name,
      caption,
      summary,
      status: "DRAFT"
    }
  });
  revalidatePath(`/${universeSlug}/map`);
  redirect(`/${universeSlug}/map?saved=map-created`);
};

export const saveMapMetaAction = async (formData: FormData): Promise<void> => {
  await requireEditor();
  const universeSlug = readField(formData, "universeSlug");
  const mapId = readField(formData, "mapId");
  const name = readField(formData, "name");
  const caption = readField(formData, "caption");
  const summary = readField(formData, "summary");
  const sortOrder = Number(readField(formData, "sortOrder") || "0");
  const status = readField(formData, "status") || "DRAFT";
  if (!name || !caption || !summary) return fail(universeSlug, "Name, caption and summary are required.");
  if (!["DRAFT", "REVIEW", "PUBLISHED"].includes(status)) return fail(universeSlug, "Unknown status.");
  const map = await prisma.atlasMap.findUnique({
    where: { id: mapId },
    include: { universe: { select: { slug: true } } }
  });
  if (!map || map.universe.slug !== universeSlug) return fail(universeSlug, "Map not found in this universe.");
  await prisma.atlasMap.update({
    where: { id: mapId },
    data: { name, caption, summary, sortOrder: Number.isFinite(sortOrder) ? sortOrder : 0, status: status as "DRAFT" | "REVIEW" | "PUBLISHED" }
  });
  revalidatePath(`/${universeSlug}/map`);
  redirect(`/${universeSlug}/map?saved=map`);
};

export const saveMapFeatureAction = async (formData: FormData): Promise<void> => {
  await requireEditor();
  const universeSlug = readField(formData, "universeSlug");
  const mapId = readField(formData, "mapId");
  const featureId = readField(formData, "featureId");
  const name = readField(formData, "name");
  const kindParsed = mapFeatureKindSchema.safeParse(readField(formData, "kind"));
  if (!kindParsed.success) return fail(universeSlug, "Choose a valid feature kind.");
  const geometryRaw = readField(formData, "geometry");
  const geometryParsed = (() => {
    const value = parseJson(geometryRaw);
    if (value === null) return { ok: false as const };
    const result = geoJsonGeometrySchema.safeParse(value);
    return result.success ? { ok: true as const, value: result.data } : { ok: false as const };
  })();
  if (!geometryParsed.ok) return fail(universeSlug, "Geometry must be a JSON object with type and coordinates.");
  const propertiesRaw = readField(formData, "properties");
  let properties: object | undefined;
  if (propertiesRaw.length > 0) {
    const value = parseJson(propertiesRaw);
    if (value === null || Array.isArray(value)) {
      return fail(universeSlug, "Properties must be a JSON object or left empty.");
    }
    properties = value ?? undefined;
  }

  const map = await prisma.atlasMap.findUnique({ where: { id: mapId }, include: { universe: { select: { slug: true, id: true } } } });
  if (!map || map.universe.slug !== universeSlug) return fail(universeSlug, "Map not found in this universe.");

  const locationSlug = readField(formData, "locationSlug");
  let locationId: string | null = null;
  if (locationSlug) {
    const location = await prisma.location.findUnique({
      where: { universeId_slug: { universeId: map.universe.id, slug: locationSlug } },
      select: { id: true }
    });
    if (!location) return fail(universeSlug, "Choose an existing place for the marker, or leave it empty.");
    locationId = location.id;
  }

  const sortOrder = Number(readField(formData, "sortOrder") || "0");
  const data = {
    name,
    kind: kindParsed.data,
    locationId,
    geometry: geometryParsed.value,
    properties: properties ?? undefined,
    sortOrder: Number.isFinite(sortOrder) ? sortOrder : 0
  };
  if (!name) return fail(universeSlug, "A feature name is required.");
  if (featureId) {
    const existing = await prisma.mapFeature.findUnique({ where: { id: featureId }, select: { mapId: true } });
    if (!existing || existing.mapId !== mapId) return fail(universeSlug, "That feature is no longer on this map.");
    await prisma.mapFeature.update({ where: { id: featureId }, data });
  } else {
    await prisma.mapFeature.create({ data: { mapId, ...data } });
  }
  revalidatePath(`/${universeSlug}/map`);
  redirect(`/${universeSlug}/map?saved=feature`);
};

export const deleteMapFeatureAction = async (formData: FormData): Promise<void> => {
  await requireEditor();
  const universeSlug = readField(formData, "universeSlug");
  const featureId = readField(formData, "featureId");
  const feature = await prisma.mapFeature.findUnique({ where: { id: featureId }, include: { map: { select: { universeId: true } } } });
  if (feature) {
    const universe = await prisma.universe.findUnique({ where: { id: feature.map.universeId }, select: { slug: true } });
    if (universe && universe.slug === universeSlug) {
      await prisma.mapFeature.delete({ where: { id: featureId } });
    }
  }
  revalidatePath(`/${universeSlug}/map`);
  redirect(`/${universeSlug}/map?saved=feature-deleted`);
};
