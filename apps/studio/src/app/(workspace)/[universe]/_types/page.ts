export type UniverseSettingsProps = {
  params: Promise<{ universe: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
};
