import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge, Button, Input, Label, Select, Textarea } from "@atlas/ui";
import { SOURCE_KINDS } from "@atlas/domain";
import { ConfirmButton } from "../_components/ConfirmButton";
import { Notices } from "../_components/Notices";
import { deleteSourceAction, saveSourceAction } from "./_actions/sources";
import { prisma } from "@atlas/database";
import { firstQueryValue, getSourcesForUniverse, loadUniverse } from "@/features/authoring";
import type { SourcesWorkspaceProps } from "./_types/page";
import { sourceHost, sourceKindLabel } from "./_lib/sourcesPage";

export const dynamic = "force-dynamic";

const SourcesWorkspacePage = async ({ params, searchParams }: SourcesWorkspaceProps) => {
  const { universe: slug } = await params;
  const query = await searchParams;
  const universe = await loadUniverse(slug);
  if (!universe) notFound();
  const sources = await getSourcesForUniverse(universe.id);
  const editingSlug = firstQueryValue(query.source);
  const editing = editingSlug ? sources.find((source) => source.slug === editingSlug) : undefined;
  const error = firstQueryValue(query.error);
  const saved = firstQueryValue(query.saved);
  const linkCounts = editing ? await prisma.entitySource.count({ where: { sourceId: editing.id } }) : null;

  return (
    <main className="px-6 py-8 md:px-10 md:py-10">
      <div className="max-w-[1120px]">
        <p className="font-ui text-[10.5px] uppercase tracking-[0.14em] text-muted">
          <Link href={`/${universe.slug}`} className="atlas-link text-muted">
            {universe.title}
          </Link>{" "}
          / Sources
        </p>
        <div className="mt-3">
          <p className="atlas-eyebrow">Provenance</p>
          <h1 className="mt-1.5 font-display text-[clamp(34px,3vw,44px)] leading-[1.04] tracking-[0.005em] text-ink">
            Sources &amp; references
          </h1>
          <p className="mt-3 max-w-[62ch] font-editorial text-[17px] italic leading-[1.5] text-muted">
            Primary works come first, followed by secondary and reference material. Each entry in the collection can cite
            any of these sources from its editor. Deleting a source removes it from every entry that cites it.
          </p>
        </div>

        <div className="mt-6">
          <Notices
            error={error}
            saved={saved === "deleted" ? "Source removed from this collection and from every entry that cited it." : saved ? "Source saved." : undefined}
          />
        </div>

        <div className="mt-4 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="atlas-section-head">
              <h2>All sources</h2>
              <span className="atlas-meta">{sources.length} recorded</span>
            </div>
            {sources.length === 0 ? (
              <p className="font-ui text-[13px] text-muted">
                No sources recorded yet. Add the primary books first, then the references you actually checked.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="atlas-table min-w-[720px]">
                  <thead>
                    <tr>
                      <th scope="col">Source</th>
                      <th scope="col">Slug</th>
                      <th scope="col">Kind</th>
                      <th scope="col">Year</th>
                      <th scope="col">Host</th>
                      <th scope="col" className="text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sources.map((source) => (
                      <tr key={source.id}>
                        <td>
                          <Link
                            href={`/${universe.slug}/sources?source=${source.slug}#source-form`}
                            className="atlas-link font-ui text-[13px] font-medium text-ink"
                          >
                            {source.title}
                          </Link>
                          {source.author ? <p className="mt-0.5 font-ui text-[11.5px] text-muted">{source.author}</p> : null}
                        </td>
                        <td className="font-mono text-[11px] text-muted">{source.slug}</td>
                        <td>
                          <Badge tone={source.kind === "PRIMARY" ? "accent" : "neutral"} className="text-[9px]">
                            {source.kind}
                          </Badge>
                        </td>
                        <td className="font-mono text-[11px] text-muted">{source.year ?? "—"}</td>
                        <td className="font-mono text-[11px] text-muted">{sourceHost(source.url)}</td>
                        <td className="text-right">
                          <div className="flex items-center justify-end gap-3 whitespace-nowrap">
                            <Link
                              href={`/${universe.slug}/sources?source=${source.slug}#source-form`}
                              className="font-ui text-[10.5px] uppercase tracking-[0.1em] text-ink underline decoration-rule-strong underline-offset-4"
                            >
                              Edit
                            </Link>
                            <form action={deleteSourceAction}>
                              <input type="hidden" name="universeSlug" value={universe.slug} />
                              <input type="hidden" name="slug" value={source.slug} />
                              <ConfirmButton
                                message={`Delete “${source.title}”? It will be removed from every entry that cites it.`}
                              >
                                Delete
                              </ConfirmButton>
                            </form>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <form id="source-form" action={saveSourceAction} key={editing?.id ?? "new"} className="atlas-panel scroll-mt-4 space-y-5 p-5 lg:col-span-4">
            <div className="atlas-section-head">
              <h2>{editing ? "Edit source" : "Add source"}</h2>
              {editing ? (
                <Link href={`/${universe.slug}/sources`} className="atlas-meta text-[10px] uppercase tracking-[0.1em] hover:text-ink">
                  Cancel
                </Link>
              ) : null}
            </div>
            <input type="hidden" name="universeSlug" value={universe.slug} />
            <input type="hidden" name="originalSlug" value={editing?.slug ?? ""} />
            <div>
              <Label htmlFor="source-title">Title</Label>
              <Input id="source-title" name="title" required maxLength={240} defaultValue={editing?.title ?? ""} className="mt-1.5" />
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <Label htmlFor="source-slug">Slug</Label>
                <Input
                  id="source-slug"
                  name="slug"
                  required
                  maxLength={80}
                  pattern="[a-z0-9]+(-[a-z0-9]+)*"
                  defaultValue={editing?.slug ?? ""}
                  className="mt-1.5 font-mono text-[12.5px]"
                />
              </div>
              <div>
                <Label htmlFor="source-kind">Kind</Label>
                <Select id="source-kind" name="kind" defaultValue={editing?.kind ?? "REFERENCE"} className="mt-1.5">
                  {SOURCE_KINDS.map((kind) => (
                    <option key={kind} value={kind}>
                      {sourceKindLabel[kind]}
                    </option>
                  ))}
                </Select>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <Label htmlFor="source-author">Author or editor</Label>
                <Input id="source-author" name="author" maxLength={160} defaultValue={editing?.author ?? ""} className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="source-year">Year</Label>
                <Input id="source-year" name="year" maxLength={40} defaultValue={editing?.year ?? ""} className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="source-publisher">Publisher</Label>
                <Input id="source-publisher" name="publisher" maxLength={160} defaultValue={editing?.publisher ?? ""} className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="source-url">URL</Label>
                <Input
                  id="source-url"
                  name="url"
                  type="url"
                  placeholder="https://…"
                  defaultValue={editing?.url ?? ""}
                  className="mt-1.5 font-mono text-[12px]"
                />
                <p className="mt-1 font-ui text-[11px] text-muted">Leave empty for a printed book. Only link URLs that resolve.</p>
              </div>
            </div>
            <div>
              <Label htmlFor="source-note">Note</Label>
              <Textarea id="source-note" name="note" rows={3} maxLength={400} defaultValue={editing?.note ?? ""} className="mt-1.5" />
            </div>
            <Button type="submit" variant="primary" className="w-full">
              {editing ? "Save source" : "Add source"}
            </Button>
            {editing ? (
              <p className="font-ui text-[11.5px] leading-relaxed text-muted">
                Cited by <span className="font-mono">{linkCounts ?? 0}</span> {linkCounts === 1 ? "entry" : "entries"} in this
                collection.
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </main>
  );
};

export default SourcesWorkspacePage;
