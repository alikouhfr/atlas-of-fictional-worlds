import type { Metadata } from "next";
import type { UniversePageProps } from "@/features/atlas";
import { factionKindOrder, factionKindTitle } from "./_lib/factionKinds";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@atlas/database";
import { getUniverse } from "@/features/atlas";

export const dynamic = "force-dynamic";

export const generateMetadata = async ({ params }: UniversePageProps): Promise<Metadata> => {
  const { universe: slug } = await params;
  const universe = await getUniverse(slug);
  return { title: universe ? `Factions — ${universe.title}` : "Factions" };
};

const FactionsPage = async ({ params }: UniversePageProps) => {
  const { universe: slug } = await params;
  const universe = await getUniverse(slug);
  if (!universe) notFound();

  const factions = await prisma.faction.findMany({
    where: { universeId: universe.id, status: "PUBLISHED" },
    orderBy: { name: "asc" },
    select: { slug: true, name: true, kind: true, seat: true, motto: true, accent: true, summary: true }
  });

  return (
    <main className="atlas-page pb-16 pt-10 md:pt-14">
      <header className="max-w-[48em] border-b border-rule-strong pb-8">
        <p className="atlas-eyebrow">Factions · {universe.title}</p>
        <h1 className="atlas-display mt-4 text-[clamp(40px,5.4vw,76px)] leading-[0.96] text-ink">Factions &amp; powers</h1>
        <p className="mt-5 max-w-[38em] font-editorial text-[clamp(18px,1.55vw,22px)] italic leading-[1.45] text-muted">
          Houses, orders, crowns and companies: who holds power, where they sit, and what they swear by.{" "}
          {factions.length} bodies are recorded here.
        </p>
      </header>

      {factions.length === 0 ? (
        <p className="mt-10 max-w-[44ch] font-ui text-[14px] leading-relaxed text-muted">
          No factions have been published for this volume yet.
        </p>
      ) : (
        factionKindOrder.map((kind) => {
          const items = factions.filter((faction) => faction.kind === kind);
          if (items.length === 0) return null;
          return (
            <section key={kind} className="mt-8" aria-labelledby={`factions-${kind}`}>
              <div className="atlas-section-head">
                <h2 id={`factions-${kind}`}>{factionKindTitle[kind]}</h2>
                <span className="atlas-meta">{items.length}</span>
              </div>
              <ul>
                {items.map((faction) => (
                  <li key={faction.slug} className="border-b border-rule">
                    <Link href={`/${universe.slug}/factions/${faction.slug}`} className="group block py-5">
                      <div className="grid gap-3 md:grid-cols-12 md:items-baseline md:gap-6">
                        <div className="flex items-baseline gap-3 md:col-span-4">
                          <span
                            aria-hidden
                            className="inline-block h-4 w-[3px] shrink-0 translate-y-[2px]"
                            style={{ background: faction.accent ?? "var(--atlas-accent)" }}
                          />
                          <span className="font-nav text-[clamp(20px,2.1vw,27px)] font-medium leading-tight text-ink transition-colors group-hover:text-accent">
                            {faction.name}
                          </span>
                        </div>
                        <div className="md:col-span-3">
                          {faction.seat ? (
                            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Seat · {faction.seat}</p>
                          ) : null}
                          {faction.motto ? (
                            <p className="mt-1 font-editorial text-[16.5px] italic leading-snug text-ink">{faction.motto}</p>
                          ) : null}
                        </div>
                        <p className="line-clamp-2 max-w-[58ch] font-body text-[18px] leading-[1.4] text-muted md:col-span-4">
                          {faction.summary}
                        </p>
                        <span className="font-ui text-[10.5px] uppercase tracking-[0.14em] text-ink md:col-span-1 md:text-right">
                          Open →
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })
      )}
    </main>
  );
};

export default FactionsPage;
