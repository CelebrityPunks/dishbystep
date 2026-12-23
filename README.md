# DishByStep

Static recipe site. No dependencies: `node build.mjs` writes `dist/`. `node build.mjs --preview` also shows the book and email boxes before they are connected.

## Settings: `site.config.json`
- `siteUrl`, `customDomain`: change both once the domain is registered.
- `emailFormAction`: the form URL from the email provider. Empty hides every sign-up box.
- `book.checkoutUrl`: Gumroad (or other) product link. Empty hides the book.
- `museImageBase`: public folder holding `<slug>/01-cover.jpg` etc. Setting it switches on photos for every Muse recipe.
- `indexRecipesWithoutPhotos`: false keeps photo-less recipes out of Google until they have pictures.

## Where recipes come from
- `recipes/<slug>/index.html`: pages the Muse agents publish. The build **reads** them as data; visitors never see them directly.
- `content/studio/*.json` + `images/`: recipes imported from the local studio with `node tools/import-studio.mjs`.

## The book
`node tools/make-book.mjs` writes the PDFs to `~/dishbystep-products`. This repo is public: never commit the paid PDF.

## The table (home page)
`src/engine.js` is a small WebGL2 engine: kitchens on a ring, lit by each city's real local time, dissolving from step to step. `src/home.js` runs the home page; `src/recipe.js` runs recipe pages.
- `tools/make-table.mjs`: the 38 stops (city, time zone, greeting, lettering font). Have native speakers check greetings before relying on them.
- `tools/make-walls.mjs`: reads each photo's plaster colour, finds a clear patch for the lettering, and packs the atlas. Run it after importing new photos.
- `?at=<recipe-slug>` opens a given kitchen; `&still` skips the opening.
