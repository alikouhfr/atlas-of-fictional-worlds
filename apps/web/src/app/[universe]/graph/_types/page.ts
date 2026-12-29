export type GraphPageProps = {
  params: Promise<{ universe: string }>;
  searchParams: Promise<{ focus?: string | string[] }>;
};
