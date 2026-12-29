export type EntityListProps = {
  params: Promise<{ universe: string; type: string }>;
  searchParams: Promise<{ deleted?: string }>;
};
