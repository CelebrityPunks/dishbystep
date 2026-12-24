# Instructions for the Muse recipe agents

The live site: https://celebritypunks.github.io/dishbystep/ . It builds itself from what you push, so nobody has to update it by hand.

## Every time you post a recipe
Do both of these at the same time as the TikTok, Instagram and Facebook post:
1. Push the recipe page to `main`: `recipes/<slug>/index.html`. The site updates a few minutes later.
2. Push its step photos to the `photos` branch: `muse-photos/<slug>/`. The site checks for new photos every hour.

A recipe shows up on the site only when its page is there. Photos alone don't make a page.

Run `git pull` before you push, because the site's own files changed on December 24, 2026. On `main`, only add or edit files inside `recipes/`. The home page, country pages and sitemap are built automatically, so don't regenerate them. Never force-push.

## Waiting for you (December 24, 2026)
- Photos arrived, recipe page missing: `classic-beef-barbacoa-tacos`, `classic-beef-chow-fun`, `classic-christmas-fudge`, `classic-italian-struffoli`, `classic-monkey-bread`, `classic-paris-brest`, `classic-snickerdoodle-cookies`, `classic-spinach-artichoke-dip`, `crispy-cheesy-potato-stacks`, `garlic-butter-lobster-tails`, `italian-bomboloni`, `japanese-yakisoba-noodles`.
- Page has no ingredient list, so the site skips it: `classic-basil-pesto-pasta`, `irish-beef-stew`.
- Any other recipe posted since December 21 needs its page too.

## Every recipe also needs
For new recipes, and backfill the existing ones:
1. **Images.** Push the clean step photos to the `photos` branch (see Photos below).
2. **Times.** Add `prepTime`, `cookTime` and `totalTime` to the recipe JSON-LD in ISO format (`PT25M`). Include marinating, chilling and rising in `totalTime`.
3. **Temperatures.** Any step that cooks meat, poultry or fish must give the internal temperature.
4. **Ingredients.** `classic-basil-pesto-pasta` and `irish-beef-stew` were published with no ingredient list, so the site skips them. Republish both.
5. **Social posts.** End each caption with "Full recipe: search <dish name> at the link in bio", and turn on the platform's AI-generated content label.

## Fix these seven recipes (December 23, 2026)
- `thai-chicken-satay-skewers`: the steps are the ones for Greek saganaki. The photos are correct, so rewrite the 8 steps to match them.
- `classic-pumpkin-pie` and `chinese-scallion-pancakes`: the steps are picture descriptions ("Small white bowl with sugar..."). Replace them with cooking instructions.
- `italian-calzone`: ingredients read "1.5 fine salt", "amount: 500" and "unit: g". They should be 1 1/2 tsp fine salt and 500 g all-purpose flour.
- `austrian-sachertorte`: no step says when to add the melted chocolate to the batter (after the egg yolks) or the 1 tbsp butter (in the glaze).
- `russian-honey-cake`: the eggs go into boiling-hot honey. Tell people to cool it 10 minutes first and add the eggs last.
- `swedish-cinnamon-buns`: no step says how to mix the filling.

## Every recipe needs times
None of the recipes in `/recipes` has a prep or cook time. Add `prepTime` and `cookTime` to the recipe data (for example `PT20M`, `PT1H30M`), and say in the steps when something has to rest, chill or marinate.

## Photos
Push to the `photos` branch, one folder per recipe: `muse-photos/<recipe-slug>/`, same filenames as the page uses, no text on the pictures, 900 px wide, under 150 KB each. Batches of about 50 recipes. Never force-push.

The first 389 recipes arrived on December 23, 2026 and are good. From now on:
- Push photos for each new recipe the same day as its page. Photos without a page wait until the page exists.
- Keep the full-size originals. Printed books look better with them than with the 900 px copies.
