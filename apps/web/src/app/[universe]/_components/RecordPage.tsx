import Link from "next/link";
import { Prose } from "./Prose";
import { RelationsList } from "./RelationsList";
import { SourcesList } from "./SourcesList";
import type { RecordPageProps } from "../_types/components";

export const RecordPage = ({
  universeSlug,
  universeTitle,
  backHref,
  backLabel,
  kindLabel,
  record,
  meta,
  relations,
  sources,
  focusType,
  focusSlug,
  aside
}: RecordPageProps) => (
  <main>
    <header className="border-b border-rule">
      <div className="atlas-page pb-9 pt-10 md:pb-12 md:pt-14">
        <p className="atlas-eyebrow">
          <Link href={backHref} className="atlas-link text-muted">
            {backLabel}
          </Link>{" "}
          · {kindLabel} · {universeTitle}
        </p>
        <div className="mt-5 grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <h1 className="atlas-display text-[clamp(38px,5.2vw,74px)] leading-[0.98] text-ink">{record.name}</h1>
            <p className="mt-5 max-w-[32em] font-editorial text-[clamp(19px,1.6vw,23px)] italic leading-[1.42] text-muted">
              {record.summary}
            </p>
          </div>
          {meta.length > 0 ? (
            <dl className="grid grid-cols-2 gap-x-6 gap-y-4 md:col-span-4">
              {meta.map(([label, value]) => (
                <div key={label}>
                  <dt className="atlas-eyebrow text-[9.5px]">{label}</dt>
                  <dd className="mt-1 font-ui text-[13px] leading-snug text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
        {aside ? <div className="mt-6">{aside}</div> : null}
      </div>
    </header>

    <div className="atlas-page grid gap-10 pt-10 md:grid-cols-12 md:gap-8 md:pt-14">
      <article className="md:col-span-7">
        <Prose body={record.body} lede className="max-w-[41em]" />
      </article>
      <aside className="md:col-span-4 md:col-start-9">
        <div className="atlas-section-head">
          <h2>Sources</h2>
          <span className="atlas-meta">{sources.length} cited</span>
        </div>
        <SourcesList sources={sources} />
      </aside>
    </div>

    <section className="atlas-page mt-16 border-t border-rule pt-8" aria-labelledby="record-connections-title">
      <div className="atlas-section-head">
        <h2 id="record-connections-title">Connections</h2>
        <span className="atlas-meta">{relations.length} threads</span>
      </div>
      <RelationsList relations={relations} />
      <p className="mt-8 font-ui text-[12px] text-muted">
        <Link href={`/${universeSlug}/graph?focus=${focusType}:${focusSlug}`} className="atlas-link text-ink">
          See {record.name} in the relation graph →
        </Link>
      </p>
    </section>
  </main>
);
