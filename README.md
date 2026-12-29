# Atlas of Fictional Worlds

An interactive literary atlas of four fictional universes — The Lord of the Rings, A Song of Ice and Fire, Harry Potter and Shadow and Bone — with original editorial prose, original vector diagrams, a five-scale custom tile map for every world, per-world family trees, per-universe typography systems, timelines, relation graphs, and two authoring back offices (World Studio and Administration).

Four volumes ship. No fifth universe, sample content, demo data or placeholder entry exists anywhere in the product.

## Contents

| Volume | Edition | People | Places | Factions | Events | Eras | Artifacts | Species | Stories | Relations | Map features |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| The Lord of the Rings | Vol. I | 10 | 11 | 4 | 10 | 4 | 7 | 5 | 3 | 67 | 35 |
| A Song of Ice and Fire | Vol. II | 10 | 10 | 6 | 10 | 5 | 5 | 5 | 4 | 86 | 26 |
| Harry Potter | Vol. III | 98 | 32 | 12 | 24 | 6 | 20 | 15 | 10 | 449 | 40 |
| Shadow and Bone | Vol. IV | 10 | 10 | 5 | 7 | 4 | 4 | 3 | 7 | 72 | 24 |

Each volume also carries artifacts, species, stories for every primary work, sources, a complete schematic map plate, a five-scale illustrated tile plate and at least two family-tree graphs. All editorial text is original to this project; each entry cites at least one primary source and, where useful, a reference that resolves. Uncertain and disputed claims are labelled (`Approximate`, `Disputed account`, `Relative sequence`). Where the novels record no faction motto, the short motto is an editorial device written for the Atlas rather than a quoted in-world saying.

## Repository map

```
apps/
  web/      Public Atlas — Next.js 16 on :3000
  studio/   World Studio — authoring, Next.js 16 on :3001
  admin/    Administration — accounts, visibility, moderation on :3002
packages/
  config/   Shared TypeScript, ESLint and Vitest baselines
  domain/   Entity types, enums, labels, href contract, validation schemas, helpers
  database/ Prisma 7 schema, migrations, seed script, seed validator, content modules
  themes/   Per-universe palettes, typography families and semantic colours
  ui/       Token bridge (Tailwind v4 `@theme inline`) and shared primitives (Select, Checkbox, Notice, PageHeader, Button, forms, Dialog)
  auth/     Auth.js v5 credentials/JWT, role gates, session helpers
docs/
  design/plates/  Four art-direction plates, PNG exports, typography verification record
e2e/        Playwright journeys across all three apps
Realms/     Supplied Four Realms sample: 20 illustrated plate masters and XYZ tile pyramids
scripts/    Plate screenshot/font checks; MapLibre worker and Realms tile copy; Realms data extraction
```

## Requirements

- Bun 1.3 (the repo uses `bun@1.3.0` workspaces; no npm/yarn needed)
- PostgreSQL 14+ (local; the example uses a database named `atlas`)
- Chrome for the Playwright end-to-end suite (`channel: "chrome"`)

## Setup

```bash
bun install
cp .env.example .env
# edit .env: point DATABASE_URL at your Postgres, and set a real AUTH_SECRET
#   openssl rand -hex 32

createdb atlas          # once, if the database does not exist
bun run db:generate     # Prisma client into packages/database/src/generated/prisma
bun run db:migrate      # apply migrations
bun run db:seed         # four volumes, sources, relationships, maps, accounts
bun run dev             # web :3000 · studio :3001 · admin :3002
```

### Environment variables (`.env` at repository root)

| Key | Purpose |
| --- | --- |
| `DATABASE_URL` | Postgres connection string used by Prisma and the apps |
| `AUTH_SECRET` | Auth.js signing secret (required in production; set a strong random value) |
| `AUTH_TRUST_HOST` | `true` for local/proxy hosting where the forwarded host is trusted |
| `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD` | Administrator account created by `bun run db:seed` |
| `SEED_EDITOR_EMAIL`, `SEED_EDITOR_PASSWORD` | Editor account created by the seed |
| `STORAGE_DIR` | Directory reserved for media uploads; not served publicly yet |

