// The sixteen foods every recipe is filed under. RULES: the first match on the title wins, so the order is the logic.
export const FOODS=[{k:"Bread & pizza",slug:'bread-and-pizza',c:'#cf8f3e'},
 {k:"Breakfast & eggs",slug:'breakfast-and-eggs',c:'#f5bd35'},
 {k:"Cakes",slug:'cakes',c:'#d8c2e6'},
 {k:"Cookies & sweets",slug:'cookies-and-sweets',c:'#8a5636'},
 {k:"Curries & stews",slug:'curries-and-stews',c:'#a92f27'},
 {k:"Dumplings & parcels",slug:'dumplings-and-parcels',c:'#a9d3c0'},
 {k:"Fried & crispy",slug:'fried-and-crispy',c:'#ee9a66'},
 {k:"Noodles & pasta",slug:'noodles-and-pasta',c:'#f1dfb4'},
 {k:"Pan & wok",slug:'pan-and-wok',c:'#7a3a5c'},
 {k:"Pies & pastries",slug:'pies-and-pastries',c:'#d8455a'},
 {k:"Puddings & ices",slug:'puddings-and-ices',c:'#f0b3bd'},
 {k:"Rice",slug:'rice',c:'#fbf6ea'},
 {k:"Roasts & grills",slug:'roasts-and-grills',c:'#6b3a2a'},
 {k:"Salads & sides",slug:'salads-and-sides',c:'#3f8f57'},
 {k:"Soups",slug:'soups',c:'#d9542b'},
 {k:"Tacos & sandwiches",slug:'tacos-and-sandwiches',c:'#b9c24a'}];
