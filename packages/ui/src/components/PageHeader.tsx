import type { PageHeaderProps } from "../types/pageHeader";
import { cn } from "../lib/cn";

export const PageHeader = ({ breadcrumbs, eyebrow, title, lede, actions, className }: PageHeaderProps) => (
  <header className={cn("border-b border-rule-strong pb-6", className)}>
    {breadcrumbs ? (
      <div className="mb-4 font-ui text-[10.5px] uppercase tracking-[0.14em] text-muted">{breadcrumbs}</div>
    ) : null}
    <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
      <div className="min-w-0 max-w-[64ch]">
        {eyebrow ? <p className="atlas-eyebrow">{eyebrow}</p> : null}
        <h1 className="atlas-display mt-2.5 text-[clamp(34px,3.6vw,48px)] leading-[1.02] text-ink">{title}</h1>
        {lede ? (
          <p className="mt-3 max-w-[58ch] font-editorial text-[17px] italic leading-[1.48] text-muted">{lede}</p>
        ) : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-4 pb-1">{actions}</div> : null}
    </div>
  </header>
);
