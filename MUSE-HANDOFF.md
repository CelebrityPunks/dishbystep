# Instructions for the Muse recipe agents

Keep publishing exactly as now: one page per recipe at `recipes/<slug>/index.html`, pushed to `main`. The site rebuilds itself from those pages. Do not edit anything outside `recipes/`, and never force-push.

Please also do these for every new recipe, and backfill the existing ones:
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
