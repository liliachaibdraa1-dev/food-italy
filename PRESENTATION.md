# Flavours of Italy

**An interactive map of Italy at the table: 202 dishes, 387 wines and other drinks, and the seasons, in a Dolce Vita setting.**

*Project presentation, up to date as of 23 December 2026.*

## The project in brief

Flavours of Italy is a website that explores Italian food through its geography. You start from a map of the country, choose a region, and discover its dishes, the places they come from, what to drink with them and the time of year to taste them.

- **Who it is for:** travellers, food lovers and anyone in love with Italy.
- **Site language:** English, with the Italian names of the dishes.
- **Devices:** desktop and mobile, in the browser, with no app to install.
- **Account:** none. Visitors' progress is kept in their own browser.

## The three pages

### Food: the map of dishes

- The 20 regions of Italy, with their capitals and coats of arms.
- When you open a region, the map turns into a paper-cut map with its places and dishes.
- Each card presents the dish, its origin and its sources. Many also include a taste profile.
- Map and List views, search, category filters, dishes of the month.

### Drinks: wines and other drinks

- 357 wines and 30 other drinks: grappa, liqueurs, vermouth, aperitifs, amari.
- 135 grape varieties listed.
- A Cellar book, wine routes, and explainers: appellations, bubbles, volcanic wines, grappa, the vineyard year.

### Seasons

- What is in season, month by month, and a calendar of the whole year.
- Festivals and *sagre*, the village food festivals.
- Ideas for dishes to cook and wines to drink this month.

## The other experiences

| Name on the site | What it is |
| --- | --- |
| Food passport | A passport to stamp with the dishes you have tasted |
| Plan a food trip | A day-by-day food trip, printable and shareable by link |
| Seasons and sagre | Seasonal produce and festivals |
| Roman pastas | What goes into gricia, carbonara, cacio e pepe and amatriciana |
| Dish families | Which dish descends from which |
| Pasta shapes | Twenty pasta shapes, their origin and their sauce |
| Aging timeline | Cheeses, hams and balsamic vinegar over the months and years |
| Taste borders | Butter or oil, rice or pasta, arancina or arancino |
| Food capitals | The paper maps of the regions |
| Strange pizzas | The pizzas that surprise tourists |
| How it's made | How Parmigiano Reggiano is made, in 3D |

## The content in numbers

| Content | Number |
| --- | --- |
| Regions | 20 |
| Dishes and products | 202 |
| Wines | 357 |
| Other drinks | 30 |
| Grape varieties | 135 |
| Places to eat | 66, in 5 regions |
| Seasonal products | 29 |

**The 202 dishes by category:** 49 primi, 32 desserts, 28 secondi, 23 cured meats, 19 cheeses, 17 regional products, 13 street foods, 9 antipasti, 9 breads, 3 pizzas.

**Regions with places to eat:** Liguria, Emilia-Romagna, Lazio, Campania and Sicily.

Every dish has at least one source. An automatic check validates the data before each publication.

## The visual identity

**The idea:** the Italy of the Dolce Vita, classy, refined and nostalgic, with the restraint of a great fashion house.

- **Logo:** a white lemon with three leaves. The lemon evokes Sicily, and the three leaves its three points, as on its emblem, the Trinacria.
- **Name:** FLAVOURS OF ITALY in crisp, widely spaced capitals.
- **Banner:** the Faraglioni of Capri, in black and white.
- **Drawings:** all 202 dishes are redrawn in a single style, with a fine black line, paper white and slightly offset pastel, like an old poster.
- **Colour rule:** black and white for the structure, colour mainly for the map and the dishes.

| Colour | Code | Where |
| --- | --- | --- |
| Black | `#111111` | Text, buttons |
| White | `#ffffff` | Backgrounds, cards |
| Ivory | `#f6f3ee` | Secondary backgrounds |
| Terracotta pink | `#e8c3b3` | Map |
| Light ochre | `#eedaa2` | Map |
| Cream | `#f6eedc` | Map |
| Sage green | `#c6d0ae` | Map |
| Blue-grey | `#bdd0d0` | Sea |

**Fonts:** Jost for the name and the menu, Bodoni Moda for the headings.

**Still in the old style:** wine icons, the inside of the passport, the diagrams in the Explore menu, the small pixel scenes, and the dish pages made for Google.

## The technology

- **Tools:** Vite, TypeScript, D3 for the maps, three.js for 3D.
- **No server and no database:** all the content is in JSON files.
- **For Google:** simple pages are generated automatically for the dishes and regions (401 addresses in total).

To open the site on your own computer:

```bash
npm install
```

```bash
npm run dev
```

The site then opens at http://localhost:5173. `npm run build` checks the data and prepares the version to publish.

| Where | What |
| --- | --- |
| `data/` | Dishes, wines, places to eat, seasons |
| `src/theme-dolcevita.css` | Colours, fonts and layout of the Dolce Vita style |
| `src/dolce-dishes.ts` | Dish drawings |
| `src/img/` | Logo and banner photo |
| `src/main.ts`, `src/wine/`, `src/seasons/` | The three pages |
| `docs/` | Original working notes, mostly in Polish |

To go back to the original style, remove `data-style="dolcevita"` from the three HTML pages.

## Origin and credits

- **Original project:** [Sy-mik/food-italy](https://github.com/Sy-mik/food-italy), started on 2 December 2026. The code, data and maps come from that project.
- **Dolce Vita art direction:** Lilia (liliachaibdraa1-dev), December 2026, made with Claude.
- **Banner photo:** ["Havsklippor", Faraglioni, Capri](https://www.flickr.com/photos/59292810@N07/8111983290), by Queen Victoria of Sweden, Tekniska museet, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). Image darkened and cropped. The credit must stay visible on the site.
- **Borders:** © ISTAT, CC BY, via [openpolis/geojson-italy](https://github.com/openpolis/geojson-italy).
- **Cities, peaks and coordinates of the places to eat:** © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, ODbL.

## To settle before publishing

- [ ] Get Sy-mik's agreement: the project has no licence file (only the mention "ISC" in `package.json`).
- [ ] Replace the address `sy-mik.github.io` in the three HTML pages and in `scripts/build-pages.ts`.
- [x] Connect Lilia's GitHub repository and save the work there.
- [ ] Finish the elements still in the old style.
