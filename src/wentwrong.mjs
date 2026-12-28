// The sixteen "what went wrong?" pages, one per kind of food in foods.mjs (`k` must match its name).
// `checks` are rules that hold for any recipe of that kind: [what you see, why, what to do]. The answers per dish come from content/notes.json.
export const WRONG=[
{k:'Bread & pizza',slug:'bread',n:'bread and pizza',h:'Why didn’t my bread rise? And other bread problems',p:'Most bread trouble is about time and warmth, not the recipe. Watch the dough and not the clock.',checks:[
 ['It didn’t rise','The yeast was old, or the liquid was too hot. Yeast dies at about 140°F.','Stir the yeast into warm water with a pinch of sugar. No foam after 10 minutes means you need new yeast.'],
 ['It’s dense','It didn’t rise long enough, or there was too much flour.','Press the dough with a finger. It’s ready when the dent fills back slowly. Weigh the flour if you can.'],
 ['It’s gummy inside','It was cut too soon or underbaked.','Bake plain loaves to about 200°F in the middle, and let them cool before slicing.'],
 ['The bottom is pale or soft','The tray was cold.','Heat the tray or a stone with the oven, and use a low rack.']]},
{k:'Breakfast & eggs',slug:'eggs-and-pancakes',n:'eggs and pancakes',h:'Why are my pancakes flat? And other breakfast problems',p:'Eggs cook fast and keep cooking on the plate. Lower heat fixes more breakfasts than anything else.',checks:[
 ['Pancakes are flat','The baking powder was old, or the batter was stirred too much.','Stir until the flour just disappears and leave the lumps. Test the powder in hot water. It should fizz.'],
 ['Pancakes are burnt outside and raw inside','The pan was too hot.','Use medium-low heat, and flip when the bubbles stay open.'],
 ['Scrambled eggs are watery','They cooked too long or too hot, and squeezed out their water.','Take them off while they still look a little wet.'],
 ['Egg sauce split','It got too hot, or the butter went in too fast.','Whisk a spoonful of warm water into it, or start with a fresh yolk and whisk the sauce in slowly.']]},
{k:'Cakes',slug:'cakes',n:'cakes',h:'Why did my cake sink? And other cake problems',p:'A cake tells you what happened by its shape. Look at the top and the middle first.',checks:[
 ['It sank in the middle','It was underbaked, the oven door was opened early, or there was too much baking powder.','Don’t open the door for the first two thirds of the time, and test the middle with a skewer.'],
 ['It has a dome and a crack','The oven is hotter than it says.','Check it with an oven thermometer, and bake 25°F lower for a little longer.'],
 ['It’s dense or rubbery','The butter and eggs were cold, or the flour was beaten too long.','Use everything at room temperature, and stop mixing when you can’t see flour.'],
 ['It’s dry','It baked too long, or there was too much flour.','Spoon flour into the cup and level it, and start testing 5 minutes early.'],
 ['It stuck to the tin','It wasn’t lined, or it cooled too long.','Line the base with parchment, and turn the cake out after 10 to 15 minutes.'],
 ['The cheesecake cracked','Too much air, too much heat, or fast cooling.','Mix on low once the eggs go in, take it out while the middle wobbles, and cool it slowly.']]},
{k:'Cookies & sweets',slug:'cookies-and-candy',n:'cookies and candy',h:'Why did my cookies spread? And other cookie problems',p:'With cookies it’s nearly always the butter. With candy it’s nearly always the temperature.',checks:[
 ['Cookies spread flat','The butter was too warm, or there was too little flour.','Chill the dough for 30 minutes, and let the tray cool between batches.'],
 ['Cookies didn’t spread','Too much flour, or very cold dough.','Press the balls down a little before baking.'],
 ['Cookies are hard','They stayed in too long.','Take them out when the edges are set and the middle looks underdone. They firm up on the tray.'],
 ['Caramel or fudge is grainy','Sugar crystals got stirred back in.','Brush the sides of the pan with a wet brush, and don’t stir once it boils.'],
 ['Chocolate went thick and dull','A drop of water got in, or it got too hot.','Stir in a spoonful of warm cream to use it as a sauce. For coating, start again with dry bowls.']]},
{k:'Curries & stews',slug:'curries-and-stews',n:'curries and stews',h:'Why is my stew meat tough? And other stew problems',p:'Stews are forgiving. Most problems are solved by more time or a pinch of something at the end.',checks:[
 ['The meat is tough','It isn’t done yet. Stewing cuts go tough before they go soft.','Keep it at a gentle simmer and test again every 20 minutes.'],
 ['The meat is dry and stringy','It was a lean cut, or it boiled hard.','Use shoulder, chuck or thighs, and keep the surface barely moving.'],
 ['The sauce is thin','There’s too much water left in it.','Take the lid off and simmer, or mash some of the vegetables into it.'],
 ['It tastes flat','It needs salt or something sour.','Add salt first. Then try a squeeze of lemon or a few drops of vinegar.'],
 ['The cream or yogurt split','It boiled.','Add dairy at the end over low heat, and use the full-fat kind.'],
 ['It’s too salty','It cooked down after you salted it.','Add unsalted stock, tomato, cream or more vegetables. A potato doesn’t pull salt out.']]},
{k:'Dumplings & parcels',slug:'dumplings',n:'dumplings and parcels',h:'Why did my dumplings burst? And other problems',p:'If a parcel opens, look for water or air. They cause nearly every burst.',checks:[
 ['They burst open','They were too full, or there was air inside.','Use less filling, press outwards from the middle, wet the edge, and pinch it firmly.'],
 ['They stick to the pan','The pan wasn’t hot, or they were moved too early.','Heat the oil first, and wait until the bottoms let go.'],
 ['The filling is watery','The vegetables held water.','Salt cabbage or spinach, wait 10 minutes and squeeze it hard.'],
 ['The wrappers dried out','They were left open to the air.','Keep them under a damp towel.'],
 ['You’re not sure the middle is done','Color and floating aren’t proof.','Cut one open. Ground pork or beef needs 160°F, and chicken needs 165°F.']]},
{k:'Fried & crispy',slug:'fried-food',n:'fried food',h:'Why isn’t my fried food crispy? And other frying problems',p:'Crispy means dry. Dry food, hot oil and room for steam to get out will fix most of it.',checks:[
 ['It’s greasy','The oil was too cool or the pan was crowded.','Fry at 350°F in small batches, and let the oil heat up again in between.'],
 ['It’s dark outside and raw inside','The oil was too hot or the pieces were too thick.','Lower the heat, cut smaller pieces, and finish thick ones in a 350°F oven.'],
 ['The coating fell off','The food was wet, or it was moved too soon.','Pat it dry, press the coating on, and rest it for 10 minutes before frying.'],
 ['It went soft on the plate','It steamed on paper towels or under foil.','Drain it on a wire rack and leave it open.'],
 ['The oil foams or smokes','It’s wet, dirty or too hot.','Turn the heat off. If oil ever catches fire, cover it with a lid. Never use water.']]},
{k:'Noodles & pasta',slug:'pasta-and-noodles',n:'pasta and noodles',h:'Why is my cheese sauce clumpy? And other pasta problems',p:'Save a cup of pasta water before you drain. It rescues most sauces.',checks:[
 ['The cheese sauce is clumpy','The cheese got too hot, or it was the pre-grated kind.','Take the pan off the heat, grate from a block, and add it slowly.'],
 ['The pasta is mushy','It kept cooking in the sauce.','Drain it 1 to 2 minutes early and finish it in the pan.'],
 ['The noodles stick together','There was too little water, or they sat after draining.','Stir in the first minute, then sauce them right away. Rinse only noodles for stir-fries and salads.'],
 ['The sauce slides off','The pasta was dry or oily.','Toss it in the sauce over the heat with a splash of pasta water, and don’t put oil in the pot.'],
 ['The baked pasta is dry','The noodles drank the sauce.','Use more sauce than looks right, and keep it covered for most of the baking.']]},
{k:'Pan & wok',slug:'stir-fry',n:'stir-fries and pan dinners',h:'Why is my stir-fry watery? And other pan problems',p:'A home burner is weaker than a restaurant’s. Cook less at a time and it won’t matter.',checks:[
 ['It’s watery','The pan was too full, so the food steamed.','Cook the meat in two batches, and lift it out before the vegetables go in.'],
 ['The meat is tough','It was cut the wrong way or cooked too long.','Slice it thinly across the lines in the meat, and take it out as soon as it’s done.'],
 ['The garlic burned','It went in first.','Add it after the vegetables, for the last 30 seconds before the sauce.'],
 ['The sauce won’t thicken','The cornstarch never boiled.','Stir it with cold water first, then let the sauce bubble for a minute.'],
 ['Food sticks to the pan','The pan was cold or the food was wet.','Heat the pan, then the oil, then add dry food and leave it alone.']]},
{k:'Pies & pastries',slug:'pies-and-pastries',n:'pies and pastries',h:'Why is my pie crust soggy? And other pie problems',p:'Keep the dough cold until the oven and the filling cold until the knife.',checks:[
 ['The bottom is soggy','The filling was wet or the oven was weak from below.','Bake on a hot tray on the lowest rack, and let cooked fillings cool first.'],
 ['The crust is tough','There was too much water, or it was worked too long.','Stop as soon as it holds together. Small lumps of butter are good.'],
 ['The crust shrank','It was stretched, or it didn’t rest.','Ease it into the dish and chill it for 30 minutes before baking.'],
 ['The filling is runny','It didn’t bubble, or it was cut warm.','Fruit fillings need thick, slow bubbles in the middle and then 3 hours to cool.'],
 ['The edge is burning','The edge cooks before the middle.','Cover it with a strip of foil halfway through.']]},
{k:'Puddings & ices',slug:'puddings-and-custards',n:'puddings and custards',h:'Why is my custard lumpy? And other pudding problems',p:'Custard sets between “still thin” and “scrambled”, and the gap is small. Go slowly.',checks:[
 ['There are lumps of egg','It got too hot, too fast.','Pour the hot milk in slowly while you whisk, and strain it. A blender can save light lumps.'],
 ['It didn’t set','It didn’t get hot enough, or it needs more time in the fridge.','Starch custards must bubble for a minute. Baked ones should wobble only in the middle.'],
 ['The cream won’t whip','It’s warm, or it’s the low-fat kind.','Chill the bowl and use cream with at least 30% fat.'],
 ['The cream went grainy','It was whipped too long.','Fold in a spoonful or two of fresh cream by hand.'],
 ['There’s a skin on top','Air dried it.','Press plastic wrap or parchment right onto the surface while it cools.']]},
{k:'Rice',slug:'rice',n:'rice',h:'Why is my rice mushy? And other rice problems',p:'Rice needs the right amount of water, low heat and a rest. Skip the rest and you’ll blame the water.',checks:[
 ['It’s mushy','There was too much water, or it was stirred.','Rinse it, measure the water, and leave the lid on. Spread wet rice on a tray to dry.'],
 ['It’s hard in the middle','The steam got out, or the heat was too high.','Add 2 tablespoons of hot water, cover it, and leave it on low for 5 more minutes.'],
 ['The bottom burned','The heat was too high.','Move the good rice to another pot without scraping. Next time, use the lowest heat.'],
 ['Fried rice is sticky','The rice was fresh.','Use cold rice from the day before, and break it up with your hands.'],
 ['You’re not sure leftovers are safe','Rice can make you sick if it sits out warm.','Chill it within 2 hours in a shallow box, eat it within 3 to 4 days, and reheat it until it’s steaming.']]},
{k:'Roasts & grills',slug:'roasts-and-grills',n:'roasts and grilled meat',h:'Why is my roast dry? And other meat problems',p:'A cheap thermometer fixes most of this page. Color doesn’t tell you what’s happening inside.',checks:[
 ['The meat is dry','It went past its temperature.','Take it out 5°F early and let it rest. Poultry must still reach 165°F.'],
 ['The outside is done and the inside is raw','The heat was too high, or the meat was very thick.','Move it to gentler heat and cover it loosely with foil.'],
 ['There’s no crust','The surface was wet.','Pat it dry, or leave it uncovered in the fridge overnight, and get the pan really hot.'],
 ['It lost all its juice','It was cut too soon.','Rest steaks for 5 minutes and big roasts for 20 to 30.'],
 ['It’s tough','It was cut along the grain, or it’s a cut that needs slow cooking.','Slice across the lines. For ribs, shoulder or brisket, keep going until a fork slides in.']]},
{k:'Salads & sides',slug:'salads-and-sides',n:'salads, dips and sides',h:'Why is my salad soggy? And other side dish problems',p:'Water is the usual suspect here. Dry it, drain it, or dress it later.',checks:[
 ['The salad is soggy','The leaves were wet, or it was dressed too early.','Spin the leaves dry and dress them at the table.'],
 ['The dressing split','Oil and vinegar separate by themselves.','Shake it with a teaspoon of mustard, which holds it together.'],
 ['The dip is watery','Salt drew the water out.','Drain chopped vegetables for 10 minutes, and salt them last.'],
 ['The avocado turned brown','Air got to it.','Squeeze lime over it and press plastic wrap onto the surface.'],
 ['The potatoes are gluey','They were blended or overworked.','Mash them by hand, and stop when they’re smooth.']]},
{k:'Soups',slug:'soups',n:'soups',h:'Why is my soup too salty? And other soup problems',p:'Nearly every soup can be saved. Change one thing, stir, and taste again.',checks:[
 ['It’s too salty','It boiled down, or the stock was salty.','Add unsalted stock, water, cream or more vegetables. A potato doesn’t pull salt out.'],
 ['It’s bland','It needs salt, or something sour.','Add salt a pinch at a time, then a squeeze of lemon.'],
 ['It’s too thin','There’s too much liquid.','Blend a cupful and stir it back in, or simmer with the lid off.'],
 ['The cream curdled','It boiled, or cold cream hit hot soup.','Warm the cream first, add it at the end, and don’t boil it again.'],
 ['The noodles went mushy','They kept soaking up the broth.','Cook and store them separately.']]},
{k:'Tacos & sandwiches',slug:'tacos-and-sandwiches',n:'tacos and sandwiches',h:'Why is my sandwich soggy? And other taco problems',p:'It falls apart or goes soggy for the same reason: something wet is touching the bread.',checks:[
 ['The bread is soggy','Sauce or tomato sits right on it.','Toast the bread, and put cheese or lettuce between it and anything wet.'],
 ['The tortilla cracks','It’s cold or dry.','Warm it for 30 seconds per side and keep the stack in a towel.'],
 ['The cheese won’t melt before the bread burns','The heat is too high.','Use medium-low, grate the cheese, and cover the pan.'],
 ['The burger is dry','The meat was too lean, or it was pressed in the pan.','Use 80/20 beef, don’t press it, and stop at 160°F.'],
 ['The filling falls out','There’s too much of it.','Use less than you think, and rest it for a minute before you cut.']]}];
