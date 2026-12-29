import type { Metadata } from "next";
import type { EntityRouteProps } from "@/features/atlas";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@atlas/database";
import { CertaintyBadge } from "../../_components/CertaintyBadge";
import { Prose } from "../../_components/Prose";
import { RelationsList } from "../../_components/RelationsList";
import { SourcesList } from "../../_components/SourcesList";
import { getRelationsFor, getSourcesForEntity, getUniverse } from "@/features/atlas";

export const dynamic = "force-dynamic";

export const generateMetadata = async ({ params }: EntityRouteProps): Promise<Metadata> => {
  const { universe: universeSlug, slug } = await params;
  const universe = await getUniverse(universeSlug);
  if (!universe) return { title: "Event" };
  const event = await prisma.event.findFirst({
    where: { universeId: universe.id, slug, status: "PUBLISHED" },
    select: { name: true, summary: true }
  });
  return { title: event ? `${event.name} — ${universe.title}` : "Event", description: event?.summary };
};

const EventPage = async ({ params }: EntityRouteProps) => {
  const { universe: universeSlug, slug } = await params;
  const universe = await getUniverse(universeSlug);
  if (!universe) notFound();

  const event = await prisma.event.findFirst({
    where: { universeId: universe.id, slug, status: "PUBLISHED" },
    include: { era: { select: { slug: true, name: true, order: true, startLabel: true, endLabel: true } } }
  });
  if (!event) notFound();

  const [relations, sources] = await Promise.all([
    getRelationsFor(universeSlug, universe.id, "EVENT", event.id),
    getSourcesForEntity(universe.id, "EVENT", event.id)
  ]);

  return (
    <main>
      <header className="border-b border-rule">
        <div className="atlas-page pb-10 pt-10 md:pb-14 md:pt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
            <p className="atlas-eyebrow">
              <Link href={`/${universeSlug}/timeline`} className="atlas-link text-muted">
                Timeline
              </Link>{" "}
              · {event.era ? event.era.name : universe.title}
            </p>
            {event.era ? (
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                Era {event.era.order} · {[event.era.startLabel, event.era.endLabel].filter(Boolean).join(" – ")}
              </p>
            ) : null}
          </div>
          <p className="mt-8 font-mono text-[clamp(12px,1.3vw,15px)] uppercase tracking-[0.14em] text-muted">
            {event.dateLabel}
          </p>
          <h1 className="atlas-display mt-3 max-w-[16em] text-[clamp(40px,5.4vw,78px)] leading-[0.96] text-ink">
            {event.name}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <CertaintyBadge certainty={event.certainty} />
            {event.era ? (
              <Link
                href={`/${universeSlug}/timeline?era=${event.era.slug}#era-${event.era.slug}`}
                className="font-ui text-[11px] uppercase tracking-[0.12em] text-muted underline decoration-rule-strong underline-offset-4 hover:text-ink"
              >
                Read the era
              </Link>
            ) : null}
          </div>
        </div>
      </header>

      <div className="atlas-page grid gap-10 pt-10 md:grid-cols-12 md:gap-8 md:pt-14">
        <article className="md:col-span-7">
          <p className="max-w-[31em] font-editorial text-[clamp(21px,1.8vw,26px)] italic leading-[1.44] text-ink">
            {event.summary}
          </p>
          <Prose body={event.body} className="mt-8 max-w-[41em]" />
        </article>
        <aside className="md:col-span-4 md:col-start-9">
          <div className="atlas-section-head">
            <h2>Sources</h2>
            <span className="atlas-meta">{sources.length} cited</span>
          </div>
          <SourcesList sources={sources} />
        </aside>
      </div>

      <section className="atlas-page mt-16 border-t border-rule pt-8" aria-labelledby="event-connections-title">
        <div className="atlas-section-head">
          <h2 id="event-connections-title">Who and where</h2>
          <span className="atlas-meta">{relations.length} threads</span>
        </div>
        <RelationsList relations={relations} />
        <p className="mt-8 font-ui text-[12px] text-muted">
          <Link href={`/${universeSlug}/graph?focus=EVENT:${event.slug}`} className="atlas-link text-ink">
            See this event in the relation graph →
          </Link>
        </p>
      </section>
    </main>
  );
};

export default EventPage;
