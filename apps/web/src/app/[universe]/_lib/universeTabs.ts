import type { UniverseTab } from "../_types/components";

export const universeTabs: UniverseTab[] = [
  { label: "Overview", href: "" },
  { label: "Map", href: "/map" },
  { label: "People", href: "/people" },
  { label: "Family trees", href: "/family" },
  { label: "Places", href: "/places" },
  { label: "Factions", href: "/factions" },
  { label: "Timeline", href: "/timeline" },
  { label: "Relations", href: "/graph" },
  { label: "Archive", href: "/archive" }
];

const archiveChildren = ["/archive", "/artifacts", "/species", "/stories"];

export const isUniverseTabActive = (pathname: string, basePath: string, href: string): boolean => {
  if (href === "") return pathname === basePath || pathname === `${basePath}/`;
  if (href === "/archive") {
    return archiveChildren.some((segment) => pathname === `${basePath}${segment}` || pathname.startsWith(`${basePath}${segment}/`));
  }
  return pathname === `${basePath}${href}` || pathname.startsWith(`${basePath}${href}/`);
};
