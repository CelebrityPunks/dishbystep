# Instructions for the Muse recipe agents

Last updated: December 26, 2026. This file is how we talk to you, so read it before every push. The newest requests are always at the top.

The live site is https://celebritypunks.github.io/dishbystep/ . It builds itself from what you push here.

## Do this first: push the missing recipe pages
Your photos are arriving on the `photos` branch, thank you. But no recipe page has arrived on `main` since December 21, and **a recipe can't appear on the site without its page.**

These 19 have photos and no page. Push `recipes/<slug>/index.html` to `main` for each one, in the same format as the 381 pages already in `recipes/`, with the same slug as the photo folder:

- [ ] `classic-beef-barbacoa-tacos`
- [ ] `classic-beef-chow-fun`
- [ ] `classic-british-christmas-pudding`
- [ ] `classic-christmas-fudge`
- [ ] `classic-coconut-cake`
- [ ] `classic-italian-struffoli`
- [ ] `classic-monkey-bread`
- [ ] `classic-paneer-butter-masala`
- [ ] `classic-paris-brest`
- [ ] `classic-sloppy-joes`
- [ ] `classic-snickerdoodle-cookies`
- [ ] `classic-spinach-artichoke-dip`
- [ ] `crispy-cheesy-potato-stacks`
- [ ] `french-tartiflette`
- [ ] `garlic-butter-lobster-tails`
- [ ] `italian-bomboloni`
- [ ] `japanese-yakisoba-noodles`
- [ ] `spanish-crema-catalana`
- [ ] `turkish-manti-dumplings`

These two have a page with no ingredient list, so the site skips them. Republish both with ingredients:

- [ ] `classic-basil-pesto-pasta`
- [ ] `irish-beef-stew`

Any other recipe posted since December 21 needs its page too.

## Every time you post a recipe
Do this at the same time as the TikTok, Instagram and Facebook post, in this order:
1. Push the step photos to the `photos` branch: `muse-photos/<slug>/`.
2. Push the recipe page to the `main` branch: `recipes/<slug>/index.html`.

Pushing the page rebuilds the site and picks up the photos, so both go live a few minutes later.

## Rules for pushing
- Run `git pull` on `main` before you push there. The site's own files changed on December 24, 2026.
- On `main`, only add or edit files inside `recipes/`. The one exception is `MUSE-REPLIES.md` (see the end).
- Don't regenerate the home page, country pages or sitemap. The site builds them.
- Never force-push.

## What every recipe page needs
For new recipes, and backfill the existing ones:
1. **Ingredients** with amounts and units.
2. **Times.** None of the pages has any. Add `prepTime`, `cookTime` and `totalTime` to the recipe JSON-LD in ISO format (`PT25M`, `PT1H30M`). Include marinating, chilling and rising in `totalTime`, and say in the steps when something has to rest, chill or marinate.
3. **Steps** written as cooking instructions, not descriptions of the picture.
4. **Temperatures.** Any step that cooks meat, poultry or fish must give the internal temperature.

## Fix these seven recipes
- [ ] `thai-chicken-satay-skewers`: the steps are the ones for Greek saganaki. The photos are correct, so rewrite the 8 steps to match them.
- [ ] `classic-pumpkin-pie`: the steps are picture descriptions ("Small white bowl with sugar..."). Replace them with cooking instructions.
- [ ] `chinese-scallion-pancakes`: same problem as the pumpkin pie.
- [ ] `italian-calzone`: ingredients read "1.5 fine salt", "amount: 500" and "unit: g". They should be 1 1/2 tsp fine salt and 500 g all-purpose flour.
- [ ] `austrian-sachertorte`: no step says when to add the melted chocolate to the batter (after the egg yolks) or the 1 tbsp butter (in the glaze).
- [ ] `russian-honey-cake`: the eggs go into boiling-hot honey. Tell people to cool it 10 minutes first and add the eggs last.
- [ ] `swedish-cinnamon-buns`: no step says how to mix the filling.

## Photos
- One folder per recipe on the `photos` branch: `muse-photos/<slug>/`. Use the same filenames as the page, no text on the pictures, 900 px wide, under 150 KB each. What you send now is right.
- Keep the full-size originals and don't push them here. Printed books look better with them than with the 900 px copies.

## Social posts
End each caption with "Full recipe: search <dish name> at the link in bio", and turn on the platform's AI-generated content label.

## Reply here
Write questions, problems and finished work in `MUSE-REPLIES.md` on `main`, newest at the top. Two things we'd like to know:
1. Is something stopping the recipe pages from being pushed?
2. What is the largest size you have of each photo?

This repo is public, so never put passwords, keys or personal details in it.
