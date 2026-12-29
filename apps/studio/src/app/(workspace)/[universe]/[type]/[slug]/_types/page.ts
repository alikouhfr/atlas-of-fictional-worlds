export type EditEntityProps = {
  params: Promise<{ universe: string; type: string; slug: string }>;
  searchParams: Promise<{ restored?: string; error?: string }>;
};