### Seeded local accounts

The example `.env` seeds two accounts. Change both passwords before any non-local deployment.

| Role | Email | Password |
| --- | --- | --- |
| Administrator (Administration + World Studio) | `admin@atlas.local` | `atlas-admin-local-2026` |
| Editor (World Studio only) | `editor@atlas.local` | `atlas-editor-local-2026` |

Roles:

- **ADMIN** — enters both World Studio and Administration; manages accounts, collection visibility and moderation.
- **EDITOR** — enters World Studio only; authors and edits entries, relations, maps and sources.
- **VIEWER** — can sign in to the public Atlas only; no authoring access in either back office.

## The three apps

### Public Atlas (`apps/web`, :3000)

- `/` — landing: four volumes with per-universe type specimens, counts and editorial framing.
- `/[universe]` — overview, edition note and method.
- `/[universe]/map` — illustrated plate (custom raster tile map, five scales per world, labels with notes, zoom and label toggle) followed by the annotated schematic diagram (original vector MapLibre plate, place-list index, selected-place panel and legend).
- `/[universe]/family` — family-tree graphs for the volume: generation layout, partner unions, children, guardian links, selectable person notes and links to full entries.
- `/[universe]/people`, `/places`, `/factions` — indexes and entity entries under `/people/[slug]`, `/places/[slug]`, `/factions/[slug]`.
- `/[universe]/timeline` — eras as sections with dated events, certainty labels and era filtering.
- `/[universe]/graph` — relation graph on React Flow lanes, entity-type and relation-kind filters, selected-entry panel with its threads.
- `/[universe]/archive` — artifacts, species and stories.
- `/[universe]/events/[slug]`, `/artifacts/[slug]`, `/species/[slug]`, `/stories/[slug]` — additional entry pages.
- `/search` — cross-volume search; `/about` — method, fonts and attribution.

Entire universes with status `DRAFT` or `REVIEW` return 404 on public routes.

### World Studio (`apps/studio`, :3001)

- `/login` — credentials sign-in (editors and administrators).
- `/` — workspace hub listing the four volumes.
- `/[universe]` — volume overview and counts.
- `/[universe]/characters`, `/locations`, `/factions`, `/events`, `/eras`, `/artifacts`, `/species`, `/stories` — typed lists and create/edit forms (note the internal paths: public `/people` edits under `/characters`; public `/places` edits under `/locations`).
- `/[universe]/map` — map metadata and feature editor.
- `/[universe]/relations` — relationship editor.
- `/[universe]/sources` — source registry.
- `/[universe]/revisions` — volume-wide audit trail.

Every save, delete and restore writes a `Revision` snapshot (author, action, note, payload). Deletion can be restored from the revision list where a snapshot supports restoration; deletes retain a snapshot for audit but remove the entry and its threads.

### Administration (`apps/admin`, :3002)

- `/login` — administrators only; editors and viewers are refused.
- `/` — account, collection, source and revision figures, moderation queue and recent activity.
- `/users` — create accounts, change roles, activate/deactivate. Self-demotion, self-deactivation and removal of the last active administrator are refused.
- `/universes` — set each collection to Published, In review or Draft. This is the public visibility switch.
- `/moderation` — queue of `DRAFT` and `REVIEW` records across all eight entity types, Publish, Unpublish (to `REVIEW`) and links into the Studio editor and public entry; a Published view filters the same way.
- `/revisions` — installation-wide revision trail with collection filter.

## Architecture and code conventions

The repository follows the Global Frontend Engineering Constitution (`~/.hermes/CONSTITUTION.md`):

- `type` aliases only; the only `interface` declarations are the two documented `next-auth` module augmentations in `@atlas/auth`. No `any`, no `function` declarations, named React type imports, arrow functions throughout.
- Feature-based app code with strict barrels: `apps/web/src/features/atlas/`, `apps/studio/src/features/authoring/` and `apps/admin/src/features/administration/` expose public capabilities through `index.ts`; route-exclusive components, queries, helpers and Server Actions are colocated in private `_components`, `_lib`, `_types`, `_data` and `_actions` folders under their route segments. Client components receive server-derived URLs and metadata as props instead of importing server-bearing feature barrels.
- Component files contain only their component; prop types live in camelCase `.ts` files under `_types/` or `types/`; `PropsWithChildren` is used wherever `children` is accepted; no client page roots; API routes exist only for Auth.js.
- `turbo.json` defines `build`, `lint`, `test` and `type-check` with explicit task dependencies and outputs. `transpilePackages` matches every internal package each app consumes.

