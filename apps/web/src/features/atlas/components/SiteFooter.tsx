import Link from "next/link";
import { adminUrl, studioUrl } from "../lib/links";

export const SiteFooter = () => (
  <footer className="border-t border-rule bg-bg">
    <div className="atlas-page grid gap-8 py-10 md:grid-cols-12">
      <div className="md:col-span-5">
        <p className="font-ui text-[10px] font-semibold uppercase tracking-[0.2em] text-ink">Atlas of Fictional Worlds</p>
        <p className="mt-3 max-w-[42ch] font-ui text-[12.5px] leading-relaxed text-muted">
          An independent reading atlas. Editorial prose and cartography are original to this project; every entry
          names the sources behind it.
        </p>
      </div>
      <nav aria-label="Footer" className="md:col-span-3">
        <p className="atlas-eyebrow">Explore</p>
        <ul className="mt-3 space-y-2 font-ui text-[12.5px] text-muted">
          <li>
            <Link href="/#worlds" className="hover:text-ink">
              Volumes
            </Link>
          </li>
          <li>
            <Link href="/search" className="hover:text-ink">
              Search the atlas
            </Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-ink">
              Method &amp; provenance
            </Link>
          </li>
        </ul>
      </nav>
      <div className="md:col-span-4">
        <p className="atlas-eyebrow">For the desk</p>
        <ul className="mt-3 space-y-2 font-ui text-[12.5px] text-muted">
          <li>
            <a href={studioUrl} className="hover:text-ink">
              World Studio — authoring
            </a>
          </li>
          <li>
            <a href={adminUrl} className="hover:text-ink">
              Administration
            </a>
          </li>
        </ul>
        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Four volumes · one reading room</p>
      </div>
    </div>
  </footer>
);
