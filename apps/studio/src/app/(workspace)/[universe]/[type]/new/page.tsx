import { notFound } from "next/navigation";
import { EntityEditor } from "../_components/EntityEditor";
import { emptyFormRecord, getErasForUniverse, getLocationsForUniverse, getSourceOptions, loadUniverse } from "@/features/authoring";
import { resolveStudioType } from "@/features/authoring";
import type { NewEntityProps } from "./_types/page";

export const dynamic = "force-dynamic";

const NewEntityPage = async ({ params }: NewEntityProps) => {
  const { universe: slug, type: typePath } = await params;
  const entry = resolveStudioType(typePath);
  if (!entry) notFound();
  const universe = await loadUniverse(slug);
  if (!universe) notFound();
  const [sources, locationRows, eraRows] = await Promise.all([
    getSourceOptions(universe.id),
    getLocationsForUniverse(universe.id),
    getErasForUniverse(universe.id)
  ]);

  return (
    <EntityEditor
      universeSlug={universe.slug}
      universeTitle={universe.title}
      type={entry.type}
      adminPath={entry.path}
      record={emptyFormRecord(entry.type)}
      isEdit={false}
      sources={sources}
      selectedSourceIds={[]}
      locationOptions={locationRows.map((row) => ({ slug: row.slug, name: row.name }))}
      eraOptions={eraRows}
      revisions={[]}
      publicHref={null}
    />
  );
};

export default NewEntityPage;
