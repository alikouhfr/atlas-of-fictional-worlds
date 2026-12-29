import type { Metadata } from "next";
import type { EntityRouteProps } from "@/features/atlas";
import { factionKindLabel } from "./_lib/factionKindLabel";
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
  if (!universe) return { title: "Faction" };
  const faction = await prisma.faction.findFirst({
    where: { universeId: universe.id, slug, status: "PUBLISHED" },
    select: { name: true, summary: true }
  });
  return { title: faction ? `${faction.name} — ${universe.title}` : "Faction", description: faction?.summary };
};

const FactionPage = async ({ params }: EntityRouteProps) => {
  const { universe: universeSlug, slug } = await params;
  const universe = await getUniverse(universeSlug);
  if (!universe) notFound();

  const faction = await prisma.faction.findFirst({
    where: { universeId: universe.id, slug, status: "PUBLISHED" }
  });
  if (!faction) notFound();

  const [relations, sources] = await Promise.all([
    getRelationsFor(universeSlug, universe.id, "FACTION", faction.id),
    getSourcesForEntity(universe.id, "FACTION", faction.id)
  ]);
  const accent = faction.accent ?? "var(--atlas-accent)";

  return (
    <main>
      <header className="border-b border-rule">
        <div className="h-[3px] w-full" style={{ background: accent }} aria-hidden />
        <div className="atlas-page pb-9 pt-10 md:pb-12 md:pt-14">
          <p className="atlas-eyebrow">
            <Link href={`/${universeSlug}/factions`} className="atlas-link text-muted">
              Factions
            </Link>{" "}
            · {factionKindLabel[faction.kind] ?? "Body"} · {universe.title}
          </p>
          <div className="mt-4 grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <h1 className="atlas-display text-[clamp(42px,5.6vw,84px)] leading-[0.95] text-ink">{faction.name}</h1>
              {faction.motto ? (
                <p className="mt-4 max-w-[28em] font-editorial text-[clamp(19px,1.6vw,24px)] italic leading-[1.4] text-muted">
                  {faction.motto}
                </p>
              ) : (
                <p className="mt-5 max-w-[30em] font-editorial text-[clamp(19px,1.6vw,23px)] italic leading-[1.42] text-muted">
                  {faction.summary}
                </p>
              )}
            </div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-4 md:col-span-4">
              <div>
                <dt className="atlas-eyebrow text-[9.5px]">Kind</dt>
                <dd className="mt-1 font-ui text-[13px] text-ink">{factionKindLabel[faction.kind] ?? "Body"}</dd>
              </div>
              {faction.seat ? (
                <div>
                  <dt className="atlas-eyebrow text-[9.5px]">Seat</dt>
                  <dd className="mt-1 font-ui text-[13px] leading-snug text-ink">{faction.seat}</dd>
                </div>
              ) : null}
            </dl>
          </div>
        </div>
      </header>

      <div className="atlas-page grid gap-10 pt-10 md:grid-cols-12 md:gap-8 md:pt-14">
        <article className="md:col-span-7">
          {faction.motto ? (
            <p className="mb-8 max-w-[31em] font-editorial text-[clamp(21px,1.8vw,26px)] italic leading-[1.44] text-ink">
              {faction.summary}
            </p>
          ) : null}
          <Prose body={faction.body} className="max-w-[41em]" />
        </article>
        <aside className="md:col-span-4 md:col-start-9">
          <div className="atlas-section-head">
            <h2>Sources</h2>
            <span className="atlas-meta">{sources.length} cited</span>
          </div>
          <SourcesList sources={sources} />
        </aside>
      </div>

      <section className="atlas-page mt-16 border-t border-rule pt-8" aria-labelledby="faction-connections-title">
        <div className="atlas-section-head">
          <h2 id="faction-connections-title">Connections</h2>
          <span className="atlas-meta">{relations.length} threads</span>
        </div>
        <RelationsList relations={relations} />
        <p className="mt-8 font-ui text-[12px] text-muted">
          <Link href={`/${universeSlug}/graph?focus=FACTION:${faction.slug}`} className="atlas-link text-ink">
            See {faction.name} in the relation graph →
          </Link>
        </p>
      </section>
    </main>
  );
};

export default FactionPage;
