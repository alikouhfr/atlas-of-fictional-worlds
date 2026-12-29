import type { Metadata } from "next";
import type { EntityRouteProps } from "@/features/atlas";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@atlas/database";
import { Prose } from "../../_components/Prose";
import { RelationsList } from "../../_components/RelationsList";
import { SourcesList } from "../../_components/SourcesList";
import { getRelationsFor, getSourcesForEntity, getUniverse } from "@/features/atlas";

export const dynamic = "force-dynamic";

export const generateMetadata = async ({ params }: EntityRouteProps): Promise<Metadata> => {
  const { universe: universeSlug, slug } = await params;
  const universe = await getUniverse(universeSlug);
  if (!universe) return { title: "Character" };
  const character = await prisma.character.findFirst({
    where: { universeId: universe.id, slug, status: "PUBLISHED" },
    select: { name: true, summary: true }
  });
  return { title: character ? `${character.name} — ${universe.title}` : "Character", description: character?.summary };
};

const CharacterPage = async ({ params }: EntityRouteProps) => {
  const { universe: universeSlug, slug } = await params;
  const universe = await getUniverse(universeSlug);
  if (!universe) notFound();

  const character = await prisma.character.findFirst({
    where: { universeId: universe.id, slug, status: "PUBLISHED" }
  });
  if (!character) notFound();

  const [relations, sources] = await Promise.all([
    getRelationsFor(universeSlug, universe.id, "CHARACTER", character.id),
    getSourcesForEntity(universe.id, "CHARACTER", character.id)
  ]);

  const facts: Array<[string, string]> = [
    ["Born", character.born ?? ""],
    ["Died", character.died ?? ""],
    ["People", character.people ?? ""],
    ["Role", character.role ?? ""]
  ].filter((pair): pair is [string, string] => Boolean(pair[1]));

  return (
    <main>
      <header className="border-b border-rule">
        <div className="atlas-page pb-9 pt-10 md:pb-12 md:pt-14">
          <p className="atlas-eyebrow">
            <Link href={`/${universeSlug}/people`} className="atlas-link text-muted">
              People
            </Link>{" "}
            · {universe.title}
          </p>
          <div className="mt-4 grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <h1 className="atlas-display text-[clamp(44px,5.8vw,88px)] leading-[0.95] text-ink">{character.name}</h1>
              {character.epithet ? (
                <p className="mt-4 max-w-[30em] font-editorial text-[clamp(19px,1.6vw,23px)] italic leading-[1.4] text-muted">
                  {character.epithet}
                </p>
              ) : null}
            </div>
            {facts.length > 0 ? (
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4 md:col-span-4">
                {facts.map(([label, value]) => (
                  <div key={label}>
                    <dt className="atlas-eyebrow text-[9.5px]">{label}</dt>
                    <dd className="mt-1 font-ui text-[13px] leading-snug text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>
        </div>
      </header>

      <div className="atlas-page grid gap-10 pt-10 md:grid-cols-12 md:gap-8 md:pt-14">
        <article className="md:col-span-7">
          <p className="max-w-[31em] font-editorial text-[clamp(21px,1.8vw,26px)] italic leading-[1.44] text-ink">
            {character.summary}
          </p>
          <Prose body={character.body} className="mt-8 max-w-[41em]" />
        </article>
        <aside className="md:col-span-4 md:col-start-9">
          <div className="atlas-section-head">
            <h2>Sources</h2>
            <span className="atlas-meta">{sources.length} cited</span>
          </div>
          <SourcesList sources={sources} />
          <p className="mt-5 max-w-[36ch] font-ui text-[12px] leading-relaxed text-muted">
            Connections on this page are editorial links between entries. Consult the sources before treating a
            connection as settled.
          </p>
        </aside>
      </div>

      <section className="atlas-page mt-16 border-t border-rule pt-8" aria-labelledby="connections-title">
        <div className="atlas-section-head">
          <h2 id="connections-title">Connections</h2>
          <span className="atlas-meta">{relations.length} threads</span>
        </div>
        <RelationsList relations={relations} />
        <p className="mt-8 font-ui text-[12px] text-muted">
          <Link href={`/${universeSlug}/graph?focus=CHARACTER:${character.slug}`} className="atlas-link text-ink">
            See {character.name} in the relation graph →
          </Link>
        </p>
      </section>
    </main>
  );
};

export default CharacterPage;
