# DishByStep

Static recipe site. No dependencies: `node build.mjs` writes `dist/`. `node build.mjs --preview` also shows the book and email boxes before they are connected.

## Settings: `site.config.json`
- `siteUrl`, `customDomain`: change both once the domain is registered.
- `emailFormAction`: the form URL from the email provider. Empty hides every sign-up box.
- `bookLinks`: one Gumroad (or other) product link per book, plus `library` for the bundle. Empty hides that book. The build stops if a book is linked while photos are still missing.
- `lookInside`: how many recipes shoppers can leaf through on a book's page. The preview shows the whole book.
- `printLinks`: one checkout link per printed book (Lulu Direct). Empty hides the spiral-bound option; a book shows whichever of the two links it has.
- `museImageBase`: public folder holding `<slug>/01-cover.jpg` etc. Setting it switches on photos for every Muse recipe.
- `indexRecipesWithoutPhotos`: false keeps photo-less recipes out of Google until they have pictures.

## Where recipes come from
- `recipes/<slug>/index.html`: pages the Muse agents publish. The build **reads** them as data; visitors never see them directly.
- `content/studio/*.json` + `images/`: recipes imported from the local studio with `node tools/import-studio.mjs`.

## Muse's photos
Muse pushes clean photos to the `photos` branch (`muse-photos/<slug>/01-cover.jpg`...). `SHARP_DIR=... node tools/import-muse.mjs` converts them into `muse-images/`, which git ignores; then run `tools/make-walls.mjs` and the build. The deploy workflow does all three, and re-runs every 6 hours. Recipes with no page or no ingredients are skipped until Muse publishes them.

## The books
`content/books.json` is the shelf: 16 books, and each recipe belongs to at most one. The build stops if a recipe is missing or listed twice.
- `src/pages.mjs`: the page layout, shared by the PDF, the printed edition and the flip-through book on the site (`src/flip.js`). Change it once and all three change; then rebuild the PDFs.
- `node tools/make-book.mjs --status`: which books are finished and which still need photos.
- `SHARP_DIR=... node tools/make-book.mjs`: PDFs and shop covers for finished books, written to `~/dishbystep-products`. This repo is public: never commit the paid PDFs.
- `... --proof [id]`: a reading copy of an unfinished book, with blanks where photos are missing.
- `... --print [ids]`: files for a printer, in `~/dishbystep-products/print`: US Letter, spiral-bound, with bleed, interior and cover separate. Photos are enlarged 4x by `tools/enlarge.swift` (macOS 26 only) and cached.
- `node tools/check-recipes.mjs [book-id]`: finds damaged ingredients and steps that don't match the recipe. Run it, then read the proof, before a book goes on sale.
- `content/fixes.json`: repairs for damaged recipes. Each switches itself off once Muse publishes a corrected page.

## The look
One sunny kitchen: every page is something you can touch. `src/kitchen.css` holds the room, the spice rack (countries), the fridge door (use what I have), the rail and paper (guides) and the shelf on the home page. `src/site.css` holds the rest.

## The table (home page)
`src/engine.js` is a small WebGL2 engine: kitchens on a ring, lit by each city's real local time, dissolving from step to step. `src/home.js` runs the home page; `src/recipe.js` runs recipe pages.
- `tools/make-table.mjs`: the 38 stops (city, time zone, greeting, lettering font). Have native speakers check greetings before relying on them.
- `tools/make-walls.mjs`: reads each photo's plaster colour, finds a clear patch for the lettering, and packs the atlas. Run it after importing new photos.
- `?at=<recipe-slug>` opens a given kitchen; `&still` skips the opening.
