"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, LogOut } from "lucide-react";
import { signOutAction } from "../_actions/session";
import type { AdminNavProps } from "../_types/adminNav";
import { adminNavItems, isAdminNavActive } from "../_lib/adminNav";

export const AdminNav = ({ user, queueCount, studioUrl, webUrl }: AdminNavProps) => {
  const pathname = usePathname();
  return (
    <aside className="admin-sidebar lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto">
      <div className="flex h-full flex-col px-5 py-5">
        <div>
          <p className="admin-sidebar-muted font-ui text-[9.5px] font-semibold uppercase tracking-[0.2em]">
            Atlas of Fictional Worlds
          </p>
          <p className="mt-1.5 font-display text-[24px] leading-none">Administration</p>
        </div>

        <nav aria-label="Administration sections" className="mt-8">
          <ul className="space-y-1">
            {adminNavItems.map((item) => {
              const active = isAdminNavActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className="admin-sidebar-link"
                  >
                    {item.label}
                    {item.href === "/moderation" && queueCount > 0 ? (
                      <span className="font-mono text-[10px] admin-sidebar-muted">{queueCount}</span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="admin-sidebar-rule mt-8 space-y-2 border-t pt-4 lg:mt-auto">
          <a
            href={studioUrl}
            className="admin-sidebar-muted flex items-center gap-1.5 font-ui text-[11px] uppercase tracking-[0.1em] transition-colors hover:text-[var(--atlas-bg)]"
          >
            <ExternalLink size={12} strokeWidth={1.75} aria-hidden />
            World Studio
          </a>
          <a
            href={webUrl}
            className="admin-sidebar-muted flex items-center gap-1.5 font-ui text-[11px] uppercase tracking-[0.1em] transition-colors hover:text-[var(--atlas-bg)]"
          >
            <ExternalLink size={12} strokeWidth={1.75} aria-hidden />
            Public Atlas
          </a>
        </div>

        <div className="admin-sidebar-rule mt-6 flex items-end justify-between gap-3 border-t pt-4">
          <div className="min-w-0">
            <p className="truncate font-ui text-[12px] font-medium">{user.name}</p>
            <p className="admin-sidebar-muted truncate font-mono text-[9.5px]">{user.email}</p>
          </div>
          <form action={signOutAction}>
            <button
              type="submit"
              className="admin-sidebar-muted inline-flex items-center gap-1.5 font-ui text-[10.5px] uppercase tracking-[0.1em] transition-colors hover:text-[var(--atlas-bg)]"
            >
              <LogOut size={13} strokeWidth={1.75} aria-hidden />
              Sign out
            </button>
          </form>
        </div>
      </div>
    </aside>
  );
};
