import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge, buttonVariants, PageHeader } from "@atlas/ui";
import { entityHref, entityTypeMeta } from "@atlas/domain";
import { Notices } from "../_components/Notices";
import { listEntities, loadUniverse } from "@/features/authoring";
import { resolveStudioType } from "@/features/authoring";
import type { EntityListProps } from "./_types/page";
import { entityStatusTone, formatEntityUpdated } from "./_lib/entityList";
import { webUrl } from "@/features/authoring";

export const dynamic = "force-dynamic";

const EntityListPage = async ({ params, searchParams }: EntityListProps) => {
  const { universe: slug, type: typePath } = await params;
  const query = await searchParams;
  const entry = resolveStudioType(typePath);
  if (!entry) notFound();
  const universe = await loadUniverse(slug);
  if (!universe) notFound();
  const rows = await listEntities(universe.id, entry.type);
  const meta = entityTypeMeta[entry.type];
  const deleted = Boolean(query.deleted);

  return (
    <main className="px-6 py-8 md:px-10 md:py-10">
      <div className="max-w-[1120px]">
        <PageHeader
          breadcrumbs={
            <>
              <Link href={`/${universe.slug}`} className="atlas-link">
                {universe.title}
              </Link>{" "}
              / Records / {meta.plural}
            </>
          }
          eyebrow="Records"
          title={meta.plural}
          lede={`${rows.length} ${rows.length === 1 ? "entry" : "entries"} in this collection. Open an entry to edit its text, details, sources and history.`}
          actions={
            <Link href={`/${universe.slug}/${entry.path}/new`} className={buttonVariants({ variant: "primary", size: "md" })}>
              New {entry.label.toLowerCase()}
            </Link>
          }
        />

        <div className="mt-6">
          <Notices saved={deleted ? "The entry was deleted. Its connections to other entries were removed as well." : undefined} />
        </div>

        {rows.length === 0 ? (
          <div className="mt-6 border-t border-rule-strong pt-6">
            <p className="max-w-[52ch] font-ui text-[13.5px] leading-relaxed text-muted">
              No {meta.plural.toLowerCase()} have been recorded for {universe.title} yet. Create the first one to see it
              here and, once published, on the public Atlas.
            </p>
            <Link
              href={`/${universe.slug}/${entry.path}/new`}
              className="atlas-text-link mt-4 inline-block"
            >
              New {entry.label.toLowerCase()} →
            </Link>
          </div>
        ) : (
          <div className="mt-6 overflow-x-auto">
            <table className="atlas-table min-w-[720px]">
              <thead>
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">Slug</th>
                  <th scope="col">Status</th>
                  <th scope="col">Updated</th>
                  <th scope="col" className="text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id}>
                    <td>
                      <Link href={`/${universe.slug}/${entry.path}/${row.slug}`} className="atlas-link font-ui text-[13.5px] font-medium text-ink">
                        {row.name}
                      </Link>
                      <p className="mt-0.5 line-clamp-1 max-w-[46ch] font-ui text-[11.5px] text-muted">{row.summary}</p>
                    </td>
                    <td className="font-mono text-[11px] text-muted">{row.slug}</td>
                    <td>
                      <Badge tone={entityStatusTone(row.status)} className="text-[9px]">
                        {row.status}
                      </Badge>
                    </td>
                    <td className="font-mono text-[11px] text-muted">{formatEntityUpdated(row.updatedAt)}</td>
                    <td className="text-right">
                      <div className="flex items-center justify-end gap-3 whitespace-nowrap">
                        <Link
                          href={`/${universe.slug}/${entry.path}/${row.slug}`}
                          className="atlas-text-link"
                        >
                          Edit
                        </Link>
                        {row.status === "PUBLISHED" ? (
                          <a
                            href={`${webUrl}${entityHref(universe.slug, entry.type, row.slug)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="atlas-text-link !text-muted hover:!text-ink"
                          >
                            View ↗
                          </a>
                        ) : null}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
};

export default EntityListPage;
