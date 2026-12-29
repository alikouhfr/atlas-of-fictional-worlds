import { cva } from "class-variance-authority";

export const badgeVariants = cva(
  "inline-flex items-center rounded-[2px] font-ui text-[10px] font-medium uppercase tracking-[0.14em] leading-none",
  {
    variants: {
      tone: {
        neutral: "border border-rule bg-surface-alt px-2 py-1 text-muted",
        outline: "border border-rule-strong px-2 py-1 text-ink",
        accent: "bg-accent px-2 py-1 text-surface",
        signal: "border border-signal px-2 py-1 text-signal",
        draft: "border border-dashed border-rule-strong px-2 py-1 text-muted",
        review: "border border-gold px-2 py-1 text-ink"
      }
    },
    defaultVariants: { tone: "neutral" }
  }
);
