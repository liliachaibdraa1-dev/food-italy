# Flavours of Italy

**An interactive map of Italy at the table: dishes, wines and seasons, in a Dolce Vita setting.**

Region by region, discover 202 dishes, 387 wines and other drinks, and what to taste in each season. The site is in English and works on desktop and mobile.

- **Food:** the map of dishes, with their origins and sources
- **Drinks:** 357 wines and 30 other drinks, 135 grape varieties
- **Seasons:** seasonal produce and food festivals
- **And more:** a passport to stamp, a food trip planner and interactive explainers

**The look:** the Italy of the Dolce Vita, pared-down and nostalgic. Capri in black and white, a Sicilian lemon as the logo, hand-drawn scenes in gilded frames inspired by Renaissance paintings, marble statues and ancient temples, and the colours of a Roman fresco: marble ivory, Pompeian red, olive, fresco blue and old gold.

**[Read the full presentation](PRESENTATION.md)**

*Art direction: Lilia. Original project: [Sy-mik/food-italy](https://github.com/Sy-mik/food-italy). Sources and credits at the bottom of the page.*

---

*The working notes in `docs/` are mostly in Polish, the language of the original project.*

## Technical documentation

An interactive food map of Italy. The country view shows the regions and their capitals. When you zoom in (or click a region), the region becomes a paper map on which each place carries the icons of its dishes; the panel beside it lists the places and the region's other dishes.

Stack: Vite + TypeScript + D3 (`d3-geo`, `d3-zoom`). No backend: the whole knowledge base is JSON files in the repository.

```bash
npm install
npm run dev      # http://localhost:5173
npm run check    # data validation (add --links to check the source links)
npm run build    # check + types + build into dist/
npm run geo      # regenerate the borders (downloads ISTAT data)
```

## Structure

```
data/regions/NN-name.json    ← knowledge base: one file per region (NN = ISTAT code)
data/places/NN-name.json     ← "Where to eat it": places recommended for dishes (src/places.ts)
src/monetize.ts              ← GetYourGuide affiliate links and donation address (empty = off)
src/planner/                 ← trip planner #plan (docs/PLAN-PLANER.md), loaded on entry
src/icons/*.svg              ← dish icons (viewBox 0 0 64 64)
src/icon-palette.ts          ← icon palette and limits (npm run check:icons)
src/tokens.css               ← style tokens (docs/STYL.md)
scripts/build-pages.ts       ← dish and region pages for Google (docs/STRONY.md), after vite build
dev/icons.html               ← icon contact sheet (dev mode only)
src/schema.ts                ← data schema (zod)
src/categories.ts            ← dish categories
src/main.ts                  ← map, zoom, icon layout
src/panel.ts                 ← side panel
src/explainers/              ← "How it's made" explainers (3D model, three.js)
public/data/*.topo.json      ← simplified region and province borders
scripts/                     ← border generation and data validation
```

## How to add a dish

1. Open the region file in `data/regions/`, e.g. `07-liguria.json`.
2. Add an object to the `dishes` array:

```json
{
  "id": "trofie-al-pesto",
  "name": { "it": "Trofie al pesto", "pl": "Trofie z pesto" },
  "category": "primo",
  "provinces": ["GE"],
  "coords": [9.15, 44.35],
  "place": "Recco",
  "featured": false,
  "icon": "pesto",
  "tags": ["PAT"],
  "description": { "pl": "Krótki skręcany makaron podawany z pesto, ziemniakami i fasolką." },
  "sources": ["https://it.wikipedia.org/wiki/Trofie"]
}
```

| Field | Meaning |
|---|---|
| `id` | unique, kebab-case |
| `category` | `antipasto`, `primo`, `secondo`, `pizza`, `street`, `dolce`, `formaggio`, `salume`, `pane`, `prodotto` |
| `provinces` | province codes (`GE`, `NA`…). Without this field the dish applies to the whole region |
| `coords` | `[lon, lat]` of the exact place, takes precedence over the province |
| `featured` | `true` ranks the dish higher in search and on the icon sheet (since a6275db, not on the map of all Italy) |
| `icon` | file name from `src/icons` without `.svg`. The category icon is used by default |
| `tags` | `DOP`, `IGP`, `STG`, `PAT`, `Slow Food` |
| `guide` | optional guide in English: `ingredients` (lower case), `history`, `order`, `good`; a field without a reliable source stays empty, sources go in `sources` |
| `sources` | at least one source |

3. Run `npm run check`. The script checks the schema, that each `id` is unique, that the icons exist, and that the given provinces belong to the region.

### New icon

Add a file `src/icons/<name>.svg` with `viewBox="0 0 64 64"`, in the style of the other icons: a `#2a1c12` outline 2.5 thick and only colours from the palette in `src/icon-palette.ts` (rules in `docs/STYL.md`). The icon is loaded automatically and you can use it in the `icon` field. Check it with `npm run check:icons` and look at it on the contact sheet: `npm run dev`, then http://localhost:5173/dev/icons.html.

## "How it's made" explainers

A dish can have a full-screen explainer showing how it is made: a clickable 3D model (three.js) with a panel of steps and an animation for each step. The dish card then shows a **How it's made** button. The first explainer is Parmigiano Reggiano.

- An explainer's code lives in its own folder, e.g. `src/explainers/parmigiano/`: `steps.ts` (step texts), `model3d.ts` (model), `scene2d.svg`, `scene2d.ts` and `scene2d.css` (step animations in the panel), `index.ts` (layout and controls).
- A dish points to its explainer with the field `"explainer": "<id>"`. The allowed `id` values are in `src/explainers/ids.ts`, so `npm run check` rejects a typo.
- New explainer: add a folder, add the `id` to `ids.ts` and a loader to `LOADERS` in `src/explainers/index.ts`.
- three.js only loads after the button is clicked (a separate file of ~640 kB, ~165 kB gzip), so the map starts as fast as before.
- Escape or the "Back to the map" button closes the explainer and returns to the dish card. The arrow keys switch steps.

## "Where to eat it" places

Places to eat are a separate collection in `data/places/NN-name.json` (one file per region, `{ "region": "15", "places": [...] }`), because one place serves many dishes. The dish card shows the "Where to eat it" section when the dish has at least one open place. Fields (`PlaceSchema` in `src/schema.ts`):

- `id`, `name`, `type` (pizzeria, trattoria, pasticceria…), `comune`, `province` (code), optionally `address`, `website`, `coords` (`[lon, lat]`, for future pins).
- `dishes`: `[{ "dish": "<dish id>", "note": "short, in English, in your own words" }]`.
- `recommendedBy`: e.g. `Michelin Guide`, `Gambero Rosso`. Only fill this in when one of the entry's sources shows the recommendation.
- `sources`: a page confirming that the place exists and is open (guide, association list, review). Wikipedia alone is not enough. We do not copy descriptions from guides.
- `verifiedAt` (YYYY-MM-DD) and `status` (`open` / `closed`). `npm run check` warns about entries older than a year, and rejects unknown dishes and provinces outside the region.

The "Open in Maps" link is a Google Maps search by name and address, so we store nothing from Google.

## Town booklets: markets and live Google ratings

Clicking a town opens a booklet with a page each for ingredients, dishes, restaurants and markets (`townPages` in `src/panel.ts`), then the place itself.

- `data/markets/NN-name.json`: up to five markets per town, its own first, then the nearest, with the distance as the crow flies. Every entry has a source; `day` is filled in only when a source gives it. Many come from [OpenStreetMap](https://www.openstreetmap.org/copyright) (© contributors, ODbL).
- Live Google ratings use Google's own list (`gmp-place-search`, Places UI Kit) in `src/google-places.ts`. Google does not allow its ratings to be stored in the site, and its European terms forbid showing plain Places API content next to a map; the UI Kit is exempt. The list cannot be sorted by rating, so it asks for places rated 4.5 or more, then 4 or more when there are none. It needs a key: `VITE_GOOGLE_MAPS_KEY=…` in `.env.local` (not in git). A free [Maps Demo Key](https://developers.google.com/maps/documentation/javascript/demo-key) is enough for trying it on this computer, not for a published site; that needs a billed key, restricted to the site's address, to the Maps JavaScript API and to the Places UI Kit API, with a daily quota, because the key ends up in the built page. Without a key, or when Google does not answer, the hand-picked lists are shown.

- `data/best/NN-name.json` (all 20 capitals): up to five named places per product for the capital’s Places page, each with a reason and sources (`src/best.ts`). The order follows the `tier` field: prize for the product, Slow Food’s Chiocciola, restaurant guides, food writers, tourist office menu. `npm run check` enforces it. Google ratings are not stored.

## Affiliate links and donations

Two settings in `src/monetize.ts` (the `MONETIZE` object), both empty by default. An empty entry means the matching element is not on the page, and the page looks as it does without the feature.

- `gygPartnerId`: the GetYourGuide partner identifier (`partner_id` from the partner dashboard). Once filled in, a single link "Food tours in <city> on GetYourGuide" appears below the "Where to eat it" list on the dish card (and below "Where to eat" on the card of a place in the Places layer). The city is the municipality of the listed places, or the region when they are spread over several municipalities. Names are in English (Rome, Naples, Genoa; the `CITY_EN` map in `src/strings.ts`), as in the place captions; cities without an English name stay in Italian. The link carries the label "Affiliate link · we may earn a commission", and the footer of the start panel has a short explanation.
- `donateUrl`: the full address of the donation page (`https://…`). Once filled in, a "Support the map" button appears in the start panel, above the footer, with a note that support is voluntary. An address that does not start with `https://` is ignored and there is no button.

Type the value between the quotes, run `npm run build` and publish the site as usual. To turn everything off, clear both fields. The site loads no partner scripts or analytics, these are plain links. The threshold for keeping or removing them, and where to get the figures: `docs/PLAN-ZARABIANIE.md`.

## Trip planner (`#plan`)

A full-screen view at `#plan`: the tourist chooses regions with places to eat (five today, each file in `data/places/` is a region) and the number of days in each, and gets a day-by-day plan: dishes to try, places from "Where to eat it" with their address and check date ("Checked December 2026" from `verifiedAt`), a small route map and a printout ("Print / Save as PDF"). The plan is in the address, e.g. `#plan/liguria:2,emilia-romagna:3`, so it can be shared as a link. Entry points: "Plan a food trip" in the start panel and on the card of a region with places to eat.

- The code is in `src/planner/`, loaded only on entering `#plan`; the start bundle only grows by the link in the panel and the address handling (about 0.4 kB gzip).
- GetYourGuide links (one per city) appear only when `gygPartnerId` is filled in in `src/monetize.ts`, with the same label as below "Where to eat it".
- The rule for dividing places into days, where the city on the map comes from (the places have no coordinates) and the threshold: `docs/PLAN-PLANER.md`.

## Places layer: places from the channel

Areas and places from the posts of the "Italia raccontata" channel, e.g. the beaches near Mondello. On the map this is the **Places** layer in the layer switcher. In the code and data they are called `areas` and `spots`, because the word `places` is already taken by the "Where to eat it" places.

As of 13 December 2026 there is one area, the Gulf of Mondello (`mondello-capo-gallo` in `data/areas/19-sicilia.json`), with eight spots, from Mondello beach to the sanctuary of Santa Rosalia and Castello Utveggio. It points to the large board `mondello-monti` (`src/explainers/areas/boards/`, described in `docs/PLAN-MODEL-OSM.md`). The area has the status `draft` and has no post yet, so it is visible on the map and in search only with the `?demo=areas` flag.

- Data: `data/areas/NN-name.json`, one file per region, texts in `en` and `pl`.
- A spot appears on the map only if it has a published or scheduled post. An area with the status `draft` is visible only with the demo flag, and the status `live` requires a link to the post.
- The site only carries lasting facts with a source. Prices and opening hours are given in the post itself.
- Plan and decisions: `docs/PLAN-MIEJSCA.md`.

## Where it can go next

The data is nested by ISTAT codes: region → province → municipality. The next level (municipalities or historical areas, e.g. Langhe or Cilento) can be added as a new layer visible at higher zoom, without restructuring the existing data.

## Data licences

Administrative borders: © ISTAT, CC-BY, via [openpolis/geojson-italy](https://github.com/openpolis/geojson-italy).

City names and peaks: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, ODbL (`scripts/flat-map/osm-places.json`).

Coordinates of the planner's places to eat (`coords` in `data/places/`): © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, ODbL, via Nominatim.

Photo in the header of the "Dolce Vita" theme (`src/img/capri-faraglioni.jpg`): ["Havsklippor", Faraglioni, Capri](https://www.flickr.com/photos/59292810@N07/8111983290), photo by Queen Victoria of Sweden, Tekniska museet, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/); darkened and cropped in CSS. The licence requires the credit on the site.
