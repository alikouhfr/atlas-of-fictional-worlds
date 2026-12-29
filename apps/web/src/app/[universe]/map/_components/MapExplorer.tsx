"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { LocateFixed, Minus, Plus } from "lucide-react";
import type { GeoJSONSourceSpecification, Map as MapLibreMap, Marker as MapLibreMarker } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import type { MapExplorerProps, MapFeatureDTO } from "../_types/map";
import { locationKindLabel, locationKindOrder } from "../_lib/labels";
import type { LngLat } from "../_types/map";
import { boundsOfGeometries, pointOf } from "../_lib/mapGeo";
import { buildMapStyle, mapAreaKinds, mapLegend } from "../_lib/mapStyle";

export const MapExplorer = ({
  universeSlug,
  mapName,
  palette,
  features,
  locations,
  initialPlace
}: MapExplorerProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const markerElsRef = useRef<Map<string, HTMLButtonElement>>(new Map());
  const selectedSlugRef = useRef<string | null>(null);
  const focusRef = useRef<(slug: string) => void>(() => undefined);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(
    initialPlace && locations.some((location) => location.slug === initialPlace) ? initialPlace : null
  );
  const [ready, setReady] = useState(false);
  const [mapError, setMapError] = useState(false);

  const locationsById = useMemo(() => new Map(locations.map((location) => [location.id, location])), [locations]);

  const pointsBySlug = useMemo(() => {
    const points = new Map<string, LngLat>();
    for (const feature of features) {
      if (!feature.locationId) continue;
      const location = locationsById.get(feature.locationId);
      const point = pointOf(feature.geometry);
      if (location && point) points.set(location.slug, point);
    }
    return points;
  }, [features, locationsById]);

  const fitBounds = useMemo(() => {
    const areas = features.filter((feature) => mapAreaKinds.includes(feature.kind)).map((feature) => feature.geometry);
    return boundsOfGeometries(areas.length > 0 ? areas : features.map((feature) => feature.geometry));
  }, [features]);

  const terrainLabels = useMemo(
    () =>
      features.filter(
        (feature): feature is MapFeatureDTO & { label: string; labelLon: number; labelLat: number } =>
          typeof feature.label === "string" &&
          typeof feature.labelLon === "number" &&
          typeof feature.labelLat === "number" &&
          !feature.locationId &&
          feature.geometry.type !== "Point"
      ),
    [features]
  );

  const geojson = useMemo(
    () => ({
      type: "FeatureCollection" as const,
      features: features.map((feature, index) => ({
        type: "Feature" as const,
        id: index,
        properties: { kind: feature.kind, name: feature.name },
        geometry: feature.geometry
      }))
    }),
    [features]
  );

  const focusLocation = useCallback(
    (slug: string) => {
      setSelectedSlug(slug);
      const point = pointsBySlug.get(slug);
      const map = mapRef.current;
      if (point && map) {
        map.easeTo({ center: point, zoom: Math.max(map.getZoom(), 3), duration: 450 });
      }
    },
    [pointsBySlug]
  );

  useEffect(() => {
    focusRef.current = focusLocation;
  }, [focusLocation]);

  useEffect(() => {
    selectedSlugRef.current = selectedSlug;
    for (const [slug, element] of markerElsRef.current) {
      element.setAttribute("aria-pressed", slug === selectedSlug ? "true" : "false");
    }
  }, [selectedSlug]);

  useEffect(() => {
    let cancelled = false;
    let map: MapLibreMap | null = null;
    const resizeObserver = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(() => map?.resize());

    const init = async () => {
      const container = containerRef.current;
      if (!container) return;
      try {
        const maplibregl = await import("maplibre-gl");
        if (cancelled) return;
        // The bundled worker URL cannot be resolved by the app bundler; serve the shipped worker module instead.
        maplibregl.setWorkerUrl("/maplibre/maplibre-gl-worker.mjs");
        const sourceData = JSON.parse(JSON.stringify(geojson)) as GeoJSONSourceSpecification["data"];
        const style = buildMapStyle(palette, { type: "geojson", data: sourceData });

        map = new maplibregl.Map({
          container,
          style,
          center: [0, 0],
          zoom: 1.2,
          attributionControl: false,
          dragRotate: false,
          pitchWithRotate: false,
          touchPitch: false,
          maxPitch: 0,
          minZoom: 0.4,
          maxZoom: 9,
          fadeDuration: 0
        });
        mapRef.current = map;

        map.on("load", () => {
          if (cancelled || !map) return;
          if (fitBounds) {
            map.fitBounds(fitBounds, { padding: 28, duration: 0 });
          }
          markerElsRef.current.clear();
          for (const location of locations) {
            const point = pointsBySlug.get(location.slug);
            if (!point) continue;
            const button = document.createElement("button");
            button.type = "button";
            button.className = "atlas-place-marker";
            button.dataset["kind"] = location.kind;
            button.setAttribute("aria-label", `${location.name}, ${locationKindLabel[location.kind]}`);
            button.setAttribute("aria-pressed", location.slug === selectedSlugRef.current ? "true" : "false");
            const dot = document.createElement("span");
            dot.className = "dot";
            dot.setAttribute("aria-hidden", "true");
            const label = document.createElement("span");
            label.className = "label";
            label.textContent = location.name;
            button.append(dot, label);
            button.addEventListener("click", () => focusRef.current(location.slug));
            const marker: MapLibreMarker = new maplibregl.Marker({ element: button, anchor: "left" })
              .setLngLat(point)
              .addTo(map);
            markerElsRef.current.set(location.slug, button);
            void marker;
          }
          for (const feature of terrainLabels) {
            const element = document.createElement("div");
            element.className = "atlas-terrain-label";
            element.textContent = feature.label;
            element.setAttribute("aria-hidden", "true");
            new maplibregl.Marker({ element, anchor: "center" })
              .setLngLat([feature.labelLon, feature.labelLat])
              .addTo(map);
          }
          setReady(true);
          window.requestAnimationFrame(() => map?.resize());
        });

        map.on("error", () => {
          // No external sources are loaded; any style error is non-fatal for the vector layers.
        });
      } catch {
        if (!cancelled) setMapError(true);
      }
    };

    void init();
    if (resizeObserver && containerRef.current) resizeObserver.observe(containerRef.current);

    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
      markerElsRef.current.clear();
      map?.remove();
      mapRef.current = null;
    };
  }, [fitBounds, geojson, locations, palette, pointsBySlug, terrainLabels]);

  useEffect(() => {
    if (!ready || !initialPlace) return;
    if (!locations.some((location) => location.slug === initialPlace)) return;
    focusRef.current(initialPlace);
  }, [initialPlace, locations, ready]);

  const zoomBy = (delta: number): void => {
    const map = mapRef.current;
    if (!map) return;
    map.zoomTo(map.getZoom() + delta, { duration: 220 });
  };

  const resetView = (): void => {
    const map = mapRef.current;
    if (!map || !fitBounds) return;
    map.fitBounds(fitBounds, { padding: 28, duration: 420 });
  };

  const selected = locations.find((location) => location.slug === selectedSlug) ?? null;

  const legend = mapLegend(palette);

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-8 xl:col-span-9">
        <div className="relative">
          <div
            ref={containerRef}
            className="map-canvas relative h-[clamp(420px,60vh,660px)] w-full overflow-hidden border border-rule-strong"
            style={{ background: palette.water }}
            role="region"
            aria-label={`Interactive map of ${mapName}`}
            tabIndex={-1}
          />
          <div className="absolute right-3 top-3 z-10 flex flex-col border border-rule-strong bg-surface">
            <button
              type="button"
              onClick={() => zoomBy(0.7)}
              className="inline-flex h-9 w-9 items-center justify-center border-b border-rule text-ink transition-colors hover:bg-surface-alt"
              aria-label="Zoom in"
            >
              <Plus size={15} strokeWidth={1.75} aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => zoomBy(-0.7)}
              className="inline-flex h-9 w-9 items-center justify-center border-b border-rule text-ink transition-colors hover:bg-surface-alt"
              aria-label="Zoom out"
            >
              <Minus size={15} strokeWidth={1.75} aria-hidden />
            </button>
            <button
              type="button"
              onClick={resetView}
              className="inline-flex h-9 w-9 items-center justify-center text-ink transition-colors hover:bg-surface-alt"
              aria-label="Fit the whole plate"
            >
              <LocateFixed size={15} strokeWidth={1.75} aria-hidden />
            </button>
          </div>
          {!ready && !mapError ? (
            <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
              <span className="font-ui text-[11px] uppercase tracking-[0.16em] text-muted">Drawing the plate…</span>
            </div>
          ) : null}
          {mapError ? (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-bg/95 p-8 text-center">
              <p className="max-w-[44ch] font-ui text-[13px] leading-relaxed text-muted">
                The interactive plate could not be drawn in this browser. The indexed list of places below carries the
                same entries.
              </p>
            </div>
          ) : null}
        </div>
        <p className="mt-3 flex flex-wrap items-center justify-between gap-2 font-ui text-[11.5px] text-muted">
          <span>Drag to pan; the wheel or buttons zoom the plate.</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.1em]">Original cartography · schematic, not to scale</span>
        </p>

        <section className="mt-10" aria-labelledby="places-index-title">
          <div className="atlas-section-head">
            <h2 id="places-index-title">Places on this plate</h2>
            <span className="atlas-meta">{locations.length} entries</span>
          </div>
          {locations.length === 0 ? (
            <p className="font-ui text-[13px] text-muted">No place markers are attached to this plate yet.</p>
          ) : (
            locationKindOrder.map((kind) => {
              const items = locations.filter((location) => location.kind === kind);
              if (items.length === 0) return null;
              return (
                <div key={kind} className="mt-5 first:mt-0">
                  <p className="atlas-eyebrow">{locationKindLabel[kind]}s</p>
                  <ul className="mt-2 grid gap-x-8 sm:grid-cols-2">
                    {items.map((location) => (
                      <li key={location.id} className="flex items-baseline justify-between gap-3 border-b border-rule py-2.5">
                        <button
                          type="button"
                          onClick={() => focusLocation(location.slug)}
                          aria-pressed={selectedSlug === location.slug}
                          className="group flex items-baseline gap-2.5 text-left"
                        >
                          <span
                            aria-hidden
                            className="inline-block h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{
                              background: selectedSlug === location.slug ? "var(--atlas-accent)" : "var(--atlas-map-marker-stroke)"
                            }}
                          />
                          <span className="font-nav text-[15px] text-ink transition-colors group-hover:text-accent">
                            {location.name}
                          </span>
                        </button>
                        <Link
                          href={`/${universeSlug}/places/${location.slug}`}
                          className="atlas-link font-ui text-[10.5px] uppercase tracking-[0.12em] text-muted"
                        >
                          Entry
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })
          )}
        </section>
      </div>

      <aside className="lg:col-span-4 xl:col-span-3">
        <div className="atlas-section-head">
          <h2>Selected place</h2>
          <span className="atlas-meta">focus</span>
        </div>
        <div aria-live="polite" className="min-h-[148px]">
          {selected ? (
            <>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                {locationKindLabel[selected.kind]}
              </p>
              <h3 className="mt-1.5 font-nav text-[24px] font-medium leading-tight text-ink">{selected.name}</h3>
              <p className="mt-3 max-w-[34ch] font-body text-[18px] leading-[1.42] text-muted">{selected.summary}</p>
              <Link
                href={`/${universeSlug}/places/${selected.slug}`}
                className="atlas-link mt-4 inline-block font-ui text-[11.5px] uppercase tracking-[0.12em] text-ink"
              >
                Open the entry →
              </Link>
            </>
          ) : (
            <p className="max-w-[32ch] font-ui text-[13px] leading-relaxed text-muted">
              Choose a marker on the plate or a place from the list to read its note here.
            </p>
          )}
        </div>

        <div className="atlas-section-head mt-8">
          <h2>Conventions</h2>
        </div>
        <ul className="space-y-2">
          {legend.map(([label, color, shape]) => (
            <li key={label} className="flex items-center gap-3 font-ui text-[12px] text-muted">
              {shape === "line" ? (
                <span aria-hidden className="inline-block h-0 w-6 border-t-2" style={{ borderColor: color }} />
              ) : shape === "dot" ? (
                <span
                  aria-hidden
                  className="inline-block h-2.5 w-2.5 shrink-0 rounded-full border"
                  style={{ background: color, borderColor: palette.markerStroke }}
                />
              ) : (
                <span
                  aria-hidden
                  className="inline-block h-3.5 w-6 shrink-0 border"
                  style={{ background: color, borderColor: palette.regionStroke }}
                />
              )}
              {label}
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
};
