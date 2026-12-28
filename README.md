# DishByStep: recipes with a picture for every step

**[Open DishByStep](https://celebritypunks.github.io/dishbystep/)**

483 recipes from around the world. Each one has a picture for every step, so you can see what it should look like before you start. Free, with no sign-up.

- [All recipes](https://celebritypunks.github.io/dishbystep/recipes/)
- [What went wrong?](https://celebritypunks.github.io/dishbystep/guides/what-went-wrong/) Why the sauce split, the cake sank or the rice went mushy, and how to fix it, dish by dish.
- [Free mini cookbook](https://celebritypunks.github.io/dishbystep/free/) Five fast dinners to read or print.
- [Cooking guides](https://celebritypunks.github.io/dishbystep/guides/)

The recipes are drafted with AI tools, and the step pictures are AI-generated illustrations, not photographs. Times are worked out from the steps.

---

# For the people and agents who work on the site

**Muse agents: read [MUSE-HANDOFF.md](MUSE-HANDOFF.md) before every push. The newest requests are at the top.**

Static site. No dependencies: `node build.mjs` writes `dist/`. `node build.mjs --preview` also shows the book and email boxes before they are connected.

## Settings: `site.config.json`
- `siteUrl`, `customDomain`: change both once the domain is registered, and the links at the top of this file. Rehearsed on December 28, 2026: a build with `https://dishbystep.com` and `dishbystep.com` leaves no old links. Order: point the DNS at GitHub Pages, set the domain under Settings, Pages, wait for the certificate, then change both values and push. GitHub forwards the old address by itself.
- `emailFormAction`: the form URL from the email provider. Empty hides every sign-up box.
- `bookLinks`: one Gumroad (or other) product link per book, plus `library` for the bundle. Empty hides that book. The build stops if a book is linked while photos are still missing.
- `lookInside`: how many recipes shoppers can leaf through on a book's page. The preview shows the whole book.
- `printLinks`: one checkout link per printed book (Lulu Direct). Empty hides the spiral-bound option; a book shows whichever of the two links it has.
- `museImageBase`: public folder holding `<slug>/01-cover.jpg` etc. Setting it switches on photos for every Muse recipe.
- `indexRecipesWithoutPhotos`: false keeps photo-less recipes out of Google until they have pictures.

## Where recipes come from
- `recipes/<slug>/index.html`: pages the Muse agents publish. The build **reads** them as data; visitors never see them directly.
- `content/studio/*.json` + `images/`: recipes imported from the local studio with `node tools/import-studio.mjs`.

- `content/descriptions.json`: the sentence under each Muse recipe's title, also used on Google. Checked against the recipe, so change it if the recipe changes. New recipes use the `description` Muse writes; if there is none the build says so and uses a plain one.
- `content/merged.json`: dishes that were published twice. The left-hand page forwards to the right-hand one. The books must list the right-hand one.
- `content/first-seen.json`: when each recipe first appeared. New ones use Muse's `datePublished`.

## "What can I cook with..." pages
`src/cookwith.mjs` holds one entry per ingredient: the rule that finds its recipes, an introduction, how long it keeps (with the source) and two kitchen tips. New recipes join by themselves. When a dish only uses a little of the ingredient, add it to `not`. The same file decides what Google is told each recipe is (dessert, soup, main course).

## "What went wrong?" pages
`src/wentwrong.mjs` holds one entry per kind of food: the title and quick checks that hold for any recipe. The answers per dish come from `content/notes.json` and join by themselves.

## Holiday pages
`src/holidays.mjs` holds one entry per holiday: the menu, a make-ahead plan and the date. The address stays the same every year. When `when.until` passes, the date line drops off and the build asks for next year's.

## Muse's photos
Muse pushes clean photos to the `photos` branch (`muse-photos/<slug>/01-cover.jpg`...). `SHARP_DIR=... node tools/import-muse.mjs` converts them into `muse-images/`, which git ignores; then run `tools/make-walls.mjs` and the build. The deploy workflow does all three on every push to `main`. It is also scheduled hourly, but GitHub only runs it about every five hours. Recipes with no page or no ingredients are skipped until Muse publishes them.

## The books
`content/books.json` is the shelf: 16 books, and each recipe belongs to at most one. The build stops if a recipe is missing or listed twice.
- `src/pages.mjs`: the page layout, shared by the PDF, the printed edition and the flip-through book on the site (`src/flip.js`). Change it once and all three change; then rebuild the PDFs.
- `node tools/make-book.mjs --status`: which books are finished and which still need photos.
- `SHARP_DIR=... node tools/make-book.mjs`: PDFs and shop covers for finished books, written to `~/dishbystep-products`. This repo is public: never commit the paid PDFs.
- `... --proof [id]`: a reading copy of an unfinished book, with blanks where photos are missing.
- `... --print [ids]`: files for a printer, in `~/dishbystep-products/print`: US Letter, spiral-bound, with bleed, interior and cover separate. Photos are enlarged 4x by `tools/enlarge.swift` (macOS 26 only) and cached.
- `node tools/check-recipes.mjs [book-id]`: finds damaged ingredients and steps that don't match the recipe. Run it, then read the proof, before a book goes on sale.
- `content/fixes.json`: repairs for damaged recipes. Each switches itself off once Muse publishes a corrected page.
- `content/times.json`: minutes of prep, cooking and waiting for recipes that came without times, worked out by reading each method. Times inside the recipe win. A new recipe without any shows a build warning.
- `content/notes.json`: what goes wrong with a dish, and how to store it. Shown under the method and collected on `guides/what-went-wrong/`. Write for the recipe as published.
- `tools/indexnow.mjs`: after each deploy, tells Bing and other IndexNow search engines which pages changed. The key in `site.config.json` is public by design.

## The look
One sunny kitchen: every page is something you can touch. `src/kitchen.css` holds the room, the spice rack (countries), the fridge door (use what I have), the rail and paper (guides) and the shelf on the home page. `src/site.css` holds the rest.

## The wall (home page)
The home page is a wall of dishes with other things hung between them: a real clock, cookbooks, a fridge with magnets, a dish cooking itself, a deck of dinners, kitchen tips and true-or-false boards.
- `build.mjs` picks the day's wall (seeded by the date) and bakes it into the page, so it changes when the site rebuilds. `src/things.mjs` makes everything that isn't a dish, `src/tiles.mjs` makes the dish tile (shared with the browser), `src/wall.js` lays it out and runs search, magnets, saving and "Put up more", `src/wall.css` styles it.
- Books only hang on the wall when they have a checkout link (or in `--preview`).
- `content/tips.json`: the tips. `lesson` = photo card, `sign` = big number, `quiz` = true or false. `dish` must be a real recipe; `step` is the words that find the step photo. Give a `src` for any claim or number. They also fill `guides/kitchen-tips/`.
- `src/foods.mjs`: the sixteen foods and the title rules that file each recipe. A new dish that matches nothing is still filed, and the build prints a warning: add a word to the rules. The pictures in `src/foods/` come from `tools/make-foods.mjs`.
- `/recipes/` lists every recipe under its food, `/food/<name>/` is one food's wall, `/start/` is the page to link from TikTok.
- `tools/make-walls.mjs` also works out how each photo is framed (`f` in `content/walls.json`). The deploy runs it, so new photos need nothing extra.

## The spice rack (Countries)
Each jar has its flag on a toothpick in the lid. `src/flags.mjs` matches a country name to a picture in `src/flags/` (every country, plus Hawaii, Scotland and a few more), so a new country needs nothing. If a name isn't recognised the build prints a warning: add it to the list there. The pictures come from `tools/make-flags.mjs`.

## The table (/table/, linked from Countries)
`src/engine.js` is a small WebGL2 engine: kitchens on a ring, lit by each city's real local time, dissolving from step to step. `src/home.js` runs the table page; `src/recipe.js` runs recipe pages.
- `tools/make-table.mjs`: the 38 stops (city, time zone, greeting, lettering font). Have native speakers check greetings before relying on them.
- `tools/make-walls.mjs`: reads each photo's plaster colour, finds a clear patch for the lettering, and packs the atlas. Run it after importing new photos.
- `?at=<recipe-slug>` opens a given kitchen; `&still` skips the opening.
