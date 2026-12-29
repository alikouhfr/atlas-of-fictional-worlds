import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ENTITY_TYPES, type EntityType } from "@atlas/domain";
import { GraphExplorer } from "./_components/GraphExplorer";
import { firstQueryValue, getGraphData, getUniverse } from "@/features/atlas";
import type { GraphPageProps } from "./_types/page";
import { resolveTheme } from "@/features/atlas";

export const dynamic = "force-dynamic";

export const generateMetadata = async ({ params }: GraphPageProps): Promise<Metadata> => {
  const { universe: slug } = await params;
  const universe = await getUniverse(slug);
  return { title: universe ? `Relation graph — ${universe.title}` : "Relation graph" };
};

const GraphPage = async ({ params, searchParams }: GraphPageProps) => {
  const { universe: slug } = await params;
  const query = await searchParams;
  const universe = await getUniverse(slug);
  if (!universe) notFound();

  const theme = resolveTheme(universe.themeKey);
  const graph = await getGraphData(universe.slug, universe.id);

  const rawFocus = firstQueryValue(query.focus);
  const [focusType, focusSlug] = rawFocus.split(":");
  const initialFocusId =
    focusType && focusSlug && (ENTITY_TYPES as readonly string[]).includes(focusType)
      ? graph.nodes.find((node) => node.type === (focusType as EntityType) && node.slug === focusSlug)?.id ?? null
      : null;

  return (
    <main className="atlas-page pb-16 pt-10 md:pt-14">
      <header className="max-w-[54em] border-b border-rule-strong pb-8">
        <p className="atlas-eyebrow">Relation graph · {universe.title}</p>
        <h1 className="atlas-display mt-4 text-[clamp(40px,5.4vw,76px)] leading-[0.96] text-ink">Relations</h1>
        <p className="mt-5 max-w-[40em] font-editorial text-[clamp(18px,1.55vw,22px)] italic leading-[1.45] text-muted">
          Who stands beside whom, what belongs where, and which events pulled them together. {graph.nodes.length}{" "}
          entries and {graph.edges.length} threads, arranged by kind so the tangle stays readable.
        </p>
      </header>

      {graph.nodes.length === 0 ? (
        <p className="mt-10 max-w-[44ch] font-ui text-[14px] leading-relaxed text-muted">
          No entries have been published for this volume yet, so there is no graph to draw.{" "}
          <Link href={`/${universe.slug}`} className="atlas-link text-ink">
            Back to the overview
          </Link>
          .
        </p>
      ) : (
        <div className="mt-8">
          <GraphExplorer
            universeSlug={universe.slug}
            nodes={graph.nodes}
            edges={graph.edges}
            initialFocusId={initialFocusId}
            palette={{
              accent: theme.colors.accent,
              rule: theme.colors.ruleStrong,
              surface: theme.colors.surface,
              ink: theme.colors.ink
            }}
          />
        </div>
      )}
    </main>
  );
};

export default GraphPage;
