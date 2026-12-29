import Link from "next/link";
import { Badge, PageHeader } from "@atlas/ui";
import { loadUniverses } from "@/features/authoring";
import { webUrl } from "@/features/authoring";

export const dynamic = "force-dynamic";

const DashboardPage = async () => {
  const universes = await loadUniverses();
  const statusTone = (status: string): "accent" | "outline" | "draft" => {
    if (status === "PUBLISHED") return "accent";
    if (status === "REVIEW") return "outline";
    return "draft";
  };

  return (
    <main className="px-6 py-8 md:px-10 md:py-10">
      <div className="max-w-[1040px]">
        <PageHeader
          eyebrow="World Studio"
          title="Choose a collection to work on."
          lede="Each collection keeps its own entries, maps, sources and relation threads. Every save is recorded as a revision that can be restored. Draft and in-review records stay off the public Atlas until they are published."
        />

        {universes.length === 0 ? (
          <p className="mt-10 border-t border-rule-strong pt-6 font-ui text-[13.5px] text-muted">
            No universes exist yet. Run the database seed to create the four launch collections.
          </p>
        ) : (
          <ul className="mt-10 border-t border-rule-strong">
            {universes.map((universe) => (
              <li key={universe.id} className="border-b border-rule">
                <div className="grid gap-4 py-5 md:grid-cols-12 md:items-baseline md:gap-6">
                  <div className="md:col-span-1">
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                      {universe.editionLabel}
                    </span>
                  </div>
                  <div className="md:col-span-5">
                    <Link href={`/${universe.slug}`} className="atlas-link font-nav text-[20px] font-medium leading-tight text-ink">
                      {universe.title}
                    </Link>
                    <p className="mt-1 font-ui text-[11.5px] uppercase tracking-[0.1em] text-muted">{universe.author}</p>
                    <p className="mt-2 flex items-center gap-2">
                      <Badge tone={statusTone(universe.status)}>{universe.status}</Badge>
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted">
                        {universe.themeKey}
                      </span>
                    </p>
                  </div>
                  <div className="md:col-span-4">
                    <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.08em] text-muted">
                      {universe._count.characters} people · {universe._count.locations} places ·{" "}
                      {universe._count.events} events · {universe._count.relationships} threads
                    </p>
                    <p className="mt-1 font-mono text-[10px] uppercase leading-relaxed tracking-[0.08em] text-muted">
                      {universe._count.sources} sources · {universe._count.revisions} revisions
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 md:col-span-2 md:justify-end">
                    <Link
                      href={`/${universe.slug}`}
                      className="atlas-text-link"
                    >
                      Open workspace
                    </Link>
                    <a
                      href={`${webUrl}/${universe.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="atlas-text-link !text-muted hover:!text-ink"
                    >
                      View ↗
                    </a>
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

export default DashboardPage;