const RULES=[
["Breakfast & eggs",/(american|souffle) pancakes|waffles|french toast|eggs benedict|deviled egg|scrambled egg|hard-boiled egg|hash browns|overnight oats|breakfast casserole|frittata|full english|huevos|chilaquiles|shakshuka|menemen|tortilla de patatas|quiche|acai|biscuits and gravy|scotch egg|crepes/],
["Cookies & sweets",/cookies?\b|brownie|truffle|bark|toffee$|brigadeiro|macaron|madeleine|alfajores|stroopwafel|dubai chocolate|tanghulu|lemon bars|s'mores|daifuku|jalebi|gulab|gingerbread|cheesecake bars|chocolate fondue|dorayaki|fudge|struffoli|marshmallow|caramels|praline|shortbread|biscotti|nanaimo/],
["Pies & pastries",/(apple|cherry|blueberry|peach|pecan|pumpkin|potato|lime|cream|meringue|banoffee) pie|\btart\b|tarte|egg tarts|nata$|cobbler|crumble|clafoutis|strudel|croissant|pain au chocolat|eclair|profiterole|mille-feuille|baklava|cannoli|churros|donut|beignet|loukoumades|cinnamon (rolls|buns)|babka|hotteok|chimney|knafeh|kunefe|brioche|scones|muffins|banana bread|paris-brest|bomboloni|monkey bread|galette|danish|turnover|turon\b/],
["Cakes",/cheesecake|(?<!crab )\bcake\b|lamington|sachertorte|panettone|stollen|baked alaska|pavlova|shortcake/],
["Puddings & ices",/(banana|bread|toffee|christmas|rice|chocolate) pudding|crema catalana|sorbet|sundae|parfait|mousse|creme|flan$|panna cotta|gelato|ice cream|kulfi|falooda|halo-halo|trifle|eton mess|souffle$|mango sticky|arroz con leche|boba|hot chocolate|eggnog|lava|tiramisu|rasmalai/],
["Dumplings & parcels",/(chinese|soup|manti) dumplings|manti\b|pot ?stickers|gyoza|momos|khinkali|pierogi|\bbao\b|samosa|empanada|pasty|tamales|lumpia|spring rolls|crab rangoon|patties|dolmades|pupusas|takoyaki|spanakopita|bastilla/],
["Tacos & sandwiches",/salsa chicken|taco|burrito|quesadilla|enchilada|fajitas|nachos|sandwich|sando|burger|sliders|cheesesteak|po' boy|lobster roll|banh mi|wraps|gyros|doner|grilled cheese|corn dogs|pav bhaji|musakhan|croque-(monsieur|madame)|sloppy joe|panini|hot dogs?\b/],
["Soups",/(?<!noodle )\bsoup\b|chicken noodle soup|bisque|chowder|gumbo|gazpacho|borscht|bouillabaisse|tom yum|tom kha|pozole|hot pot|jjigae|chili$/],
["Noodles & pasta",/noodles?\b|ramen|\budon\b|pho\b|laksa|khao soi|lo mein|chow (mein|fun)|fettuccine|linguine|tagliatelle|orzo|pad thai|pad see|japchae|pancit|bun cha|kway teow|jajangmyeon|spaghetti(?!.*xx)|pasta\b|lasagna|penne|cacio|ravioli|gnocchi|stuffed shells|ziti|alfredo|pastitsio|mac and cheese|scampi/],
["Bread & pizza",/pizza|langos|calzone|focaccia|naan|roti\b|pide|lahmacun|khachapuri|pretzels|pao de queijo|arepas|cornbread|garlic bread|milk bread|dinner rolls|bruschetta|bhature|dosa|scallion pancakes|soda bread|conchas|yorkshire/],
["Curries & stews",/curry(?!wurst)|masala|korma|vindaloo|rogan|butter chicken|karahi|rendang|tagine|goulash|paprikash|stew|bourguignon|coq au vin|cassoulet|osso buco|short ribs|pot roast|ropa vieja|red-braised|oxtail|feijoada|moqueca|doro wat|adobo|dal |paneer|\bmole\b|stroganoff|etouffee|cacciatore|and dumplings|couscous|sukiyaki|griot/],
["Roasts & grills",/steak frites|chimichurri|ribs|jerk|brasa|piri|skewer|satay|yakitori|souvlaki|tawook|tandoori|(?<!dak)galbi|bulgogi|char siu/],
["Rice",/\brice\b(?! cakes)|risotto|paella|biryani|jambalaya|jollof|nasi|bibimbap|kimbap|sushi|onigiri|gyudon|katsudon|maqluba|tahdig|poke bowl|koshari|mujadara|arroz con pollo|hoppin/],
["Fried & crispy",/lechon kawali|fried chicken|karaage|nanban|milanesa napolitana|tempura|tonkatsu|schnitzel|croquetas|coxinha|arancini|fish and chips|falafel|chicken 65|general tso|orange chicken|sesame chicken|crispy honey garlic|sweet and sour|walnut shrimp|bang bang|wings|popcorn|poppers|chicken tenders|french fries|pigs in a blanket|kyiv|cordon bleu|chicken fried steak|pani puri|crab cakes|fried kibbeh/],
["Salads & sides",/salad|fattoush|tabbouli|som tum|ceviche|hummus|guacamole|street corn|corn cheese|patatas bravas|gratin|poutine|saganaki|mofongo|ratatouille|fondue|raclette|\bdip\b|tartiflette|potato stacks|coleslaw|collard|scalloped|asparagus|glazed carrots|green beans?\b|roasted cauliflower|stuffed mushrooms|mashed|salsa/],
["Pan & wok",/stir-?\s?fry|kung pao|mongolian|broccoli|lomo saltado|shaking|kra pao|gambas|marsala|piccata|saltimbocca|marry me|tuscan|teriyaki|honey garlic salmon|steak bites|dakgalbi|tteokbokki|chilli crab|mapo|okonomiyaki|banh xeo|meatballs|shrimp and grits|bandeja paisa|moules|currywurst|bangers|pork chop|salisbury|sausage and peppers|egg roll in/],
["Roasts & grills",/roast|porchetta|ham$|prime rib|turkey|wellington|duck|meatloaf|moussaka|shepherd|pot pie|parmigiana|parmesan$|stuffed bell|rellenos|lemon chicken|lobster tails|kebab|baked (?:chicken|salmon)|pork tenderloin|corned beef|brisket|casserole|sheet pan|pork and sauerkraut|black cod/]];
const SWEET=/chocolate|cookie|frosting|dessert|sweet|caramel|candy|fudge|marzipan/i;
// new dishes whose title matches nothing are placed by their ingredients, and the build says so
export function foodOf(title,tags=[],warn){ const n=title.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''); let k=(RULES.find(([,rx])=>rx.test(n))||[/torte|gateau|sponge/.test(n)&&'Cakes'])[0];
  if(!k){ const h=t=>tags.includes(t); const savory=['chicken','beef','pork','shrimp','fish','onions','garlic','soy sauce','potatoes','cabbage'].some(h); k=SWEET.test(n)?'Cookies & sweets':!savory&&!h('cheese')&&(h('flour')||h('cream')||h('milk')||h('chocolate'))?(h('flour')?'Pies & pastries':'Puddings & ices'):h('pasta')||h('noodles')?'Noodles & pasta':h('rice')?'Rice':'Pan & wok'; warn?.push(`${title}: no food rule matches, filed under ${k}`) } return FOODS.findIndex(f=>f.k===k); }
