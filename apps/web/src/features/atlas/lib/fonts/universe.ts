import type { ThemeKey } from "@atlas/domain";
import {
  cinzel,
  cinzelDecorative,
  cormorantGaramond,
  cormorantSc,
  cormorantUnicase,
  hennyPenny,
  imFellEnglish,
  marcellusSc,
  ringbearer,
  tengwarAnnatar,
  uncialAntiqua
} from "./library";

export const universeFontVars: Record<ThemeKey, string> = {
  lotr: [ringbearer.variable, imFellEnglish.variable, cinzel.variable, cormorantGaramond.variable, tengwarAnnatar.variable].join(" "),
  asoiaf: [cinzelDecorative.variable, imFellEnglish.variable, cinzel.variable, cormorantGaramond.variable, uncialAntiqua.variable].join(" "),
  "harry-potter": [cinzelDecorative.variable, cinzel.variable, imFellEnglish.variable, hennyPenny.variable, cormorantGaramond.variable].join(" "),
  "shadow-and-bone": [cormorantSc.variable, cormorantGaramond.variable, cinzel.variable, marcellusSc.variable, cormorantUnicase.variable].join(" ")
};

export const landingHref = (slug: ThemeKey): string => `/${slug}`;
