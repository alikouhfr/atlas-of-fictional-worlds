export type RelationsWorkspaceProps = {
  params: Promise<{ universe: string }>;
  searchParams: Promise<{ saved?: string; error?: string; relation?: string }>;
};
