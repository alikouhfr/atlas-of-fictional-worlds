import type { BadgeProps } from "../types/badge";
import { badgeVariants } from "../lib/badgeVariants";
import { cn } from "../lib/cn";

export const Badge = ({ className, tone, ...props }: BadgeProps) => (
  <span className={cn(badgeVariants({ tone }), className)} {...props} />
);
