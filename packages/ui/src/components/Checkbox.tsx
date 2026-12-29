import type { CheckboxProps } from "../types/form";
import { cn } from "../lib/cn";

export const Checkbox = ({ className, ...props }: CheckboxProps) => (
  <input type="checkbox" className={cn("atlas-checkbox", className)} {...props} />
);
