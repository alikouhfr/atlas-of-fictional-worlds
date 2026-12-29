import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { toParagraphs } from "@atlas/domain";
import { SiteHeader } from "@/features/atlas";
import { SiteFooter } from "@/features/atlas";
import { landingFontVars } from "@/features/atlas";
import { getLandingUniverses } from "@/features/atlas";
import { resolveTheme, themeStyle } from "@/features/atlas";
import { landingTitleStyle, pad2, romanOf } from "./_lib/landing";
import { methodNotes } from "./_data/landing";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "Atlas of Fictional Worlds" }
};

const LandingPage = async () => {
  const universes = await getLandingUniverses();
  const totals = universes.reduce(
    (sum, universe) => {
      sum.entries +=
        universe._count.characters +
        universe._count.locations +
        universe._count.factions +
        universe._count.events +
        universe._count.stories;
      sum.threads += universe._count.relationships;
      sum.sources += universe._count.sources;
      return sum;
    },
    { entries: 0, threads: 0, sources: 0 }
  );

  return (
    <>
      <SiteHeader />
      <main id="main" className={landingFontVars}>
        <section className="atlas-page pb-14 pt-14 md:pb-20 md:pt-24">
          <div className="grid gap-10 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-8">
              <p className="atlas-eyebrow">A literary atlas in four volumes</p>
              <h1 className="mt-5 max-w-[13em] font-ui text-[clamp(42px,5.9vw,84px)] font-medium leading-[0.94] tracking-[-0.035em] text-ink">
                Four invented worlds, opened for inspection.
              </h1>
              <p className="mt-7 max-w-[37em] font-ui text-[15.5px] leading-[1.65] text-muted">
                Maps, people, factions, timelines and the threads between them, drawn from the books and cited at
                every entry. Choose a volume and begin where you like.
              </p>
            </div>
            <aside className="md:col-span-4 md:self-end" aria-label="This edition in numbers">
              <h2 className="atlas-eyebrow border-b border-rule-strong pb-2">This edition</h2>
              {universes.length === 0 ? (
                <p className="mt-4 font-ui text-[13px] leading-relaxed text-muted">
                  No volumes have been published yet. The reading room is open but the shelves are still bare.
                </p>
              ) : (
                <dl className="font-ui">
                  {[
                    ["Volumes", pad2(universes.length)],
                    ["Entries", pad2(totals.entries)],
                    ["Threads", pad2(totals.threads)],
                    ["Sources", pad2(totals.sources)]
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-baseline justify-between border-b border-rule py-2.5">
                      <dt className="text-[10.5px] uppercase tracking-[0.14em] text-muted">{label}</dt>
                      <dd className="font-mono text-[13px] tabular-nums text-ink">{value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {universes.length > 0 ? (
                <p className="mt-3 font-ui text-[11.5px] leading-snug text-muted">
                  Counts cover published entries in this edition.
                </p>
              ) : null}
            </aside>
          </div>
        </section>

        <section id="worlds" aria-labelledby="worlds-title" className="border-t border-ink">
          <h2 id="worlds-title" className="sr-only">
            Volumes
          </h2>
          {universes.length === 0 ? (
            <div className="atlas-page py-16">
              <p className="max-w-[46ch] font-ui text-[15px] leading-relaxed text-muted">
                Nothing is published yet. Once a universe is ready in the World Studio, it will appear here as a
                volume.
              </p>
            </div>
          ) : (
            <ol>
              {universes.map((universe) => {
                const theme = resolveTheme(universe.themeKey);
                const firstParagraph = toParagraphs(universe.overview)[0] ?? universe.overview;
                return (
                  <li key={universe.id} style={themeStyle(theme)} className="border-t border-rule-strong bg-bg text-ink first:border-t-0">
                    <Link href={`/${universe.slug}`} className="group block">
                      <article className="atlas-page grid gap-7 py-10 md:grid-cols-12 md:gap-8 md:py-14">
                        <div className="flex items-start gap-5 md:col-span-2 md:flex-col md:gap-3">
                          <span aria-hidden className="atlas-display block text-[clamp(40px,4.6vw,64px)] leading-none text-ink">
                            {romanOf(universe.editionLabel, universe.ordinal)}
                          </span>
                          <span className="pt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted md:pt-0">
                            {universe.editionLabel}
                          </span>
                        </div>
                        <div className="md:col-span-6">
                          <h3
                            className="max-w-[12em] text-[clamp(34px,4.6vw,62px)] leading-[0.98] text-ink"
                            style={landingTitleStyle(theme)}
                          >
                            {universe.title}
                          </h3>
                          <p className="mt-4 font-ui text-[10.5px] uppercase tracking-[0.16em] text-muted">
                            {universe.author}
                          </p>
                          <p className="mt-5 max-w-[34em] font-ui text-[15px] leading-[1.6] text-ink">{universe.tagline}</p>
                        </div>
                        <div className="md:col-span-3 md:pt-1.5">
                          <p className="line-clamp-4 font-ui text-[13px] leading-[1.65] text-muted">{firstParagraph}</p>
                          <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                            {universe._count.characters} people · {universe._count.locations} places ·{" "}
                            {universe._count.events} events · {universe._count.relationships} threads
                          </p>
                        </div>
                        <div className="flex items-end md:col-span-1 md:justify-end">
                          <span className="inline-flex items-center gap-2 font-ui text-[11px] uppercase tracking-[0.14em] text-ink underline decoration-rule-strong underline-offset-4 transition-colors group-hover:decoration-ink">
                            Enter
                            <ArrowRight size={13} strokeWidth={1.6} aria-hidden className="transition-transform group-hover:translate-x-1" />
                          </span>
                        </div>
                      </article>
                    </Link>
                  </li>
                );
              })}
            </ol>
          )}
        </section>

        <section id="method" aria-labelledby="method-title" className="border-t border-rule-strong bg-bg">
          <div className="atlas-page grid gap-10 py-16 md:grid-cols-12 md:gap-8 md:py-20">
            <div className="md:col-span-3">
              <p className="atlas-eyebrow">Method</p>
              <h2 id="method-title" className="mt-3 font-ui text-[clamp(24px,2.4vw,32px)] font-medium leading-[1.12] tracking-[-0.015em] text-ink">
                How the atlas is made
              </h2>
              <Link href="/about" className="atlas-link mt-5 inline-block font-ui text-[12px] uppercase tracking-[0.12em] text-ink">
                Read the method note
              </Link>
            </div>
            <div className="grid gap-8 sm:grid-cols-3 md:col-span-9">
              {methodNotes.map((note) => (
                <article key={note.no} className="border-t border-rule-strong pt-4">
                  <span className="font-mono text-[10px] text-muted">{note.no}</span>
                  <h3 className="mt-3 font-ui text-[11.5px] font-medium uppercase tracking-[0.14em] text-ink">{note.title}</h3>
                  <p className="mt-3 font-ui text-[13px] leading-[1.65] text-muted">{note.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
};

export default LandingPage;
