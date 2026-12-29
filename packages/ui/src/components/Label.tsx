import type { LabelProps } from "../types/form";
import { cn } from "../lib/cn";

export const Label = ({ className, ...props }: LabelProps) => (
  <label
    className={cn("block font-ui text-[10.5px] font-medium uppercase tracking-[0.14em] text-muted", className)}
    {...props}
  />
);
