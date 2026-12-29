import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@atlas/ui";
import { entityTypeMeta } from "@atlas/domain";
import { getUniverseRevisions, loadUniverse } from "@/features/authoring";
import type { RevisionsPageProps } from "./_types/page";
import { formatRevisionHistoryDate, revisionHistoryActionTone } from "./_lib/revisionsPage";

export const dynamic = "force-dynamic";

const RevisionsWorkspacePage = async ({ params }: RevisionsPageProps) => {
  const { universe: slug } = await params;
  const universe = await loadUniverse(slug);
  if (!universe) notFound();
  const revisions = await getUniverseRevisions(universe.id);

  return (
    <main className="px-6 py-8 md:px-10 md:py-10">
      <div className="max-w-[1120px]">
        <p className="font-ui text-[10.5px] uppercase tracking-[0.14em] text-muted">
          <Link href={`/${universe.slug}`} className="atlas-link text-muted">
            {universe.title}
          </Link>{" "}
          / Revision history
        </p>
        <div className="mt-3">
          <p className="atlas-eyebrow">Content revisions</p>
          <h1 className="mt-1.5 font-display text-[clamp(34px,3vw,44px)] leading-[1.04] tracking-[0.005em] text-ink">
            Revision history
          </h1>
          <p className="mt-3 max-w-[62ch] font-editorial text-[17px] italic leading-[1.5] text-muted">
            Every create, update, delete and restore writes a snapshot of the entry as it stood at that moment. Open an
            entry to restore an earlier snapshot; the restore itself is recorded as a new revision.
          </p>
        </div>

        <div className="mt-8">
          {revisions.length === 0 ? (
            <p className="border-t border-rule-strong pt-6 font-ui text-[13px] text-muted">
              No revisions have been recorded for this collection yet. Saving an entry will create the first one.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="atlas-table min-w-[760px]">
                <thead>
                  <tr>
                    <th scope="col">When</th>
                    <th scope="col">Action</th>
                    <th scope="col">Record</th>
                    <th scope="col">Editor</th>
                    <th scope="col">Note</th>
                  </tr>
                </thead>
                <tbody>
                  {revisions.map((revision) => (
                    <tr key={revision.id}>
                      <td className="font-mono text-[11px] text-muted">{formatRevisionHistoryDate(revision.createdAt)}</td>
                      <td>
                        <Badge tone={revisionHistoryActionTone(revision.action)} className="text-[9px]">
                          {revision.action}
                        </Badge>
                      </td>
                      <td>
                        <span className="font-ui text-[13px] font-medium text-ink">{revision.entityLabel ?? "Untitled"}</span>
                        <p className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted">
                          {entityTypeMeta[revision.entityType].label}
                        </p>
                      </td>
                      <td className="font-ui text-[12px] text-muted">{revision.authorName ?? "System"}</td>
                      <td className="font-ui text-[11.5px] text-muted">{revision.note ?? "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default RevisionsWorkspacePage;
