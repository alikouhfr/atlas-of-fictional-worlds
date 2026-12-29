import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-none font-ui text-[11.5px] font-medium uppercase tracking-[0.1em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--atlas-focus)] disabled:pointer-events-none disabled:opacity-45",
  {
    variants: {
      variant: {
        primary: "bg-accent text-surface hover:bg-accent-2",
        outline: "border border-rule-strong bg-surface text-ink hover:border-ink hover:bg-surface-alt",
        ghost: "text-muted hover:bg-surface-alt hover:text-ink",
        danger: "border border-signal bg-surface text-signal hover:bg-signal hover:text-surface"
      },
      size: {
        sm: "h-8 px-3 text-[10.5px]",
        md: "h-10 px-4",
        lg: "h-11 px-5 text-[11.5px]",
        icon: "h-9 w-9"
      }
    },
    defaultVariants: { variant: "outline", size: "md" }
  }
);
