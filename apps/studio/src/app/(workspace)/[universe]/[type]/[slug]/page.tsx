import { notFound } from "next/navigation";
import { entityHref } from "@atlas/domain";
import { EntityEditor } from "../_components/EntityEditor";
import {
  getEntitySourceIds,
  getErasForUniverse,
  getLocationsForUniverse,
  getRevisionsForEntity,
  getSourceOptions,
  loadEntityFormRecord,
  loadUniverse
} from "@/features/authoring";
import { resolveEntityId } from "@/features/authoring";
import { resolveStudioType } from "@/features/authoring";
import { webUrl } from "@/features/authoring";
import { firstQueryValue } from "@/features/authoring";
import type { EditEntityProps } from "./_types/page";
import { editErrorCopy } from "./_lib/editPage";

export const dynamic = "force-dynamic";

const EditEntityPage = async ({ params, searchParams }: EditEntityProps) => {
  const { universe: universeSlug, type: typePath, slug } = await params;
  const query = await searchParams;
  const entry = resolveStudioType(typePath);
  if (!entry) notFound();
  const universe = await loadUniverse(universeSlug);
  if (!universe) notFound();
  const record = await loadEntityFormRecord(universe.id, entry.type, slug);
  if (!record) notFound();

  const entityId = await resolveEntityId(universe.id, entry.type, slug);
  if (!entityId) notFound();

  const [sources, selectedSourceIds, revisions, locationRows, eraRows] = await Promise.all([
    getSourceOptions(universe.id),
    getEntitySourceIds(universe.id, entry.type, entityId),
    getRevisionsForEntity(universe.id, entry.type, entityId),
    getLocationsForUniverse(universe.id),
    getErasForUniverse(universe.id)
  ]);

  return (
    <EntityEditor
      universeSlug={universe.slug}
      universeTitle={universe.title}
      type={entry.type}
      adminPath={entry.path}
      record={record}
      isEdit
      sources={sources}
      selectedSourceIds={selectedSourceIds}
      locationOptions={locationRows.map((row) => ({ slug: row.slug, name: row.name }))}
      eraOptions={eraRows}
      revisions={revisions}
      publicHref={`${webUrl}${entityHref(universe.slug, entry.type, record.slug)}`}
      initialError={editErrorCopy(firstQueryValue(query.error))}
      initialSaved={firstQueryValue(query.restored) === "1"}
    />
  );
};

export default EditEntityPage;
