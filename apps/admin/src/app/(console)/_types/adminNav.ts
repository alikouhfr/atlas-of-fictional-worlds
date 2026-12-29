export type AdminNavItem = {
  href: string;
  label: string;
};

export type AdminNavProps = {
  user: { name: string; email: string };
  queueCount: number;
  studioUrl: string;
  webUrl: string;
};
