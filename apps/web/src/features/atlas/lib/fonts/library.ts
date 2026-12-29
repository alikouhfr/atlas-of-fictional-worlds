import {
  Cinzel,
  Cinzel_Decorative,
  Cormorant_Garamond,
  Cormorant_SC,
  Cormorant_Unicase,
  Henny_Penny,
  IM_Fell_English,
  Marcellus_SC,
  Uncial_Antiqua
} from "next/font/google";
import localFont from "next/font/local";

export const ringbearer = localFont({
  src: "../../../../assets/fonts/ringbearer-medium.ttf",
  variable: "--font-ringbearer",
  display: "swap",
  preload: false,
  fallback: ["Georgia", "serif"]
});

export const tengwarAnnatar = localFont({
  src: "../../../../assets/fonts/tengwar-annatar.ttf",
  variable: "--font-tengwar-annatar",
  display: "swap",
  preload: false
});

export const imFellEnglish = IM_Fell_English({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-im-fell-english",
  display: "swap",
  preload: false
});

export const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cinzel",
  display: "swap",
  preload: false
});

export const cinzelDecorative = Cinzel_Decorative({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-cinzel-decorative",
  display: "swap",
  preload: false
});

export const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-garamond",
  display: "swap",
  preload: false
});

export const cormorantSc = Cormorant_SC({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-cormorant-sc",
  display: "swap",
  preload: false
});

export const cormorantUnicase = Cormorant_Unicase({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-cormorant-unicase",
  display: "swap",
  preload: false
});

export const uncialAntiqua = Uncial_Antiqua({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-uncial-antiqua",
  display: "swap",
  preload: false
});

export const hennyPenny = Henny_Penny({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-henny-penny",
  display: "swap",
  preload: false
});

export const marcellusSc = Marcellus_SC({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-marcellus-sc",
  display: "swap",
  preload: false
});
