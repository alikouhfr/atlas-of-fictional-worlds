import type { Metadata } from "next";
import Link from "next/link";
import { entityTypeMeta } from "@atlas/domain";
import { Badge, Button, Input } from "@atlas/ui";
import { SiteHeader } from "@/features/atlas";
import { SiteFooter } from "@/features/atlas";
import { firstQueryValue, getPublishedUniverses, searchAtlas } from "@/features/atlas";
import type { SearchPageProps } from "@/features/atlas";
import { resolveTheme } from "@/features/atlas";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Search"
};

const SearchPage = async ({ searchParams }: SearchPageProps) => {
  const params = await searchParams;
  const q = firstQueryValue(params.q);
  const universeFilter = firstQueryValue(params.universe);
  const trimmedFilter = universeFilter || undefined;
  const [results, universes] = await Promise.all([searchAtlas(q, trimmedFilter), getPublishedUniverses()]);
  const scope = trimmedFilter ? universes.find((universe) => universe.slug === trimmedFilter) : undefined;
  const hasQuery = results.query.length > 0;

  return (
    <>
      <SiteHeader />
      <main id="main" className="atlas-page max-w-[1040px] pb-20 pt-14 md:pt-20">
        <header>
          <p className="atlas-eyebrow">{scope ? `Searching inside ${scope.title}` : "Search the atlas"}</p>
          <h1 className="mt-4 font-ui text-[clamp(34px,4.4vw,58px)] font-medium leading-[1] tracking-[-0.03em] text-ink">
            Look something up.
          </h1>
          <form action="/search" method="get" role="search" className="mt-8 flex max-w-[640px] flex-col gap-3 sm:flex-row">
            <label htmlFor="atlas-search-input" className="sr-only">
              Search entries
            </label>
            <Input
              id="atlas-search-input"
              name="q"
              type="search"
              defaultValue={q}
              placeholder="A person, a place, a battle, an object…"
              autoComplete="off"
              className="h-11 font-ui text-[15px]"
            />
            {trimmedFilter ? <input type="hidden" name="universe" value={trimmedFilter} /> : null}
            <Button type="submit" variant="primary" size="lg" className="sm:w-32">
              Search
            </Button>
          </form>
          <p className="mt-3 font-ui text-[12px] text-muted">
            Search covers names and descriptions of published entries across {scope ? "this volume" : "all four volumes"}.
            {scope ? (
              <>
                {" "}
                <Link href={`/search?q=${encodeURIComponent(q)}`} className="atlas-link text-ink">
                  Search all worlds instead
                </Link>
              </>
            ) : null}
          </p>
        </header>

        <div className="mt-12">
          {!hasQuery ? (
            <div className="border-t border-rule-strong pt-6">
              <p className="max-w-[52ch] font-ui text-[14px] leading-relaxed text-muted">
                Enter at least two characters. Try a name like &ldquo;Alina&rdquo;, a place like &ldquo;Winterfell&rdquo;,
                or an object like &ldquo;Elder Wand&rdquo;.
              </p>
            </div>
          ) : results.total === 0 ? (
            <div className="border-t border-rule-strong pt-6">
              <p className="font-ui text-[15px] text-ink">
                Nothing matches &ldquo;{results.query}&rdquo;{scope ? ` in ${scope.title}` : ""}.
              </p>
              <p className="mt-2 max-w-[56ch] font-ui text-[13px] leading-relaxed text-muted">
                Check the spelling, use fewer words, or {scope ? "search all four volumes" : "browse the volumes from the front page"}.
              </p>
              {scope ? (
                <Link href={`/search?q=${encodeURIComponent(q)}`} className="atlas-link mt-4 inline-block font-ui text-[13px] text-ink">
                  Search all worlds for &ldquo;{results.query}&rdquo;
                </Link>
              ) : (
                <Link href="/#worlds" className="atlas-link mt-4 inline-block font-ui text-[13px] text-ink">
                  Back to the four volumes
                </Link>
              )}
            </div>
          ) : (
            <>
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted" aria-live="polite">
                {results.total} {results.total === 1 ? "match" : "matches"} for &ldquo;{results.query}&rdquo;
              </p>
              <div className="mt-6 space-y-10">
                {results.groups.map((group) => {
                  const theme = resolveTheme(group.universe.themeKey);
                  return (
                    <section key={group.universe.slug} aria-labelledby={`results-${group.universe.slug}`}>
                      <div className="flex flex-wrap items-baseline justify-between gap-3 border-t-2 pt-4" style={{ borderColor: theme.colors.accent }}>
                        <h2 id={`results-${group.universe.slug}`} className="font-ui text-[11px] font-medium uppercase tracking-[0.16em] text-ink">
                          {group.universe.title}
                        </h2>
                        <Link href={`/${group.universe.slug}`} className="atlas-link font-ui text-[11px] uppercase tracking-[0.12em] text-ink">
                          Enter this volume
                        </Link>
                      </div>
                      <ul>
                        {group.hits.map((hit) => (
                          <li key={hit.href} className="border-b border-rule py-4">
                            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                              <Link href={hit.href} className="atlas-link font-ui text-[15.5px] font-medium text-ink">
                                {hit.name}
                              </Link>
                              <Badge tone="neutral" className="text-[9px]">
                                {entityTypeMeta[hit.type].label}
                              </Badge>
                            </div>
                            <p className="mt-1.5 max-w-[74ch] font-ui text-[13px] leading-[1.6] text-muted">{hit.summary}</p>
                          </li>
                        ))}
                      </ul>
                    </section>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
};

export default SearchPage;
