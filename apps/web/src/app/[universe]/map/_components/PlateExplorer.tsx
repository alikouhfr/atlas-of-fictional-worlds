"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { LocateFixed, Minus, Plus } from "lucide-react";
import type { Map as MapLibreMap } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import type { LabelLayout, LabelRect, PlateExplorerProps } from "../_types/map";
import type { RealmPlace } from "../_types/realms";
import { realmsData } from "../_data/realms";
import { clamp, entryFor, mapStyleFor, plateRoman } from "../_lib/plateHelpers";

export const PlateExplorer = ({ world, entryHrefs }: PlateExplorerProps) => {
  const realm = realmsData.worlds[world];
  const sheets = realm.sheets;
  const placesBySheet = realmsData.labels[world];

  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const [sheetIndex, setSheetIndex] = useState(0);
  const [selectedName, setSelectedName] = useState<string | null>(null);
  const [namesVisible, setNamesVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);
  const [viewTick, setViewTick] = useState(0);
  const [step, setStep] = useState(0);

  const sheet = sheets[sheetIndex] ?? sheets[0];
  const places = placesBySheet[sheetIndex] ?? [];
  const selected = places.find((place) => place.name === selectedName) ?? null;

  const changeSheet = useCallback((nextIndex: number) => {
    setSheetIndex(nextIndex);
    setSelectedName(null);
    setStep(0);
    setReady(false);
    setError(false);
  }, []);

  useEffect(() => {
    setSheetIndex(0);
    setSelectedName(null);
  }, [world]);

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
        maplibregl.setWorkerUrl("/maplibre/maplibre-gl-worker.mjs");
        const floorZoom = (): number => Math.log2(Math.max(1, container.clientWidth) / 512);
        map = new maplibregl.Map({
          container,
          style: mapStyleFor(sheet, "#0c1514"),
          center: [0, 0],
          zoom: floorZoom(),
          minZoom: Math.max(0, floorZoom() - 0.6),
          maxZoom: floorZoom() + 2.4,
          attributionControl: false,
          renderWorldCopies: false,
          dragRotate: false,
          pitchWithRotate: false,
          touchPitch: false,
          maxPitch: 0,
          scrollZoom: true,
          doubleClickZoom: true
        });
        mapRef.current = map;
        const floor = (): number => {
          const width = map?.getContainer().clientWidth ?? 512;
          return Math.log2(Math.max(1, width) / 512);
        };
        const syncView = (): void => {
          if (!map) return;
          setViewTick((tick) => tick + 1);
          const zoom = map.getZoom();
          const nextStep = clamp(Math.round(((zoom - floor()) * 4) / 2.1), 0, 4);
          setStep((current) => (current === nextStep ? current : nextStep));
        };
        map.on("load", () => {
          if (cancelled || !map) return;
          map.jumpTo({ center: [0, 0], zoom: floor() });
          setReady(true);
          setViewTick((tick) => tick + 1);
        });
        map.on("move", syncView);
        map.on("zoom", syncView);
        map.on("error", () => {
          if (!cancelled) setError(true);
        });
      } catch {
        if (!cancelled) setError(true);
      }
    };

    setReady(false);
    setError(false);
    void init();
    if (resizeObserver && containerRef.current) resizeObserver.observe(containerRef.current);

    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
      map?.remove();
      mapRef.current = null;
    };
  }, [sheet, world]);

  const layoutLabels = useMemo<LabelLayout[]>(() => {
    const map = mapRef.current;
    const container = containerRef.current;
    if (!map || !container || !ready || !namesVisible) return [];
    const width = container.clientWidth;
    if (width <= 0) return [];
    const visible = places.filter((place) => place.min <= Math.max(step, 0));
    const ordered = [...visible].sort((a, b) => {
      if (a.name === selectedName) return -1;
      if (b.name === selectedName) return 1;
      if (Number(b.branch) !== Number(a.branch)) return Number(b.branch) - Number(a.branch);
      return a.min - b.min || a.name.localeCompare(b.name);
    });
    const used: LabelRect[] = [];
    const result: LabelLayout[] = [];
    const fontSize = width < 520 ? 9.5 : 11;
    const height = fontSize * 2.1;
    for (const place of ordered) {
      const projected = map.project(place.at);
      if (projected.x < 0 || projected.x > width) continue;
      const labelWidth = Math.min(width - 12, place.name.length * fontSize * 0.63 + 26);
      const x = clamp(projected.x, labelWidth / 2 + 4, width - labelWidth / 2 - 4);
      const y = projected.y;
      if (y < 0 || y > container.clientHeight) continue;
      const candidates = [y + 11, y - height - 6];
      const chosen = candidates.find((top) =>
        top >= 2 &&
        top + height <= container.clientHeight - 2 &&
        !used.some((rect) => Math.abs(rect.x - x) < (rect.w + labelWidth) / 2 && top < rect.y + rect.h && rect.y < top + height)
      );
      if (chosen === undefined) continue;
      used.push({ x, y: chosen, w: labelWidth, h: height });
      result.push({ ...place, x, y: chosen, width: labelWidth });
    }
    return result;
  }, [places, ready, namesVisible, selectedName, step, viewTick]);

  const zoomBy = (delta: number): void => {
    const map = mapRef.current;
    if (!map) return;
    map.zoomTo(map.getZoom() + delta, { duration: 220 });
  };

  const resetView = (): void => {
    const map = mapRef.current;
    if (!map) return;
    map.flyTo({ center: [0, 0], zoom: map.getMinZoom() + 0.3, duration: 420 });
  };

  const enterBranch = (place: RealmPlace): boolean => {
    if (!place.branch) return false;
    let target = -1;
    if (sheetIndex === 0) target = place.name === "Hogsmeade" || place.name === "Hobbiton" || place.name === "Winterfell" || place.name === "Ketterdam" ? 3 : 1;
    else if (sheetIndex === 1) target = 2;
    else if (sheetIndex === 3) target = 4;
    if (target < 5) {
      changeSheet(target);
      return true;
    }
    return false;
  };

  const selectPlace = (place: RealmPlace): void => {
    if (enterBranch(place)) return;
    setSelectedName(place.name);
    const map = mapRef.current;
    if (map && place.info) {
      map.easeTo({ center: place.at, zoom: Math.max(map.getZoom(), map.getMinZoom() + 0.45), duration: 360 });
    }
  };

  const selectedHref = selected ? entryFor(selected.name, entryHrefs) : null;
  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule-strong pb-2">
          <div className="flex flex-wrap items-center gap-1" aria-label="Illustrated plates">
            {sheets.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => changeSheet(index)}
                aria-pressed={index === sheetIndex}
                className={`atlas-plate-tab ${index === sheetIndex ? "is-active" : ""}`}
              >
                <span className="atlas-plate-tab-num">{plateRoman[index]}</span>
                {item.name}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setNamesVisible((visible) => !visible)}
            aria-pressed={namesVisible}
            className="atlas-plate-toggle"
          >
            {namesVisible ? "Hide names" : "Show names"}
          </button>
        </div>

        <div className="atlas-plate-stage mt-4">
          <div className="atlas-plate-frame relative mx-auto w-full max-w-[min(100%,720px)]">
            <div
              className="relative aspect-square w-full overflow-hidden border border-[#7e6d4d] bg-[#0c1514]"
              role="region"
              aria-label={`Illustrated plate: ${sheet.name}`}
            >
              <div className="absolute inset-0">
                <div ref={containerRef} className="h-full w-full" tabIndex={-1} />
              </div>
              {namesVisible && layoutLabels.length > 0 ? (
                <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
                  {layoutLabels.map((label) => (
                    <button
                      key={`${label.name}-${label.x}-${label.y}`}
                      type="button"
                      onClick={() => selectPlace(label)}
                      className={`atlas-plate-label ${label.name === selectedName ? "is-selected" : ""} ${label.min === 0 ? "is-major" : "is-minor"} ${label.branch ? "is-branch" : ""}`}
                      style={{ left: `${label.x}px`, top: `${label.y}px` }}
                      title={label.branch ? `Explore ${label.name}` : label.info ? `Read a note on ${label.name}` : label.name}
                    >
                      {label.name}
                      {label.branch ? <span aria-hidden> ›</span> : null}
                    </button>
                  ))}
                </div>
              ) : null}
              {!ready && !error ? (
                <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
                  <span className="font-ui text-[10.5px] uppercase tracking-[0.18em] text-[#d9cfae]">Loading the plate…</span>
                </div>
              ) : null}
              {error ? (
                <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#0c1514] p-8 text-center">
                  <p className="max-w-[38ch] font-ui text-[12.5px] leading-relaxed text-[#d9cfae]">
                    The illustrated plate could not be drawn in this browser. The annotated schematic below carries the
                    same place index.
                  </p>
                </div>
              ) : null}
            </div>
            <div className="pointer-events-auto absolute right-3 top-3 z-20 flex flex-col border border-[#7e6d4d] bg-[#0c1514]/90 text-[#f1e8d8]">
              <button
                type="button"
                onClick={() => zoomBy(0.55)}
                className="atlas-plate-control border-b border-[#4c4434]"
                aria-label="Zoom in on the plate"
              >
                <Plus size={15} strokeWidth={1.75} aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => zoomBy(-0.55)}
                className="atlas-plate-control border-b border-[#4c4434]"
                aria-label="Zoom out on the plate"
              >
                <Minus size={15} strokeWidth={1.75} aria-hidden />
              </button>
              <button type="button" onClick={resetView} className="atlas-plate-control" aria-label="Fit the whole plate">
                <LocateFixed size={15} strokeWidth={1.75} aria-hidden />
              </button>
            </div>
            <div className="pointer-events-none absolute left-3 top-3 z-20">
              <p className="atlas-plate-kicker">{sheet.kicker} · {plateRoman[sheetIndex]}</p>
            </div>
          </div>
        </div>
        <p className="mt-3 flex flex-wrap items-center justify-between gap-2 font-ui text-[11.5px] text-muted">
          <span>{sheet.intro}</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.1em]">Illustrated plate · scroll or buttons to zoom</span>
        </p>
      </div>

      <aside className="lg:col-span-4">
        <div className="atlas-section-head">
          <h2>{selected ? "Plate note" : sheet.name}</h2>
          <span className="atlas-meta">{sheetIndex === 0 ? "overview" : sheets[sheetIndex]?.kicker.toLowerCase()}</span>
        </div>
        <div aria-live="polite" className="min-h-[150px]">
          {selected ? (
            <>
              {selected.branch ? (
                <p className="atlas-plate-branch-note">
                  Follow this label › to open the detailed plate.
                </p>
              ) : null}
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">{sheet.name}</p>
              <h3 className="mt-1.5 font-nav text-[24px] font-medium leading-tight text-ink">{selected.name}</h3>
              <p className="mt-3 max-w-[34ch] font-body text-[17px] leading-[1.45] text-muted">
                {selected.info || "A painted site on this plate. The annotated diagram below carries the full entry."}
              </p>
              {selectedHref ? (
                <Link href={selectedHref} className="atlas-link mt-4 inline-block font-ui text-[11.5px] uppercase tracking-[0.12em] text-ink">
                  Open the entry →
                </Link>
              ) : null}
            </>
          ) : (
            <>
              <p className="max-w-[34ch] font-body text-[18px] leading-[1.45] text-muted">{sheet.intro}</p>
              <p className="mt-4 max-w-[34ch] font-ui text-[12px] leading-relaxed text-muted">
                Choose a name on the painting to read its note. Names with a › lead to a closer plate; the tabs above move
                between the five scales.
              </p>
              {sheetIndex === 0 ? (
                <Link
                  href={`#annotated-diagram`}
                  className="atlas-link mt-4 inline-block font-ui text-[11.5px] uppercase tracking-[0.12em] text-ink"
                >
                  Jump to the annotated diagram ↓
                </Link>
              ) : null}
            </>
          )}
        </div>

        <div className="atlas-section-head mt-8">
          <h2>Names on this plate</h2>
          <span className="atlas-meta">{places.length} labels</span>
        </div>
        <ul className="atlas-plate-index">
          {places.map((place) => (
            <li key={place.name}>
              <button
                type="button"
                onClick={() => selectPlace(place)}
                aria-pressed={selected?.name === place.name}
                className={`atlas-plate-index-item ${selected?.name === place.name ? "is-active" : ""}`}
              >
                <span className="atlas-plate-index-mark" aria-hidden>{place.branch ? "◆" : place.info ? "◇" : "·"}</span>
                <span>{place.name}</span>
                {place.branch ? <span className="atlas-plate-index-go" aria-hidden>›</span> : null}
              </button>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
};
