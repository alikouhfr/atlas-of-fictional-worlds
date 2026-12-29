import type { InputProps } from "../types/form";
import { cn } from "../lib/cn";

export const Input = ({ className, ...props }: InputProps) => (
  <input className={cn("atlas-input", className)} {...props} />
);