All Server Actions live beside the route that invokes them and declare explicit return types. Visual components read shared primitives from `@atlas/ui`, which keeps one component per PascalCase file with its props type in `packages/ui/src/types/`.

## Verification

From the repository root, with Postgres running and the database seeded:

```bash
bun run verify
```

This runs, in order: `type-check` across all packages and apps, `lint` (ESLint, all packages/apps), unit/validation tests, production builds for the three apps, and the Playwright end-to-end suite. Individual steps:

```bash
bun run type-check
bun run lint
bun run test
bun run build
bun run e2e          # starts built apps on :3000–:3002 or reuses running ones
```

What the suites check:

- **Domain tests** — `entityHref` route contract and helpers.
- **Database tests** — seed schema and referential integrity for all four volumes, exact four slugs/ordinals, zero validation errors, every entity connected by a relationship, every location represented by a labelled map point, every era given events, every primary work given a story, ordered eras and stories, two-paragraph prose checks, required character/faction fields, source metadata, and a check that every published entry cites at least one source including a primary source.
- **Themes / web lib tests** — theme shape and contrast, map geometry normalisation, graph lane layout, and family-tree layout (every person placed, finite bounds, children strictly one generation below their parents, at least two trees per volume).
- **Playwright (`e2e/`)** — landing and all four volumes; detail, sources and relations; search; custom tile plate and annotated map markers with selected-place panel; family-tree graphs on all four volumes and selection updates; graph selection and filters; timeline; 390px mobile overflow across key routes including the map and family page; critical accessibility scan (axe) on landing and one overview; Studio and Administration session guards; editor denied Administration; dashboard, users, universes, revisions; collection visibility switching a public page to 404 and back; and a full draft → moderation → publish → public view → unpublish → delete → audit flow.
- E2E writes disposable records with timestamped slugs during the workflow check and removes them; audit revisions remain by design. Built apps must be current (`bun run build`) or the Playwright `webServer` will run stale output. If port 3000 is occupied by an older server, stop it or let Playwright reuse it knowingly.

The manual verification harnesses used for typography, plates and overflow remain available:

```bash
bun run scripts/checkPlateFonts.mjs      # computed font per role per design plate
bun run scripts/screenshotPlates.mjs     # re-render plates at 1440/390 and map/inscription crops
bun run scripts/diagnoseOverflow.mjs     # mobile overflow report
```

## Design and typography

Design plates are openable HTML plus PNG exports under `docs/design/plates/` (`index.html` lists all four; `png/` holds 1440px, 390px, map and inscription captures). They are the visual source of truth; the running Atlas reproduces the same voices through CSS variables per volume.

Back-office design system: World Studio and Administration use IBM Plex Serif for display and editorial lines, Plex Sans for controls and Plex Mono for metadata. Shared primitives in `@atlas/ui` define the whole field family: 40px square-corner inputs and textareas with hover/focus/error/disabled states, a custom `Select` that keeps the native element for accessibility and replaces the OS chevron with a single lucide `ChevronDown` icon aligned to the design system, a custom `Checkbox`, `Notice` (success / error / info), `PageHeader`, `Button` variants and panels. Admin rows, filters and tables use the same hairline rules, uppercase micro-labels and square geometry; serif headings sit on italic editorial ledes.

| Universe | Display / headings | Editorial notes | Navigation / metadata | Long-form reading | Accents |
| --- | --- | --- | --- | --- | --- |
| The Lord of the Rings | Ringbearer (title, local) · Cinzel | IM Fell English | Cinzel | Cormorant Garamond | Tengwar Annatar (inscriptions, local) |
| A Song of Ice and Fire | Cinzel Decorative · Cinzel | IM Fell English | Cinzel | Cormorant Garamond | Uncial Antiqua |
| Harry Potter | Cinzel Decorative · Cinzel | IM Fell English | Cinzel | Cormorant Garamond | Henny Penny (two marks only) |
| Shadow and Bone | Cormorant SC · Cinzel | Cormorant SC | Marcellus SC | Cormorant Garamond | Cormorant Unicase (stand-in for Ravkan Book) |

