import type { Theme } from "./types";

const plexUi = 'var(--font-plex-sans), "IBM Plex Sans", system-ui, sans-serif';
const plexMono = 'var(--font-plex-mono), "IBM Plex Mono", ui-monospace, monospace';

const cinzel = 'var(--font-cinzel), "Cinzel", Georgia, serif';
const cinzelDecorative = 'var(--font-cinzel-decorative), "Cinzel Decorative", Georgia, serif';
const cormorantGaramond = 'var(--font-cormorant-garamond), "Cormorant Garamond", Georgia, serif';
const cormorantSc = 'var(--font-cormorant-sc), "Cormorant SC", Georgia, serif';
const cormorantUnicase = 'var(--font-cormorant-unicase), "Cormorant Unicase", Georgia, serif';
const imFell = 'var(--font-im-fell-english), "IM Fell English", Georgia, serif';
const uncialAntiqua = 'var(--font-uncial-antiqua), "Uncial Antiqua", serif';
const hennyPenny = 'var(--font-henny-penny), "Henny Penny", cursive';
const marcellusSc = 'var(--font-marcellus-sc), "Marcellus SC", Georgia, serif';
const ringbearer = 'var(--font-ringbearer), "Ringbearer", Georgia, serif';
const tengwar = 'var(--font-tengwar-annatar), "Tengwar Annatar", serif';

export const lotrTheme: Theme = {
  key: "lotr",
  volume: "VOL. I",
  title: "The Lord of the Rings",
  author: "J. R. R. Tolkien",
  colors: {
    bg: "#F1E8D8",
    surface: "#F8F3E8",
    surfaceAlt: "#E8DDC9",
    ink: "#211E19",
    muted: "#574C3D",
    rule: "#C3B69F",
    ruleStrong: "#8A7A63",
    accent: "#3F4B35",
    accent2: "#4F666A",
    accent3: "#867040",
    signal: "#77382A",
    focus: "#2F5D50",
    heroBg: "#F1E8D8",
    heroInk: "#211E19",
    heroMuted: "#574C3D",
    heroAccent: "#8A7A63",
    gold: "#987943"
  },
  fonts: {
    display: ringbearer,
    editorial: imFell,
    nav: cinzel,
    body: cormorantGaramond,
    meta: cinzel,
    inscription: tengwar,
    ui: plexUi,
    mono: plexMono
  },
  map: {
    water: "#B4C8C4",
    waterDeep: "#9DB8B5",
    land: "#E8DDC8",
    landStroke: "#3E3529",
    region: "#D8CCB6",
    regionStroke: "#8A7A63",
    forest: "#BFC9A6",
    forestStroke: "#4F5E3C",
    mountain: "#483F31",
    river: "#4C7078",
    road: "#7C6B4D",
    border: "#8A7A63",
    route: "#6F5C3E",
    special: "#4A3F33",
    specialStroke: "#211E19",
    marker: "#F8F3E8",
    markerStroke: "#211E19",
    label: "#3A3125",
    halo: "#F1E8D8"
  },
  extras: { displayWeight: "400", typeCharacter: "#3F4B35", typeFaction: "#77382A", typeLocation: "#4F666A", typeEvent: "#867040", typeArtifact: "#987943", typeLore: "#6B5B45", moss: "#3F4B35", slate: "#4F666A", straw: "#867040", ember: "#77382A" }
};

export const asoiafTheme: Theme = {
  key: "asoiaf",
  volume: "VOL. II",
  title: "A Song of Ice and Fire",
  author: "George R. R. Martin",
  colors: {
    bg: "#E6E1D6",
    surface: "#EFEBE1",
    surfaceAlt: "#F5F2EA",
    ink: "#1B2228",
    muted: "#566066",
    rule: "#B6AFA0",
    ruleStrong: "#7D878C",
    accent: "#24333D",
    accent2: "#68747A",
    accent3: "#8B6B3F",
    signal: "#8C2F28",
    focus: "#2A4A5A",
    heroBg: "#E6E1D6",
    heroInk: "#1B2228",
    heroMuted: "#566066",
    heroAccent: "#4F5D64",
    gold: "#8B6B3F"
  },
  fonts: {
    display: cinzelDecorative,
    editorial: imFell,
    nav: cinzel,
    body: cormorantGaramond,
    meta: cinzel,
    accent: uncialAntiqua,
    ui: plexUi,
    mono: plexMono
  },
  map: {
    water: "#C0CCCC",
    waterDeep: "#A8B9BA",
    land: "#E8E3D6",
    landStroke: "#2E3A40",
    region: "#D8D1C3",
    regionStroke: "#7D878C",
    forest: "#C9D0BE",
    forestStroke: "#4A5747",
    mountain: "#3B4348",
    river: "#4E6C74",
    road: "#6E6A60",
    border: "#7D878C",
    route: "#6E6A60",
    special: "#4A5258",
    specialStroke: "#1B2228",
    marker: "#F7F4EC",
    markerStroke: "#1B2228",
    label: "#2E3A40",
    halo: "#E6E1D6"
  },
  extras: { displayWeight: "700", typeCharacter: "#24333D", typeFaction: "#8C2F28", typeLocation: "#68747A", typeEvent: "#8B6B3F", typeArtifact: "#6B5B45", typeLore: "#3B4A3C", navy: "#24333D", cold: "#68747A", bronze: "#8B6B3F", moss: "#3B4A3C", signal: "#8C2F28" }
};

