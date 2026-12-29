export type MapWorkspaceProps = {
  params: Promise<{ universe: string }>;
  searchParams: Promise<{ saved?: string; error?: string; feature?: string }>;
};
