import type { Metadata } from "next";
import type { UniversePageProps } from "@/features/atlas";
import { notFound } from "next/navigation";
import { FamilyTreeExplorer } from "./_components/FamilyTreeExplorer";
import { familyTreesByUniverse } from "./_data/familyTrees";
import { getUniverse } from "@/features/atlas";

export const dynamic = "force-dynamic";

export const generateMetadata = async ({ params }: UniversePageProps): Promise<Metadata> => {
  const { universe: slug } = await params;
  const universe = await getUniverse(slug);
  return { title: universe ? `Family trees — ${universe.title}` : "Family trees" };
};

const FamilyPage = async ({ params }: UniversePageProps) => {
  const { universe: slug } = await params;
  const universe = await getUniverse(slug);
  if (!universe) notFound();
  const family = familyTreesByUniverse[universe.slug];

  return (
    <main className="atlas-page pb-16 pt-10 md:pt-14">
      <header className="max-w-[52em] border-b border-rule-strong pb-8">
        <p className="atlas-eyebrow">Family trees · {universe.title}</p>
        <h1 className="atlas-display mt-4 text-[clamp(40px,5.4vw,76px)] leading-[0.96] text-ink">Family trees</h1>
        <p className="mt-5 max-w-[39em] font-editorial text-[clamp(18px,1.55vw,22px)] italic leading-[1.45] text-muted">
          {family?.intro ?? "The genealogies of this world have not been published yet."}
        </p>
      </header>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-b border-rule pb-3">
        <nav aria-label="Family trees in this volume" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {(family?.trees ?? []).map((tree) => (
            <a
              key={tree.id}
              href={`#tree-${tree.id}`}
              className="font-nav text-[10.5px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-ink"
            >
              {tree.kicker} · {tree.title}
            </a>
          ))}
        </nav>
        <p className="font-ui text-[11px] uppercase tracking-[0.12em] text-muted">
          Select a card to read its note
        </p>
      </div>

      <div className="mt-7 max-w-[78ch] border-l-2 border-rule-strong pl-4">
        <p className="font-editorial text-[16px] italic leading-[1.5] text-muted">
          Horizontal lines join partners; the diamond marks the union from which the vertical line descends to children.
          A dashed single line means the novels name only one parent. The dotted curve marks a guardian or heir rather
          than a birth. Cards are drawn in reading order from the earliest generation at the top.
        </p>
      </div>

      <div className="mt-10 space-y-14">
        {(family?.trees ?? []).map((tree, index) => (
          <FamilyTreeExplorer key={tree.id} tree={tree} index={index} />
        ))}
      </div>
    </main>
  );
};

export default FamilyPage;