export const harryPotterTheme: Theme = {
  key: "harry-potter",
  volume: "VOL. III",
  title: "Harry Potter",
  author: "J. K. Rowling",
  colors: {
    bg: "#EDE7D9",
    surface: "#FAF6EC",
    surfaceAlt: "#EAE3D4",
    ink: "#1F2723",
    muted: "#5B6660",
    rule: "#CABFAC",
    ruleStrong: "#90866F",
    accent: "#1E3A32",
    accent2: "#8A6C37",
    accent3: "#2C4A40",
    signal: "#7E2C2B",
    focus: "#2B5B4F",
    heroBg: "#1E3A32",
    heroInk: "#F4EFE3",
    heroMuted: "#D5DED2",
    heroAccent: "#C7B07B",
    gold: "#A6864A"
  },
  fonts: {
    display: cinzelDecorative,
    editorial: imFell,
    nav: cinzel,
    body: cormorantGaramond,
    meta: cinzel,
    accent: hennyPenny,
    ui: plexUi,
    mono: plexMono
  },
  map: {
    water: "#C9D6D0",
    waterDeep: "#AEC2BA",
    land: "#F1EBDB",
    landStroke: "#1E3A32",
    region: "#E3DCCB",
    regionStroke: "#8D866F",
    forest: "#CFD8C4",
    forestStroke: "#3C5748",
    mountain: "#42584C",
    river: "#5E7F82",
    road: "#8B7A57",
    border: "#8D866F",
    route: "#9A8556",
    special: "#2F4B41",
    specialStroke: "#1E3A32",
    marker: "#F7F2E4",
    markerStroke: "#1E3A32",
    label: "#1E3A32",
    halo: "#F1EBDB"
  },
  extras: {
    displayWeight: "700",
    typeCharacter: "#1E3A32",
    typeFaction: "#7E2C2B",
    typeLocation: "#2C4A40",
    typeEvent: "#866834",
    typeArtifact: "#A6864A",
    typeLore: "#33466B",
    greenDeep: "#152B25",
    greenSoft: "#2C4A40",
    brass: "#A6864A",
    brassDeep: "#866834",
    gryffindor: "#7E2C2B",
    slytherin: "#2F4A3E",
    ravenclaw: "#33466B",
    hufflepuff: "#B08A3E"
  }
};

export const shadowAndBoneTheme: Theme = {
  key: "shadow-and-bone",
  volume: "VOL. IV",
  title: "Shadow and Bone",
  author: "Leigh Bardugo",
  colors: {
    bg: "#EFEAE0",
    surface: "#F7F3EA",
    surfaceAlt: "#FAF7F0",
    ink: "#17323A",
    muted: "#56686B",
    rule: "#C7BAA5",
    ruleStrong: "#8F7F66",
    accent: "#14343B",
    accent2: "#9B7B45",
    accent3: "#1F2F44",
    signal: "#8E2E36",
    focus: "#1F5A66",
    heroBg: "#14343B",
    heroInk: "#EFEAE0",
    heroMuted: "#C9D2CC",
    heroAccent: "#C09A5B",
    gold: "#9B7B45"
  },
  fonts: {
    display: cormorantSc,
    editorial: cormorantGaramond,
    nav: marcellusSc,
    body: cormorantGaramond,
    meta: marcellusSc,
    imperial: cinzel,
    inscription: cormorantUnicase,
    ui: plexUi,
    mono: plexMono
  },
  map: {
    water: "#ACC4C9",
    waterDeep: "#90AFB6",
    land: "#EFE8D8",
    landStroke: "#273A3F",
    region: "#DED6C4",
    regionStroke: "#8F7F66",
    forest: "#CBD5C1",
    forestStroke: "#4D5E50",
    mountain: "#38474A",
    river: "#4F747C",
    road: "#76694F",
    border: "#405A5E",
    route: "#17323A",
    special: "#1A2022",
    specialStroke: "#0B1214",
    marker: "#F7F2E7",
    markerStroke: "#14262B",
    label: "#17323A",
    halo: "#EFEAE0"
  },
  extras: {
    displayWeight: "500",
    typeCharacter: "#14343B",
    typeFaction: "#8E2E36",
    typeLocation: "#2E5C8A",
    typeEvent: "#6A4A7A",
    typeArtifact: "#9B7B45",
    typeLore: "#3F6B56",
    petrol: "#14343B",
    petrolDeep: "#0F282E",
    bone: "#EFEAE0",
    bronze: "#9B7B45",
    corporalki: "#8E2E36",
    etherealki: "#2E5C8A",
    materialki: "#6A4A7A",
    kerch: "#1F2F44",
    fjerdan: "#DCE4E6",
    shu: "#3F6B56"
  }
};