Licensing:

- Google Fonts families are self-hosted through `next/font` and are under the SIL Open Font License: Cinzel, Cinzel Decorative, Cormorant Garamond, Cormorant SC, Cormorant Unicase, Henny Penny, IM Fell English, Marcellus SC, Uncial Antiqua, IBM Plex Sans, IBM Plex Mono and IBM Plex Serif (the back-office shell).
- Ringbearer (Pete Klassen) and Tengwar Annatar (Johan Winge) are freeware with non-commercial terms. They are vendored locally at `apps/web/src/assets/fonts` and used only for the Lord of the Rings display title and inscriptions. A commercial release needs separate permission or replacement; see `docs/design/plates/fonts/README.md` for the full role/source/licence record.
- Ravkan Book could not be sourced; Cormorant Unicase stands in for the Ravkan inscriptions, and the About page says so.

Cartography: the schematic map plates are original vector geometry drawn for this Atlas in schematic lon/lat. The illustrated plates are custom tile maps: the four worlds use the illustrated plates and 512px WebP XYZ pyramids supplied in `Realms/maps` (five scales each: overview, two routes, district and landmark). `scripts/copyRealmsTiles.mjs` copies the 20 tile pyramids and place indexes to `apps/web/public/realms` on every predev/prebuild/prestart, and `scripts/extractRealmsData.mjs` extracts plate titles, place coordinates and notes into `apps/web/src/app/[universe]/map/_data/realms.ts`. Both are generated assets and are ignored by Git where public output is concerned; the source sample lives in `Realms/`. Captions state that the illustrated plates are interpretive and schematic, not surveys; no film stills, borrowed heraldry or publisher artwork is used.

## Data model and conventions

- Entity types: `CHARACTER`, `LOCATION`, `FACTION`, `EVENT`, `ERA`, `ARTIFACT`, `SPECIES`, `STORY`.
- Statuses: `DRAFT`, `REVIEW`, `PUBLISHED`.
- Relationship kinds: `KINSHIP`, `ALLEGIANCE`, `CONFLICT`, `ALLIANCE`, `GUIDANCE`, `RESIDENCE`, `ORIGIN`, `EVENT_PARTICIPATION`, `SUCCESSION`, `ROMANCE`, `OTHER`.
- Certainty: `ESTABLISHED`, `APPROXIMATE`, `DISPUTED`, `RELATIVE`, rendered with editorial labels.
- Public URL contract lives in `entityHref` (`@atlas/domain`): `CHARACTER → /people/`, `LOCATION → /places/`, `FACTION → /factions/`, `EVENT → /events/`, `ERA → /timeline#era-`, `ARTIFACT → /artifacts/`, `SPECIES → /species/`, `STORY → /stories/`. Studio uses `adminPath` from `entityTypeMeta` (`characters`, `locations`, …).
- Seeds are typed modules in `packages/database/content/` validated by `validateSeed.ts` (Zod plus referential checks for parents, eras, relations and map points, plus required-field, two-paragraph, era-event, story-coverage, source-metadata, map-point-label and relationship-connectivity rules). The check runs in tests; `bun run --cwd packages/database content/check.ts` prints counts per volume.
- Theme layer: each volume carries its palette, font-variable mapping, display weight and semantic type colours. `atlas.css` bridges `--atlas-*` tokens into Tailwind v4 with `@theme inline`; the `[universe]` layout applies the volume's font variables and tokens at runtime.
- Auth.js v5 beta (credentials, JWT sessions, 12h lifetime) with role guards in `@atlas/auth`; each back office enforces its own boundary in layouts and server actions.
- Server actions validate with Zod, surface field errors in the editor, redirect with notices, and write `Revision` rows inside the same flow as the mutation.
- Prisma 7 with `@prisma/adapter-pg`; client generated into `packages/database/src/generated/prisma` is gitignored. `next.config.ts` keeps `@prisma/client`, `@prisma/adapter-pg`, `pg` and `bcryptjs` external on the server.
- MapLibre GL 6 is loaded dynamically on the client; its worker module is copied to `apps/web/public/maplibre/maplibre-gl-worker.mjs` by `scripts/copyMaplibreWorker.mjs` (run automatically by `predev`, `prebuild` and `prestart`) because the bundler cannot resolve the worker URL from inside `node_modules`. `setWorkerUrl` points the map at it.
- Graph: `@xyflow/react` with lane layout calculated by `graphLanes`/`layoutGraph` in `apps/web/src/app/[universe]/graph/_lib/graphLayout.ts`; filters and selection live in a zustand store.
- Family trees: typed data in `apps/web/src/app/[universe]/family/_data/familyTrees.ts` (persons, unions, single-parent lines, guardian links, footnotes) is laid out by `apps/web/src/app/[universe]/family/_lib/familyLayout.ts` into generation rows and rendered as an interactive SVG graph by `apps/web/src/app/[universe]/family/_components/FamilyTreeExplorer.tsx`; no positions are hand-coded. The volumes currently carry 3 trees for A Song of Ice and Fire, 5 for Harry Potter and 2 each for The Lord of the Rings and Shadow and Bone.
- Realms plate data: `apps/web/src/app/[universe]/map/_data/realms.ts` is generated from `Realms/{atlas,places,expansion,catalog}.js`; its types live in `apps/web/src/app/[universe]/map/_types/realms.ts`. The map explorer maps labels to Atlas place entries through `apps/web/src/app/[universe]/map/_lib/placeConfig.ts`.

