"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, LogOut } from "lucide-react";
import { entityTypeMeta } from "@atlas/domain";
import { signOutAction } from "../_actions/session";
import type { StudioSidebarProps } from "../_types/studioSidebar";
import { sidebarSectionLabel } from "../_lib/sidebar";

export const StudioSidebar = ({ universes, user, isAdmin, adminUrl, webUrl, entityTypes }: StudioSidebarProps) => {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);
  const currentSlug = segments[0] ?? null;
  const currentSection = segments[1] ?? null;
  const current = universes.find((universe) => universe.slug === currentSlug) ?? null;

  const recordActivePath = currentSection ? currentSection : null;

  return (
    <aside className="studio-sidebar border-b border-rule lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto lg:border-b-0">
      <div className="flex h-full flex-col px-5 py-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-ui text-[9.5px] font-semibold uppercase tracking-[0.2em] text-muted">
              Atlas of Fictional Worlds
            </p>
            <p className="mt-1.5 font-display text-[24px] leading-none text-ink">World Studio</p>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between gap-3 border-y border-rule py-3">
          <div className="min-w-0">
            <p className="truncate font-ui text-[12.5px] font-medium text-ink">{user.name}</p>
            <p className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted">{user.role}</p>
          </div>
          <form action={signOutAction}>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 font-ui text-[10.5px] uppercase tracking-[0.1em] text-muted transition-colors hover:text-ink"
            >
              <LogOut size={13} strokeWidth={1.75} aria-hidden />
              Sign out
            </button>
          </form>
        </div>

        <nav aria-label="Collections" className="mt-6">
          <p className={sidebarSectionLabel}>Collections</p>
          <ul className="mt-2 space-y-0.5">
            {universes.map((universe) => (
              <li key={universe.slug}>
                <Link href={`/${universe.slug}`} className="studio-nav-link">
                  <span className="mr-2 font-mono text-[9.5px] text-muted">{universe.editionLabel.replace("VOL. ", "")}</span>
                  {universe.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {current ? (
          <nav aria-label={`Workspace for ${current.title}`} className="mt-6">
            <p className={sidebarSectionLabel}>{current.title}</p>
            <ul className="mt-2 space-y-0.5">
              <li>
                <Link href={`/${current.slug}`} aria-current={segments.length === 1 ? "page" : undefined} className="studio-nav-link">
                  Overview &amp; settings
                </Link>
              </li>
              <li className="pt-3">
                <p className="pl-3 font-ui text-[9px] uppercase tracking-[0.14em] text-muted">Records</p>
              </li>
              {entityTypes.map((entry) => (
                <li key={entry.type}>
                  <Link
                    href={`/${current.slug}/${entry.path}`}
                    aria-current={recordActivePath === entry.path ? "page" : undefined}
                    className="studio-nav-link"
                  >
                    {entityTypeMeta[entry.type].plural}
                  </Link>
                </li>
              ))}
              {[
                { path: "map", label: "Map plate" },
                { path: "relations", label: "Relations" },
                { path: "sources", label: "Sources & references" },
                { path: "revisions", label: "Revision history" }
              ].map((item) => (
                <li key={item.path}>
                  <Link href={`/${current.slug}/${item.path}`} aria-current={recordActivePath === item.path ? "page" : undefined} className="studio-nav-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}

        <div className="mt-8 space-y-2 border-t border-rule pt-4 lg:mt-auto">
          <a
            href={current ? `${webUrl}/${current.slug}` : webUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 font-ui text-[11px] uppercase tracking-[0.1em] text-muted transition-colors hover:text-[var(--atlas-accent)]"
          >
            <ExternalLink size={12} strokeWidth={1.75} aria-hidden />
            Open in Atlas
          </a>
          {isAdmin ? (
            <a
              href={adminUrl}
              className="flex items-center gap-1.5 font-ui text-[11px] uppercase tracking-[0.1em] text-muted transition-colors hover:text-[var(--atlas-accent)]"
            >
              <ExternalLink size={12} strokeWidth={1.75} aria-hidden />
              Administration
            </a>
          ) : null}
        </div>
      </div>
    </aside>
  );
};
