import type { RelationsListProps } from "../_types/components";
import { RelationGroup } from "./RelationGroup";

export const RelationsList = ({ relations, emptyText = "No recorded connections yet." }: RelationsListProps) => {
  if (relations.length === 0) {
    return <p className="font-ui text-[13px] text-muted">{emptyText}</p>;
  }
  const outward = relations.filter((relation) => relation.direction === "out");
  const inward = relations.filter((relation) => relation.direction === "in");
  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
      <RelationGroup title="Outward threads" direction="out" items={outward} />
      <RelationGroup title="Inward threads" direction="in" items={inward} />
    </div>
  );
};
