import type { MethodSection } from "../_types/method";

export const methodSections: MethodSection[] = [
  {
    id: "books",
    label: "01 · Sources",
    title: "The books come first",
    paragraphs: [
      "Each universe is built from its novels: the places named in the text, the houses and orders that hold power, the sequence of events the narrative establishes. Film, television and licensed artwork are treated as separate works with their own choices, so they do not supply facts here.",
      "Where a series adapts material the books leave open, the atlas passes over the adaptation. Where an entry would need a detail the books never provide, it says so rather than smoothing the gap."
    ]
  },
  {
    id: "certainty",
    label: "02 · Certainty",
    title: "Established, approximate, disputed",
    paragraphs: [
      "Not every fact in a fictional world is fixed. A chronicle in one book may contradict a chronicle in another. A founding date may be a tradition rather than a record. The atlas keeps that uncertainty visible: dates and claims are marked Approximate, Disputed account, or Relative sequence where the source material does not settle them.",
      "Timeline order is chronological, but the dates on the page are the dates the books give, not a single invented calendar imposed on all four worlds."
    ]
  },
  {
    id: "maps",
    label: "03 · Cartography",
    title: "Maps drawn for this atlas",
    paragraphs: [
      "Every map is original vector geometry authored for this project. No published map, film map or fan map has been copied or traced. Coastlines, distances and positions are schematic: they are composed to make regions, routes and relationships legible on a screen, not to serve as a survey.",
      "Land, forests, mountain ranges, rivers, roads and the special features of each world are stored as data. Place markers connect to the same entries that appear in the text, so a location can be opened from the map or from its own page."
    ]
  },
  {
    id: "typography",
    label: "04 · Typography",
    title: "Four hands, one reading room",
    paragraphs: [
      "Each collection sets its own text. The shared shell uses IBM Plex Sans and IBM Plex Mono; inside a world, the faces change to suit its literary atmosphere. Decorative faces are kept to single roles so that reading text stays readable.",
      "Licences were checked before use. The Google Fonts families are under the SIL Open Font License. Ringbearer, used only for the Lord of the Rings display title, and Tengwar Annatar, used only for transcription-based inscriptions, are freeware with non-commercial terms, so a commercial release needs separate permission. The Ravkan inscription face, Ravkan Book, could not be sourced; Cormorant Unicase stands in for it."
    ],
    typography: [
      ["The Lord of the Rings", "Ringbearer (title) · IM Fell English (lore) · Cinzel (headings) · Tengwar Annatar (inscriptions) · Cormorant Garamond (reading)"],
      ["A Song of Ice and Fire", "Cinzel Decorative (titles) · IM Fell English (chronicles) · Cinzel (houses, navigation) · Uncial Antiqua (prophecy) · Cormorant Garamond (reading)"],
      ["Harry Potter", "Cinzel Decorative (special titles) · Cinzel (headings) · IM Fell English (editorial notes) · Henny Penny (small accents) · Cormorant Garamond (reading)"],
      ["Shadow and Bone", "Cormorant SC (primary headings) · Cinzel (imperial titles) · Marcellus SC (secondary headings, metadata) · Cormorant Garamond (reading) · Cormorant Unicase (inscriptions, standing in for Ravkan Book)"]
    ]
  },
  {
    id: "provenance",
    label: "05 · Provenance",
    title: "Every entry names its sources",
    paragraphs: [
      "Sources are recorded as data, not as a footnote added at the end. Each entry lists primary works first, then reference material with a working link where one exists. Reference links open in a new tab and are given only when they resolve.",
      "The Atlas is maintained in a separate World Studio. Editors can revise entries, reorder or rebuild map features, connect entities, attach sources, and restore an earlier version from the revision history."
    ]
  }
];
