import type { Metadata } from "next";
import type { EntityRouteProps } from "@/features/atlas";
import { placeKindLabel } from "./_lib/placeKindLabel";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@atlas/database";
import { Prose } from "../../_components/Prose";
import { RelationsList } from "../../_components/RelationsList";
import { SourcesList } from "../../_components/SourcesList";
import { getAtlasMap, getRelationsFor, getSourcesForEntity, getUniverse } from "@/features/atlas";

export const dynamic = "force-dynamic";

export const generateMetadata = async ({ params }: EntityRouteProps): Promise<Metadata> => {
  const { universe: universeSlug, slug } = await params;
  const universe = await getUniverse(universeSlug);
  if (!universe) return { title: "Place" };
  const location = await prisma.location.findFirst({
    where: { universeId: universe.id, slug, status: "PUBLISHED" },
    select: { name: true, summary: true }
  });
  return { title: location ? `${location.name} — ${universe.title}` : "Place", description: location?.summary };
};

const PlacePage = async ({ params }: EntityRouteProps) => {
  const { universe: universeSlug, slug } = await params;
  const universe = await getUniverse(universeSlug);
  if (!universe) notFound();

  const location = await prisma.location.findFirst({
    where: { universeId: universe.id, slug, status: "PUBLISHED" },
    include: {
      parent: { select: { slug: true, name: true } },
      children: {
        where: { status: "PUBLISHED" },
        orderBy: { name: "asc" },
        select: { slug: true, name: true, kind: true }
      }
    }
  });
  if (!location) notFound();

  const [relations, sources, map] = await Promise.all([
    getRelationsFor(universeSlug, universe.id, "LOCATION", location.id),
    getSourcesForEntity(universe.id, "LOCATION", location.id),
    getAtlasMap(universe.id)
  ]);

  return (
    <main>
      <header className="border-b border-rule">
        <div className="atlas-page pb-9 pt-10 md:pb-12 md:pt-14">
          <p className="atlas-eyebrow">
            <Link href={`/${universeSlug}/places`} className="atlas-link text-muted">
              Places
            </Link>{" "}
            · {placeKindLabel(location.kind)} · {universe.title}
          </p>
          <div className="mt-4 grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <h1 className="atlas-display text-[clamp(44px,5.8vw,88px)] leading-[0.95] text-ink">{location.name}</h1>
              <p className="mt-5 max-w-[30em] font-editorial text-[clamp(19px,1.6vw,23px)] italic leading-[1.42] text-muted">
                {location.summary}
              </p>
            </div>
            <div className="md:col-span-4">
              {location.parent ? (
                <p className="font-meta text-[10px] uppercase tracking-[0.14em] text-muted">
                  Within{" "}
                  <Link href={`/${universeSlug}/places/${location.parent.slug}`} className="atlas-link text-ink">
                    {location.parent.name}
                  </Link>
                </p>
              ) : null}
              {location.children.length > 0 ? (
                <div className={location.parent ? "mt-4" : undefined}>
                  <p className="font-meta text-[10px] uppercase tracking-[0.14em] text-muted">Contains</p>
                  <ul className="mt-2">
                    {location.children.map((child) => (
                      <li key={child.slug} className="border-b border-rule py-1.5 last:border-b-0">
                        <Link href={`/${universeSlug}/places/${child.slug}`} className="group flex items-baseline justify-between gap-3">
                          <span className="font-nav text-[14px] text-ink group-hover:text-accent">{child.name}</span>
                          <span className="font-meta text-[9px] uppercase tracking-[0.1em] text-muted">{placeKindLabel(child.kind)}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {map ? (
                <Link
                  href={`/${universeSlug}/map?place=${location.slug}`}
                  className="mt-5 inline-flex font-ui text-[11px] uppercase tracking-[0.14em] text-ink underline decoration-rule-strong underline-offset-4 hover:decoration-ink"
                >
                  Show on the map →
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      </header>

      <div className="atlas-page grid gap-10 pt-10 md:grid-cols-12 md:gap-8 md:pt-14">
        <article className="md:col-span-7">
          <Prose body={location.body} className="max-w-[41em]" />
        </article>
        <aside className="md:col-span-4 md:col-start-9">
          <div className="atlas-section-head">
            <h2>Sources</h2>
            <span className="atlas-meta">{sources.length} cited</span>
          </div>
          <SourcesList sources={sources} />
        </aside>
      </div>

      <section className="atlas-page mt-16 border-t border-rule pt-8" aria-labelledby="place-connections-title">
        <div className="atlas-section-head">
          <h2 id="place-connections-title">Connections</h2>
          <span className="atlas-meta">{relations.length} threads</span>
        </div>
        <RelationsList relations={relations} />
        <p className="mt-8 font-ui text-[12px] text-muted">
          <Link href={`/${universeSlug}/graph?focus=LOCATION:${location.slug}`} className="atlas-link text-ink">
            See {location.name} in the relation graph →
          </Link>
        </p>
      </section>
    </main>
  );
};

export default PlacePage;
