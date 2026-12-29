import type { Metadata } from "next";
import type { EntityRouteProps } from "@/features/atlas";
import { notFound } from "next/navigation";
import { prisma } from "@atlas/database";
import { RecordPage } from "../../_components/RecordPage";
import { getRelationsFor, getSourcesForEntity, getUniverse } from "@/features/atlas";

export const dynamic = "force-dynamic";

export const generateMetadata = async ({ params }: EntityRouteProps): Promise<Metadata> => {
  const { universe: universeSlug, slug } = await params;
  const universe = await getUniverse(universeSlug);
  if (!universe) return { title: "People & species" };
  const entry = await prisma.species.findFirst({
    where: { universeId: universe.id, slug, status: "PUBLISHED" },
    select: { name: true, summary: true }
  });
  return { title: entry ? `${entry.name} — ${universe.title}` : "People & species", description: entry?.summary };
};

const SpeciesPage = async ({ params }: EntityRouteProps) => {
  const { universe: universeSlug, slug } = await params;
  const universe = await getUniverse(universeSlug);
  if (!universe) notFound();
  const entry = await prisma.species.findFirst({ where: { universeId: universe.id, slug, status: "PUBLISHED" } });
  if (!entry) notFound();
  const [relations, sources] = await Promise.all([
    getRelationsFor(universeSlug, universe.id, "SPECIES", entry.id),
    getSourcesForEntity(universe.id, "SPECIES", entry.id)
  ]);
  return (
    <RecordPage
      universeSlug={universeSlug}
      universeTitle={universe.title}
      backHref={`/${universeSlug}/archive#species`}
      backLabel="Archive"
      kindLabel="People & species"
      record={{ name: entry.name, summary: entry.summary, body: entry.body }}
      meta={entry.kind ? [["Kind", entry.kind]] : []}
      relations={relations}
      sources={sources}
      focusType="SPECIES"
      focusSlug={entry.slug}
    />
  );
};

export default SpeciesPage;
