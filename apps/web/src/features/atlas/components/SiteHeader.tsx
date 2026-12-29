import Link from "next/link";
import { studioUrl } from "../lib/links";
import { AtlasMark } from "./AtlasMark";

export const SiteHeader = () => (
  <header className="border-b border-rule">
    <div className="atlas-page flex h-14 items-center justify-between gap-6">
      <Link href="/" className="inline-flex items-center gap-3">
        <AtlasMark />
        <span className="font-ui text-[10px] font-semibold uppercase tracking-[0.2em] text-ink sm:text-[10.5px]">
          Atlas of Fictional Worlds
        </span>
      </Link>
      <nav aria-label="Primary" className="hidden items-center gap-7 font-ui text-[11px] uppercase tracking-[0.14em] text-muted md:flex">
        <Link href="/#worlds" className="transition-colors hover:text-ink">
          Worlds
        </Link>
        <Link href="/search" className="transition-colors hover:text-ink">
          Search
        </Link>
        <Link href="/about" className="transition-colors hover:text-ink">
          Method
        </Link>
      </nav>
      <a
        href={studioUrl}
        className="font-ui text-[10.5px] uppercase tracking-[0.14em] text-ink underline decoration-rule-strong underline-offset-4 transition-colors hover:decoration-ink"
      >
        Studio
      </a>
    </div>
  </header>
);
