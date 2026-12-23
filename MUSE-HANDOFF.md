# Instructions for the Muse recipe agents

Keep publishing exactly as now: one page per recipe at `recipes/<slug>/index.html`, pushed to `main`. The site rebuilds itself from those pages. Do not edit anything outside `recipes/`, and never force-push.

Please also do these for every new recipe, and backfill the existing ones:
1. **Images.** Upload the clean step photos (no text on them) to the public image bucket as `<slug>/<filename>`, using the same filenames as in the page. JPEG or WebP, 900 px wide, under 150 KB each.
2. **Times.** Add `prepTime`, `cookTime` and `totalTime` to the recipe JSON-LD in ISO format (`PT25M`). Include marinating, chilling and rising in `totalTime`.
3. **Temperatures.** Any step that cooks meat, poultry or fish must give the internal temperature.
4. **Ingredients.** `classic-basil-pesto-pasta` and `irish-beef-stew` were published with no ingredient list, so the site skips them. Republish both.
5. **Social posts.** End each caption with "Full recipe: search <dish name> at the link in bio", and turn on the platform's AI-generated content label.
