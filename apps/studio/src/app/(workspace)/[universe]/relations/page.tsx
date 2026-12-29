import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge, Button, Input, Label, Select, Textarea } from "@atlas/ui";
import { CERTAINTIES, RELATION_KINDS, entityTypeMeta, relationKindLabels, type Certainty, type RelationKind } from "@atlas/domain";
import { ConfirmButton } from "../_components/ConfirmButton";
import { Notices } from "../_components/Notices";
import { deleteRelationshipAction, saveRelationshipAction } from "./_actions/relations";
import { firstQueryValue, getEntityOptions, listRelations, loadUniverse } from "@/features/authoring";
import type { RelationsWorkspaceProps } from "./_types/page";
import { relationCertaintyLabels, relationStatusTone } from "./_lib/relationsPage";

export const dynamic = "force-dynamic";

const RelationsWorkspacePage = async ({ params, searchParams }: RelationsWorkspaceProps) => {
  const { universe: slug } = await params;
  const query = await searchParams;
  const universe = await loadUniverse(slug);
  if (!universe) notFound();
  const [relations, optionGroups] = await Promise.all([listRelations(universe.id), getEntityOptions(universe.id)]);
  const editingId = firstQueryValue(query.relation);
  const editing = editingId ? relations.find((relation) => relation.id === editingId) : undefined;
  const error = firstQueryValue(query.error);
  const saved = firstQueryValue(query.saved);

  return (
    <main className="px-6 py-8 md:px-10 md:py-10">
      <div className="max-w-[1120px]">
        <p className="font-ui text-[10.5px] uppercase tracking-[0.14em] text-muted">
          <Link href={`/${universe.slug}`} className="atlas-link text-muted">
            {universe.title}
          </Link>{" "}
          / Relations
        </p>
        <div className="mt-3">
          <p className="atlas-eyebrow">Knowledge graph</p>
          <h1 className="mt-1.5 font-display text-[clamp(34px,3vw,44px)] leading-[1.04] tracking-[0.005em] text-ink">
            Relation threads
          </h1>
          <p className="mt-3 max-w-[62ch] font-editorial text-[17px] italic leading-[1.5] text-muted">
            Each thread joins two entries and is read in one direction: from origin to destination. The label carries the
            meaning; the kind groups it in the public graph filter. {relations.length} threads are recorded here.
          </p>
        </div>

        <div className="mt-6">
          <Notices
            error={error}
            saved={saved === "deleted" ? "Thread removed." : saved ? "Thread saved." : undefined}
          />
        </div>

        <div className="mt-4 grid gap-8 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <section>
              <div className="atlas-section-head">
                <h2>All threads</h2>
                <span className="atlas-meta">{relations.length} rows</span>
              </div>
              {relations.length === 0 ? (
                <p className="font-ui text-[13px] text-muted">No threads recorded yet. Add the first one using the form.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="atlas-table min-w-[780px]">
                    <thead>
                      <tr>
                        <th scope="col">Origin</th>
                        <th scope="col">Thread</th>
                        <th scope="col">Destination</th>
                        <th scope="col">Kind</th>
                        <th scope="col">Status</th>
                        <th scope="col" className="text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {relations.map((relation) => (
                        <tr key={relation.id}>
                          <td>
                            <span className="font-ui text-[13px] font-medium text-ink">{relation.fromName}</span>
                            <p className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted">
                              {entityTypeMeta[relation.fromType].label}
                            </p>
                          </td>
                          <td>
                            <span className="font-ui text-[12.5px] text-ink">{relation.label}</span>
                            {relation.description ? (
                              <p className="mt-0.5 line-clamp-2 max-w-[34ch] font-ui text-[11.5px] text-muted">{relation.description}</p>
                            ) : null}
                            {relation.certainty !== "ESTABLISHED" ? (
                              <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.1em] text-signal">
                                {relationCertaintyLabels[relation.certainty as Certainty] ?? relation.certainty}
                              </p>
                            ) : null}
                          </td>
                          <td>
                            <span className="font-ui text-[13px] font-medium text-ink">{relation.toName}</span>
                            <p className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted">
                              {entityTypeMeta[relation.toType].label}
                            </p>
                          </td>
                          <td className="font-ui text-[12px] text-muted">
                            {relationKindLabels[relation.kind as RelationKind] ?? relation.kind}
                          </td>
                          <td>
                            <Badge tone={relationStatusTone(relation.status)} className="text-[9px]">
                              {relation.status}
                            </Badge>
                          </td>
                          <td className="text-right">
                            <div className="flex items-center justify-end gap-3 whitespace-nowrap">
                              <Link
                                href={`/${universe.slug}/relations?relation=${relation.id}#relation-form`}
                                className="font-ui text-[10.5px] uppercase tracking-[0.1em] text-ink underline decoration-rule-strong underline-offset-4"
                              >
                                Edit
                              </Link>
                              <form action={deleteRelationshipAction}>
                                <input type="hidden" name="universeSlug" value={universe.slug} />
                                <input type="hidden" name="relationId" value={relation.id} />
                                <ConfirmButton message={`Delete the thread “${relation.label}”?`}>Delete</ConfirmButton>
                              </form>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>

          <form id="relation-form" action={saveRelationshipAction} className="atlas-panel scroll-mt-4 space-y-5 p-5 lg:col-span-4">
            <div className="atlas-section-head">
              <h2>{editing ? "Edit thread" : "Add thread"}</h2>
              {editing ? (
                <Link href={`/${universe.slug}/relations`} className="atlas-meta text-[10px] uppercase tracking-[0.1em] hover:text-ink">
                  Cancel
                </Link>
              ) : null}
            </div>
            <input type="hidden" name="universeSlug" value={universe.slug} />
            <input type="hidden" name="relationId" value={editing?.id ?? ""} />
            <div>
              <Label htmlFor="relation-from">Origin</Label>
              <Select
                id="relation-from"
                name="from"
                required
                defaultValue={editing ? `${editing.fromType}:${editing.fromSlug}` : ""}
                className="mt-1.5"
              >
                <option value="">Choose an entry…</option>
                {optionGroups.map((group) => (
                  <optgroup key={group.type} label={group.label}>
                    {group.items.map((item) => (
                      <option key={`${item.type}:${item.slug}`} value={`${item.type}:${item.slug}`}>
                        {item.name}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </Select>
            </div>
            <div>
              <Label htmlFor="relation-to">Destination</Label>
              <Select
                id="relation-to"
                name="to"
                required
                defaultValue={editing ? `${editing.toType}:${editing.toSlug}` : ""}
                className="mt-1.5"
              >
                <option value="">Choose an entry…</option>
                {optionGroups.map((group) => (
                  <optgroup key={group.type} label={group.label}>
                    {group.items.map((item) => (
                      <option key={`${item.type}:${item.slug}`} value={`${item.type}:${item.slug}`}>
                        {item.name}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </Select>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <Label htmlFor="relation-kind">Kind</Label>
                <Select id="relation-kind" name="kind" defaultValue={editing?.kind ?? "OTHER"} className="mt-1.5">
                  {RELATION_KINDS.map((kind) => (
                    <option key={kind} value={kind}>
                      {relationKindLabels[kind]}
                    </option>
                  ))}
                </Select>
              </div>
              <div>
                <Label htmlFor="relation-certainty">Certainty</Label>
                <Select
                  id="relation-certainty"
                  name="certainty"
                  defaultValue={editing?.certainty ?? "ESTABLISHED"}
                  className="mt-1.5"
                >
                  {CERTAINTIES.map((certainty) => (
                    <option key={certainty} value={certainty}>
                      {relationCertaintyLabels[certainty]}
                    </option>
                  ))}
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="relation-label">Label</Label>
              <Input
                id="relation-label"
                name="label"
                required
                maxLength={120}
                defaultValue={editing?.label ?? ""}
                placeholder="e.g. Sworn shield, Kinsman, Seat of"
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="relation-description">Description</Label>
              <Textarea
                id="relation-description"
                name="description"
                rows={3}
                maxLength={600}
                defaultValue={editing?.description ?? ""}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="relation-status">Status</Label>
              <Select id="relation-status" name="status" defaultValue={editing?.status ?? "PUBLISHED"} className="mt-1.5">
                <option value="PUBLISHED">Published</option>
                <option value="REVIEW">In review</option>
                <option value="DRAFT">Draft</option>
              </Select>
            </div>
            <Button type="submit" variant="primary" className="w-full">
              {editing ? "Save thread" : "Add thread"}
            </Button>
            <p className="font-ui text-[11.5px] leading-relaxed text-muted">
              Draft and in-review threads stay out of the public graph and out of entry pages until published.
            </p>
          </form>
        </div>
      </div>
    </main>
  );
};

export default RelationsWorkspacePage;
