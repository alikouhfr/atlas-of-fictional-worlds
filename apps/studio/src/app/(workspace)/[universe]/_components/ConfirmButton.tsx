"use client";

import { cn } from "@atlas/ui";
import type { ConfirmButtonProps } from "../_types/components";

export const ConfirmButton = ({ children, message, className }: ConfirmButtonProps) => (
  <button
    type="submit"
    onClick={(event) => {
      if (!window.confirm(message)) event.preventDefault();
    }}
    className={cn(
      "font-ui text-[11px] uppercase tracking-[0.1em] text-signal underline decoration-signal/40 underline-offset-4 hover:decoration-signal",
      className
    )}
  >
    {children}
  </button>
);
