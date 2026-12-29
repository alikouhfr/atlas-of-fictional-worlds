import Link from "next/link";
import { notFound } from "next/navigation";
import { MAP_FEATURE_KINDS } from "@atlas/domain";
import { buttonVariants, Input, Label, Select, Textarea } from "@atlas/ui";
import { ConfirmButton } from "../_components/ConfirmButton";
import { Notices } from "../_components/Notices";
import { createMapAction, deleteMapFeatureAction, saveMapFeatureAction, saveMapMetaAction } from "./_actions/map";
import { getLocationsForUniverse, getMapWithFeatures, loadUniverse, type StudioMapFeature } from "@/features/authoring";
import { firstQueryValue, webUrl } from "@/features/authoring";
import type { MapWorkspaceProps } from "./_types/page";
import { formatJsonBlock, mapFeatureKindLabel, mapGeometryTypeLabel, mapSavedCopy } from "./_lib/mapPage";

export const dynamic = "force-dynamic";

const MapWorkspacePage = async ({ params, searchParams }: MapWorkspaceProps) => {
  const { universe: slug } = await params;
  const query = await searchParams;
  const universe = await loadUniverse(slug);
  if (!universe) notFound();
  const [map, locationRows] = await Promise.all([getMapWithFeatures(universe.id), getLocationsForUniverse(universe.id)]);
  const saved = firstQueryValue(query.saved);
  const error = firstQueryValue(query.error);
  const featureParam = firstQueryValue(query.feature);

  if (!map) {
    return (
      <main className="px-6 py-8 md:px-10 md:py-10">
        <div className="max-w-[1120px]">
          <p className="font-ui text-[10.5px] uppercase tracking-[0.14em] text-muted">
            <Link href={`/${universe.slug}`} className="atlas-link text-muted">{universe.title}</Link> / Map plate
          </p>
          <h1 className="mt-3 font-display text-[38px] leading-[1.04] text-ink">Map plate</h1>
          <Notices error={error} saved={saved ? mapSavedCopy[saved] : undefined} />
          <p className="mt-4 max-w-[62ch] font-ui text-[13.5px] leading-[1.65] text-muted">
            {universe.title} has no map plate yet. Create a draft plate, then add vector features (land, regions,
            forests, rivers, roads, and a point for each place).
          </p>
          <form action={createMapAction} className="mt-8 max-w-[640px] space-y-5 border-t border-rule-strong pt-6">
            <input type="hidden" name="universeSlug" value={universe.slug} />
            <div>
              <Label htmlFor="name">Plate name</Label>
              <Input id="name" name="name" required maxLength={160} className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="caption">Caption</Label>
              <Input id="caption" name="caption" required maxLength={400} className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="summary">Summary</Label>
              <Textarea id="summary" name="summary" required rows={3} maxLength={700} className="mt-1.5" />
            </div>
            <button type="submit" className={buttonVariants({ variant: "primary", size: "md" })}>
              Create draft plate
            </button>
          </form>
        </div>
      </main>
    );
  }

  const selectedFeature: StudioMapFeature | undefined =
    featureParam && featureParam !== "new" ? map.features.find((feature) => feature.id === featureParam) : undefined;
  const isNewFeature = featureParam === "new";
  const showFeatureForm = isNewFeature || Boolean(selectedFeature);
  const selectedLocationSlug = selectedFeature?.locationId
    ? locationRows.find((location) => location.id === selectedFeature.locationId)?.slug ?? ""
    : "";

  return (
    <main className="px-6 py-8 md:px-10 md:py-10">
      <div className="max-w-[1120px]">
        <p className="font-ui text-[10.5px] uppercase tracking-[0.14em] text-muted">
          <Link href={`/${universe.slug}`} className="atlas-link text-muted">
            {universe.title}
          </Link>{" "}
          / Map plate
        </p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="atlas-eyebrow">Cartography workspace</p>
            <h1 className="mt-1.5 font-display text-[clamp(34px,3vw,44px)] leading-[1.04] tracking-[0.005em] text-ink">
              {map.name}
            </h1>
            <p className="mt-2 font-ui text-[12.5px] text-muted">
              {map.features.length} features · {locationRows.length} places available as markers · slug{" "}
              <span className="font-mono">{map.slug}</span>
            </p>
          </div>
          <a
            href={`${webUrl}/${universe.slug}/map`}
            target="_blank"
            rel="noopener noreferrer"
            className="atlas-text-link"
          >
            Open public map ↗
          </a>
        </div>

        <div className="mt-6">
          <Notices error={error} saved={saved ? mapSavedCopy[saved] ?? "Saved." : undefined} />
        </div>

        <div className="mt-4 grid gap-8 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <form action={saveMapMetaAction} className="space-y-5">
              <div className="atlas-section-head">
                <h2>Plate details</h2>
                <span className="atlas-meta">metadata</span>
              </div>
              <input type="hidden" name="universeSlug" value={universe.slug} />
              <input type="hidden" name="mapId" value={map.id} />
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <Label htmlFor="map-name">Name</Label>
                  <Input id="map-name" name="name" required defaultValue={map.name} className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="map-status">Status</Label>
                  <Select id="map-status" name="status" defaultValue={map.status} className="mt-1.5">
                    <option value="PUBLISHED">Published</option>
                    <option value="REVIEW">In review</option>
                    <option value="DRAFT">Draft</option>
                  </Select>
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="map-caption">Caption</Label>
                  <Input id="map-caption" name="caption" required defaultValue={map.caption} className="mt-1.5" />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="map-summary">Summary</Label>
                  <Textarea id="map-summary" name="summary" required rows={3} defaultValue={map.summary} className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="map-sort">Sort order</Label>
                  <Input id="map-sort" name="sortOrder" type="number" step={1} defaultValue={map.sortOrder} className="mt-1.5 font-mono text-[12.5px]" />
                </div>
              </div>
              <div className="border-t border-rule pt-5">
                <button type="submit" className={buttonVariants({ variant: "primary", size: "md" })}>
                  Save plate details
                </button>
              </div>
            </form>

            <section>
              <div className="atlas-section-head">
                <h2>Vector features</h2>
                <Link href={`/${universe.slug}/map?feature=new#feature-form`} className={buttonVariants({ variant: "outline", size: "sm" })}>
                  Add feature
                </Link>
              </div>
              {map.features.length === 0 ? (
                <p className="font-ui text-[13px] text-muted">
                  No features on this plate yet. Add the land mass first, then regions and terrain, then a point for each
                  place.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="atlas-table min-w-[640px]">
                    <thead>
                      <tr>
                        <th scope="col">Feature</th>
                        <th scope="col">Kind</th>
                        <th scope="col">Place</th>
                        <th scope="col">Geometry</th>
                        <th scope="col">Sort</th>
                        <th scope="col" className="text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {map.features.map((feature) => {
                        const linked = feature.locationId
                          ? locationRows.find((location) => location.id === feature.locationId)?.name
                          : null;
                        return (
                          <tr key={feature.id}>
                            <td>
                              <Link
                                href={`/${universe.slug}/map?feature=${feature.id}#feature-form`}
                                className="atlas-link font-ui text-[13px] font-medium text-ink"
                              >
                                {feature.name}
                              </Link>
                            </td>
                            <td className="font-ui text-[12px] text-muted">{mapFeatureKindLabel[feature.kind]}</td>
                            <td className="font-ui text-[12px] text-muted">{linked ?? "—"}</td>
                            <td className="font-mono text-[11px] text-muted">{mapGeometryTypeLabel(feature.geometry)}</td>
                            <td className="font-mono text-[11px] text-muted">{feature.sortOrder}</td>
                            <td className="text-right">
                              <div className="flex items-center justify-end gap-3 whitespace-nowrap">
                                <Link
                                  href={`/${universe.slug}/map?feature=${feature.id}#feature-form`}
                                  className="font-ui text-[10.5px] uppercase tracking-[0.1em] text-ink underline decoration-rule-strong underline-offset-4"
                                >
                                  Edit
                                </Link>
                                <form action={deleteMapFeatureAction}>
                                  <input type="hidden" name="universeSlug" value={universe.slug} />
                                  <input type="hidden" name="featureId" value={feature.id} />
                                  <ConfirmButton message={`Remove the feature “${feature.name}” from this plate?`}>Delete</ConfirmButton>
                                </form>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            {showFeatureForm ? (
              <form id="feature-form" action={saveMapFeatureAction} className="scroll-mt-4 space-y-5 border-t border-rule-strong pt-6">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h2 className="font-nav text-[20px] font-medium text-ink">
                    {isNewFeature ? "New feature" : `Edit feature · ${selectedFeature?.name}`}
                  </h2>
                  <Link href={`/${universe.slug}/map`} className="font-ui text-[11px] uppercase tracking-[0.1em] text-muted hover:text-ink">
                    Close editor
                  </Link>
                </div>
                <input type="hidden" name="universeSlug" value={universe.slug} />
                <input type="hidden" name="mapId" value={map.id} />
                <input type="hidden" name="featureId" value={selectedFeature?.id ?? ""} />
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <Label htmlFor="feature-name">Name</Label>
                    <Input id="feature-name" name="name" required defaultValue={selectedFeature?.name ?? ""} className="mt-1.5" />
                  </div>
                  <div>
                    <Label htmlFor="feature-kind">Kind</Label>
                    <Select id="feature-kind" name="kind" defaultValue={selectedFeature?.kind ?? "LAND"} className="mt-1.5">
                      {MAP_FEATURE_KINDS.map((kind) => (
                        <option key={kind} value={kind}>
                          {mapFeatureKindLabel[kind]}
                        </option>
                      ))}
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="feature-location">Linked place marker</Label>
                    <Select id="feature-location" name="locationSlug" defaultValue={selectedLocationSlug} className="mt-1.5">
                      <option value="">None — terrain or label only</option>
                      {locationRows.map((location) => (
                        <option key={location.id} value={location.slug}>
                          {location.name} ({location.kind.toLowerCase()})
                        </option>
                      ))}
                    </Select>
                    <p className="mt-1 font-ui text-[11px] text-muted">For a Point feature, linking a place turns it into a clickable marker.</p>
                  </div>
                  <div>
                    <Label htmlFor="feature-sort">Sort order</Label>
                    <Input id="feature-sort" name="sortOrder" type="number" step={1} defaultValue={selectedFeature?.sortOrder ?? 0} className="mt-1.5 font-mono text-[12.5px]" />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="feature-geometry">Geometry (GeoJSON)</Label>
                    <Textarea
                      id="feature-geometry"
                      name="geometry"
                      required
                      rows={9}
                      defaultValue={selectedFeature ? formatJsonBlock(selectedFeature.geometry) : '{\n  "type": "Point",\n  "coordinates": [0, 0]\n}'}
                      className="mt-1.5 font-mono text-[12px]"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="feature-properties">Properties (optional JSON)</Label>
                    <Textarea
                      id="feature-properties"
                      name="properties"
                      rows={3}
                      defaultValue={selectedFeature?.properties ? formatJsonBlock(selectedFeature.properties) : ""}
                      className="mt-1.5 font-mono text-[12px]"
                    />
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-4 border-t border-rule pt-5">
                  <button type="submit" className={buttonVariants({ variant: "primary", size: "md" })}>
                    {isNewFeature ? "Create feature" : "Save feature"}
                  </button>
                  <Link href={`/${universe.slug}/map`} className="font-ui text-[11.5px] uppercase tracking-[0.12em] text-muted hover:text-ink">
                    Cancel
                  </Link>
                </div>
              </form>
            ) : null}
          </div>

          <aside className="lg:col-span-4">
            <section className="studio-panel p-5">
              <p className="atlas-eyebrow">Geometry quick reference</p>
              <dl className="mt-3 space-y-3 font-ui text-[12px] leading-relaxed text-muted">
                <div>
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink">Point</dt>
                  <dd>
                    <code className="font-mono text-[11px]">{`{ "type": "Point", "coordinates": [lon, lat] }`}</code> — one place
                    marker.
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink">LineString</dt>
                  <dd>
                    <code className="font-mono text-[11px]">{`{ "type": "LineString", "coordinates": [[lon, lat], …] }`}</code> —
                    river, road, border, route or mountain range.
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink">Polygon</dt>
                  <dd>
                    <code className="font-mono text-[11px]">{`{ "type": "Polygon", "coordinates": [[[lon, lat], …]] }`}</code> —
                    close the ring by repeating the first point.
                  </dd>
                </div>
              </dl>
              <p className="mt-4 border-t border-rule pt-3 font-ui text-[11.5px] leading-relaxed text-muted">
                Keep coordinates inside the plate frame used by the other features. Labels on terrain: add{" "}
                <code className="font-mono text-[11px]">label</code>, <code className="font-mono text-[11px]">labelLon</code>{" "}
                and <code className="font-mono text-[11px]">labelLat</code> to the properties object.
              </p>
            </section>
            <section className="mt-6">
              <p className="atlas-eyebrow border-b border-rule-strong pb-2">Feature mix</p>
              <ul className="mt-2">
                {MAP_FEATURE_KINDS.map((kind) => {
                  const count = map.features.filter((feature) => feature.kind === kind).length;
                  if (count === 0) return null;
                  return (
                    <li key={kind} className="flex items-center justify-between border-b border-rule py-1.5 font-ui text-[12px] text-muted">
                      <span>{mapFeatureKindLabel[kind]}</span>
                      <span className="font-mono text-[11px] text-ink">{count}</span>
                    </li>
                  );
                })}
              </ul>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default MapWorkspacePage;
