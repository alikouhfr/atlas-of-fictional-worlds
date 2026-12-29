import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge, buttonVariants, Input, Label, Select, Textarea } from "@atlas/ui";
import { Notices } from "./_components/Notices";
import { saveUniverseAction } from "./_actions/universe";
import { firstQueryValue, loadUniverse, webUrl } from "@/features/authoring";
import type { UniverseSettingsProps } from "./_types/page";

export const dynamic = "force-dynamic";

const UniverseSettingsPage = async ({ params, searchParams }: UniverseSettingsProps) => {
  const { universe: slug } = await params;
  const query = await searchParams;
  const universe = await loadUniverse(slug);
  if (!universe) notFound();
  const saved = firstQueryValue(query.saved);
  const error = firstQueryValue(query.error);

  return (
    <main className="px-6 py-8 md:px-10 md:py-10">
      <div className="max-w-[1120px]">
        <p className="font-ui text-[10.5px] uppercase tracking-[0.14em] text-muted">
          <Link href="/" className="atlas-link text-muted">
            Collections
          </Link>{" "}
          / {universe.title}
        </p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="atlas-eyebrow">Collection overview &amp; settings</p>
            <h1 className="mt-1.5 font-display text-[clamp(34px,3vw,44px)] leading-[1.04] text-ink">
              {universe.title}
            </h1>
            <p className="mt-2 flex flex-wrap items-center gap-2 font-ui text-[11.5px] uppercase tracking-[0.1em] text-muted">
              <Badge tone={universe.status === "PUBLISHED" ? "accent" : universe.status === "REVIEW" ? "outline" : "draft"}>
                {universe.status}
              </Badge>
              <span>{universe.author}</span>
              <span>· {universe.editionLabel}</span>
              <span>· theme “{universe.themeKey}”</span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`${webUrl}/${universe.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="atlas-text-link"
            >
              View in Atlas ↗
            </a>
            <Link
              href={`/${universe.slug}/revisions`}
              className="font-ui text-[11.5px] uppercase tracking-[0.1em] text-muted transition-colors hover:text-ink"
            >
              Revision history
            </Link>
          </div>
        </div>

        <div className="mt-6">
          <Notices
            error={error}
            saved={saved ? "Collection settings saved. The public pages will pick up the change on the next request." : undefined}
          />
        </div>

        <div className="mt-4 grid gap-8 lg:grid-cols-12">
          <form action={saveUniverseAction} className="space-y-5 lg:col-span-8">
            <input type="hidden" name="slug" value={universe.slug} />
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <Label htmlFor="title">Title</Label>
                <Input id="title" name="title" required maxLength={140} defaultValue={universe.title} className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="author">Author</Label>
                <Input id="author" name="author" required maxLength={140} defaultValue={universe.author} className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="editionLabel">Edition label</Label>
                <Input id="editionLabel" name="editionLabel" required maxLength={40} defaultValue={universe.editionLabel} className="mt-1.5 font-mono text-[12.5px]" />
              </div>
              <div>
                <Label htmlFor="status">Status</Label>
                <Select id="status" name="status" defaultValue={universe.status} className="mt-1.5">
                  <option value="PUBLISHED">Published — visible in the Atlas</option>
                  <option value="REVIEW">In review — hidden</option>
                  <option value="DRAFT">Draft — hidden</option>
                </Select>
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="tagline">Tagline</Label>
                <Input id="tagline" name="tagline" required maxLength={320} defaultValue={universe.tagline} className="mt-1.5" />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="overviewTitle">Overview heading</Label>
                <Input id="overviewTitle" name="overviewTitle" required maxLength={160} defaultValue={universe.overviewTitle} className="mt-1.5" />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="overview">Overview essay</Label>
                <Textarea id="overview" name="overview" required rows={18} maxLength={16000} defaultValue={universe.overview} className="mt-1.5" />
                <p className="mt-1 font-ui text-[11px] text-muted">Separate paragraphs with a blank line. The first paragraph is also used on the front page band.</p>
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="timelineNote">Note on dating the timeline</Label>
                <Textarea id="timelineNote" name="timelineNote" rows={3} maxLength={600} defaultValue={universe.timelineNote ?? ""} className="mt-1.5" />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="primaryWorks">Primary works</Label>
                <Textarea
                  id="primaryWorks"
                  name="primaryWorks"
                  required
                  rows={5}
                  defaultValue={universe.primaryWorks.join("\n")}
                  className="mt-1.5"
                />
                <p className="mt-1 font-ui text-[11px] text-muted">One work per line. These appear in the hero of the public overview.</p>
              </div>
            </div>
            <div className="border-t border-rule pt-5">
              <button type="submit" className={buttonVariants({ variant: "primary", size: "lg" })}>
                Save collection settings
              </button>
            </div>
          </form>

          <aside className="lg:col-span-4">
            <section className="studio-panel p-5">
              <p className="atlas-eyebrow">What lives in this collection</p>
              <dl className="mt-3 font-ui text-[12.5px]">
                {[
                  ["Characters", universe._count.characters, "people"],
                  ["Places & regions", universe._count.locations, "places"],
                  ["Factions", universe._count.factions, "factions"],
                  ["Events", universe._count.events, "timeline"],
                  ["Threads", universe._count.relationships, "graph"],
                  ["Sources", universe._count.sources, "archive#sources"]
                ].map(([label, count, path]) => (
                  <div key={String(label)} className="flex items-baseline justify-between gap-3 border-b border-rule py-2">
                    <dt className="text-muted">{String(label)}</dt>
                    <dd>
                      <a
                        href={`${webUrl}/${universe.slug}/${String(path)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="atlas-link font-mono text-[11.5px] text-ink"
                      >
                        {String(count)} ↗
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 font-ui text-[12px] leading-relaxed text-muted">
                Everything in this collection is managed from the sidebar on the left: records, the map plate,
                relation threads, sources and the revision history.
              </p>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default UniverseSettingsPage;
