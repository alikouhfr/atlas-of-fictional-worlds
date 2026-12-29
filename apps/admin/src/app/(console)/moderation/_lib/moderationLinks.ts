export const moderationFilterHref = (view: string, universe?: string): string => {
  const params = new URLSearchParams();
  if (view === "published") params.set("view", "published");
  if (universe) params.set("universe", universe);
  const value = params.toString();
  return value ? `/moderation?${value}` : "/moderation";
};
