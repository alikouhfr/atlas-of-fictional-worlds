import type { ThemeKey } from "@atlas/domain";

export type ThemeColors = {
  bg: string;
  surface: string;
  surfaceAlt: string;
  ink: string;
  muted: string;
  rule: string;
  ruleStrong: string;
  accent: string;
  accent2: string;
  accent3: string;
  signal: string;
  focus: string;
  heroBg: string;
  heroInk: string;
  heroMuted: string;
  heroAccent: string;
  gold: string;
};

export type ThemeFonts = {
  display: string;
  editorial: string;
  nav: string;
  body: string;
  meta: string;
  imperial?: string;
  inscription?: string;
  accent?: string;
  ui: string;
  mono: string;
};

export type ThemeMapPalette = {
  water: string;
  waterDeep: string;
  land: string;
  landStroke: string;
  region: string;
  regionStroke: string;
  forest: string;
  forestStroke: string;
  mountain: string;
  river: string;
  road: string;
  border: string;
  route: string;
  special: string;
  specialStroke: string;
  marker: string;
  markerStroke: string;
  label: string;
  halo: string;
};

export type Theme = {
  key: ThemeKey;
  volume: string;
  title: string;
  author: string;
  colors: ThemeColors;
  fonts: ThemeFonts;
  map: ThemeMapPalette;
  extras: Record<string, string>;
};

export type CssVarMap = Record<string, string>;
