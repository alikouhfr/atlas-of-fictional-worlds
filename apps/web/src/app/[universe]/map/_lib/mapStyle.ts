import type { FilterSpecification, GeoJSONSourceSpecification, LayerSpecification, StyleSpecification } from "maplibre-gl";
import type { ThemeMapPalette } from "@atlas/themes";

const matchKind = (kinds: [string, ...string[]]): FilterSpecification => ["in", "kind", ...kinds];

export const mapAreaKinds = ["LAND", "ISLAND", "REGION", "FOREST", "SPECIAL"];

export const buildMapStyle = (palette: ThemeMapPalette, data: GeoJSONSourceSpecification): StyleSpecification => {
  const layers: LayerSpecification[] = [
    { id: "water", type: "background", paint: { "background-color": palette.water } },
    {
      id: "land",
      type: "fill",
      source: "atlas",
      filter: matchKind(["LAND", "ISLAND"]),
      paint: { "fill-color": palette.land }
    },
    {
      id: "land-outline",
      type: "line",
      source: "atlas",
      filter: matchKind(["LAND", "ISLAND"]),
      paint: { "line-color": palette.landStroke, "line-width": 1.6, "line-opacity": 0.9 }
    },
    {
      id: "region",
      type: "fill",
      source: "atlas",
      filter: matchKind(["REGION"]),
      paint: { "fill-color": palette.region, "fill-opacity": 0.55 }
    },
    {
      id: "region-outline",
      type: "line",
      source: "atlas",
      filter: matchKind(["REGION"]),
      paint: { "line-color": palette.regionStroke, "line-width": 0.8, "line-opacity": 0.65, "line-dasharray": [3, 3] }
    },
    {
      id: "forest",
      type: "fill",
      source: "atlas",
      filter: matchKind(["FOREST"]),
      paint: { "fill-color": palette.forest, "fill-opacity": 0.85 }
    },
    {
      id: "forest-outline",
      type: "line",
      source: "atlas",
      filter: matchKind(["FOREST"]),
      paint: { "line-color": palette.forestStroke, "line-width": 0.9, "line-opacity": 0.8 }
    },
    {
      id: "special",
      type: "fill",
      source: "atlas",
      filter: matchKind(["SPECIAL"]),
      paint: { "fill-color": palette.special, "fill-opacity": 0.92 }
    },
    {
      id: "special-outline",
      type: "line",
      source: "atlas",
      filter: matchKind(["SPECIAL"]),
      paint: { "line-color": palette.specialStroke, "line-width": 1.1, "line-opacity": 0.85 }
    },
    {
      id: "river",
      type: "line",
      source: "atlas",
      filter: matchKind(["RIVER"]),
      paint: { "line-color": palette.river, "line-width": 1.55, "line-opacity": 0.9 }
    },
    {
      id: "route",
      type: "line",
      source: "atlas",
      filter: matchKind(["ROUTE"]),
      paint: { "line-color": palette.route, "line-width": 1.4, "line-opacity": 0.85, "line-dasharray": [1.5, 2] }
    },
    {
      id: "road",
      type: "line",
      source: "atlas",
      filter: matchKind(["ROAD"]),
      paint: { "line-color": palette.road, "line-width": 1.2, "line-opacity": 0.85 }
    },
    {
      id: "border",
      type: "line",
      source: "atlas",
      filter: matchKind(["BORDER"]),
      paint: { "line-color": palette.border, "line-width": 1.1, "line-opacity": 0.75, "line-dasharray": [4, 3] }
    },
    {
      id: "mountain",
      type: "line",
      source: "atlas",
      filter: matchKind(["MOUNTAIN_RANGE"]),
      layout: { "line-join": "round", "line-cap": "round" },
      paint: {
        "line-color": palette.mountain,
        "line-width": 2.4,
        "line-opacity": 0.8
      }
    }
  ];

  return { version: 8, sources: { atlas: data }, layers };
};

export const mapLegend = (palette: ThemeMapPalette): Array<[string, string, "fill" | "line" | "dot"]> => [
  ["Land", palette.land, "fill"],
  ["Region", palette.region, "fill"],
  ["Forest", palette.forest, "fill"],
  ["Special feature", palette.special, "fill"],
  ["River", palette.river, "line"],
  ["Road", palette.road, "line"],
  ["Place marker", palette.marker, "dot"]
];
