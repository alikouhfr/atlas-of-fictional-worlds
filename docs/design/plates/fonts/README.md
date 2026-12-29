# Typography verification record

Checked on 27 December 2026 against the live Google Fonts CSS API (all returned HTTP 200), direct downloads, and fontTools inspection of every local TTF.

## Per-universe roles

| Universe | Role | Face | Source | Licence |
|---|---|---|---|---|
| The Lord of the Rings | Display title | Ringbearer Medium | FontSpace, Pete Klassen | Freeware, non-commercial; "All Rights Reserved" |
| | Lore / editorial | IM Fell English | Google Fonts | SIL Open Font License |
| | Headings and navigation | Cinzel | Google Fonts | SIL Open Font License |
| | Elvish inscriptions | Tengwar Annatar | FontSpace, Johan Winge | Freeware; non-commercial, or commercial with a free copy to the author |
| | Long-form reading | Cormorant Garamond | Google Fonts | SIL Open Font License |
| A Song of Ice and Fire | Main titles | Cinzel Decorative | Google Fonts | SIL Open Font License |
| | Chronicles and letters | IM Fell English | Google Fonts | SIL Open Font License |
| | House names and navigation | Cinzel | Google Fonts | SIL Open Font License |
| | Ancient prophecy | Uncial Antiqua | Google Fonts | SIL Open Font License |
| | Body | Cormorant Garamond | Google Fonts | SIL Open Font License |
| Harry Potter | Special titles | Cinzel Decorative | Google Fonts | SIL Open Font License |
| | Headings and navigation | Cinzel | Google Fonts | SIL Open Font License |
| | Editorial content | IM Fell English | Google Fonts | SIL Open Font License |
| | Magical decorative accents | Henny Penny | Google Fonts | SIL Open Font License |
| | Long-form reading | Cormorant Garamond | Google Fonts | SIL Open Font License |
| Shadow and Bone | Primary headings | Cormorant SC | Google Fonts | SIL Open Font License |
| | Body | Cormorant Garamond | Google Fonts | SIL Open Font License |
| | Imperial titles | Cinzel | Google Fonts | SIL Open Font License |
| | Secondary headings / metadata | Marcellus SC | Google Fonts | SIL Open Font License |
| | Ravkan inscriptions (planned) | Ravkan Book | NOT FOUND | Unverified |
| | Ravkan inscriptions (fallback) | Cormorant Unicase | Google Fonts | SIL Open Font License |

Shared product utility faces, not part of any fantasy system: IBM Plex Sans (wordmark, form chrome) and IBM Plex Mono (folios, dates, typed orders, stamps). Both SIL OFL.

## Local vendor fonts

### Ringbearer
- Files: `ringbearer/ringbearer-medium-51mgz.ttf` plus original info.txt and readme.
- Source page: https://www.fontspace.com/ringbearer-font-f2246
- Licence text in the supplied readme: "Pete Klassen, 2002. All Rights Reserved." FontSpace lists it as Freeware, Non-Commercial; commercial use requires contacting the designer.
- Coverage (fontTools): 152 glyphs, 148 mapped code points from 0x20 to 0x2122. It does NOT contain most ASCII punctuation (no period, comma, apostrophe, hyphen, ampersand, parentheses). Basic letters, digits and space are present.
- Usage rule: display titles made only from letters, digits and spaces. Never body copy or UI labels with punctuation. The face is a recreation of the film logo lettering; use is limited to the in-universe display title and should be reviewed before any commercial release.

### Tengwar Annatar
- Files: `tengwar-annatar/tengwar-annatar-rpaw.ttf` (Regular) plus original info.txt, readme and documentation PDF. Further weights exist in the original distribution but are not copied here.
- Licence text from the readme: freeware; free to use in any non-commercial publication or product; commercial use permitted if the author receives a free copy of the final product; redistribution permitted only with all original files unmodified and no fee charged. Commercial use of Tolkien's tengwar script may separately require permission from the Tolkien Estate.
- Coverage (fontTools): 215 glyphs, 212 mapped code points, full ASCII present. Important: ASCII characters map to tengwar glyphs (standard Annatar keyboard encoding); the face is NOT a Latin text face.
- Usage rule: inscription bands only. Text is generated with the MIT-licensed kriskowal/tengwar general-use transcriber (npm `tengwar` 1.2.6). Current inscription: "the Shire" -> `3`V d7T`V`.

### Ravkan Book
- Not verifiable. Searched FontSpace (no results), DaFont (0 results), GitHub repository search (0 results), and Bing web search (no results for the exact quoted name or variants).
- Decision: do not ship or claim it. The Ravkan inscription role currently falls back to Cormorant Unicase (SIL OFL) on the Shadow and Bone plate. If you have the Ravkan Book file and its licence, supply it and the role switches over directly.

## Rules for use in the app
- One typography system per universe; no shared fantasy family across collections.
- Decorative faces carry single roles only: Ringbearer = display title; Tengwar Annatar = inscription; Uncial Antiqua = prophecy; Henny Penny = small accents (one stamp, two map notes).
- Long-form reading always uses that universe's reading face (Cormorant Garamond throughout, at 19-20px), never a display face.
- Vendor fonts must be loaded locally and never fetched from a third-party CDN.
