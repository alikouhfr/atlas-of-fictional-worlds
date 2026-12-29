import { Badge } from "@atlas/ui";
import type { CertaintyBadgeProps } from "../_types/components";
import { certaintyLabel, certaintyTone } from "../_lib/certainty";

export const CertaintyBadge = ({ certainty, className }: CertaintyBadgeProps) => {
  const label = certaintyLabel(certainty);
  if (!label) return null;
  return (
    <Badge tone={certaintyTone(certainty)} className={className}>
      {label}
    </Badge>
  );
};
