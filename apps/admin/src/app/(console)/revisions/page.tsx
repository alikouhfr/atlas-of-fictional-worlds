import Link from "next/link";
import { Badge, PageHeader } from "@atlas/ui";
import { entityTypeMeta } from "@atlas/domain";
import { firstQueryValue, formatAdminDateTime, listAdminRevisions, listUniverses } from "@/features/administration";
import type { AdminRevisionsPageProps } from "./_types/page";
import { adminRevisionActionTone } from "./_lib/revisionsPage";

export const dynamic = "force-dynamic";

const AdminRevisionsPage = async ({ searchParams }: AdminRevisionsPageProps) => {
  const query = await searchParams;
  const universeFilter = firstQueryValue(query.universe);
  const universes = await listUniverses();
  const filterSlug = universes.some((universe) => universe.slug === universeFilter) ? universeFilter : undefined;
  const revisions = await listAdminRevisions(200, filterSlug);

  return (
    <main className="px-6 py-8 md:px-10 md:py-10">
      <div className="max-w-[1200px]">
        <PageHeader
          eyebrow="Administration / Audit"
          title="Revision history"
          lede="Every save, delete, restoration and moderation decision writes a snapshot. This is the installation-wide trail, newest first; entry-level restoration happens in the World Studio."
        />

        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-rule-strong pb-3 font-ui text-[11px] uppercase tracking-[0.1em]">
          <Link href="/revisions" className={filterSlug ? "atlas-text-link !border-0 !text-muted hover:!text-ink" : "atlas-text-link decoration-accent"}>
            All collections
          </Link>
          {universes.map((universe) => (
            <Link
              key={universe.id}
              href={`/revisions?universe=${universe.slug}`}
              className={filterSlug === universe.slug ? "atlas-text-link decoration-accent" : "atlas-text-link !border-0 !text-muted hover:!text-ink"}
            >
              {universe.title}
            </Link>
          ))}
        </div>

        {revisions.length === 0 ? (
          <p className="mt-8 font-ui text-[13px] text-muted">No revisions match this filter yet.</p>
        ) : (
          <div className="mt-6 overflow-x-auto">
            <table className="atlas-table min-w-[880px]">
              <thead>
                <tr>
                  <th scope="col">When</th>
                  <th scope="col">Collection</th>
                  <th scope="col">Record</th>
                  <th scope="col">Action</th>
                  <th scope="col">Editor</th>
                  <th scope="col">Note</th>
                </tr>
              </thead>
              <tbody>
                {revisions.map((revision) => (
                  <tr key={revision.id}>
                    <td className="font-mono text-[11px] text-muted">{formatAdminDateTime(revision.createdAt)}</td>
                    <td className="font-ui text-[12px] text-muted">{revision.universeTitle}</td>
                    <td>
                      <span className="font-ui text-[13px] font-medium text-ink">{revision.entityLabel ?? "Untitled"}</span>
                      <p className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted">
                        {entityTypeMeta[revision.entityType].label}
                      </p>
                    </td>
                    <td>
                      <Badge tone={adminRevisionActionTone(revision.action)} className="text-[9px]">
                        {revision.action}
                      </Badge>
                    </td>
                    <td className="font-ui text-[12px] text-muted">{revision.authorName ?? "System"}</td>
                    <td className="max-w-[30ch] font-ui text-[11.5px] text-muted">{revision.note ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 font-ui text-[11.5px] text-muted">
              Showing the {revisions.length} most recent revisions{filterSlug ? ` for ${filterSlug}` : ""}.
            </p>
          </div>
        )}
      </div>
    </main>
  );
};

export default AdminRevisionsPage;
