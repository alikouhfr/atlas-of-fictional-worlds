export type MapPageProps = {
  params: Promise<{ universe: string }>;
  searchParams: Promise<{ place?: string | string[] }>;
};
