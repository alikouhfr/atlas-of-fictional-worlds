import Link from "next/link";
import { Badge, PageHeader } from "@atlas/ui";
import { formatAdminShortDateTime, getAdminStats, listAdminRevisions, listUniverses } from "@/features/administration";

export const dynamic = "force-dynamic";

const AdminOverviewPage = async () => {
  const [stats, revisions, universes] = await Promise.all([getAdminStats(), listAdminRevisions(8), listUniverses()]);
  const unpublished = universes.filter((universe) => universe.status !== "PUBLISHED");

  const figures: Array<[string, number]> = [
    ["Accounts", stats.userCount],
    ["Active admins", stats.activeAdminCount],
    ["Universes", stats.universeCount],
    ["Published", stats.publishedUniverseCount],
    ["Sources", stats.sourceCount],
    ["Revisions", stats.revisionCount]
  ];

  return (
    <main className="px-6 py-8 md:px-10 md:py-10">
      <div className="max-w-[1120px]">
        <PageHeader
          eyebrow="Administration"
          title="The state of the atlas."
          lede="Accounts, roles, collection visibility and the moderation queue. Content is authored in the World Studio; this desk controls who can enter it and what the public can see."
        />

        <dl className="mt-8 grid grid-cols-2 gap-x-8 sm:grid-cols-3 lg:grid-cols-6">
          {figures.map(([label, value]) => (
            <div key={label} className="border-b border-rule py-5">
              <dt className="font-ui text-[9.5px] font-medium uppercase tracking-[0.16em] text-muted">{label}</dt>
              <dd className="mt-2">
                <span className="admin-figure text-[clamp(30px,3.1vw,40px)] leading-none text-ink">{String(value).padStart(2, "0")}</span>
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <section className="lg:col-span-5" aria-labelledby="attention-title">
            <div className="atlas-section-head">
              <h2 id="attention-title">Needs attention</h2>
              <span className="atlas-meta">installation</span>
            </div>
            <ul>
              <li className="border-b border-rule py-4">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-ui text-[14px] font-medium text-ink">Moderation queue</span>
                  <span className="admin-figure text-[22px] text-ink">{String(stats.queueCount).padStart(2, "0")}</span>
                </div>
                <p className="mt-1 font-ui text-[12px] text-muted">
                  Draft and in-review records waiting for a decision.{" "}
                  <Link href="/moderation" className="atlas-text-link">
                    Review the queue
                  </Link>
                </p>
              </li>
              <li className="border-b border-rule py-4">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-ui text-[14px] font-medium text-ink">Hidden universes</span>
                  <span className="admin-figure text-[22px] text-ink">{String(unpublished.length).padStart(2, "0")}</span>
                </div>
                {unpublished.length === 0 ? (
                  <p className="mt-1 font-ui text-[12px] text-muted">All four collections are published.</p>
                ) : (
                  <ul className="mt-2 space-y-1.5">
                    {unpublished.map((universe) => (
                      <li key={universe.id} className="flex items-center justify-between gap-3 font-ui text-[12px] text-muted">
                        <span className="text-ink">{universe.title}</span>
                        <Badge tone={universe.status === "REVIEW" ? "outline" : "draft"} className="text-[9px]">
                          {universe.status}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                )}
                <p className="mt-2 font-ui text-[12px] text-muted">
                  <Link href="/universes" className="atlas-text-link">
                    Manage collection visibility
                  </Link>
                </p>
              </li>
              <li className="py-4">
                <p className="font-ui text-[12px] leading-relaxed text-muted">
                  Only an active Administrator can enter the Administration app. Editors author in the World Studio;
                  accounts with the Viewer role cannot author at all.
                </p>
              </li>
            </ul>
          </section>

          <section className="lg:col-span-7" aria-labelledby="activity-title">
            <div className="atlas-section-head">
              <h2 id="activity-title">Recent activity</h2>
              <Link href="/revisions" className="atlas-meta text-[10px] uppercase tracking-[0.1em] hover:text-ink">
                All revisions →
              </Link>
            </div>
            {revisions.length === 0 ? (
              <p className="font-ui text-[13px] text-muted">No revisions recorded yet.</p>
            ) : (
              <ul>
                {revisions.map((revision) => (
                  <li key={revision.id} className="border-b border-rule py-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <span className="font-ui text-[13px] font-medium text-ink">
                        {revision.entityLabel ?? "Untitled"}
                      </span>
                      <span className="font-mono text-[10px] text-muted">{formatAdminShortDateTime(revision.createdAt)}</span>
                    </div>
                    <p className="mt-0.5 font-ui text-[11.5px] text-muted">
                      {revision.action} · {revision.universeTitle} · {revision.authorName ?? "System"}
                      {revision.note ? ` · ${revision.note}` : ""}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </main>
  );
};

export default AdminOverviewPage;
