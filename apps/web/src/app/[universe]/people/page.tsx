import type { Metadata } from "next";
import type { UniversePageProps } from "@/features/atlas";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@atlas/database";
import { getUniverse } from "@/features/atlas";

export const dynamic = "force-dynamic";

export const generateMetadata = async ({ params }: UniversePageProps): Promise<Metadata> => {
  const { universe: slug } = await params;
  const universe = await getUniverse(slug);
  return { title: universe ? `People — ${universe.title}` : "People" };
};

const PeoplePage = async ({ params }: UniversePageProps) => {
  const { universe: slug } = await params;
  const universe = await getUniverse(slug);
  if (!universe) notFound();

  const characters = await prisma.character.findMany({
    where: { universeId: universe.id, status: "PUBLISHED" },
    orderBy: { name: "asc" },
    select: { slug: true, name: true, epithet: true, summary: true, people: true, role: true }
  });

  return (
    <main className="atlas-page pb-16 pt-10 md:pt-14">
      <header className="max-w-[48em] border-b border-rule-strong pb-8">
        <p className="atlas-eyebrow">People · {universe.title}</p>
        <h1 className="atlas-display mt-4 text-[clamp(40px,5.4vw,76px)] leading-[0.96] text-ink">People</h1>
        <p className="mt-5 max-w-[36em] font-editorial text-[clamp(18px,1.55vw,22px)] italic leading-[1.45] text-muted">
          Names, affinities and the connections that place them in this world. {characters.length} entries are recorded
          in this edition.
        </p>
      </header>

      {characters.length === 0 ? (
        <p className="mt-10 max-w-[44ch] font-ui text-[14px] leading-relaxed text-muted">
          No character entries have been published for this volume yet.
        </p>
      ) : (
        <ol>
          {characters.map((character, index) => (
            <li key={character.slug} className="border-b border-rule">
              <Link
                href={`/${universe.slug}/people/${character.slug}`}
                className="group grid gap-2 py-5 transition-colors md:grid-cols-12 md:items-baseline md:gap-6"
              >
                <span className="atlas-meta text-[10px] md:col-span-1">{String(index + 1).padStart(2, "0")}</span>
                <span className="md:col-span-7">
                  <span className="block font-nav text-[clamp(21px,2.2vw,28px)] font-medium leading-tight text-ink transition-colors group-hover:text-accent">
                    {character.name}
                  </span>
                  {character.epithet ? (
                    <span className="mt-1 block font-editorial text-[17px] italic leading-snug text-muted">
                      {character.epithet}
                    </span>
                  ) : null}
                  <span className="mt-2 line-clamp-2 block max-w-[64ch] font-body text-[18px] leading-[1.4] text-muted">
                    {character.summary}
                  </span>
                </span>
                <span className="font-ui text-[11.5px] leading-relaxed text-muted md:col-span-3">
                  {[character.people, character.role].filter(Boolean).join(" · ")}
                </span>
                <span className="font-ui text-[10.5px] uppercase tracking-[0.14em] text-ink md:col-span-1 md:text-right">
                  Open →
                </span>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </main>
  );
};

export default PeoplePage;
