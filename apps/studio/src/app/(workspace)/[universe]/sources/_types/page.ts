export type SourcesWorkspaceProps = {
  params: Promise<{ universe: string }>;
  searchParams: Promise<{ saved?: string; error?: string; source?: string }>;
};
