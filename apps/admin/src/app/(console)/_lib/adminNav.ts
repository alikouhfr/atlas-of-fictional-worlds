export const adminNavItems = [
  { href: "/", label: "Overview" },
  { href: "/users", label: "Users & roles" },
  { href: "/universes", label: "Universes" },
  { href: "/moderation", label: "Moderation" },
  { href: "/revisions", label: "Revisions" }
];

export const isAdminNavActive = (pathname: string, href: string): boolean =>
  href === "/" ? pathname === "/" : pathname.startsWith(href);
