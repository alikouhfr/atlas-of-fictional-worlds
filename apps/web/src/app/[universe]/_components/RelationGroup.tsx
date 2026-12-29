import Link from "next/link";
import { entityTypeMeta, relationKindLabels } from "@atlas/domain";
import type { RelationGroupProps } from "../_types/components";
import { CertaintyBadge } from "./CertaintyBadge";

export const RelationGroup = ({ title, direction, items }: RelationGroupProps) => {
  if (items.length === 0) return null;
  return (
    <section aria-label={title}>
      <h3 className="border-b border-rule-strong pb-2 font-nav text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted">
        {title} <span className="atlas-meta ml-2 normal-case tracking-normal">({items.length})</span>
      </h3>
      <ul>
        {items.map((item) => (
          <li key={item.id} className="border-b border-rule py-4">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-meta text-[10px] uppercase tracking-[0.14em] text-muted">
                {relationKindLabels[item.kind]}
              </span>
              <span className="font-nav text-[15px] font-medium leading-snug text-ink">{item.label}</span>
              <CertaintyBadge certainty={item.certainty} />
            </div>
            <p className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 font-ui text-[11px] uppercase tracking-[0.1em] text-muted">
              <span>{direction === "out" ? "Toward" : "From"}</span>
              <Link href={item.other.href} className="atlas-link font-nav text-[12px] uppercase tracking-[0.08em] text-ink">
                {item.other.name}
              </Link>
              <span>· {entityTypeMeta[item.other.type].label}</span>
            </p>
            {item.description ? (
              <p className="mt-2 max-w-[58ch] font-body text-[17.5px] leading-snug text-muted">{item.description}</p>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
};
