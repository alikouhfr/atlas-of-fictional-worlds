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
  if (!universe) return { title: "Story" };
  const story = await prisma.story.findFirst({
    where: { universeId: universe.id, slug, status: "PUBLISHED" },
    select: { name: true, summary: true }
  });
  return { title: story ? `${story.name} — ${universe.title}` : "Story", description: story?.summary };
};

const StoryPage = async ({ params }: EntityRouteProps) => {
  const { universe: universeSlug, slug } = await params;
  const universe = await getUniverse(universeSlug);
  if (!universe) notFound();
  const story = await prisma.story.findFirst({ where: { universeId: universe.id, slug, status: "PUBLISHED" } });
  if (!story) notFound();
  const [relations, sources] = await Promise.all([
    getRelationsFor(universeSlug, universe.id, "STORY", story.id),
    getSourcesForEntity(universe.id, "STORY", story.id)
  ]);
  return (
    <RecordPage
      universeSlug={universeSlug}
      universeTitle={universe.title}
      backHref={`/${universeSlug}/archive#stories`}
      backLabel="Archive"
      kindLabel="Story"
      record={{ name: story.name, summary: story.summary, body: story.body }}
      meta={[
        ["Published", story.year],
        ["Form", story.medium],
        ["Reading order", `Book ${story.order}`]
      ]}
      relations={relations}
      sources={sources}
      focusType="STORY"
      focusSlug={story.slug}
    />
  );
};

export default StoryPage;
