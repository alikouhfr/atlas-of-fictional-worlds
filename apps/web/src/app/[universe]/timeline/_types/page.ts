export type TimelinePageProps = {
  params: Promise<{ universe: string }>;
  searchParams: Promise<{ era?: string | string[] }>;
};
