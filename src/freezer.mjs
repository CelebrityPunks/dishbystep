// Dinners that freeze well: [recipe, when to freeze it, months, what to do later]. The months must match the recipe's own note or the build leaves the row out and says so.
export const FREEZE=[
 ['Cook it straight from the freezer','Make these on a quiet day and freeze them raw. Lay them on a tray until hard, then bag them, so you can take out six or sixty. Anything filled with raw meat has to reach 165°F in the middle.','raw',[
  ['classic-chinese-dumplings','Raw',3,'Pan-fry from frozen, with 2 more minutes and a little more water.'],
  ['japanese-pork-gyoza','Raw',2,'Pan-fry from frozen, with 2 more minutes of steam.'],
  ['chinese-wonton-soup','The raw wontons',2,'Boil from frozen for 2 to 3 more minutes.'],
  ['chinese-soup-dumplings','Raw',2,'Steam from frozen for 2 to 3 more minutes. Thawed ones leak.'],
  ['nepalese-chicken-momos','Raw',3,'Steam from frozen until the middle reads 165°F.'],
  ['polish-potato-cheese-pierogi','Raw',3,'Boil from frozen.'],
  ['classic-cheese-ravioli','Raw',2,'Boil from frozen for 1 to 2 more minutes.'],
  ['classic-potato-gnocchi','Raw',2,'Boil from frozen. They’re done when they float.'],
  ['turkish-manti-dumplings','Raw',3,'Boil from frozen.'],
  ['filipino-lumpia','Raw',3,'Fry from frozen for 2 more minutes.'],
  ['argentine-beef-empanadas','Unbaked',3,'Bake from frozen for 5 to 8 more minutes.'],
  ['greek-spanakopita','Unbaked',2,'Bake from frozen for 15 more minutes.'],
  ['classic-stuffed-shells','Put together, unbaked',3,'Bake from frozen, covered, for about an hour.']]],
 ['Cook once, freeze the pot','Soups, stews and braises come back the closest to fresh, and many taste better for the wait. Warm them on the stove over low heat, with a splash of water.','pot',[
  ['classic-beef-chili','Cooked',3,'Add the toppings fresh.'],
  ['beef-bourguignon','Cooked',3,'Warm it slowly so the beef stays whole.'],
  ['classic-pot-roast','Cooked, in its gravy',3,'Lift the hard fat off first.'],
  ['classic-braised-beef-short-ribs','Cooked, in the sauce',3,'Lift the hard fat off first.'],
  ['classic-new-orleans-gumbo','Without the rice',3,'Cook the rice fresh.'],
  ['mexican-pozole-rojo','Cooked',3,'Add the cabbage, radish and lime fresh.'],
  ['classic-minestrone-soup','Without the pasta',3,'Boil the pasta fresh.'],
  ['classic-butternut-squash-soup','Without the cream',3,'Stir in the cream at the end.'],
  ['classic-chicken-curry','Cooked',3,''],
  ['indian-chicken-tikka-masala','Cooked',3,'Stir well if the sauce looks split.'],
  ['indian-butter-chicken','Cooked',3,'Stir well if the sauce looks split.'],
  ['classic-chicken-vindaloo','Cooked',3,''],
  ['dal-tadka','Cooked',3,'Add water. It thickens a lot.'],
  ['indonesian-beef-rendang','Cooked',3,''],
  ['thai-red-curry','Cooked',2,'Add the basil fresh.'],
  ['classic-chicken-cacciatore','Cooked',3,'']]],
 ['Freeze the meat or sauce, make the rest fresh','The slow part waits in the freezer. Dinner is then only as long as the pasta, rice or tortillas.','part',[
  ['classic-spaghetti-bolognese','The sauce',3,'Boil fresh pasta.'],
  ['spaghetti-and-meatballs','The meatballs in sauce',3,'Boil fresh pasta.'],
  ['classic-penne-arrabbiata','The sauce',3,'Boil fresh pasta.'],
  ['classic-beef-tacos','The cooked meat',3,'Warm the tortillas and add fresh toppings.'],
  ['classic-sloppy-joes','The cooked meat',3,'Toast the buns fresh.'],
  ['classic-pulled-pork-sandwich','The pork with some juice',3,'Toast the buns fresh.'],
  ['crispy-pork-carnitas-tacos','The pork in its juices',3,'Crisp it in a hot pan.'],
  ['mexican-chicken-tinga-tacos','The chicken',3,'Warm the tortillas fresh.'],
  ['classic-beef-barbacoa-tacos','The beef in its juice',3,'Warm the tortillas fresh.'],
  ['classic-korean-beef-bulgogi','Raw, in the marinade',2,'Thaw overnight in the fridge, then sear.'],
  ['thai-chicken-satay-skewers','Raw, in the marinade',2,'Thaw overnight in the fridge, then grill.']]],
 ['Bake it, then freeze it in slices','One square thaws much faster than a whole dish. Wrap each one, and warm it covered at 350°F or in the microwave.','slice',[
  ['classic-lasagna','Baked',3,''],['baked-ziti','Baked',3,''],['greek-pastitsio','Baked',3,''],['classic-american-meatloaf','Baked',3,''],['shepherds-pie','Baked',3,''],['classic-stuffed-bell-peppers','Baked',3,''],['italian-eggplant-parmigiana','Baked',2,'']]]];
// what goes wrong in the freezer, from our own notes
export const DONT=[['new-england-clam-chowder','The cream splits.'],['classic-loaded-baked-potato-soup','The potatoes turn grainy and the cream splits.'],['classic-beef-stroganoff','The sour cream sauce splits.'],['classic-beef-stew','You can, for 3 months, but the potatoes go a little grainy. Leave them out and add fresh ones.'],['korean-kimchi-jjigae','Freeze the stew without the tofu, which turns spongy.']];
export function freezeSets(get,warn){ return FREEZE.map(([h,p,id,l])=>[h,p,l.map(([s,w,m,x])=>{ const r=get(s); if(!r) return void warn.push(`freezer: ${s} is missing`); const k=r.notes?.keep||''; if(!/freez|frozen/i.test(k)||!new RegExp(`\\b${m} months`).test(k)) return void warn.push(`freezer: ${s} left out, its own note says "${k}"`); return {r,w,m,x} }).filter(Boolean)]).filter(x=>x[2].length); }
