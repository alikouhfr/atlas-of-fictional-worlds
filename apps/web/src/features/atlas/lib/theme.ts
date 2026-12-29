import type { CSSProperties } from "react";
import type { ThemeKey } from "@atlas/domain";
import { themeCssVars, themeKeys, themes, type Theme } from "@atlas/themes";

export const resolveTheme = (themeKey: string): Theme =>
  themeKeys.includes(themeKey as ThemeKey) ? themes[themeKey as ThemeKey] : themes.lotr;

export const themeStyle = (theme: Theme): CSSProperties => themeCssVars(theme) as unknown as CSSProperties;
