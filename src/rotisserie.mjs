// What to make with a cooked chicken: [recipe, cups of chicken, what to skip, when it goes in]. Written against each recipe's own steps. LOOK is the phrase that has to stay in the recipe, so a rewrite can't leave the advice wrong.
export const BIRD=[
 ['Nothing to change',[
  ['chicken-enchiladas','3 cups','The recipe already starts with cooked chicken. One small bird is exactly enough.','shredded cooked chicken'],
  ['classic-chicken-tortilla-soup','2 cups','The recipe already starts with cooked chicken. Shred it and stir it in with the beans.','shredded cooked chicken']]],
 ['Skip the step where you cook the chicken',[
  ['chicken-pot-pie','3 cups','Don’t brown any chicken. Cook the vegetables in the butter, and stir the diced meat in with the peas.','Return the chicken with 1 cup peas'],
  ['classic-chicken-noodle-soup','2 to 3 cups','Skip the 15 minute simmer. Boil the noodles in the stock and add the shredded meat for the last minute.','Put the chicken back to warm through'],
  ['classic-chicken-and-dumplings','3 cups','Skip the browning and the 20 minute simmer. Simmer the thickened broth for 5 minutes instead, then stir in the meat with the cream and peas.','stir it back in with 1/2 cup cream'],
  ['mexican-chicken-tinga-tacos','3 cups','Make half the sauce, for 6 tacos. Simmer it for 10 minutes without the chicken, then stir in the shredded meat until hot.','Shred the chicken with two forks'],
  ['mexican-chicken-quesadilla','2 to 3 cups','Skip cooking the chicken. Stir the chopped meat and the spices into the soft vegetables for the last minute.','chop it small'],
  ['classic-chicken-alfredo','2 cups','Make the sauce in a clean pan, and warm the sliced meat in it before the pasta goes in.','Toss in the drained pasta'],
  ['creamy-cajun-chicken-pasta','3 cups','Put half the Cajun seasoning in with the onion. Stir the meat into the finished sauce until hot.','Stir in the garlic and 1 tbsp tomato paste'],
  ['classic-chicken-fried-rice','1 to 1 1/2 cups','Skip the marinade and the searing. Dice the meat and add it with the eggs at the end, until steaming.','Return the chicken and eggs']]],
 ['Put it on top',[
  ['classic-cobb-salad','2 to 3 cups','Skip cooking the chicken. Cut the breast into cubes and use it cold.','Lay the chicken, bacon, eggs'],
  ['classic-caesar-salad','2 cups','There’s no chicken in ours, so slice the breast over the finished salad.','Toss the romaine with the dressing'],
  ['classic-loaded-nachos','2 cups','Leave out the beef. Warm the shredded meat with the taco seasoning and water, and layer it the same way.','Stir in 2 tbsp taco seasoning']]]];
export function birdSets(get,warn){ return BIRD.map(([h,l])=>[h,l.map(([s,c,x,look])=>{ const r=get(s); if(!r||![...r.ingredients,...r.steps.map(y=>y.text)].some(t=>t.includes(look))) return void warn.push(`rotisserie chicken: ${s} ${r?`no longer says "${look}", so it was left out`:'is missing'}`); return {r,c,x} }).filter(Boolean)]).filter(x=>x[1].length); }
