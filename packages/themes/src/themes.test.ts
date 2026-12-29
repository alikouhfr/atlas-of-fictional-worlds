import { describe, expect, it } from "vitest";
import type { ThemeKey } from "@atlas/domain";
import { themeCssVars, themeKeys, themes } from "./index";

const channel = (value: number): number => {
  const s = value / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
};

const luminance = (hex: string): number => {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
};

const contrast = (foreground: string, background: string): number => {
  const a = luminance(foreground);
  const b = luminance(background);
  const lighter = Math.max(a, b);
  const darker = Math.min(a, b);
  return (lighter + 0.05) / (darker + 0.05);
};

describe("collection themes", () => {
  it("covers exactly the four launch collections", () => {
    expect(themeKeys).toEqual(["lotr", "asoiaf", "harry-potter", "shadow-and-bone"]);
    expect(Object.keys(themes).sort()).toEqual([...themeKeys].sort());
  });

  it.each(themeKeys)("%s keeps text and control pairs at WCAG AA", (key: ThemeKey) => {
    const { colors } = themes[key];
    const pairs: Array<[string, string, string, number]> = [
      ["ink/bg", colors.ink, colors.bg, 7],
      ["ink/surface", colors.ink, colors.surface, 7],
      ["muted/bg", colors.muted, colors.bg, 4.5],
      ["muted/surface", colors.muted, colors.surface, 4.5],
      ["accent/bg", colors.accent, colors.bg, 4.5],
      ["signal/bg", colors.signal, colors.bg, 4.5],
      ["focus/bg", colors.focus, colors.bg, 3],
      ["heroInk/heroBg", colors.heroInk, colors.heroBg, 7],
      ["heroMuted/heroBg", colors.heroMuted, colors.heroBg, 4.5],
      ["heroAccent/heroBg", colors.heroAccent, colors.heroBg, 3]
    ];
    for (const [label, fg, bg, minimum] of pairs) {
      expect(contrast(fg, bg), `${key} ${label}`).toBeGreaterThanOrEqual(minimum);
    }
  });

  it.each(themeKeys)("%s keeps map labels readable on land", (key: ThemeKey) => {
    const { map } = themes[key];
    expect(contrast(map.label, map.land)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(map.landStroke, map.water)).toBeGreaterThanOrEqual(3);
  });

  it("gives every collection a different typographic signature", () => {
    const signatures = themeKeys.map((key) => {
      const f = themes[key].fonts;
      return [f.display, f.editorial, f.nav, f.body, f.meta, f.imperial ?? "", f.accent ?? ""].join("|");
    });
    expect(new Set(signatures).size).toBe(4);
  });

  it("keeps reading text on the reading face and display faces off body copy", () => {
    for (const key of themeKeys) {
      const f = themes[key].fonts;
      expect(f.body).toContain("Cormorant Garamond");
      expect(f.body).not.toBe(f.display);
    }
    expect(themes.lotr.fonts.display).toContain("Ringbearer");
    expect(themes.lotr.fonts.inscription).toContain("Tengwar Annatar");
    expect(themes.asoiaf.fonts.accent).toContain("Uncial Antiqua");
    expect(themes["harry-potter"].fonts.accent).toContain("Henny Penny");
    expect(themes["shadow-and-bone"].fonts.imperial).toContain("Cinzel");
    expect(themes["shadow-and-bone"].fonts.nav).toContain("Marcellus SC");
  });

  it("emits CSS variables for colours, fonts and the map palette", () => {
    const vars = themeCssVars(themes["shadow-and-bone"]);
    expect(vars["--atlas-bg"]).toBe("#EFEAE0");
    expect(vars["--atlas-font-display"]).toContain("Cormorant SC");
    expect(vars["--atlas-font-imperial"]).toContain("Cinzel");
    expect(vars["--atlas-map-special"]).toBe("#1A2022");
    expect(vars["--atlas-corporalki"]).toBe("#8E2E36");
    expect(vars["--atlas-volume"]).toBe("VOL. IV");
  });
});
