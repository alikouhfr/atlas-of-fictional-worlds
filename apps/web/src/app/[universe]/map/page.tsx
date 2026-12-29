import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { GeoJsonGeometry, LocationKind, MapFeatureKind } from "@atlas/domain";
import { PlateExplorer } from "./_components/PlateExplorer";
import { MapExplorer } from "./_components/MapExplorer";
import type { MapFeatureDTO, MapLocationDTO } from "./_types/map";
import { buildPlaceIndex } from "./_lib/placeConfig";
import { firstQueryValue, getAtlasMap, getLocations, getUniverse } from "@/features/atlas";
import type { MapPageProps } from "./_types/page";
import { readMapLabelProperties, realmByUniverse } from "./_lib/mapPage";
import { resolveTheme } from "@/features/atlas";

export const dynamic = "force-dynamic";

export const generateMetadata = async ({ params }: MapPageProps): Promise<Metadata> => {
  const { universe: slug } = await params;
  const universe = await getUniverse(slug);
  return { title: universe ? `Map — ${universe.title}` : "Map" };
};

const MapPage = async ({ params, searchParams }: MapPageProps) => {
  const { universe: slug } = await params;
  const query = await searchParams;
  const universe = await getUniverse(slug);
  if (!universe) notFound();

  const theme = resolveTheme(universe.themeKey);
  const [map, locationRows] = await Promise.all([getAtlasMap(universe.id), getLocations(universe.id)]);
  const initialPlace = firstQueryValue(query.place) || null;

  if (!map) {
    return (
      <main className="atlas-page pb-16 pt-10 md:pt-14">
        <header className="max-w-[48em] border-b border-rule-strong pb-8">
          <p className="atlas-eyebrow">Map · {universe.title}</p>
          <h1 className="atlas-display mt-4 text-[clamp(40px,5.4vw,76px)] leading-[0.96] text-ink">Map</h1>
          <p className="mt-5 max-w-[36em] font-editorial text-[clamp(18px,1.55vw,22px)] italic leading-[1.45] text-muted">
            No map has been published for this volume yet. The places themselves are still described in the index.
          </p>
        </header>
        <p className="mt-8">
          <Link href={`/${universe.slug}/places`} className="atlas-link font-ui text-[12.5px] uppercase tracking-[0.12em] text-ink">
            Open the place index →
          </Link>
        </p>
      </main>
    );
  }

  const features: MapFeatureDTO[] = map.features.map((feature) => {
    const props = readMapLabelProperties(feature.properties);
    return {
      id: feature.id,
      name: feature.name,
      kind: feature.kind as MapFeatureKind,
      geometry: feature.geometry as unknown as GeoJsonGeometry,
      locationId: feature.locationId,
      label: props.label,
      labelLon: props.labelLon,
      labelLat: props.labelLat
    };
  });

  const locations: MapLocationDTO[] = locationRows
    .filter((location) => features.some((feature) => feature.locationId === location.id))
    .map((location) => ({
      id: location.id,
      slug: location.slug,
      name: location.name,
      kind: location.kind as LocationKind,
      summary: location.summary
    }));

  return (
    <main className="pb-16">
      <header className="atlas-page pb-8 pt-10 md:pt-14">
        <p className="atlas-eyebrow">Map · {universe.title}</p>
        <div className="mt-4 grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <h1 className="atlas-display text-[clamp(38px,5vw,72px)] leading-[0.97] text-ink">{map.name}</h1>
            <p className="mt-5 max-w-[34em] font-editorial text-[clamp(18px,1.55vw,22px)] italic leading-[1.45] text-muted">
              {map.caption}
            </p>
          </div>
          <p className="max-w-[38ch] font-ui text-[13px] leading-[1.65] text-muted md:col-span-4">{map.summary}</p>
        </div>
      </header>

      <div className="atlas-page">
        <section aria-labelledby="illustrated-plate-title">
          <div className="atlas-section-head">
            <h2 id="illustrated-plate-title">Illustrated plate</h2>
            <span className="atlas-meta">custom tile map · five scales</span>
          </div>
          <PlateExplorer
            world={realmByUniverse[universe.slug] ?? "middleearth"}
            entryHrefs={buildPlaceIndex(
              locationRows.map((location) => ({ name: location.name, slug: location.slug })),
              universe.slug
            )}
          />
        </section>

        <section id="annotated-diagram" className="mt-16 scroll-mt-6" aria-labelledby="annotated-diagram-title">
          <div className="atlas-section-head">
            <h2 id="annotated-diagram-title">Annotated diagram</h2>
            <span className="atlas-meta">schematic plate · indexed places</span>
          </div>
          <MapExplorer
            universeSlug={universe.slug}
            mapName={map.name}
            palette={theme.map}
            features={features}
            locations={locations}
            initialPlace={initialPlace}
          />
        </section>
      </div>
    </main>
  );
};

export default MapPage;