## Editorial provenance and accuracy

- Four volumes only: The Lord of the Rings (Tolkien), A Song of Ice and Fire (Martin), Harry Potter (Rowling), Shadow and Bone (Bardugo). No other universe is seeded or linked.
- Prose is original. Each entry carries `sources` linked to primary works and secondary references; the source registry records edition, year, publisher/URL and a note on use.
- The Song of Ice and Fire volume stops at *A Dance with Dragons* and explicitly declines to treat unpublished volumes or the television adaptation as settled canon. The Harry Potter and Shadow and Bone volumes follow the published books; the Lord of the Rings volume follows *The Hobbit*, *The Lord of the Rings* and *The Silmarillion*.
- Dates and disputed accounts: events support approximate and disputed certainty, and timelines carry a volume-specific dating note.
- `bun run --cwd packages/database content/check.ts` prints the current counts; tests assert the exact four universes, their order and zero validation errors.

## Known limits and deliberate choices

- `@atlas/themes` remains a workspace package even though only `apps/web` imports it today. Constitution Article III.4 would fold single-app logic into that app; removing a workspace package is core-infrastructure removal under Article IX.3, so it is left in place pending the owner's confirmation.
- Expansion beyond four volumes is deliberately not a runtime switch: adding a volume means adding a content module, a theme entry, map geometry and updating validator/test expectations. The schema itself is not hard-coded to four.
- No public reader accounts, comments or saved reading lists; the Atlas is editorial.
- No media upload UI yet; `STORAGE_DIR` is reserved and Git-ignored, and entries carry no images by design.
- Sign-in is credential-based for the two back offices. There is no self-service password reset; administrators create accounts with a temporary password, and passwords are stored only as bcrypt hashes.
- The three local apps share a host (`localhost`). Auth.js cookies are host-scoped, so signing into Administration replaces an existing Studio session in the same browser. Deploy the apps on separate hostnames in production, or extend the Auth.js cookie configuration per app.
- Maps are interpretive plates, not survey or navigation data. The illustrated tile maps and the schematic diagrams are served from local files only; no external tile, label or glyph services are used and no network requests leave the map. A fresh clone needs `bun run build` (or dev/start) once so the tile copy pre-hook populates `apps/web/public/realms/`.
- E2E requires Google Chrome (Playwright channel `chrome`) rather than a downloaded Chromium build.
