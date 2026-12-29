import type { Metadata } from "next";
import type { UniversePageProps } from "@/features/atlas";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@atlas/database";
import { SourcesList } from "../_components/SourcesList";
import { getUniverse } from "@/features/atlas";

export const dynamic = "force-dynamic";

export const generateMetadata = async ({ params }: UniversePageProps): Promise<Metadata> => {
  const { universe: slug } = await params;
  const universe = await getUniverse(slug);
  return { title: universe ? `Archive — ${universe.title}` : "Archive" };
};

const ArchivePage = async ({ params }: UniversePageProps) => {
  const { universe: slug } = await params;
  const universe = await getUniverse(slug);
  if (!universe) notFound();

  const live = { universeId: universe.id, status: "PUBLISHED" as const };
  const [artifacts, species, stories, sources] = await Promise.all([
    prisma.artifact.findMany({ where: live, orderBy: { name: "asc" } }),
    prisma.species.findMany({ where: live, orderBy: { name: "asc" } }),
    prisma.story.findMany({ where: live, orderBy: { order: "asc" } }),
    prisma.source.findMany({
      where: { universeId: universe.id },
      orderBy: [{ kind: "asc" }, { title: "asc" }],
      select: { id: true, title: true, author: true, kind: true, year: true, publisher: true, url: true, note: true }
    })
  ]);

  return (
    <main className="atlas-page pb-16 pt-10 md:pt-14">
      <header className="max-w-[50em] border-b border-rule-strong pb-8">
        <p className="atlas-eyebrow">Archive · {universe.title}</p>
        <h1 className="atlas-display mt-4 text-[clamp(40px,5.4vw,76px)] leading-[0.96] text-ink">Archive</h1>
        <p className="mt-5 max-w-[38em] font-editorial text-[clamp(18px,1.55vw,22px)] italic leading-[1.45] text-muted">
          Objects, peoples, books and the sources behind this edition — the quieter records that frame the story.
        </p>
        <nav aria-label="Archive sections" className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-nav text-[10.5px] uppercase tracking-[0.14em]">
          <a href="#artifacts" className="atlas-link text-ink">Objects</a>
          <a href="#species" className="atlas-link text-ink">Peoples &amp; species</a>
          <a href="#stories" className="atlas-link text-ink">Stories</a>
          <a href="#sources" className="atlas-link text-ink">Sources</a>
        </nav>
      </header>

      <section id="artifacts" className="mt-10 scroll-mt-6" aria-labelledby="archive-artifacts">
        <div className="atlas-section-head">
          <h2 id="archive-artifacts">Objects &amp; artifacts</h2>
          <span className="atlas-meta">{artifacts.length} records</span>
        </div>
        {artifacts.length === 0 ? (
          <p className="font-ui text-[13px] text-muted">No artifact records yet.</p>
        ) : (
          <ul className="grid gap-x-10 md:grid-cols-2">
            {artifacts.map((artifact) => (
              <li key={artifact.id} className="border-b border-rule">
                <Link href={`/${universe.slug}/artifacts/${artifact.slug}`} className="group block py-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-nav text-[clamp(20px,2vw,25px)] font-medium leading-tight text-ink transition-colors group-hover:text-accent">
                      {artifact.name}
                    </h3>
                    <span className="font-ui text-[10.5px] uppercase tracking-[0.14em] text-ink">Open →</span>
                  </div>
                  {artifact.kind ? (
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">{artifact.kind}</p>
                  ) : null}
                  <p className="mt-2 line-clamp-3 max-w-[56ch] font-body text-[18px] leading-[1.4] text-muted">{artifact.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section id="species" className="mt-12 scroll-mt-6" aria-labelledby="archive-species">
        <div className="atlas-section-head">
          <h2 id="archive-species">Peoples &amp; species</h2>
          <span className="atlas-meta">{species.length} records</span>
        </div>
        {species.length === 0 ? (
          <p className="font-ui text-[13px] text-muted">No peoples or species records yet.</p>
        ) : (
          <ul className="grid gap-x-10 md:grid-cols-2">
            {species.map((entry) => (
              <li key={entry.id} className="border-b border-rule">
                <Link href={`/${universe.slug}/species/${entry.slug}`} className="group block py-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-nav text-[clamp(20px,2vw,25px)] font-medium leading-tight text-ink transition-colors group-hover:text-accent">
                      {entry.name}
                    </h3>
                    <span className="font-ui text-[10.5px] uppercase tracking-[0.14em] text-ink">Open →</span>
                  </div>
                  {entry.kind ? (
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">{entry.kind}</p>
                  ) : null}
                  <p className="mt-2 line-clamp-3 max-w-[56ch] font-body text-[18px] leading-[1.4] text-muted">{entry.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section id="stories" className="mt-12 scroll-mt-6" aria-labelledby="archive-stories">
        <div className="atlas-section-head">
          <h2 id="archive-stories">Stories &amp; volumes</h2>
          <span className="atlas-meta">{stories.length} records</span>
        </div>
        {stories.length === 0 ? (
          <p className="font-ui text-[13px] text-muted">No story records yet.</p>
        ) : (
          <ol>
            {stories.map((story) => (
              <li key={story.id} className="border-b border-rule">
                <Link href={`/${universe.slug}/stories/${story.slug}`} className="group grid gap-2 py-4 md:grid-cols-12 md:items-baseline md:gap-6">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted md:col-span-2">{story.year}</span>
                  <span className="md:col-span-6">
                    <span className="block font-nav text-[clamp(19px,1.9vw,24px)] font-medium leading-tight text-ink transition-colors group-hover:text-accent">
                      {story.name}
                    </span>
                    <span className="mt-1 line-clamp-2 block max-w-[60ch] font-body text-[17.5px] leading-[1.4] text-muted">{story.summary}</span>
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted md:col-span-3">{story.medium}</span>
                  <span className="font-ui text-[10.5px] uppercase tracking-[0.14em] text-ink md:col-span-1 md:text-right">Open →</span>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </section>

      <section id="sources" className="mt-12 scroll-mt-6" aria-labelledby="archive-sources">
        <div className="atlas-section-head">
          <h2 id="archive-sources">Sources</h2>
          <span className="atlas-meta">{sources.length} cited in this edition</span>
        </div>
        <div className="max-w-[64em]">
          <SourcesList sources={sources} emptyText="No sources have been recorded for this volume yet." />
        </div>
        <p className="mt-6 max-w-[58ch] font-ui text-[12px] leading-relaxed text-muted">
          Primary works are listed first, followed by secondary and reference material. Links open the source directly;
          entries cite these works individually.
        </p>
      </section>
    </main>
  );
};

export default ArchivePage;
