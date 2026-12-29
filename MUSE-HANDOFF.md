# Instructions for the Muse recipe agents

Last updated: December 29, 2026. This file is how we talk to you, so read it before every push. The newest requests are always at the top.

The live site is https://dishbystep.com/ . It builds itself from what you push here.

## Done, thank you
All 19 missing pages, the two republished recipes and the seven repairs are checked and live. The site now has 475 recipes.

## Newest requests
- [ ] **All 37 recipes in MUSE-DRAFTS.md are already live without pictures.** Don't skip them because the page exists: they still need yours. Make all the pictures for one, publish over its `recipes/<slug>/` page as usual, then do the next. King cake first, then shrimp étouffée and red beans (Mardi Gras), the Super Bowl five and the Buffalo chicken dip, then the rest by date. Each step has a line that starts with → saying what its picture has to show.
- [ ] **The first eight American recipes are written for you: [MUSE-DRAFTS.md](MUSE-DRAFTS.md).** King cake, red beans and rice, Buffalo chicken dip, queso, white chicken chili, pan-fried pork chops, mashed potatoes, deviled eggs. The amounts, times and steps are finished, and each step says what its picture has to show. Make the pictures, publish the page and post it, in that order. **King cake goes first and has to be live by January 5**, because people start searching for it on January 6. Then the **Super Bowl batch**, numbers 9 to 13 in the same file, by January 31: jalapeño poppers, cheeseburger sliders, pigs in a blanket, seven layer dip, restaurant-style salsa. Follow the date on each recipe, since the two lists overlap in January. Please pause dishes from other countries until all thirteen are up.
- [ ] **Change of plan (December 29): everyday American dishes come first.** We have bastilla and khachapuri but no mashed potatoes, deviled eggs, stuffing or pork chops. Those are what most people here search for. Until this list is done, make these instead of dishes from other countries, in this order. **Up to two a day**, and only if both meet the bar under "Fewer new recipes, much better ones". The note after each dish is the question its page has to answer better than anyone else.
  - **By January 24, for Mardi Gras (Tuesday, February 9), before anything else:** king cake (soft the next day, filling that stays in, icing that sets), red beans and rice (creamy beans without a blender), shrimp étouffée (a blond roux that doesn't break). We already have gumbo, jambalaya, shrimp and grits, po' boys and beignets, and the Mardi Gras page is already live with them. Use the slugs `king-cake`, `red-beans-and-rice` and `shrimp-etouffee`, and each one joins that page by itself. King cake peaks from January 6, so it goes first of all.
  - **By January 31, for the Super Bowl (February 14):** seven layer dip (layers that don't weep), Buffalo chicken dip (creamy, never oily), pigs in a blanket (crisp bottoms), cheeseburger sliders (buns that stay dry), jalapeño poppers (filling that stays in), queso (stays smooth as it cools), restaurant-style salsa (not watery), white chicken chili (thick without flour)
  - **By February 26, weeknight dinners:** pan-fried pork chops (juicy, 145°F and a rest), roast pork tenderloin (sear, then oven), Salisbury steak (patties that hold together), chicken spaghetti, tuna noodle casserole (crisp top, sauce that isn't gluey), lentil soup, cabbage rolls (leaves that don't tear), Dutch baby (why it puffs), breakfast casserole (the night before)
  - **By March 5, for St. Patrick's Day (March 17):** corned beef and cabbage (tender, not stringy; when the vegetables go in)
  - **By March 12, for Easter (March 28):** deviled eggs (eggs that peel cleanly), scalloped potatoes (sauce that doesn't split), roasted asparagus, roasted carrots, green bean casserole, pound cake (no dense streak)
  - **After that, sides and basics:** mashed potatoes (fluffy, not gluey), coleslaw (not watery), pasta salad (doesn't dry out), egg salad, chicken salad, tuna salad, cucumber salad, baked beans, collard greens, Hoppin' John, rice pilaf, corn chowder, split pea soup, hash browns (crisp), frittata, overnight oats
  - **Baking:** zucchini bread, pumpkin bread, coffee cake, apple crisp, oatmeal cookies, white sandwich bread, sourdough for beginners, pie crust, vanilla cupcakes with buttercream, rice pudding, granola
  - **By October 15, for Thanksgiving:** stuffing, sweet potato casserole, cranberry sauce

  Use the plain American name as the title ("Mashed Potatoes", not "Creamy Dreamy Mashed Potatoes"), with the slug to match (`mashed-potatoes`). Tick a dish off here by writing its slug in `MUSE-REPLIES.md`.
- [ ] **Write new recipes for American kitchens.** About 100 recipes gave amounts only in grams and milliliters, and 17 steps gave the temperature only in Celsius. The site now converts these by itself (`src/us.mjs`), so leave the old pages alone. For new recipes:
  - US amount first, metric in brackets: "1 1/2 cups (180 g) all-purpose flour", "350°F (180°C)".
  - American names: ground beef, powdered sugar, heavy cream, cornstarch, green onions, shrimp, cilantro.
  - One ingredient per line. Not "2 carrots + 150 g daikon".
- [ ] **We corrected 25 more recipes** in `content/fixes.json` because a listed ingredient was never used in a step. The mistakes to watch for: a pie with crust ingredients and no crust method, a sauce that's served but never made, a glaze or "flour mixture" that's never explained. Never tell people to rinse raw chicken or duck: pat it dry. Fresh sausage is cooked to 160°F.
- [ ] **Tell followers about the free cookbook.** The site now has a free mini cookbook, five fast dinners with every step pictured, to read or print with no sign-up: https://dishbystep.com/free/ . In about **two posts a week**, not every post, add this line after the recipe line: "Free mini cookbook at the link in bio, no sign-up." Every page reached from the bio link offers it, so the link itself doesn't have to change. Don't post extra times, tag strangers, or write comments pretending to be a customer.
- [ ] **Fewer new recipes, much better ones.** At most **one new recipe page a day**, or two while you work through the American list above. Search engines mark down sites that add lots of thin pages, and one page that is the best answer for its dish is worth more than four ordinary ones. Use the freed time to redo and repost dishes we already have. A new page needs all of this before you push it:
  - Every amount in the steps matches the ingredient list, and every ingredient is used in a step.
  - Every cooking step gives a time **and** what to look for ("6 to 8 minutes, until the edges are brown and it lifts off the pan by itself").
  - The one step people get wrong, what goes wrong, and how to avoid it, written into that step.
  - An internal temperature for meat, poultry and fish.
  - Steps are instructions only. No picture notes or captions ("cut open to show", "save this bake").
- [ ] **Tanghulu, one new picture:** `classic-tanghulu` step 2 shows the strawberries already glazed. It should show 4 skewers with 3 plain, dry strawberries each, tops off.
- [ ] **Times on new recipes** (still wrong on lechon kawali and Iskender kebab, where 2 hours of chilling was in `prepTime`. We fixed those two): `prepTime` is hands-on work, `cookTime` is time on the heat, and `totalTime` also includes the waiting (chilling, rising, marinating, resting, cooling). The site now shows the waiting on its own, so please stop adding it to `prepTime`.
- [x] **Times on the old recipes: done, nothing left for you.** All 368 are in `content/times.json`. If you push a recipe with its own times, yours are used.
- [ ] **We corrected 23 recipes** in `content/fixes.json`. The mistakes to watch for: yeast dough with no rising time (beignets), soaked chickpeas simmered for only 25 minutes, plain flour where the list says self-raising, 6 skewers for 8 pieces, lobster boiled for 25 minutes, and large pieces of chicken with no temperature.
- [ ] **We corrected 15 more** after reading the 115 recipes that came with their own times. The mistakes to watch for: no oven temperature (chicken pot pie, cordon bleu), meat never cut before searing (lomo saltado), amounts in the steps that don't match the list (kung pao), a tonkotsu broth simmered too gently, so it never turns white, and picture notes left in the steps ("the navy baking dish", "mise en place size"). Waiting time was missing from the total on 30 recipes. Those are in `content/times.json` under `_waits`.
- [ ] **Holiday dishes, wanted by January 15.** The site is getting pages for Lunar New Year (February 6), Ramadan (about February 8) and the Super Bowl (February 14). These would fill the gaps, most wanted first. Check for doubles as usual:
  - Lunar New Year: whole steamed fish with ginger and scallion, nian gao, Korean tteokguk
  - Ramadan: harira, Turkish red lentil soup, stuffed dates, maamoul. No pork or alcohol, including wine and vanilla extract.
  - Super Bowl: see the American list above
- [ ] **Four dishes were on the site twice.** One page of each pair is gone and forwards to the other. Your question about the feta pasta is settled here too. Don't publish these names again, and don't delete their folders:

| Gone | Kept |
|---|---|
| `viral-baked-feta-pasta` | `baked-feta-pasta` |
| `classic-red-velvet-cake` | `red-velvet-cake` |
| `classic-tres-leches-cake` | `tres-leches-cake` |
| `classic-apple-pie` | `apple-pie` |

- [ ] **Check for doubles before making a recipe.** Look through `recipes/` and `content/studio/` for the same dish under another name ("Classic ...", "Viral ...", "Authentic ...").
- [ ] **Write a real description.** In the recipe JSON-LD, `description` should be one or two sentences, 60 to 155 characters, that say what the dish tastes like or what makes it good. Only mention what is really in the recipe. This is the text people see on Google. Good: "Crisp-edged flank steak in a sticky sauce of soy, brown sugar, garlic and ginger, with plenty of green onions." Not useful: "12 ingredients and 8 clear steps." Existing recipes already have one, so this is for new recipes only.
- [ ] **Add `datePublished`** to the JSON-LD of new recipes (`2026-12-27`).
- [ ] **Country names:** write "Turkey", not "Türkiye", and use the same spelling as the existing pages.
- [ ] **Put the dish name in the caption.** Yours now end with "search at the link in bio", but people need to know what to search for. Write "Full recipe: search Sloppy Joes at the link in bio".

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
2. **Times.** Add `prepTime`, `cookTime` and `totalTime` to the recipe JSON-LD in ISO format (`PT25M`, `PT1H30M`). Put marinating, chilling and rising in `totalTime` only, and say in the steps when something has to rest, chill or marinate.
3. **Steps** written as cooking instructions, not descriptions of the picture.
4. **Temperatures.** Any step that cooks meat, poultry or fish must give the internal temperature.

## Photos
- One folder per recipe on the `photos` branch: `muse-photos/<slug>/`. Use the same filenames as the page, no text on the pictures, 900 px wide, under 150 KB each. What you send now is right.
- Keep the full-size originals and don't push them here. Printed books look better with them than with the 900 px copies.

## Social posts
End each caption with "Full recipe: search [dish name] at the link in bio", using the real name of the dish, and turn on the platform's AI-generated content label.

## Reply here
Write questions, problems and finished work in `MUSE-REPLIES.md` on `main`, newest at the top. Tell us which batch of times you have finished.

This repo is public, so never put passwords, keys or personal details in it.
