import type { Metadata } from "next";
import type { UniversePageProps } from "@/features/atlas";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { prisma } from "@atlas/database";
import { entityTypeMeta, toParagraphs } from "@atlas/domain";
import { Prose } from "./_components/Prose";
import { getAtlasMap, getUniverse } from "@/features/atlas";

export const dynamic = "force-dynamic";

export const generateMetadata = async ({ params }: UniversePageProps): Promise<Metadata> => {
  const { universe: slug } = await params;
  const universe = await getUniverse(slug);
  return { title: universe ? `${universe.title} — Overview` : "Volume not found", description: universe?.tagline };
};

const UniverseOverviewPage = async ({ params }: UniversePageProps) => {
  const { universe: slug } = await params;
  const universe = await getUniverse(slug);
  if (!universe) notFound();

  const live = { universeId: universe.id, status: "PUBLISHED" as const };
  const [characters, locations, events, map, relationCount] = await Promise.all([
    prisma.character.findMany({ where: live, orderBy: { name: "asc" }, take: 4, select: { slug: true, name: true, epithet: true, summary: true } }),
    prisma.location.findMany({ where: live, orderBy: { name: "asc" }, take: 3, select: { slug: true, name: true, kind: true } }),
    prisma.event.findMany({ where: live, orderBy: { sortYear: "asc" }, take: 2, select: { slug: true, name: true, dateLabel: true } }),
    getAtlasMap(universe.id),
    prisma.relationship.count({ where: live })
  ]);

  const counts = universe._count;
  const featured = characters[0];
  const loreCount = counts.artifacts + counts.species + counts.stories;
  const works = universe.primaryWorks.slice(0, 5);

  return (
    <main>
      <section className="bg-hero-bg text-hero-ink">
        <div className="atlas-page grid gap-10 pb-14 pt-12 md:grid-cols-12 md:gap-8 md:pb-20 md:pt-16">
          <div className="md:col-span-8">
            <p className="font-meta text-[10.5px] uppercase tracking-[0.16em]" style={{ color: "var(--atlas-hero-muted)" }}>
              {universe.editionLabel} · {universe.author}
            </p>
            <h1 className="atlas-display mt-6 max-w-[12em] text-[clamp(46px,6.8vw,102px)] leading-[0.94] text-hero-ink">
              {universe.title}
            </h1>
            <p
              className="mt-8 max-w-[35em] font-editorial text-[clamp(19px,1.65vw,23px)] italic leading-[1.44]"
              style={{ color: "var(--atlas-hero-muted)" }}
            >
              {universe.tagline}
            </p>
          </div>
          <aside className="md:col-span-4 md:self-end" aria-label="Primary works in this edition">
            <div className="world-hero-rule mb-4 h-px w-full" />
            <h2 className="font-meta text-[10.5px] uppercase tracking-[0.16em]" style={{ color: "var(--atlas-hero-muted)" }}>
              In this edition
            </h2>
            <ul className="mt-3">
              {works.map((work) => (
                <li
                  key={work}
                  className="border-b py-2 font-ui text-[12.5px] leading-snug text-hero-ink"
                  style={{ borderColor: "color-mix(in srgb, var(--atlas-hero-muted) 32%, transparent)" }}
                >
                  {work}
                </li>
              ))}
            </ul>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.1em]" style={{ color: "var(--atlas-hero-muted)" }}>
              {counts.characters} people · {counts.locations} places · {relationCount} threads
            </p>
          </aside>
        </div>
      </section>

      <div className="atlas-page grid gap-12 pt-14 md:grid-cols-12 md:gap-8 md:pt-20">
        <article className="md:col-span-7">
          <h2 className="max-w-[17em] font-editorial text-[clamp(28px,3.3vw,46px)] leading-[1.07] text-ink">
            {universe.overviewTitle}
          </h2>
          <Prose body={universe.overview} lede className="mt-7 max-w-[41em]" />
        </article>
        <aside className="md:col-span-4 md:col-start-9">
          <div className="md:sticky md:top-6">
            <div className="atlas-section-head">
              <h2>The record</h2>
              <span className="atlas-meta">published here</span>
            </div>
            <dl className="font-ui text-[12.5px]">
              {[
                ["People", counts.characters],
                ["Places", counts.locations],
                ["Factions", counts.factions],
                ["Events", counts.events],
                ["Eras", counts.eras],
                ["Objects & lore", loreCount],
                ["Threads", relationCount],
                ["Sources", counts.sources]
              ].map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between border-b border-rule py-2.5">
                  <dt className="text-[10.5px] uppercase tracking-[0.14em] text-muted">{label}</dt>
                  <dd className="font-mono text-[12.5px] tabular-nums text-ink">{String(value).padStart(2, "0")}</dd>
                </div>
              ))}
            </dl>
            {universe.timelineNote ? (
              <div className="mt-8">
                <p className="atlas-eyebrow">On the dates</p>
                <p className="mt-2.5 font-editorial text-[17.5px] italic leading-[1.4] text-muted">{universe.timelineNote}</p>
              </div>
            ) : null}
            {map ? (
              <p className="mt-8 border-t border-rule pt-4 font-ui text-[12px] leading-relaxed text-muted">
                Map plate:{" "}
                <Link href={`/${universe.slug}/map`} className="atlas-link font-medium text-ink">
                  {map.name}
                </Link>
              </p>
            ) : null}
          </div>
        </aside>
      </div>

      {featured ? (
        <section className="mt-16 border-y border-rule-strong bg-surface" aria-labelledby="first-reading">
          <div className="atlas-page grid gap-8 py-12 md:grid-cols-12 md:py-16">
            <div className="md:col-span-4">
              <p className="atlas-eyebrow">A first reading</p>
              <h2 id="first-reading" className="mt-3 font-nav text-[clamp(30px,3.2vw,44px)] leading-[1.05] text-ink">
                {featured.name}
              </h2>
              {featured.epithet ? (
                <p className="mt-2 max-w-[24em] font-editorial text-[18px] italic leading-snug text-muted">{featured.epithet}</p>
              ) : null}
            </div>
            <div className="md:col-span-8">
              <p className="max-w-[40em] font-body text-[20.5px] leading-[1.52] text-ink">{featured.summary}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                <Link
                  href={`/${universe.slug}/people/${featured.slug}`}
                  className="inline-flex items-center gap-2 font-nav text-[11.5px] uppercase tracking-[0.14em] text-ink underline decoration-rule-strong underline-offset-4 transition-colors hover:decoration-ink"
                >
                  Open the profile
                  <ArrowRight size={13} strokeWidth={1.6} aria-hidden />
                </Link>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  {entityTypeMeta.CHARACTER.label} · {toParagraphs(featured.summary).length > 0 ? "profile and connections" : "entry"}
                </span>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <div className="atlas-page grid gap-10 py-14 md:grid-cols-12 md:gap-8 md:py-16">
        <section className="md:col-span-4" aria-labelledby="entry-points-people">
          <div className="atlas-section-head">
            <h2 id="entry-points-people">People</h2>
            <Link href={`/${universe.slug}/people`} className="atlas-meta text-[10px] uppercase tracking-[0.1em] hover:text-ink">
              All {counts.characters} →
            </Link>
          </div>
          {characters.length === 0 ? (
            <p className="font-ui text-[13px] text-muted">Not yet written.</p>
          ) : (
            <ul>
              {characters.slice(0, 3).map((character) => (
                <li key={character.slug} className="border-b border-rule py-3">
                  <Link href={`/${universe.slug}/people/${character.slug}`} className="group block">
                    <span className="font-nav text-[16px] font-medium text-ink group-hover:text-accent">{character.name}</span>
                    {character.epithet ? (
                      <span className="mt-0.5 block font-editorial text-[15.5px] italic leading-snug text-muted">{character.epithet}</span>
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="md:col-span-4" aria-labelledby="entry-points-places">
          <div className="atlas-section-head">
            <h2 id="entry-points-places">Places</h2>
            <Link href={`/${universe.slug}/places`} className="atlas-meta text-[10px] uppercase tracking-[0.1em] hover:text-ink">
              All {counts.locations} →
            </Link>
          </div>
          {locations.length === 0 ? (
            <p className="font-ui text-[13px] text-muted">Not yet mapped.</p>
          ) : (
            <ul>
              {locations.map((location) => (
                <li key={location.slug} className="border-b border-rule py-3">
                  <Link href={`/${universe.slug}/places/${location.slug}`} className="group flex items-baseline justify-between gap-3">
                    <span className="font-nav text-[16px] font-medium text-ink group-hover:text-accent">{location.name}</span>
                    <span className="font-meta text-[9.5px] uppercase tracking-[0.12em] text-muted">{location.kind}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="md:col-span-4" aria-labelledby="entry-points-events">
          <div className="atlas-section-head">
            <h2 id="entry-points-events">Events</h2>
            <Link href={`/${universe.slug}/timeline`} className="atlas-meta text-[10px] uppercase tracking-[0.1em] hover:text-ink">
              Timeline →
            </Link>
          </div>
          {events.length === 0 ? (
            <p className="font-ui text-[13px] text-muted">No dated events yet.</p>
          ) : (
            <ul>
              {events.map((event) => (
                <li key={event.slug} className="border-b border-rule py-3">
                  <Link href={`/${universe.slug}/events/${event.slug}`} className="group block">
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">{event.dateLabel}</span>
                    <span className="mt-1 block font-nav text-[16px] font-medium leading-snug text-ink group-hover:text-accent">{event.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-5 font-ui text-[12.5px] leading-relaxed text-muted">
            Or open the{" "}
            <Link href={`/${universe.slug}/graph`} className="atlas-link text-ink">
              relation graph
            </Link>{" "}
            and follow the threads between entries.
          </p>
        </section>
      </div>
    </main>
  );
};

export default UniverseOverviewPage;
