import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@atlas/database";
import { CertaintyBadge } from "../_components/CertaintyBadge";
import { firstQueryValue, getUniverse } from "@/features/atlas";
import type { TimelinePageProps } from "./_types/page";

export const dynamic = "force-dynamic";

export const generateMetadata = async ({ params }: TimelinePageProps): Promise<Metadata> => {
  const { universe: slug } = await params;
  const universe = await getUniverse(slug);
  return { title: universe ? `Timeline — ${universe.title}` : "Timeline" };
};

const TimelinePage = async ({ params, searchParams }: TimelinePageProps) => {
  const { universe: slug } = await params;
  const query = await searchParams;
  const universe = await getUniverse(slug);
  if (!universe) notFound();

  const [eras, events] = await Promise.all([
    prisma.era.findMany({
      where: { universeId: universe.id, status: "PUBLISHED" },
      orderBy: { order: "asc" }
    }),
    prisma.event.findMany({
      where: { universeId: universe.id, status: "PUBLISHED" },
      orderBy: [{ sortYear: "asc" }, { name: "asc" }],
      include: { era: { select: { slug: true, name: true, order: true } } }
    })
  ]);

  const requestedEra = firstQueryValue(query.era);
  const activeEra = eras.find((era) => era.slug === requestedEra);
  const visibleEras = activeEra ? eras.filter((era) => era.slug === activeEra.slug) : eras;
  const undated = events.filter((event) => !event.eraId);

  return (
    <main className="atlas-page pb-16 pt-10 md:pt-14">
      <header className="max-w-[52em] border-b border-rule-strong pb-8">
        <p className="atlas-eyebrow">Timeline · {universe.title}</p>
        <h1 className="atlas-display mt-4 text-[clamp(40px,5.4vw,76px)] leading-[0.96] text-ink">Timeline</h1>
        <p className="mt-5 max-w-[38em] font-editorial text-[clamp(18px,1.55vw,22px)] italic leading-[1.45] text-muted">
          How this world came to be where it is. {events.length} events are set down across {eras.length} eras.
        </p>
      </header>

      {universe.timelineNote ? (
        <aside className="mt-8 max-w-[62em] border-l-2 border-rule-strong pl-5">
          <p className="atlas-eyebrow">On the dating</p>
          <p className="mt-2 max-w-[62ch] font-editorial text-[17.5px] italic leading-[1.5] text-muted">{universe.timelineNote}</p>
          <p className="mt-3 font-ui text-[11.5px] leading-relaxed text-muted">
            Marks used below: Approximate (the books give no firm date), Disputed account (the sources disagree),
            Relative sequence (the order is clearer than the calendar).
          </p>
        </aside>
      ) : null}

      {eras.length > 0 ? (
        <nav aria-label="Filter by era" className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-rule py-3">
          <Link
            href={`/${universe.slug}/timeline`}
            aria-current={activeEra ? undefined : "page"}
            className={`font-nav text-[10.5px] uppercase tracking-[0.14em] ${
              activeEra ? "text-muted hover:text-ink" : "text-ink underline decoration-accent underline-offset-4"
            }`}
          >
            All eras
          </Link>
          {eras.map((era) => (
            <Link
              key={era.slug}
              href={`/${universe.slug}/timeline?era=${era.slug}#era-${era.slug}`}
              aria-current={activeEra?.slug === era.slug ? "page" : undefined}
              className={`font-nav text-[10.5px] uppercase tracking-[0.14em] ${
                activeEra?.slug === era.slug ? "text-ink underline decoration-accent underline-offset-4" : "text-muted hover:text-ink"
              }`}
            >
              {era.name}
            </Link>
          ))}
        </nav>
      ) : null}

      {events.length === 0 ? (
        <p className="mt-10 max-w-[44ch] font-ui text-[14px] leading-relaxed text-muted">
          No events have been published for this volume yet.
        </p>
      ) : (
        <div className="mt-10">
          {visibleEras.map((era) => {
            const eraEvents = events.filter((event) => event.eraId === era.id);
            return (
              <section key={era.id} id={`era-${era.slug}`} className="mb-14 scroll-mt-4 md:grid md:grid-cols-12 md:gap-8" aria-labelledby={`era-title-${era.slug}`}>
                <div className="md:col-span-4">
                  <div className="md:sticky md:top-6">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      Era {String(era.order).padStart(2, "0")}
                    </p>
                    <h2 id={`era-title-${era.slug}`} className="mt-2 font-editorial text-[clamp(26px,2.8vw,38px)] leading-[1.1] text-ink">
                      {era.name}
                    </h2>
                    {era.startLabel || era.endLabel ? (
                      <p className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.1em] text-muted">
                        {[era.startLabel, era.endLabel].filter(Boolean).join(" – ")}
                      </p>
                    ) : null}
                    <p className="mt-4 max-w-[30em] font-editorial text-[17.5px] italic leading-[1.5] text-muted">{era.summary}</p>
                    <p className="mt-4 max-w-[32em] font-ui text-[12.5px] leading-relaxed text-muted">{era.body}</p>
                    <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                      {eraEvents.length} {eraEvents.length === 1 ? "event" : "events"}
                    </p>
                  </div>
                </div>
                <div className="mt-6 md:col-span-8 md:mt-0">
                  {eraEvents.length === 0 ? (
                    <p className="border-t border-rule-strong pt-4 font-ui text-[13px] text-muted">No dated events in this era yet.</p>
                  ) : (
                    <ol className="border-t border-rule-strong">
                      {eraEvents.map((event) => (
                        <li key={event.id} className="border-b border-rule">
                          <Link href={`/${universe.slug}/events/${event.slug}`} className="group grid gap-2 py-5 md:grid-cols-12 md:items-baseline md:gap-5">
                            <div className="md:col-span-3">
                              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">{event.dateLabel}</p>
                              <CertaintyBadge certainty={event.certainty} className="mt-2" />
                            </div>
                            <div className="md:col-span-8">
                              <h3 className="font-nav text-[clamp(20px,2vw,25px)] font-medium leading-tight text-ink transition-colors group-hover:text-accent">
                                {event.name}
                              </h3>
                              <p className="mt-1.5 max-w-[58ch] font-body text-[18px] leading-[1.4] text-muted">{event.summary}</p>
                            </div>
                            <span className="font-ui text-[10.5px] uppercase tracking-[0.14em] text-ink md:col-span-1 md:text-right">
                              Open →
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
              </section>
            );
          })}

          {!activeEra && undated.length > 0 ? (
            <section id="era-undated" className="border-t border-rule-strong pt-8" aria-labelledby="undated-title">
              <h2 id="undated-title" className="font-editorial text-[clamp(24px,2.4vw,32px)] text-ink">
                Outside the dated eras
              </h2>
              <ol className="mt-4">
                {undated.map((event) => (
                  <li key={event.id} className="border-b border-rule">
                    <Link href={`/${universe.slug}/events/${event.slug}`} className="group grid gap-2 py-5 md:grid-cols-12 md:items-baseline md:gap-5">
                      <div className="md:col-span-3">
                        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">{event.dateLabel}</p>
                        <CertaintyBadge certainty={event.certainty} className="mt-2" />
                      </div>
                      <div className="md:col-span-8">
                        <h3 className="font-nav text-[clamp(20px,2vw,25px)] font-medium leading-tight text-ink transition-colors group-hover:text-accent">
                          {event.name}
                        </h3>
                        <p className="mt-1.5 max-w-[58ch] font-body text-[18px] leading-[1.4] text-muted">{event.summary}</p>
                      </div>
                      <span className="font-ui text-[10.5px] uppercase tracking-[0.14em] text-ink md:col-span-1 md:text-right">Open →</span>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}
        </div>
      )}
    </main>
  );
};

export default TimelinePage;
