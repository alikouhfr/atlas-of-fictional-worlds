"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { Badge, Button, Checkbox, Input, Label, Notice, Select, Textarea } from "@atlas/ui";
import { CERTAINTIES, FACTION_KINDS, LOCATION_KINDS, contentStatusSchema, entityTypeMeta, slugify } from "@atlas/domain";
import { deleteEntityAction, restoreRevisionAction, saveEntityAction } from "../_actions/entities";
import type { EditorResult, EntityEditorProps, FormValues } from "../_types/editor";
import { ConfirmButton } from "../../_components/ConfirmButton";
import { FieldError } from "./FieldError";
import {
  entityTextFields,
  formatRevisionDate,
  kindOptionLabels,
  revisionActionTone,
  statusLabels,
  toFormValues
} from "../_lib/editorForm";

export const EntityEditor = ({
  universeSlug,
  universeTitle,
  type,
  adminPath,
  record,
  isEdit,
  sources,
  selectedSourceIds,
  locationOptions,
  eraOptions,
  revisions,
  publicHref,
  initialError,
  initialSaved = false
}: EntityEditorProps) => {
  const router = useRouter();
  const [slugTouched, setSlugTouched] = useState(isEdit);
  const [result, setResult] = useState<EditorResult>({
    error: initialError,
    saved: initialSaved
  });
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { isSubmitting }
  } = useForm<FormValues>({ defaultValues: toFormValues(record, selectedSourceIds) });

  const nameValue = watch("name");
  useEffect(() => {
    if (!slugTouched) setValue("slug", slugify(nameValue || ""));
  }, [nameValue, slugTouched, setValue]);

  const fieldErrors = result.fieldErrors ?? {};
  const errorFor = (field: string): string | undefined => fieldErrors[field];

  const onSubmit = handleSubmit(async (values) => {
    setResult({});
    const formData = new FormData();
    formData.set("universeSlug", universeSlug);
    formData.set("type", type);
    formData.set("originalSlug", isEdit ? record.slug : "");
    for (const key of entityTextFields) {
      const value = values[key];
      formData.set(key, typeof value === "string" ? value : "");
    }
    for (const sourceId of values.sources ?? []) {
      formData.append("sources", sourceId);
    }
    const response = await saveEntityAction(formData);
    if (!response.ok) {
      setResult({ error: response.error ?? "The entry could not be saved.", fieldErrors: response.fieldErrors });
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const nextSlug = response.slug ?? values.slug;
    if (!isEdit) {
      router.push(`/${universeSlug}/${adminPath}/${nextSlug}`);
      return;
    }
    if (nextSlug !== record.slug) router.replace(`/${universeSlug}/${adminPath}/${nextSlug}`);
    router.refresh();
    setResult({ saved: true });
  });

  const meta = entityTypeMeta[type];
  const recordLabel = isEdit ? record.name : `New ${meta.label.toLowerCase()}`;
  const returnPath = isEdit ? `/${universeSlug}/${adminPath}/${record.slug}` : `/${universeSlug}/${adminPath}/new`;

  return (
    <main className="px-6 py-8 md:px-10 md:py-10">
      <div className="max-w-[1120px]">
        <p className="font-ui text-[10.5px] uppercase tracking-[0.14em] text-muted">
          <Link href={`/${universeSlug}`} className="atlas-link text-muted">
            {universeTitle}
          </Link>{" "}
          /{" "}
          <Link href={`/${universeSlug}/${adminPath}`} className="atlas-link text-muted">
            {meta.plural}
          </Link>{" "}
          / {isEdit ? record.name : "New"}
        </p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="atlas-eyebrow">{meta.label}</p>
            <h1 className="mt-1.5 font-display text-[clamp(34px,3vw,44px)] leading-[1.04] text-ink">
              {recordLabel}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            {publicHref && record.status === "PUBLISHED" ? (
              <a
                href={publicHref}
                target="_blank"
                rel="noopener noreferrer"
                className="atlas-text-link"
              >
                View on the Atlas ↗
              </a>
            ) : null}
            <Link
              href={`/${universeSlug}/${adminPath}`}
              className="font-ui text-[11.5px] uppercase tracking-[0.1em] text-muted transition-colors hover:text-ink"
            >
              Back to list
            </Link>
          </div>
        </div>

        {result.error ? <Notice tone="error" className="mt-6">{result.error}</Notice> : null}
        {result.saved ? <Notice className="mt-6">Saved. The revision has been recorded below.</Notice> : null}
        {isEdit && record.status === "PUBLISHED" ? null : (
          <p className="mt-5 max-w-[70ch] font-ui text-[12px] leading-relaxed text-muted">
            Records set to Draft or In review are hidden from the public atlas. Only Published entries appear in search,
            maps and the relation graph.
          </p>
        )}

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <form onSubmit={onSubmit} className="space-y-6 lg:col-span-8" noValidate>
            <input type="hidden" name="type" value={type} />
            <div className="grid gap-5 md:grid-cols-2">
              <div className="md:col-span-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" required maxLength={140} {...register("name")} className="mt-1.5" />
                <FieldError message={errorFor("name")} />
              </div>
              <div>
                <Label htmlFor="slug">Slug</Label>
                <Input
                  id="slug"
                  required
                  maxLength={80}
                  pattern="[a-z0-9]+(-[a-z0-9]+)*"
                  {...register("slug", {
                    onChange: () => setSlugTouched(true)
                  })}
                  className="mt-1.5 font-mono text-[12.5px]"
                />
                <p className="mt-1 font-ui text-[11px] text-muted">
                  Lowercase, hyphenated. Used in the public URL; changing it breaks existing links.
                </p>
                <FieldError message={errorFor("slug")} />
              </div>
              <div>
                <Label htmlFor="status">Status</Label>
                <Select id="status" {...register("status")} className="mt-1.5">
                  {contentStatusSchema.options.map((status) => (
                    <option key={status} value={status}>
                      {statusLabels[status]}
                    </option>
                  ))}
                </Select>
                <FieldError message={errorFor("status")} />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="summary">Summary</Label>
                <Textarea id="summary" required rows={3} maxLength={700} {...register("summary")} className="mt-1.5" />
                <p className="mt-1 font-ui text-[11px] text-muted">One or two sentences, 15–35 words. Shown in indexes and search.</p>
                <FieldError message={errorFor("summary")} />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="body">Body</Label>
                <Textarea id="body" required rows={16} maxLength={14000} {...register("body")} className="mt-1.5" />
                <p className="mt-1 font-ui text-[11px] text-muted">Separate paragraphs with a blank line. No copied passages or quotations.</p>
                <FieldError message={errorFor("body")} />
              </div>
            </div>

            {type === "CHARACTER" ? (
              <fieldset className="atlas-fieldset">
                <legend className="atlas-eyebrow">Character details</legend>
                <div className="mt-3 grid gap-5 md:grid-cols-2">
                  <div className="md:col-span-2">
                    <Label htmlFor="epithet">Epithet</Label>
                    <Input id="epithet" maxLength={160} {...register("epithet")} className="mt-1.5" />
                    <FieldError message={errorFor("epithet")} />
                  </div>
                  {[
                    ["born", "Born"],
                    ["died", "Died"],
                    ["people", "People"],
                    ["role", "Role"]
                  ].map(([field, label]) => (
                    <div key={field}>
                      <Label htmlFor={field}>{label}</Label>
                      <Input id={field} maxLength={160} {...register(field as "born")} className="mt-1.5" />
                      <FieldError message={errorFor(field)} />
                    </div>
                  ))}
                </div>
              </fieldset>
            ) : null}

            {type === "LOCATION" ? (
              <fieldset className="atlas-fieldset">
                <legend className="atlas-eyebrow">Place details</legend>
                <div className="mt-3 grid gap-5 md:grid-cols-2">
                  <div>
                    <Label htmlFor="kind">Kind</Label>
                    <Select id="kind" {...register("kind")} className="mt-1.5">
                      {LOCATION_KINDS.map((kind) => (
                        <option key={kind} value={kind}>
                          {kindOptionLabels[kind]}
                        </option>
                      ))}
                    </Select>
                    <FieldError message={errorFor("kind")} />
                  </div>
                  <div>
                    <Label htmlFor="parentSlug">Within</Label>
                    <Select id="parentSlug" {...register("parentSlug")} className="mt-1.5">
                      <option value="">Top level — no parent</option>
                      {locationOptions
                        .filter((option) => option.slug !== record.slug)
                        .map((option) => (
                          <option key={option.slug} value={option.slug}>
                            {option.name}
                          </option>
                        ))}
                    </Select>
                    <FieldError message={errorFor("parentSlug")} />
                  </div>
                </div>
              </fieldset>
            ) : null}

            {type === "FACTION" ? (
              <fieldset className="atlas-fieldset">
                <legend className="atlas-eyebrow">Faction details</legend>
                <div className="mt-3 grid gap-5 md:grid-cols-2">
                  <div>
                    <Label htmlFor="kind">Kind</Label>
                    <Select id="kind" {...register("kind")} className="mt-1.5">
                      {FACTION_KINDS.map((kind) => (
                        <option key={kind} value={kind}>
                          {kindOptionLabels[kind]}
                        </option>
                      ))}
                    </Select>
                    <FieldError message={errorFor("kind")} />
                  </div>
                  <div>
                    <Label htmlFor="seat">Seat</Label>
                    <Input id="seat" maxLength={160} {...register("seat")} className="mt-1.5" />
                    <FieldError message={errorFor("seat")} />
                  </div>
                  <div>
                    <Label htmlFor="motto">Motto</Label>
                    <Input id="motto" maxLength={200} {...register("motto")} className="mt-1.5" />
                    <FieldError message={errorFor("motto")} />
                  </div>
                  <div>
                    <Label htmlFor="accent">Accent colour</Label>
                    <Input id="accent" placeholder="#1E3A32" maxLength={7} {...register("accent")} className="mt-1.5 font-mono text-[12.5px]" />
                    <p className="mt-1 font-ui text-[11px] text-muted">Optional six-digit hex used as a rule beside the name.</p>
                    <FieldError message={errorFor("accent")} />
                  </div>
                </div>
              </fieldset>
            ) : null}

            {type === "EVENT" ? (
              <fieldset className="atlas-fieldset">
                <legend className="atlas-eyebrow">Event details</legend>
                <div className="mt-3 grid gap-5 md:grid-cols-2">
                  <div>
                    <Label htmlFor="dateLabel">Date label</Label>
                    <Input id="dateLabel" required maxLength={120} {...register("dateLabel")} className="mt-1.5" />
                    <FieldError message={errorFor("dateLabel")} />
                  </div>
                  <div>
                    <Label htmlFor="sortYear">Sort order</Label>
                    <Input id="sortYear" required type="number" step={1} {...register("sortYear")} className="mt-1.5 font-mono text-[12.5px]" />
                    <p className="mt-1 font-ui text-[11px] text-muted">Integer: a year (AC) or a chronological index for sequence-only worlds.</p>
                    <FieldError message={errorFor("sortYear")} />
                  </div>
                  <div>
                    <Label htmlFor="certainty">Certainty</Label>
                    <Select id="certainty" {...register("certainty")} className="mt-1.5">
                      {CERTAINTIES.map((certainty) => (
                        <option key={certainty} value={certainty}>
                          {certainty === "ESTABLISHED" ? "Established" : certainty === "APPROXIMATE" ? "Approximate date" : certainty === "DISPUTED" ? "Disputed account" : "Relative sequence"}
                        </option>
                      ))}
                    </Select>
                    <FieldError message={errorFor("certainty")} />
                  </div>
                  <div>
                    <Label htmlFor="eraSlug">Era</Label>
                    <Select id="eraSlug" {...register("eraSlug")} className="mt-1.5">
                      <option value="">No era</option>
                      {eraOptions.map((era) => (
                        <option key={era.slug} value={era.slug}>
                          {era.name}
                        </option>
                      ))}
                    </Select>
                    <FieldError message={errorFor("eraSlug")} />
                  </div>
                </div>
              </fieldset>
            ) : null}

            {type === "ERA" ? (
              <fieldset className="atlas-fieldset">
                <legend className="atlas-eyebrow">Era details</legend>
                <div className="mt-3 grid gap-5 md:grid-cols-3">
                  <div>
                    <Label htmlFor="order">Order</Label>
                    <Input id="order" required type="number" step={1} {...register("order")} className="mt-1.5 font-mono text-[12.5px]" />
                    <FieldError message={errorFor("order")} />
                  </div>
                  <div>
                    <Label htmlFor="startLabel">Start label</Label>
                    <Input id="startLabel" maxLength={120} {...register("startLabel")} className="mt-1.5" />
                    <FieldError message={errorFor("startLabel")} />
                  </div>
                  <div>
                    <Label htmlFor="endLabel">End label</Label>
                    <Input id="endLabel" maxLength={120} {...register("endLabel")} className="mt-1.5" />
                    <FieldError message={errorFor("endLabel")} />
                  </div>
                </div>
              </fieldset>
            ) : null}

            {type === "ARTIFACT" || type === "SPECIES" ? (
              <fieldset className="atlas-fieldset">
                <legend className="atlas-eyebrow">{type === "ARTIFACT" ? "Object details" : "People & species details"}</legend>
                <div className="mt-3">
                  <Label htmlFor="kind">Kind</Label>
                  <Input id="kind" maxLength={100} {...register("kind")} className="mt-1.5 md:max-w-[320px]" />
                  <FieldError message={errorFor("kind")} />
                </div>
              </fieldset>
            ) : null}

            {type === "STORY" ? (
              <fieldset className="atlas-fieldset">
                <legend className="atlas-eyebrow">Story details</legend>
                <div className="mt-3 grid gap-5 md:grid-cols-3">
                  <div>
                    <Label htmlFor="year">Published</Label>
                    <Input id="year" required maxLength={60} {...register("year")} className="mt-1.5" />
                    <FieldError message={errorFor("year")} />
                  </div>
                  <div>
                    <Label htmlFor="medium">Form</Label>
                    <Input id="medium" maxLength={60} {...register("medium")} className="mt-1.5" />
                    <FieldError message={errorFor("medium")} />
                  </div>
                  <div>
                    <Label htmlFor="order">Reading order</Label>
                    <Input id="order" required type="number" step={1} {...register("order")} className="mt-1.5 font-mono text-[12.5px]" />
                    <FieldError message={errorFor("order")} />
                  </div>
                </div>
              </fieldset>
            ) : null}

            <fieldset className="atlas-fieldset">
              <legend className="atlas-eyebrow">Sources cited</legend>
              {sources.length === 0 ? (
                <p className="mt-3 font-ui text-[12.5px] leading-relaxed text-muted">
                  No sources exist in this universe yet.{" "}
                  <Link href={`/${universeSlug}/sources`} className="atlas-link text-ink">
                    Add sources first
                  </Link>
                  , then link them to this entry.
                </p>
              ) : (
                <div className="mt-3 border-t border-rule">
                  {sources.map((source) => (
                    <label key={source.id} className="studio-check cursor-pointer">
                      <Checkbox value={source.id} {...register("sources")} className="mt-0.5" />
                      <span>
                        <Badge tone={source.kind === "PRIMARY" ? "accent" : "neutral"} className="mr-2 text-[9px]">
                          {source.kind}
                        </Badge>
                        <span className="font-ui text-[13px] text-ink">{source.title}</span>
                      </span>
                    </label>
                  ))}
                </div>
              )}
            </fieldset>

            <div className="flex flex-wrap items-center gap-4 border-t border-rule pt-5">
              <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
                {isSubmitting ? "Saving…" : isEdit ? "Save changes" : `Create ${meta.label.toLowerCase()}`}
              </Button>
              <Link
                href={`/${universeSlug}/${adminPath}`}
                className="font-ui text-[11.5px] uppercase tracking-[0.12em] text-muted transition-colors hover:text-ink"
              >
                Cancel
              </Link>
              {isEdit ? (
                <span className="font-ui text-[11px] text-muted">
                  A revision is written each time you save.
                </span>
              ) : null}
            </div>
          </form>

          <aside className="space-y-8 lg:col-span-4">
            {publicHref ? (
              <section className="studio-panel p-5">
                <p className="atlas-eyebrow">Public page</p>
                <p className="mt-2 font-ui text-[12.5px] leading-relaxed text-muted">
                  {record.status === "PUBLISHED"
                    ? "This entry is published and visible in the Atlas."
                    : "This entry is not published yet, so its public page will return “not found”."}
                </p>
                <a
                  href={publicHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="atlas-link mt-3 inline-block break-all font-ui text-[12px] text-ink"
                >
                  {publicHref}
                </a>
              </section>
            ) : (
              <section className="studio-panel p-5">
                <p className="atlas-eyebrow">Before publishing</p>
                <ul className="mt-3 space-y-2 font-ui text-[12px] leading-relaxed text-muted">
                  <li>Write a summary of 15–35 words; it appears in indexes and search results.</li>
                  <li>Keep the body original. Quote nothing.</li>
                  <li>Link at least one primary source and, where useful, a reference that resolves.</li>
                  <li>Set the status to Published only when the entry is ready for readers.</li>
                </ul>
              </section>
            )}

            {isEdit ? (
              <>
                <section>
                  <p className="atlas-eyebrow border-b border-rule-strong pb-2">Revision history</p>
                  {revisions.length === 0 ? (
                    <p className="mt-3 font-ui text-[12.5px] text-muted">No revisions recorded yet.</p>
                  ) : (
                    <ul>
                      {revisions.map((revision) => (
                        <li key={revision.id} className="border-b border-rule py-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge tone={revisionActionTone(revision.action)} className="text-[9px]">
                              {revision.action}
                            </Badge>
                            <span className="font-mono text-[10px] text-muted">{formatRevisionDate(revision.createdAt)}</span>
                          </div>
                          <p className="mt-1 font-ui text-[11.5px] text-muted">
                            {revision.authorName ?? "System"}
                            {revision.note ? ` · ${revision.note}` : ""}
                          </p>
                          {revision.action === "DELETE" ? null : (
                            <form action={restoreRevisionAction} className="mt-2">
                              <input type="hidden" name="universeSlug" value={universeSlug} />
                              <input type="hidden" name="revisionId" value={revision.id} />
                              <input type="hidden" name="returnPath" value={returnPath} />
                              <ConfirmButton
                                message="Restore this entry to the state recorded in this revision? A new RESTORE revision will be written."
                                className="normal-case tracking-normal decoration-rule-strong text-ink hover:decoration-ink"
                              >
                                Restore this version
                              </ConfirmButton>
                            </form>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>

                <section className="border border-signal/60 p-5">
                  <p className="font-ui text-[10.5px] font-medium uppercase tracking-[0.14em] text-signal">Delete entry</p>
                  <p className="mt-2 font-ui text-[12px] leading-relaxed text-muted">
                    Deleting removes the entry and its threads to other entries. A DELETE revision keeps a snapshot for
                    the record, but the entry itself cannot be restored from the editor.
                  </p>
                  <form action={deleteEntityAction} className="mt-3">
                    <input type="hidden" name="universeSlug" value={universeSlug} />
                    <input type="hidden" name="type" value={type} />
                    <input type="hidden" name="slug" value={record.slug} />
                    <ConfirmButton message={`Delete “${record.name}” and its connections? This cannot be undone from the editor.`}>
                      Delete this entry
                    </ConfirmButton>
                  </form>
                </section>
              </>
            ) : null}
          </aside>
        </div>
      </div>
    </main>
  );
};

