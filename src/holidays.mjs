// One page per holiday, kept at the same address every year. Dishes that go missing are skipped with a warning, so a push from Muse can't break the build.
// `when.until`: the last day the date line is shown. After that the line disappears and the build asks for next year's date.
const BOTH={until:'2027-02-14',h:'Valentine’s Day and the game, for two',p:'They’re on the same night, so split dinner in half around the football.',l:[
 ['Before kickoff','garlic-butter-steak-bites','Garlic butter steak bites','20 minutes in one pan. Make half.'],
 ['First half','classic-guacamole','Guacamole and chips','10 minutes, and no cooking. Half is two avocados.'],
 ['Halftime','molten-chocolate-lava-cakes','Molten lava cakes','Fill two the day before and keep them in the fridge. Heat the oven to 450°F during the second quarter, and bake them for 9 to 12 minutes when halftime starts.']]};
export const HOLIDAYS=[
 {slug:'new-years',n:'New Year’s',title:'New Year’s Eve Recipes',h:'What to cook for New Year’s Eve and New Year’s Day',
  when:{until:'2027-01-01',say:'This year New Year’s Eve is Thursday, December 31, and New Year’s Day is Friday.'},
  p:'New Year’s Eve is a long night, so feed people twice: small things to eat standing up early on, and something hot around ten. Then keep one lucky dish for the next day. Two snacks, one main and one dessert you made ahead is plenty.',
  know:['Pork is lucky in many countries, because pigs push forward when they look for food.','Lentils stand for coins, so in Italy people eat them right after midnight.','Cooked greens stand for paper money and cornbread for gold. In the American South both go with black-eyed peas on New Year’s Day.','Don’t leave snacks out for more than two hours in total. Put out half, and keep the rest in the fridge.'],
  plan:['The day before: make the truffles, the mousse or the crème brûlée. Season the prime rib and leave it in the fridge. For feijoada on New Year’s Day, put the beans in water the night before.','That afternoon: mix the hot dip and make the hummus. Keep both in the fridge until people come.','As people arrive: put the dip in the oven and fry the shrimp. It takes minutes.','New Year’s Day: start the pulled pork when you get up. It takes about 8 hours on low.'],
  sets:[
   ['Snacks for people standing up',[['classic-spinach-artichoke-dip','Hot and bubbly, serves 8'],['spanish-gambas-al-ajillo','Garlic shrimp in 18 minutes'],['classic-tomato-bruschetta','Toast, tomato, done'],['crispy-buffalo-chicken-wings','No deep fryer'],['spanish-ham-croquetas','Chill the filling early, fry late'],['classic-crab-rangoon','Crisp outside, creamy inside'],['classic-maryland-crab-cakes','Mostly crab, very little filler'],['lebanese-hummus','15 minutes, no stove']]],
   ['The late dinner',[['classic-prime-rib','For six people and a sharp knife'],['garlic-butter-lobster-tails','One tail each, 25 minutes'],['beef-wellington','Wrap it early, bake it late'],['classic-shrimp-scampi','Buttery, garlicky, with crusty bread'],['swiss-cheese-fondue','One pot in the middle of the table']]],
   ['Something sweet at midnight',[['classic-chocolate-truffles','Makes 24, made the day before'],['classic-chocolate-fondue','With strawberries'],['french-creme-brulee','Only the sugar is left to do'],['classic-chocolate-mousse','Made ahead, no baking']]],
   ['Lucky food for New Year’s Day',[['classic-pulled-pork-sandwich','Pork, 8 hours in the slow cooker'],['crispy-pork-carnitas-tacos','Pork again, with crisp edges'],['lebanese-mujadara','Lentils and rice with dark onions'],['dal-tadka','Yellow lentils, sizzling garlic'],['brazilian-feijoada-completa','Pork, black beans and greens. Soak overnight'],['classic-honey-butter-cornbread','The gold, 40 minutes']]],
   ['Breakfast after a late night',[['classic-shakshuka','Eggs in tomato sauce, one pan'],['classic-biscuits-and-gravy','The heavy one'],['classic-french-toast','Uses up the bread']]]]},
 {slug:'lunar-new-year',n:'Lunar New Year',title:'Lunar New Year Recipes',h:'What to cook for Lunar New Year',
  when:{until:'2027-02-20',say:'In 2027 it falls on Saturday, February 6, and begins the Year of the Goat.'},
  p:'This is a meal to make with other people. Someone rolls, someone folds, someone watches the pan, and there’s far too much food at the end. Start with dumplings, add noodles and one big centerpiece, and you have a feast.',
  know:['Dumplings are eaten for wealth, because they’re shaped like old silver ingots.','Long noodles stand for a long life, so try not to cut them.','Fish is served because the Chinese word for it sounds like the word for surplus.'],
  desc:'Dumplings, char siu, lumpia and noodles: what to fold and freeze in January, how much to make for 4, 8 or 12, and a plan for the day.',
  planH:'Do half of it in January',
  plan:['Any weekend before: fold dumplings and roll lumpia, freeze them raw on a tray, then bag them. They keep for 3 months. Wontons keep for 2.','The night before: cut and marinate the char siu. Salt and squeeze the cabbage, and mix the dumpling filling.','2 hours before dinner: put everyone at the table with wrappers and filling. One batch is 36 dumplings, and one person needs about 50 minutes for it.','1 hour 15 minutes before: put the char siu in. It needs about 50 minutes, plus 10 to rest.','30 minutes before: fry the dumplings, and send each pan to the table as it’s done.','15 minutes before: cook the lo mein last, with everything already chopped.','After dinner: dip the tanghulu. It’s best within the hour, so don’t make it ahead.'],
  table:{h:'How much to make',p:'This is for a table that shares everything. The numbers are batches of our recipes.',cols:['','For 4','For 8','For 12'],rows:[
   ['classic-chinese-dumplings','Dumplings','1','2','2'],
   ['cantonese-char-siu','Char siu','1','1','2'],
   ['filipino-lumpia','Lumpia','','1','1'],
   ['classic-chicken-lo-mein','Lo mein','1','1','2'],
   ['classic-tanghulu','Tanghulu','1','2','3']],
   after:['That’s 9 dumplings each for 4 or 8 people, and 6 each for 12.','Cook a double batch of lo mein one batch at a time. A full wok steams, and the noodles go soft.','Straight from the freezer, dumplings need 2 more minutes and a little more water. Don’t thaw them first.']},
  sets:[
   ['Fold these together',[['classic-chinese-dumplings','Pork and cabbage, crisp underneath'],['chinese-soup-dumplings','Hot broth inside, for a patient cook'],['classic-char-siu-bao','Soft buns with sweet barbecue pork'],['chinese-wonton-soup','The soup to start with'],['chinese-scallion-pancakes','Flaky, and no meat']]],
   ['Rolls to pass around',[['filipino-lumpia','Thin and crackly, pork and shrimp'],['vietnamese-spring-rolls','Fresh, with herbs and shrimp. No frying']]],
   ['The centerpiece',[['peking-duck','Lacquered skin, thin pancakes'],['cantonese-char-siu','Marinate it the night before'],['classic-chinese-hot-pot','Everyone cooks their own'],['classic-honey-walnut-shrimp','Crisp shrimp, candied walnuts']]],
   ['Noodles',[['classic-chicken-lo-mein','Long, chewy noodles'],['korean-japchae','Often on the table in Korea'],['taiwanese-beef-noodle-soup','Better if you make it the day before']]],
   ['Something sweet',[['classic-tanghulu','Strawberries in a glassy sugar shell']]]]},
 {slug:'ramadan',n:'Ramadan',title:'Ramadan Recipes for Iftar and Suhoor',h:'What to cook for Ramadan',
  when:{until:'2027-03-10',say:'In 2027 it’s expected to begin around Monday, February 8, depending on the moon sighting where you live. Eid al-Fitr should follow around March 9 or 10.'},
  p:'Iftar needs food that’s ready the moment the sun goes down, and suhoor needs something quick that keeps you going. These dishes come from Lebanon, Palestine, Morocco, Egypt, Turkey, Pakistan and India. None of them use pork or alcohol.',
  know:['Use halal meat and stock. Check packaged stock, cheese and pastry too, because some contain animal products that aren’t halal.','For suhoor, eggs, lentils and hummus are filling and fast.','Big rice dishes like maqluba and biryani feed a crowd from one pot.'],
  desc:'Seven iftar dinners with when to start before sunset, what to freeze before Ramadan, and quick dishes for suhoor. A picture of every step.',
  planH:'Do these before it starts',
  plan:['Fill the freezer: shape samosas and kibbeh, freeze them raw on a tray, then bag them. They keep for 3 months, and you fry them straight from frozen on lower heat.','Freeze some dal: it keeps for 3 months. Add water when you reheat it.','Make baklava: it keeps for about a week, loosely covered at room temperature.','The night before shish tawook or biryani: put the chicken in its marinade before you go to bed.'],
  table:{h:'Seven iftars, and when to start',p:'“Start” is how long before sunset to begin. It includes about 15 minutes to spare.',cols:['Dinner','Do earlier','Start'],rows:[
   ['classic-chicken-karahi','Chicken karahi','Nothing','1 hr 15'],
   ['lebanese-mujadara','Mujadara','Nothing','1 hr 30'],
   ['lebanese-shish-tawook','Shish tawook','Marinate overnight','1 hr'],
   ['palestinian-maqluba','Maqluba','Nothing','2 hr 15'],
   ['dal-tadka','Dal, with samosas','Samosas from the freezer','1 hr'],
   ['moroccan-chicken-couscous','Chicken couscous','Nothing','1 hr 30'],
   ['chicken-biryani','Chicken biryani','Marinate overnight','1 hr 45']],
   after:['Mujadara and dal are good again at suhoor. Make extra.','Dates, water and hummus can be on the table while the main dish finishes. Hummus keeps for 4 days.']},
  sets:[
   ['To break the fast',[['indian-samosas','Potato and pea, crisp pastry'],['lebanese-fried-kibbeh','Bulgur shells, spiced meat inside'],['lebanese-hummus','Ready in minutes, with warm pita'],['classic-lebanese-fattoush','Toasted pita, sumac and lemon']]],
   ['The main dish at iftar',[['palestinian-maqluba','One pot, flipped at the table'],['chicken-biryani','Marinate the chicken ahead'],['moroccan-chicken-tagine','Olives and preserved lemon'],['palestinian-musakhan','Sumac chicken on flatbread'],['classic-chicken-karahi','Tomato, ginger and green chili'],['moroccan-chicken-couscous','Chickpeas, carrots, zucchini'],['lebanese-shish-tawook','Yogurt and lemon chicken skewers'],['moroccan-chicken-bastilla','A pie for a special evening'],['classic-lamb-rogan-josh','Slow lamb, good for Eid']]],
   ['Without meat',[['egyptian-koshari','Rice, lentils, pasta, crispy onions'],['lebanese-mujadara','Lentils and rice with dark onions'],['dal-tadka','Yellow lentils, sizzling garlic'],['falafel-wraps','Crisp outside, green inside']]],
   ['Quick at suhoor',[['turkish-menemen','Soft eggs with tomato and pepper'],['classic-shakshuka','Eggs poached in tomato sauce']]],
   ['Sweets, now and for Eid',[['palestinian-knafeh','Hot cheese, crisp pastry, syrup'],['turkish-baklava','Pistachio. Needs 4 hours to cool'],['indian-gulab-jamun','Warm, in cardamom syrup'],['indian-falooda','Cold rose milk and ice cream']]]]},
 {slug:'super-bowl',n:'the Super Bowl',title:'Super Bowl Party Food Recipes',h:'What to cook for the Super Bowl',
  when:{until:'2027-02-14',say:'The next one is Sunday, February 14, 2027. It’s also Valentine’s Day.'},
  p:'Good game food can be eaten with one hand and doesn’t need you in the kitchen at kickoff. Pick one big pot or slow roast, one thing that’s crisp, and one dip. That’s enough. Let somebody else bring the drinks.',
  know:['Don’t leave food out for more than two hours in total.','Keep hot food at 140°F or above. A slow cooker on warm is made for this.','Keep dips with dairy at 40°F or below, in a bowl set over ice.'],
  desc:'Wings, chili, dips and more, with how much to make for 6, 12 or 20 people and a countdown to kickoff. A picture of every step.',
  planH:'The countdown to kickoff',
  plan:['The day before: make the chili and the brownies. Mix the spinach dip in its dish and stir together the blue cheese dip. Keep the chili and both dips in the fridge. Cool the chili in shallow containers, because a full pot stays warm for hours.','10 hours before: if you’re making pulled pork, get it into the slow cooker. It takes about 8 hours on low, and it can wait on warm.','1 hour 15 minutes before: start the wings. In the air fryer that’s two batches of 25 to 30 minutes. Bring the chili to a simmer, stirring, then keep it on low.','40 minutes before: put the dip in at 375°F, straight from the fridge. Slide the cornbread in when the dip comes out, and turn the oven up to 400°F.','10 minutes before: put the first batch of wings back in the air fryer for 5 minutes, then toss them all in the sauce.','Halftime: bring out the brownies. Swap old bowls for fresh ones, and don’t top them up.'],
  table:{h:'How much to make',p:'This is for adults who’ll try a bit of everything. The numbers are batches of our recipes.',cols:['','For 6','For 12','For 20'],rows:[
   ['crispy-buffalo-chicken-wings','Buffalo wings','1','2','None'],
   ['classic-pulled-pork-sandwich','Pulled pork','','','2'],
   ['classic-beef-chili','Chili','1','2','2'],
   ['classic-honey-butter-cornbread','Cornbread','1','2','3'],
   ['classic-spinach-artichoke-dip','Spinach dip','1','2','3'],
   ['classic-fudgy-brownies','Brownies','1','1','2']],
   after:['One batch of wings is 2 pounds, about 20 pieces, so everyone gets about 3. One batch of cornbread is 9 squares, and one of brownies is 24.','For 12, use the oven for the wings: two trays on racks at 425°F for 40 to 45 minutes. Swap the shelves halfway, and put the dip in when they come out.','For 20, wings would keep you cooking all afternoon. Pulled pork on small rolls feeds the same crowd and needs two slow cookers. Serve the chili in small cups.']},
  both:BOTH,
  sets:[
   ['Wings and other crisp things',[['crispy-buffalo-chicken-wings','No deep fryer, blue cheese dip'],['korean-fried-chicken','Fried twice, sticky and spicy'],['classic-bang-bang-shrimp','Eat them right away'],['korean-corn-dogs','With the cheese pull']]],
   ['Dips and things to dip',[['classic-spinach-artichoke-dip','Hot and bubbly, serves 8'],['classic-guacamole','Make it the same day'],['classic-loaded-nachos','Layered, so no chip is bare'],['german-soft-pretzels','Chewy, with mustard'],['crispy-cheesy-potato-stacks','Baked in a muffin tin']]],
   ['Big batches',[['classic-beef-chili','Even better the next day'],['classic-pulled-pork-sandwich','8 hours in the slow cooker'],['american-bbq-ribs','Low and slow, then glazed'],['classic-honey-butter-cornbread','For the chili']]],
   ['Handheld',[['classic-sloppy-joes','One pan, 35 minutes'],['classic-philly-cheesesteak','Ribeye, onions, provolone'],['mexican-chicken-quesadilla','Cut into wedges to share'],['classic-pepperoni-pizza','Homemade dough, hot oven']]],
   ['Something sweet',[['classic-fudgy-brownies','Makes 24'],['classic-smores-bars','Makes 16, no campfire']]]]},
 {slug:'valentines-day',n:'Valentine’s Day',title:'Valentine’s Day Dinner Recipes for Two',h:'What to cook for Valentine’s Day, for two',
  when:{until:'2027-02-14',say:'In 2027 it’s Sunday, February 14, the same day as the Super Bowl.'},
  p:'Cook one thing that feels special and keep the rest simple. The best dinner for two is one where you’re both at the table and nobody is stuck at the stove. Pick a main that takes under an hour, and a dessert you made earlier.',
  know:['Most of these recipes serve four. Tap Half above the ingredients and the amounts change to two. The steps keep the full amounts, so go by the list.','Use a smaller pan when you halve. Cooking times stay about the same, but sauces thicken faster, so watch them.','Half of 3 eggs? Beat one and use half of it, about 2 tablespoons.'],
  plan:['The day before: make the dessert. Mousse, panna cotta, crème brûlée and lava cakes all wait in the fridge. Move frozen lobster or shrimp to the fridge to thaw overnight.','That afternoon: chop everything and set the table.','An hour before: open the wine and start the main. Take the steaks out of the fridge 30 minutes before they cook.','After you sit down: put the lava cakes in. From the fridge they take about 10 to 12 minutes.'],
  both:BOTH,
  sets:[
   ['Steakhouse at home',[['classic-steak-frites','Already made for two'],['garlic-butter-steak-bites','20 minutes, one pan'],['beef-wellington','The showstopper. Wrap it the day before']]],
   ['From the sea',[['garlic-butter-lobster-tails','One tail each, 25 minutes'],['classic-shrimp-scampi','Half a pound of shrimp feeds two'],['creamy-tuscan-salmon','One pan, 30 minutes'],['classic-lobster-bisque','A starter, or dinner with bread']]],
   ['Chicken worth dressing up for',[['marry-me-chicken','It’s all in the name'],['classic-chicken-marsala','Mushrooms and sweet wine, 40 minutes']]],
   ['Pasta and other cozy things',[['spaghetti-carbonara','30 minutes, five ingredients'],['classic-cheese-ravioli','Make them together'],['classic-mushroom-risotto','No meat. Stir and talk'],['swiss-cheese-fondue','One pot, two forks']]],
   ['Dessert',[['molten-chocolate-lava-cakes','Fill them the day before'],['french-chocolate-souffle','Bake it while you clear the plates'],['french-creme-brulee','Only the sugar is left to do'],['classic-chocolate-mousse','Made ahead, no baking'],['classic-chocolate-fondue','With strawberries'],['classic-chocolate-truffles','Makes 24. Put some in a box']]],
   ['Breakfast in bed',[['classic-french-crepes','Thin, with whatever you like'],['japanese-souffle-pancakes','Tall and wobbly'],['eggs-benedict','Poach the eggs the night before']]]]}
];
export function holidays(get,day,warn){
  return HOLIDAYS.map(h=>{ const sets=h.sets.map(([t,l])=>[t,l.map(([s,note])=>({r:get(s),note,s})).filter(x=>x.r||void warn.push(`holiday ${h.slug}: no recipe called ${x.s}, left out`))]).filter(x=>x[1].length);
    const on=day<=h.when.until; if(!on) warn.push(`holiday ${h.slug}: the date has passed, add next year's in src/holidays.mjs`);
    return {...h,both:h.both&&day<=h.both.until&&h.both.l.every(x=>get(x[1]))?h.both:null,table:h.table&&h.table.rows.every(x=>get(x[0]))?h.table:null,sets,rs:sets.flatMap(x=>x[1].map(y=>y.r)),say:on?h.when.say:''}; }).filter(h=>h.rs.length).sort((a,b)=>!a.say-!b.say); // the ones still to come go first
}
