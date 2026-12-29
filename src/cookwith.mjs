// "What can I cook with ground beef?" One page per ingredient people want to use up. New recipes join by themselves through `rx`;
// `not` leaves out dishes that only use a little of it, `also` adds ones the rule can't see. Storage times name the source they were checked against.
const NM=['New Mexico State University','https://pubs.nmsu.edu/_e/E118/'], MN=['Minnesota Department of Health','https://www.health.mn.gov/people/foodsafety/store/cold.html'], HL=['Healthline','https://www.healthline.com/health/how-long-do-certain-ingredients-last-and-how-should-i-store-them'];
export const COOKWITH=[
 {slug:'ground-beef',n:'ground beef',rx:/ground beef|beef mince|minced beef/,tips:['room','bits'],heat:'Safe to eat at 160°F (71°C) all the way through',
  p:'Ground beef takes on whatever you cook it with, so the spices decide where dinner comes from. Loose in a sauce it becomes tacos, chili or pasta. Packed together it becomes burgers, meatballs and dumplings. Either way, brown it well before anything wet goes in.',
  keep:'Raw ground beef keeps 1 to 2 days in the fridge and 3 to 4 months in the freezer.',src:NM},
 {slug:'chicken-breast',n:'chicken breast',rx:/chicken breast/,tips:['chicken','q-wash'],heat:'Safe to eat at 165°F (74°C) in the thickest part',
  p:'Chicken breast is lean, so it goes from juicy to dry fast. Thin, even pieces fix that: slice it or pound it flat, and it cooks through before it has time to dry out. A pan sauce covers the rest.',
  keep:'Raw chicken keeps 1 to 2 days in the fridge and 6 to 9 months in the freezer.',src:MN},
 {slug:'chicken-thighs',n:'chicken thighs',rx:/chicken thigh/,tips:['spices','q-wash'],heat:'Safe to eat at 165°F (74°C) in the thickest part',
  p:'Thighs have more fat than breasts, so they forgive a few extra minutes and stay juicy in curries, braises and fried dishes. Most of these use boneless ones. Bone-in thighs work in the slow dishes too if you give them longer.',
  keep:'Raw chicken keeps 1 to 2 days in the fridge and 6 to 9 months in the freezer.',src:MN},
 {slug:'shrimp',n:'shrimp',rx:/shrimp(?! paste)|prawn/,not:['thai-herby-mango-salad','classic-chinese-hot-pot','indonesian-chicken-nasi-goreng'],tips:['shrimp','chop'],heat:'Cook them until the flesh is pearly and opaque',
  p:'Shrimp cook in minutes, so a bag in the freezer is a fast dinner waiting to happen. Dry them well before they hit the pan or they’ll steam instead of sear, and have everything else chopped first.',
  keep:'Raw shrimp keep 3 to 4 days in the fridge and 12 to 18 months in the freezer.',src:NM},
 {slug:'steak',n:'steak',rx:/flank steak|sirloin|ribeye|cube steak|beef tenderloin|skirt steak/,not:['classic-chinese-hot-pot'],tips:['grain','velvet'],heat:'Safe to eat at 145°F (63°C), then a 3 minute rest',
  p:'Most of these don’t need an expensive cut. Flank steak, sliced thin across the lines, is perfect for a stir-fry. Save ribeye and tenderloin for dishes where the steak is the whole point.',
  keep:'Raw steak keeps 3 to 5 days in the fridge and 4 to 12 months in the freezer.',src:NM},
 {slug:'ground-pork',n:'ground pork',rx:/ground pork|minced pork|pork mince/,tips:['garlic','room'],heat:'Safe to eat at 160°F (71°C) all the way through',
  p:'Ground pork is softer and milder than beef, which is why so many dumplings start with it. Season it well with ginger, garlic or soy sauce, and stir the filling until it turns sticky so it holds together.',
  keep:'Raw ground pork keeps 1 to 2 days in the fridge and 3 to 4 months in the freezer.',src:NM},
 {slug:'pork-shoulder',n:'pork shoulder',rx:/pork (shoulder|butt)/,tips:['bits','q-after'],heat:'Safe to eat at 145°F (63°C) after a 3 minute rest, but it takes much longer to get tender enough to pull apart',
  p:'Pork shoulder is a cheap cut that needs time. Cooked low and slow, the tough parts melt and the meat pulls apart with a fork. Sliced thin and marinated, it roasts and grills well too.',
  keep:'A raw pork roast keeps 3 to 5 days in the fridge and 4 to 12 months in the freezer.',src:NM},
 {slug:'potatoes',n:'potatoes',rx:/potato(?!(es)? (starch|chips|buns?))/,no:/sweet potato|mashed|to serve|for serving|french fries/,not:['indian-pani-puri','classic-swiss-cheese-fondue','swiss-cheese-fondue'],tips:['cold','q-potato'],
  p:'The kind of potato matters. Floury ones like russets turn fluffy, so use them for fries, mash and gnocchi. Waxy ones hold their shape in stews and salads. Yukon Golds sit in the middle and do almost any job.',
  keep:'Keep potatoes somewhere dark, dry and cool, but not in the fridge.',src:NM},
 {slug:'eggs',n:'eggs',only:r=>/omelette|tortilla de patatas|shakshuka|menemen|eggs benedict|huevos|chilaquiles|khachapuri|crispy egg|full english|scotch egg|quiche|french toast|carbonara|creme caramel|crème caramel|flan$|egg fried rice|egg tarts|bibimbap|croque madame|nicoise/i.test(r.title),tips:['q-float','q-brown'],
  p:'Nothing else in the fridge turns into dinner as fast. These are the dishes where the egg is the point, not just something holding a cake together. A few are worth making on purpose.',
  keep:'Raw eggs in the shell keep 3 to 5 weeks in the fridge.',src:NM},
 {slug:'canned-tomatoes',n:'canned tomatoes',rx:/crushed tomatoes|can\b.{0,30}tomatoes|cans\b.{0,30}tomatoes|canned.{0,20}tomatoes|san marzano|passata/,tips:['garlic','early'],
  p:'A can of tomatoes, some garlic and olive oil is already a sauce. Let it simmer until it thickens and stops tasting of the can. Whole tomatoes crushed by hand give a chunky sauce, and crushed ones save you a step.',
  keep:'Move what’s left out of the can into a closed container. It keeps 5 to 7 days in the fridge.',src:HL},
 {slug:'leftover-rice',n:'leftover rice',only:r=>/fried rice|omurice|nasi goreng|stuffed bell peppers/i.test(r.title),tips:['oldrice','leftovers'],
  p:'Cold rice is better than fresh for frying. A night in the fridge dries the grains, so they fry instead of going mushy. Break up the clumps with your hands before the rice goes in, and keep the pan hot.',
  keep:'Get cooked rice into the fridge within two hours and use it in 3 to 4 days.',src:HL},
 {slug:'coconut-milk',n:'coconut milk',rx:/coconut milk/,tips:['spices','lemon'],
  p:'Shake the can first, because the thick part rises to the top. Full-fat coconut milk gives a curry its body, while the light kind tastes thin. Keep it at a gentle simmer, since a hard boil can make it split.',
  keep:'Once the can is open, coconut milk keeps 4 days in the fridge or 3 months in the freezer.',src:NM},
 {slug:'cabbage',n:'cabbage',rx:/cabbage/,not:['thai-som-tum','mexican-pozole-rojo'],tips:['chop','lemon'],
  p:'One cabbage goes a long way. Shredded raw, it adds crunch to tacos and fried food. Cooked hot and fast, it turns sweet. Chopped fine, it keeps dumplings juicy.',
  keep:'A head of cabbage keeps 1 to 2 weeks in the fridge.',src:NM},
 {slug:'mushrooms',n:'mushrooms',rx:/mushroom/,not:['classic-chinese-hot-pot'],tips:['room','bits'],
  p:'Mushrooms are mostly water. Give them a wide, hot pan with plenty of room, and wait until the water has cooked off. That’s when they start to brown and taste of something.',
  keep:'Mushrooms keep 3 to 7 days in the fridge. Don’t wash them until you cook them, and don’t seal them in an airtight box.',src:NM},
 {slug:'spinach',n:'spinach',rx:/spinach/,tips:['garlic','lemon'],
  p:'A big bag of spinach cooks down to almost nothing, so use more than looks right. Stir it into hot dishes at the very end. For a pie or a dip, squeeze it dry first or the filling turns watery.',
  keep:'Fresh spinach keeps 3 to 5 days in the fridge.',src:NM},
 {slug:'cream-cheese',n:'cream cheese',verb:'make',rx:/cream cheese/,tips:['butter','chill'],
  p:'Soften cream cheese before you mix it, because cold cream cheese leaves lumps. For baking, use the full-fat blocks. The spread in a tub is softer and can stop a cheesecake from setting.',
  keep:'Cream cheese keeps about 2 weeks in the fridge. Freezing it isn’t recommended.',src:NM},
 {slug:'ricotta',n:'ricotta',verb:'make',rx:/ricotta/,tips:['leftovers','lemon'],
  p:'Ricotta is mild and a little sweet, so it’s as happy in baked pasta as it is in dessert. If it looks wet, let it drain in a sieve for a while so your filling stays firm.',
  keep:'Ricotta keeps 1 to 2 weeks in the fridge once opened. Freezing it isn’t recommended.',src:NM},
 {slug:'buttermilk',n:'buttermilk',verb:'make',rx:/buttermilk/,tips:['buttermilk','flour'],
  p:'Recipes hardly ever use the whole carton. Buttermilk makes pancakes, biscuits and cakes tender, and it’s the classic soak for fried chicken because it seasons the meat and helps the coating stick.',
  keep:'Buttermilk keeps 1 to 2 weeks in the fridge and 3 months in the freezer. Shake it if it separates.',src:NM},
 {slug:'condensed-milk',n:'sweetened condensed milk',verb:'make',rx:/condensed milk/,tips:['spoons','leftovers'],
  p:'Sweetened condensed milk is milk cooked down with sugar, so one can does the job of both. Evaporated milk looks the same on the shelf but has no added sugar. Don’t swap one for the other.',
  keep:'An unopened can keeps about 12 months. Once it’s open, move it to a closed container in the fridge.',src:NM},
 {slug:'egg-whites',n:'leftover egg whites',verb:'make',rx:/egg whites?/,not:['sicilian-cannoli','classic-italian-panettone'],tips:['yolk','spoons'],
  p:'Custard, carbonara and hollandaise all leave you with whites. Whip them for meringue and macarons, or use them to coat chicken before frying, which is what makes takeout chicken so crisp.',
  keep:'Egg whites keep 2 to 4 days in the fridge and 12 months in the freezer.',src:NM}
];
const has=(k,r)=>!(k.not||[]).includes(r.slug)&&(k.only?k.only(r):r.ingredients.some(i=>{const x=i.toLowerCase(); return k.rx.test(x)&&!(k.no&&k.no.test(x))}));
export const cookWith=list=>COOKWITH.map(k=>({...k,verb:k.verb||'cook',rs:list.filter(r=>has(k,r))}));
// the same sixteen foods, gathered into six headings a page can be read by
export const MEALS=[['Soups, stews and curries',['Soups','Curries & stews']],['Pasta, noodles and rice',['Noodles & pasta','Rice']],['Off the pan, grill or fryer',['Pan & wok','Roasts & grills','Fried & crispy']],['Tacos, sandwiches and bread',['Tacos & sandwiches','Bread & pizza']],['Dumplings, sides and breakfast',['Dumplings & parcels','Salads & sides','Breakfast & eggs']],['Cakes, pies and sweets',['Cakes','Cookies & sweets','Pies & pastries','Puddings & ices']]];
// what search engines call each kind of dish
const TYPE={'Breakfast & eggs':'Breakfast','Cakes':'Dessert','Cookies & sweets':'Dessert','Pies & pastries':'Dessert','Puddings & ices':'Dessert','Soups':'Soup','Salads & sides':'Side dish','Bread & pizza':'Bread','Dumplings & parcels':'Appetizer'};
// other names people search for. The first one also goes in the page title when `T` is on
export const AKA={'classic-apple-crumble':['Apple Crisp'],'classic-potato-gratin-dauphinoise':['au gratin potatoes'],'shepherds-pie':['cottage pie'],'classic-mac-and-cheese':['macaroni and cheese'],'classic-spinach-artichoke-dip':['spinach dip'],'classic-cheeseburger':['hamburger'],'crispy-chicken-tenders':['chicken strips','chicken nuggets','chicken fingers'],'mexican-street-corn':['corn on the cob','elote'],'classic-gyudon':['beef bowl'],'creamy-coleslaw':['cole slaw'],'classic-stuffed-bell-peppers':['stuffed peppers'],'classic-french-toast':['pain perdu'],'classic-arroz-con-leche':['Mexican rice pudding'],'french-dip-sandwiches':['beef dip','au jus'],'restaurant-style-salsa':['pico de gallo'],'classic-eggnog':['egg nog']};
export const dishType=(title,food)=>/hot chocolate|eggnog|boba/i.test(title)?'Drink':/croissant|pain au|scones|muffins|cinnamon (rolls|buns)|banana bread|brioche|donuts|beignets/i.test(title)?'Breakfast':/pizza(?! dough)|bastilla|calzone|pide|lahmacun|khachapuri|dosa|bhature|cobb|nicoise|tamales|scotch egg|pasty|mofongo|ratatouille|raclette|fondue(?! ?chocolate)/i.test(title)&&!/chocolate/i.test(title)?'Main course':/crab rangoon|crab cakes|coxinha|croquetas|arancini|pani puri|wings|gambas|stuffed mushrooms/i.test(title)?'Appetizer':TYPE[food]||'Main course';
