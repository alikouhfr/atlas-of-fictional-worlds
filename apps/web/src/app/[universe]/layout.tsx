import Link from "next/link";
import { notFound } from "next/navigation";
import { UniverseTabs } from "./_components/UniverseTabs";
import type { UniverseLayoutProps } from "@/features/atlas";
import { universeFontVars } from "@/features/atlas";
import { getUniverse } from "@/features/atlas";
import { resolveTheme, themeStyle } from "@/features/atlas";

export const dynamic = "force-dynamic";

const UniverseLayout = async ({ children, params }: UniverseLayoutProps) => {
  const { universe: slug } = await params;
  const universe = await getUniverse(slug);
  if (!universe) notFound();
  const theme = resolveTheme(universe.themeKey);
  const counts = universe._count;

  return (
    <div
      data-universe={universe.slug}
      style={themeStyle(theme)}
      className={`${universeFontVars[theme.key]} min-h-screen bg-bg font-body text-ink`}
    >
      <header>
        <div className="border-b border-rule">
          <div className="atlas-page flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="font-ui text-[10px] font-semibold uppercase tracking-[0.2em] text-ink">
                Atlas of Fictional Worlds
              </span>
            </Link>
            <p className="atlas-meta hidden text-[10px] uppercase tracking-[0.14em] sm:block">
              {universe.editionLabel} · {universe.author}
            </p>
            <div className="flex items-center gap-5 font-ui text-[10.5px] uppercase tracking-[0.14em]">
              <Link href={`/search?universe=${universe.slug}`} className="text-muted transition-colors hover:text-ink">
                Search
              </Link>
              <Link
                href="/"
                className="text-ink underline decoration-rule-strong underline-offset-4 transition-colors hover:decoration-ink"
              >
                All worlds
              </Link>
            </div>
          </div>
        </div>
        <div className="atlas-page flex flex-wrap items-end justify-between gap-x-8 gap-y-2 pb-2 pt-6">
          <Link href={`/${universe.slug}`} className="atlas-display text-[clamp(30px,3.8vw,52px)] leading-none text-ink">
            {universe.title}
          </Link>
          <p className="atlas-meta pb-1 text-[10px] uppercase tracking-[0.1em]">
            {counts.characters} people · {counts.locations} places · {counts.factions} factions · {counts.events} events
          </p>
        </div>
        <div className="border-t border-rule">
          <div className="atlas-page">
            <UniverseTabs slug={universe.slug} />
          </div>
        </div>
      </header>

      <div id="main" tabIndex={-1} className="outline-none">
        {children}
      </div>

      <footer className="mt-20 border-t border-rule-strong">
        <div className="atlas-page grid gap-6 py-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="atlas-eyebrow">
              {universe.editionLabel} · {universe.title}
            </p>
            <p className="mt-2 max-w-[52ch] font-ui text-[12px] leading-relaxed text-muted">
              Original cartography and editorial prose for this atlas. Sources and attribution are listed on every
              entry.
            </p>
          </div>
          <div className="md:col-span-5 md:text-right">
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
              {counts.relationships} threads · {counts.sources} sources · {counts.stories} stories
            </p>
            <p className="mt-2 font-ui text-[11.5px] text-muted">
              <Link href={`/${universe.slug}/archive#sources`} className="atlas-link">
                Sources
              </Link>
              <span aria-hidden> · </span>
              <Link href="/about" className="atlas-link">
                Method
              </Link>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default UniverseLayout;
