import type { TextareaProps } from "../types/form";
import { cn } from "../lib/cn";

export const Textarea = ({ className, ...props }: TextareaProps) => (
  <textarea className={cn("atlas-textarea", className)} {...props} />
);
