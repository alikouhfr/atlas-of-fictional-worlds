import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/features/atlas";
import { notFoundVolumes } from "./_data/notFoundVolumes";

const NotFound = () => (
  <>
    <SiteHeader />
    <main id="main" className="atlas-page max-w-[860px] pb-20 pt-20 md:pt-28">
      <p className="atlas-eyebrow">Missing page</p>
      <h1 className="mt-4 max-w-[14em] font-ui text-[clamp(34px,4.8vw,60px)] font-medium leading-[1] tracking-[-0.03em] text-ink">
        This page is not in the atlas.
      </h1>
      <p className="mt-5 max-w-[46ch] font-ui text-[14.5px] leading-relaxed text-muted">
        The entry may have been renamed, unpublished or never written. Try one of the volumes, or search for what you
        were looking for.
      </p>
      <ul className="mt-10 border-t border-rule-strong">
        {notFoundVolumes.map((volume) => (
          <li key={volume.slug} className="border-b border-rule">
            <Link href={`/${volume.slug}`} className="flex items-baseline justify-between gap-4 py-4 transition-colors hover:text-accent">
              <span className="font-ui text-[15px] font-medium">{volume.title}</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">{volume.volume}</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-8 font-ui text-[13px] text-muted">
        Or{" "}
        <Link href="/search" className="atlas-link text-ink">
          search all four volumes
        </Link>
        .
      </p>
    </main>
    <SiteFooter />
  </>
);

export default NotFound;
