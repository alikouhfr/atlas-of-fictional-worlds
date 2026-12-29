export const normalizePlaceName = (value: string): string =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const aliases: Record<string, string> = {
  "hogwarts castle": "hogwarts",
  "forbidden forest": "the forbidden forest",
  "shadow fold": "the shadow fold",
  "little palace": "the little palace",
  riverlands: "the riverlands",
  "iron islands": "the iron islands"
};

export const placeLookupKeys = (name: string): string[] => {
  const key = normalizePlaceName(name);
  const result = [key];
  const alias = aliases[key];
  if (alias) result.push(alias);
  return result;
};

export const buildPlaceIndex = (locations: Array<{ name: string; slug: string }>, universeSlug: string): Record<string, string> => {
  const index: Record<string, string> = {};
  for (const location of locations) {
    const href = `/${universeSlug}/places/${location.slug}`;
    const key = normalizePlaceName(location.name);
    index[key] = href;
  }
  for (const [alias, target] of Object.entries(aliases)) {
    if (!index[alias] && index[target]) index[alias] = index[target];
  }
  return index;
};
