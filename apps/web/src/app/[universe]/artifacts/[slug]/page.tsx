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
  if (!universe) return { title: "Artifact" };
  const artifact = await prisma.artifact.findFirst({
    where: { universeId: universe.id, slug, status: "PUBLISHED" },
    select: { name: true, summary: true }
  });
  return { title: artifact ? `${artifact.name} — ${universe.title}` : "Artifact", description: artifact?.summary };
};

const ArtifactPage = async ({ params }: EntityRouteProps) => {
  const { universe: universeSlug, slug } = await params;
  const universe = await getUniverse(universeSlug);
  if (!universe) notFound();
  const artifact = await prisma.artifact.findFirst({ where: { universeId: universe.id, slug, status: "PUBLISHED" } });
  if (!artifact) notFound();
  const [relations, sources] = await Promise.all([
    getRelationsFor(universeSlug, universe.id, "ARTIFACT", artifact.id),
    getSourcesForEntity(universe.id, "ARTIFACT", artifact.id)
  ]);
  return (
    <RecordPage
      universeSlug={universeSlug}
      universeTitle={universe.title}
      backHref={`/${universeSlug}/archive#artifacts`}
      backLabel="Archive"
      kindLabel="Object"
      record={{ name: artifact.name, summary: artifact.summary, body: artifact.body }}
      meta={artifact.kind ? [["Kind", artifact.kind]] : []}
      relations={relations}
      sources={sources}
      focusType="ARTIFACT"
      focusSlug={artifact.slug}
    />
  );
};

export default ArtifactPage;
