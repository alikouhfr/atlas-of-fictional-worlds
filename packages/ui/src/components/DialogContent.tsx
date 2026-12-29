"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { DialogContentProps } from "../types/dialog";
import { cn } from "../lib/cn";

export const DialogContent = ({ className, children, ...props }: DialogContentProps) => (
  <DialogPrimitive.Portal>
    <DialogPrimitive.Overlay className="atlas-dialog-overlay fixed inset-0 z-50" />
    <DialogPrimitive.Content
      className={cn(
        "atlas-dialog-content fixed left-1/2 top-1/2 z-50 max-h-[86vh] w-[min(92vw,580px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto border border-rule-strong bg-surface p-6 text-ink shadow-[0_24px_60px_-30px_rgba(0,0,0,0.5)]",
        className
      )}
      {...props}
    >
      {children}
      <DialogPrimitive.Close className="absolute right-4 top-4 inline-flex h-7 w-7 items-center justify-center border border-rule text-muted transition-colors hover:border-rule-strong hover:text-ink">
        <X size={14} strokeWidth={1.75} aria-hidden />
        <span className="sr-only">Close</span>
      </DialogPrimitive.Close>
    </DialogPrimitive.Content>
  </DialogPrimitive.Portal>
);
