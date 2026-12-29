import type { Metadata } from "next";
import type { UniversePageProps } from "@/features/atlas";
import { placeGroups } from "./_lib/placeGroups";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@atlas/database";
import { getUniverse } from "@/features/atlas";

export const dynamic = "force-dynamic";

export const generateMetadata = async ({ params }: UniversePageProps): Promise<Metadata> => {
  const { universe: slug } = await params;
  const universe = await getUniverse(slug);
  return { title: universe ? `Places — ${universe.title}` : "Places" };
};

const PlacesPage = async ({ params }: UniversePageProps) => {
  const { universe: slug } = await params;
  const universe = await getUniverse(slug);
  if (!universe) notFound();

  const locations = await prisma.location.findMany({
    where: { universeId: universe.id, status: "PUBLISHED" },
    orderBy: { name: "asc" },
    select: { slug: true, name: true, kind: true, summary: true, parentId: true }
  });
  const namesById = new Map(
    (
      await prisma.location.findMany({
        where: { universeId: universe.id },
        select: { id: true, name: true, slug: true }
      })
    ).map((row) => [row.id, row])
  );

  return (
    <main className="atlas-page pb-16 pt-10 md:pt-14">
      <header className="flex flex-wrap items-end justify-between gap-6 border-b border-rule-strong pb-8">
        <div className="max-w-[46em]">
          <p className="atlas-eyebrow">Places · {universe.title}</p>
          <h1 className="atlas-display mt-4 text-[clamp(40px,5.4vw,76px)] leading-[0.96] text-ink">Places &amp; regions</h1>
          <p className="mt-5 max-w-[36em] font-editorial text-[clamp(18px,1.55vw,22px)] italic leading-[1.45] text-muted">
            From the largest territory to a single doorway. {locations.length} places are mapped and described in this
            edition.
          </p>
        </div>
        <Link
          href={`/${universe.slug}/map`}
          className="inline-flex items-center gap-2 font-ui text-[11px] uppercase tracking-[0.14em] text-ink underline decoration-rule-strong underline-offset-4 hover:decoration-ink"
        >
          Open the map →
        </Link>
      </header>

      {locations.length === 0 ? (
        <p className="mt-10 max-w-[44ch] font-ui text-[14px] leading-relaxed text-muted">
          No places have been published for this volume yet.
        </p>
      ) : (
        <div className="mt-4">
          {placeGroups.map((group) => {
            const items = locations.filter((location) => location.kind === group.kind);
            if (items.length === 0) return null;
            return (
              <section key={group.kind} className="mt-8" aria-labelledby={`places-${group.kind}`}>
                <div className="atlas-section-head">
                  <h2 id={`places-${group.kind}`}>{group.label}</h2>
                  <span className="atlas-meta">{group.note}</span>
                </div>
                <ul>
                  {items.map((location) => {
                    const parent = location.parentId ? namesById.get(location.parentId) : undefined;
                    return (
                      <li key={location.slug} className="border-b border-rule">
                        <Link
                          href={`/${universe.slug}/places/${location.slug}`}
                          className="group grid gap-2 py-5 md:grid-cols-12 md:items-baseline md:gap-6"
                        >
                          <span className="md:col-span-4">
                            <span className="block font-nav text-[clamp(20px,2.1vw,27px)] font-medium leading-tight text-ink transition-colors group-hover:text-accent">
                              {location.name}
                            </span>
                            {parent ? (
                              <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                                Within {parent.name}
                              </span>
                            ) : null}
                          </span>
                          <span className="line-clamp-2 max-w-[62ch] font-body text-[18px] leading-[1.4] text-muted md:col-span-7">
                            {location.summary}
                          </span>
                          <span className="font-ui text-[10.5px] uppercase tracking-[0.14em] text-ink md:col-span-1 md:text-right">
                            Open →
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      )}
    </main>
  );
};

export default PlacesPage;
