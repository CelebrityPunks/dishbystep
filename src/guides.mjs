import {cfg} from './lib.mjs';
import {human} from './lib.mjs';
// Each guide is written once; recipe lists fill themselves in from real recipe data.
export function guides(list){
  const ph=list.filter(r=>r.photo||(cfg.finishedWithoutPhotos||[]).includes(r.slug)), by=s=>list.find(r=>r.slug===s);
  const fast=ph.filter(r=>r.total&&r.total<=35&&!r.open).sort((a,b)=>a.total-b.total);
  const few=ph.filter(r=>r.ingredients.length<=9).sort((a,b)=>a.ingredients.length-b.ingredients.length);
  const L=(r,note)=>({r,note});
  return [
  {slug:'dinners-in-35-minutes',title:`${fast.length} dishes you can finish in 35 minutes or less`,
   desc:'Prep, cooking and any waiting all counted, sorted from fastest to slowest.',cover:'egg-fried-rice',
   body:`<p>Most “20-minute dinners” quietly leave out the chopping. These times count prep, cooking and any resting or marinating, so nothing here hides an overnight chill. We work them out from the steps, so allow a few extra minutes the first time.</p><p>Two habits make the times realistic. Cut everything before the pan goes on, because the fast recipes never pause long enough to let you catch up. And start any rice or pasta water first, since it’s the only part you can’t speed up.</p>`,
   items:fast.map(r=>L(r,`${human(r.total)} total · ${r.ingredients.length} ingredients`)),
   after:`<h2>If you only try one</h2><p>Start with the egg fried rice. It uses day-old rice, which is better than fresh here: the grains have dried out, so they fry instead of steaming.</p>`},
  {slug:'safe-cooking-temperatures',title:'Safe meat temperatures: chicken, beef, pork, fish',
   desc:'The safe internal temperatures for chicken, beef, pork and fish, and where to put the thermometer.',cover:'portuguese-piri-piri-chicken',
   body:`<p>Color is a poor guide. Chicken can be white in the middle before it is safe, and a burger can brown early while the center is still undercooked. A cheap instant-read thermometer settles it in a few seconds.</p>
<table><thead><tr><th>Food</th><th>Safe temperature</th></tr></thead><tbody><tr><td>Chicken, turkey and other poultry</td><td>165°F / 74°C</td></tr><tr><td>Ground beef, pork and lamb</td><td>160°F / 71°C</td></tr><tr><td>Whole cuts of beef, pork, lamb, veal</td><td>145°F / 63°C, then rest 3 minutes</td></tr><tr><td>Fish</td><td>145°F / 63°C, or until it flakes and turns opaque</td></tr><tr><td>Egg dishes</td><td>160°F / 71°C</td></tr><tr><td>Leftovers and casseroles</td><td>165°F / 74°C</td></tr></tbody></table>
<p class="fine">These are the U.S. government’s minimums: <a href="https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures">FoodSafety.gov temperature chart</a>.</p>
<h2>Where the thermometer goes</h2><p>Push the tip into the thickest part, away from bone, which heats faster and gives a false high reading. For thin pieces like cutlets, go in from the side. Check more than one piece, starting with the biggest.</p>
<h2>What about rare steak and Beef Wellington?</h2><p>Medium-rare beef comes off the heat well below 145°F, so it sits under the official minimum. Many people choose that for whole cuts. It isn’t a good choice for ground meat, or for anyone pregnant, very young, older or immunocompromised.</p><h2>Practice on these</h2>`,
   items:['portuguese-piri-piri-chicken','chicken-kyiv','swedish-meatballs','steak-fajitas'].map(by).filter(Boolean).map(r=>L(r,r.done[0]||''))},
  {slug:'short-ingredient-lists',title:`${few.length} recipes with nine ingredients or fewer`,
   desc:'Short shopping lists from Italy, Lebanon, Japan and beyond, with every step pictured.',cover:'spaghetti-aglio-e-olio',
   body:`<p>A short list isn’t the same as an easy recipe. With seven ingredients there’s nowhere to hide, so technique does the work. The upside is that each of these teaches you one thing properly.</p><p>Aglio e olio teaches you to use pasta water. Mujadara teaches you to brown onions far past the point where you’d normally stop. Carbonara teaches you to cook eggs with leftover heat.</p>`,
   items:few.map(r=>L(r,`${r.ingredients.length} ingredients`))},
  {slug:'cups-to-grams',title:'Cups to grams for the ingredients you use most',
   desc:'A conversion table for flour, sugar, butter, rice and more, with the reason flour goes wrong.',cover:'chocolate-chip-cookies',
   body:`<p>A cup measures space, not weight. Scoop flour straight from the bag and it packs down, so one cup can hold a quarter more flour than the recipe meant. That is the usual reason cookies come out dry. If you own a scale, use it for baking.</p>
<table><thead><tr><th>Ingredient</th><th>1 cup</th><th>1/2 cup</th><th>1/4 cup</th></tr></thead><tbody>${[['All-purpose flour',120],['Bread flour',120],['Granulated sugar',200],['Brown sugar, packed',213],['Powdered sugar',113],['Butter',227],['Cocoa powder',84],['Rolled oats',90],['Long-grain rice, uncooked',185],['Milk',240],['Water',237],['Honey',340],['Vegetable oil',200]].map(([n,g])=>`<tr><td>${n}</td><td>${g} g</td><td>${Math.round(g/2)} g</td><td>${Math.round(g/4)} g</td></tr>`).join('')}</tbody></table>
<p class="fine">Rounded values. Brands vary a little, so if a package gives its own weight, trust the package.</p><h2>No scale?</h2><p>Fluff the flour, spoon it into the cup, then level it with a knife. Don’t tap or press.</p><h2>Bakes where this matters</h2>`,
   items:['chocolate-chip-cookies','classic-fudgy-brownies','classic-cinnamon-rolls','classic-brussels-waffles'].map(by).filter(Boolean).map(r=>L(r,r.servings))},
  {slug:'make-ahead-dinners',title:'Slow-cooked dinners to start early',
   desc:'Braises and stews that need two hours or more, and how to fit them around a normal day.',cover:'beef-bourguignon',
   body:`<p>Long recipes look intimidating, but most of the time is the pot’s, not yours. The hands-on part of these is usually under 45 minutes. After that you’re only checking the heat.</p><p>Braises also keep well, and many taste better the next day once the sauce has settled. Cook on Sunday, cool it quickly in shallow containers, and refrigerate within two hours. Reheat until steaming, 165°F in the middle.</p><h2>Tough cuts are the point</h2><p>Chuck, shank and shoulder are full of connective tissue that slowly melts into gelatin. That is what makes the sauce glossy. An expensive lean cut would just dry out. If the meat is still chewy, it isn’t overcooked. It needs longer.</p>`,
   items:ph.filter(r=>r.active>=140&&r.active<700&&/beef|pork|lamb|chicken/i.test(r.ingredients.join())&&!/turkey|prime rib/i.test(r.title)).sort((a,b)=>a.active-b.active).map(r=>L(r,`${human(r.p.min)} hands-on prep · ${human(r.c.min)} cooking`))}
  ];
}
