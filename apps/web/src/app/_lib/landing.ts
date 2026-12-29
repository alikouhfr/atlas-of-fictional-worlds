import type { CSSProperties } from "react";
import type { Theme } from "@atlas/themes";

export const pad2 = (value: number): string => String(value).padStart(2, "0");

export const romanOf = (editionLabel: string, ordinal: number): string =>
  editionLabel.replace(/^VOL\.\s*/i, "") || ["I", "II", "III", "IV"][ordinal - 1] || String(ordinal);

export const landingTitleStyle = (theme: Theme): CSSProperties => ({
  fontFamily: theme.fonts.display,
  fontWeight: Number(theme.extras["displayWeight"] ?? "400"),
  letterSpacing: theme.key === "shadow-and-bone" ? "0.01em" : "0.005em"
});
