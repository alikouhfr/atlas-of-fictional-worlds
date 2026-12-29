import Link from "next/link";
import { Badge, Notice, PageHeader } from "@atlas/ui";
import { entityHref, entityTypeMeta, type EntityType } from "@atlas/domain";
import { setEntityStatusAction } from "./_actions/moderation";
import { adminStatusTone, firstQueryValue, formatAdminDateTime, listModerationEntities, listUniverses, studioUrl, webUrl, type ModerationRow } from "@/features/administration";
import type { ModerationPageProps } from "./_types/page";
import { moderationFilterHref } from "./_lib/moderationLinks";

export const dynamic = "force-dynamic";

const ModerationPage = async ({ searchParams }: ModerationPageProps) => {
  const query = await searchParams;
  const view = firstQueryValue(query.view) === "published" ? "published" : "queue";
  const universeFilter = firstQueryValue(query.universe);
  const error = firstQueryValue(query.error);
  const saved = firstQueryValue(query.saved);
  const universes = await listUniverses();
  const filterSlug = universes.some((universe) => universe.slug === universeFilter) ? universeFilter : undefined;
  const items: ModerationRow[] =
    view === "published"
      ? (await listModerationEntities(["PUBLISHED"], filterSlug)).slice(0, 120)
      : await listModerationEntities(["DRAFT", "REVIEW"], filterSlug);

  const returnPath = moderationFilterHref(view, filterSlug);

  return (
    <main className="px-6 py-8 md:px-10 md:py-10">
      <div className="max-w-[1200px]">
        <PageHeader
          eyebrow="Administration / Content moderation"
          title="Moderation"
          lede="The queue holds every draft and in-review record across the four collections. Publishing makes a record visible in indexes, search, maps, timelines and the relation graph. Unpublishing returns it to In review so editors can finish it in the World Studio."
        />

        {error ? <Notice tone="error" className="mt-6">{error}</Notice> : null}
        {saved ? <Notice className="mt-6">Record status set to {String(saved).toUpperCase()}.</Notice> : null}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-rule-strong pb-px">
          <div className="flex items-center gap-6">
            <Link
              href={moderationFilterHref("queue", filterSlug)}
              aria-current={view === "queue" ? "page" : undefined}
              className={`border-b-2 pb-2.5 font-ui text-[11.5px] font-medium uppercase tracking-[0.12em] ${
                view === "queue" ? "border-accent text-ink" : "border-transparent text-muted hover:text-ink"
              }`}
            >
              Queue
            </Link>
            <Link
              href={moderationFilterHref("published", filterSlug)}
              aria-current={view === "published" ? "page" : undefined}
              className={`border-b-2 pb-2.5 font-ui text-[11.5px] font-medium uppercase tracking-[0.12em] ${
                view === "published" ? "border-accent text-ink" : "border-transparent text-muted hover:text-ink"
              }`}
            >
              Published
            </Link>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pb-2 font-ui text-[11px] uppercase tracking-[0.1em]">
            <Link href={moderationFilterHref(view)} className={filterSlug ? "text-muted hover:text-ink" : "text-ink underline decoration-accent underline-offset-4"}>
              All collections
            </Link>
            {universes.map((universe) => (
              <Link
                key={universe.id}
                href={moderationFilterHref(view, universe.slug)}
                className={
                  filterSlug === universe.slug ? "text-ink underline decoration-accent underline-offset-4" : "text-muted hover:text-ink"
                }
              >
                {universe.title}
              </Link>
            ))}
          </div>
        </div>

        {items.length === 0 ? (
          <div className="mt-8 border-t border-rule pt-6">
            <p className="max-w-[56ch] font-ui text-[13.5px] leading-relaxed text-muted">
              {view === "queue"
                ? "The queue is clear. Drafts and records marked In review will appear here as editors create them."
                : "No published records match this view."}
            </p>
          </div>
        ) : (
          <div className="mt-6 overflow-x-auto">
            <table className="atlas-table min-w-[860px]">
              <thead>
                <tr>
                  <th scope="col">Collection</th>
                  <th scope="col">Record</th>
                  <th scope="col">Type</th>
                  <th scope="col">Status</th>
                  <th scope="col">Updated</th>
                  <th scope="col" className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => {
                  const meta = entityTypeMeta[item.type as EntityType];
                  return (
                    <tr key={`${item.type}-${item.id}`}>
                      <td className="font-ui text-[12px] text-muted">{item.universeTitle}</td>
                      <td>
                        <span className="font-ui text-[13.5px] font-medium text-ink">{item.name}</span>
                        <p className="mt-0.5 font-mono text-[10px] text-muted">{item.slug}</p>
                      </td>
                      <td className="font-ui text-[12px] text-muted">{meta.label}</td>
                      <td>
                        <Badge tone={adminStatusTone(item.status)} className="text-[9px]">
                          {item.status}
                        </Badge>
                      </td>
                      <td className="font-mono text-[11px] text-muted">{formatAdminDateTime(item.updatedAt)}</td>
                      <td className="text-right">
                        <div className="flex flex-wrap items-center justify-end gap-3 whitespace-nowrap">
                          {view === "queue" ? (
                            <form action={setEntityStatusAction}>
                              <input type="hidden" name="universeSlug" value={item.universeSlug} />
                              <input type="hidden" name="type" value={item.type} />
                              <input type="hidden" name="entityId" value={item.id} />
                              <input type="hidden" name="status" value="PUBLISHED" />
                              <input type="hidden" name="returnPath" value={returnPath} />
                              <button
                                type="submit"
                                className="atlas-text-link decoration-accent"
                              >
                                Publish
                              </button>
                            </form>
                          ) : (
                            <form action={setEntityStatusAction}>
                              <input type="hidden" name="universeSlug" value={item.universeSlug} />
                              <input type="hidden" name="type" value={item.type} />
                              <input type="hidden" name="entityId" value={item.id} />
                              <input type="hidden" name="status" value="REVIEW" />
                              <input type="hidden" name="returnPath" value={returnPath} />
                              <button
                                type="submit"
                                className="atlas-text-link !text-signal !decoration-signal/40 hover:!text-signal"
                              >
                                Unpublish
                              </button>
                            </form>
                          )}
                          <a
                            href={`${studioUrl}/${item.universeSlug}/${meta.adminPath}/${item.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="atlas-text-link !border-0 !text-muted hover:!text-ink"
                          >
                            Edit ↗
                          </a>
                          {view === "published" ? (
                            <a
                              href={`${webUrl}${entityHref(item.universeSlug, item.type as EntityType, item.slug)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="atlas-text-link !border-0 !text-muted hover:!text-ink"
                            >
                              View ↗
                            </a>
                          ) : null}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {view === "published" ? (
              <p className="mt-4 font-ui text-[11.5px] text-muted">
                Showing the {items.length} most recently updated published records{filterSlug ? ` in ${filterSlug}` : ""}.
              </p>
            ) : null}
          </div>
        )}
      </div>
    </main>
  );
};

export default ModerationPage;
