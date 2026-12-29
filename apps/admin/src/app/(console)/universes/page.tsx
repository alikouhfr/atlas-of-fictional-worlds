import { Badge, Button, buttonVariants, Notice, PageHeader } from "@atlas/ui";
import { setUniverseStatusAction } from "./_actions/universes";
import { adminStatusTone, firstQueryValue, listUniverses, studioUrl, webUrl } from "@/features/administration";
import type { UniversesPageProps } from "./_types/page";

export const dynamic = "force-dynamic";

const UniversesPage = async ({ searchParams }: UniversesPageProps) => {
  const query = await searchParams;
  const universes = await listUniverses();
  const error = firstQueryValue(query.error);
  const saved = firstQueryValue(query.saved);

  return (
    <main className="px-6 py-8 md:px-10 md:py-10">
      <div className="max-w-[1120px]">
        <PageHeader
          eyebrow="Administration / Collections"
          title="Collection configurations"
          lede="Publishing a collection makes its overview, map, entries and sources reachable in the public Atlas. Setting it to In review or Draft hides every public page for that collection. Titles, copy and records are edited in the World Studio."
        />

        {error ? <Notice tone="error" className="mt-6">{error}</Notice> : null}
        {saved ? <Notice className="mt-6">Collection status set to {String(saved).toUpperCase()}.</Notice> : null}

        {universes.length === 0 ? (
          <p className="mt-10 border-t border-rule-strong pt-6 font-ui text-[13.5px] text-muted">
            No universes exist. Run the database seed to create the four launch collections.
          </p>
        ) : (
          <ul className="mt-8 border-t border-rule-strong">
            {universes.map((universe) => (
              <li key={universe.id} className="border-b border-rule py-6">
                <div className="grid gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                      {universe.editionLabel} · ordinal {universe.ordinal} · theme “{universe.themeKey}”
                    </p>
                    <h2 className="mt-2 font-nav text-[clamp(20px,2.2vw,26px)] font-medium leading-tight text-ink">
                      {universe.title}
                    </h2>
                    <p className="mt-1 font-ui text-[12px] uppercase tracking-[0.1em] text-muted">{universe.author}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <Badge tone={adminStatusTone(universe.status)}>{universe.status}</Badge>
                      <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                        {universe._count.characters} people · {universe._count.locations} places · {universe._count.factions} factions ·{" "}
                        {universe._count.events} events · {universe._count.sources} sources · {universe._count.revisions} revisions
                      </span>
                    </div>
                  </div>
                  <div className="lg:col-span-5">
                    <p className="font-ui text-[10.5px] uppercase tracking-[0.14em] text-muted">Public visibility</p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      {(["PUBLISHED", "REVIEW", "DRAFT"] as const).map((status) => (
                        <form key={status} action={setUniverseStatusAction}>
                          <input type="hidden" name="universeSlug" value={universe.slug} />
                          <input type="hidden" name="status" value={status} />
                          <Button
                            type="submit"
                            disabled={universe.status === status}
                            variant={universe.status === status ? "primary" : "outline"}
                            size="sm"
                            className={universe.status === status ? "min-w-[78px] opacity-100" : "min-w-[78px]"}
                          >
                            {status === "PUBLISHED" ? "Publish" : status === "REVIEW" ? "In review" : "Draft"}
                          </Button>
                        </form>
                      ))}
                    </div>
                    <div className="mt-4 flex flex-wrap items-center gap-4">
                      <a
                        href={`${studioUrl}/${universe.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={buttonVariants({ variant: "outline", size: "sm" })}
                      >
                        Open in Studio ↗
                      </a>
                      {universe.status === "PUBLISHED" ? (
                        <a
                          href={`${webUrl}/${universe.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="atlas-text-link"
                        >
                          Public page ↗
                        </a>
                      ) : (
                        <span className="font-ui text-[11px] text-muted">Hidden from the public Atlas</span>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
};

export default UniversesPage;
