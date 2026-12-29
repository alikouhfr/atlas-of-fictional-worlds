import type { StyleSpecification } from "maplibre-gl";
import type { RealmSheet } from "../_types/realms";
import { normalizePlaceName } from "./placeConfig";

export const clamp = (value: number, min: number, max: number): number => Math.max(min, Math.min(max, value));

export const mapStyleFor = (sheet: RealmSheet, backdrop: string): StyleSpecification => ({
  version: 8,
  sources: {
    plate: {
      type: "raster",
      tiles: [`${sheet.tileBase}/{z}/{x}/{y}.webp`],
      tileSize: 512,
      minzoom: 0,
      maxzoom: 2
    }
  },
  layers: [
    { id: "backdrop", type: "background", paint: { "background-color": backdrop } },
    {
      id: "plate",
      type: "raster",
      source: "plate",
      paint: { "raster-fade-duration": 0, "raster-resampling": "linear" }
    }
  ]
});

export const entryFor = (name: string, hrefs: Record<string, string>): string | null => {
  const key = normalizePlaceName(name);
  if (hrefs[key]) return hrefs[key];
  if (key === "hogwarts castle") return hrefs["hogwarts"] ?? null;
  if (key === "forbidden forest") return hrefs["the forbidden forest"] ?? null;
  if (key === "shadow fold") return hrefs["the shadow fold"] ?? null;
  if (key === "little palace") return hrefs["the little palace"] ?? null;
  if (key === "riverlands") return hrefs["the riverlands"] ?? null;
  if (key === "iron islands") return hrefs["the iron islands"] ?? null;
  return null;
};

export const plateRoman = ["I", "II", "III", "IV", "V"];
