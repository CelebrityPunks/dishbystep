// Looks for damaged or unsafe-looking recipe data before it goes into a paid book. node tools/check-recipes.mjs [book-id]
import fs from 'node:fs'; import path from 'node:path'; import {root,load} from '../src/lib.mjs';
const {list}=load(), {books}=JSON.parse(fs.readFileSync(path.join(root,'content/books.json'))), only=process.argv[2];
const home=new Map(books.flatMap(b=>b.slugs.split(' ').map(s=>[s,b.id]))), stop=new Set('with into from until then over about each'.split(' '));
const main={chicken:/chicken/i,beef:/beef|steak|brisket|chuck|rib|oxtail|shank/i,pork:/pork|bacon|ham|sausage/i,shrimp:/shrimp|prawn/i,lamb:/lamb/i,flour:/flour|starch|mix/i,yeast:/yeast/i,sugar:/sugar|honey|syrup/i,butter:/butter|ghee/i,eggs:/egg|yolk/i,rice:/rice/i,cream:/cream|crème/i,milk:/milk/i,garlic:/garlic/i,cheese:/cheese|mozzarella|parmesan|cheddar|feta|ricotta|pecorino|gruy|mascarpone|paneer|provolone|swiss|halloumi|queso|cotija|parmigiano|kefalotyri|graviera|sulguni|monterey/i};
// Do the steps belong to this recipe? Compare what is listed with what the steps mention, and look for steps shared with another recipe.
const words=t=>new Set((t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z]{4,}/g)||[]).map(w=>w.replace(/(oes|es|s)$/,'').slice(0,7)));
const dull=words('cups teaspoon tablespoon ounce ounces pound pounds large small medium fresh freshly ground black white salt pepper water chopped sliced minced diced peeled grated divided plus more taste optional serve serving warm cold thinly finely room temperature unsalted kosher fine extra virgin inch pieces about drained rinsed dried whole boneless skinless packed melted softened beaten garnish needed for with into from until then over each cloves clove can cans cooked roughly halved crushed shredded cut leaves powder sauce paste oil vegetable neutral stock broth toasted red green yellow brown dark light sweet low sodium full high heat pure hot frying topping dusting bunch handful pinch cubes strips thick fillets');
const match=r=>{const st=words(r.steps.map(s=>s.text+' '+(s.title||'')).join(' ')); let hit=0,tot=0; for(const i of r.ingredients){const w=[...words(i)].filter(x=>!dull.has(x)); if(!w.length)continue; tot++; if(w.some(x=>st.has(x)))hit++;} return tot?hit/tot:1};
const shared=new Map(); for(const r of list) for(const s of r.steps){const k=s.text.toLowerCase().replace(/[^a-z0-9]/g,''); if(k.length>40)(shared.get(k)||shared.set(k,new Set()).get(k)).add(r.slug)}
let n=0,noTime=0; for(const r of list){ if(only&&home.get(r.slug)!==only) continue; const bad=[];
  if(!r.known) noTime++;
  for(const i of r.ingredients){ if(/\b(amount|unit|item|name|qty|quantity)\s*:|undefined|\[object|\bNaN\b|\bnull\b|[{}]/i.test(i)) bad.push(`damaged ingredient "${i}"`);
    else if(/^\d+\.\d+\s+(?!(\/|x|-|–|to|cups?|tsp|tbsp|teaspoons?|tablespoons?|g|kg|ml|l|lb|lbs|oz|pounds?|ounces?|inch|liters?|litres?|quarts?|cans?|sticks?|cm)\b)[a-z]/i.test(i)) bad.push(`amount without a unit "${i}"`);
    else if(i.trim().length<3) bad.push(`empty ingredient "${i}"`);}
  const all=r.ingredients.join(' | ');
  for(const s of r.steps) for(const m of s.text.matchAll(/(\d[\d\/. ]*)\s?(cups?|tbsp|tsp|g|lb|oz|ml|kg|large|cloves?)\s+(?:of\s+)?((?:[a-z-]+\s+){0,2}[a-z-]+)/gi)) for(const [k,re] of Object.entries(main)) if(new RegExp(`\\b${k}\\b`,'i').test(m[3])&&!re.test(all)) bad.push(`step uses "${m[0].trim()}" but ${k} isn't listed`);
  const fit=match(r); if(fit<(process.env.FIT||.5)) bad.push(`only ${Math.round(fit*100)}% of its ingredients appear in the steps: "${r.steps[0].text.slice(0,90)}"`);
  const twins={}; for(const s of r.steps) for(const o of shared.get(s.text.toLowerCase().replace(/[^a-z0-9]/g,''))||[]) if(o!==r.slug) twins[o]=(twins[o]||0)+1;
  for(const [o,c] of Object.entries(twins)) if(c>1) bad.push(`${c} steps are identical to ${o}`);
  if(r.steps.some(s=>s.text.trim().length<15)) bad.push('very short step');
  if(bad.length){n++; console.log(`${r.slug} [${home.get(r.slug)||'web only'}]\n  - ${[...new Set(bad)].join('\n  - ')}`)}}
console.log(`\n${n} recipes flagged, ${noTime} have no prep or cook time`);
