"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { UniverseTabsProps } from "../_types/components";
import { isUniverseTabActive, universeTabs } from "../_lib/universeTabs";

export const UniverseTabs = ({ slug }: UniverseTabsProps) => {
  const pathname = usePathname();
  const basePath = `/${slug}`;
  return (
    <nav aria-label="Sections of this world" className="overflow-x-auto">
      <ul className="flex items-center gap-6">
        {universeTabs.map((tab) => {
          const active = isUniverseTabActive(pathname, basePath, tab.href);
          return (
            <li key={tab.label} className="shrink-0">
              <Link
                href={`${basePath}${tab.href}`}
                aria-current={active ? "page" : undefined}
                className={`relative block py-3 font-nav text-[10.5px] font-medium uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? "text-ink after:absolute after:inset-x-0 after:-bottom-px after:h-[2px] after:bg-accent"
                    : "text-muted hover:text-ink"
                }`}
              >
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
