import { ChevronDown } from "lucide-react";
import type { SelectProps } from "../types/form";
import { cn } from "../lib/cn";

export const Select = ({ className, children, ...props }: SelectProps) => (
  <span className={cn("atlas-select", className)}>
    <select className="atlas-select-native" {...props}>
      {children}
    </select>
    <span className="atlas-select-mark" aria-hidden="true">
      <ChevronDown size={12} strokeWidth={1.75} />
    </span>
  </span>
);
