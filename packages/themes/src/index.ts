export * from "./types";
import type { ThemeKey } from "@atlas/domain";
import type { CssVarMap, Theme } from "./types";
import { asoiafTheme, harryPotterTheme, lotrTheme, shadowAndBoneTheme } from "./themes";

export const themes: Record<ThemeKey, Theme> = {
  lotr: lotrTheme,
  asoiaf: asoiafTheme,
  "harry-potter": harryPotterTheme,
  "shadow-and-bone": shadowAndBoneTheme
};

export const themeKeys: ThemeKey[] = ["lotr", "asoiaf", "harry-potter", "shadow-and-bone"];

const colorVars: Array<[keyof Theme["colors"], string]> = [
  ["bg", "--atlas-bg"],
  ["surface", "--atlas-surface"],
  ["surfaceAlt", "--atlas-surface-alt"],
  ["ink", "--atlas-ink"],
  ["muted", "--atlas-muted"],
  ["rule", "--atlas-rule"],
  ["ruleStrong", "--atlas-rule-strong"],
  ["accent", "--atlas-accent"],
  ["accent2", "--atlas-accent-2"],
  ["accent3", "--atlas-accent-3"],
  ["signal", "--atlas-signal"],
  ["focus", "--atlas-focus"],
  ["heroBg", "--atlas-hero-bg"],
  ["heroInk", "--atlas-hero-ink"],
  ["heroMuted", "--atlas-hero-muted"],
  ["heroAccent", "--atlas-hero-accent"],
  ["gold", "--atlas-gold"]
];

const mapVars: Array<[keyof Theme["map"], string]> = [
  ["water", "--atlas-map-water"],
  ["waterDeep", "--atlas-map-water-deep"],
  ["land", "--atlas-map-land"],
  ["landStroke", "--atlas-map-land-stroke"],
  ["region", "--atlas-map-region"],
  ["regionStroke", "--atlas-map-region-stroke"],
  ["forest", "--atlas-map-forest"],
  ["forestStroke", "--atlas-map-forest-stroke"],
  ["mountain", "--atlas-map-mountain"],
  ["river", "--atlas-map-river"],
  ["road", "--atlas-map-road"],
  ["border", "--atlas-map-border"],
  ["route", "--atlas-map-route"],
  ["special", "--atlas-map-special"],
  ["specialStroke", "--atlas-map-special-stroke"],
  ["marker", "--atlas-map-marker"],
  ["markerStroke", "--atlas-map-marker-stroke"],
  ["label", "--atlas-map-label"],
  ["halo", "--atlas-map-halo"]
];

export const themeCssVars = (theme: Theme): CssVarMap => {
  const vars: CssVarMap = {};
  for (const [key, cssVar] of colorVars) vars[cssVar] = theme.colors[key];
  for (const [key, cssVar] of mapVars) vars[cssVar] = theme.map[key];
  vars["--atlas-font-display"] = theme.fonts.display;
  vars["--atlas-font-editorial"] = theme.fonts.editorial;
  vars["--atlas-font-nav"] = theme.fonts.nav;
  vars["--atlas-font-body"] = theme.fonts.body;
  vars["--atlas-font-meta"] = theme.fonts.meta;
  vars["--atlas-font-imperial"] = theme.fonts.imperial ?? theme.fonts.nav;
  vars["--atlas-font-inscription"] = theme.fonts.inscription ?? theme.fonts.editorial;
  vars["--atlas-font-accent"] = theme.fonts.accent ?? theme.fonts.editorial;
  vars["--atlas-font-ui"] = theme.fonts.ui;
  vars["--atlas-font-mono"] = theme.fonts.mono;
  for (const [key, value] of Object.entries(theme.extras)) {
    vars[`--atlas-${key.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`)}`] = value;
  }
  vars["--atlas-volume"] = theme.volume;
  return vars;
};

export const getTheme = (key: ThemeKey): Theme => themes[key];
