import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url'; import {american} from './us.mjs';
export const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
export const cfg=JSON.parse(fs.readFileSync(path.join(root,'site.config.json')));
export const imgDir=slug=>['images','muse-images'].map(d=>path.join(root,d,slug)).find(d=>fs.existsSync(path.join(d,'00.webp')))||path.join(root,'images',slug);
export const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const unesc=s=>s.replace(/&middot;/g,'·').replace(/&quot;/g,'"').replace(/&#x27;|&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
export const slugify=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');

// "1 hr 30 min + marinating" -> {min:90, open:true}. Ranges use the upper end.
export function time(s){
  if(!s||/no cooking/i.test(s)) return {min:0,open:false};
  let min=0,open=false;
  for(const part of s.split(/\+|,? plus /)){
    let hit=0;
    for(const m of part.matchAll(/(\d+(?:\.\d+)?)(?:\s*[–-]\s*(\d+))?\s*(day|hr|hour|min)/gi)){
      hit=1; min+=(+(m[2]||m[1]))*({day:1440,hr:60,hour:60,min:1}[m[3].toLowerCase()]);}
    if(!hit) open=true;
  }
  return {min,open};
}
export const iso=m=>`PT${m>=60?Math.floor(m/60)+'H':''}${m%60||m<60?m%60+'M':''}`;
export const human=m=>m<60?`${m} min`:m<1440?`${Math.floor(m/60)} hr${m%60?` ${m%60} min`:''}`:`${Math.round(m/1440)} day${m>=2160?'s':''}`;

export function doneness(ings){
  const out=new Set();
  for(const raw of ings){ const i=raw.toLowerCase();
    if(/stock|broth|bouillon|fish sauce|oyster sauce|shrimp paste|gelatin|bacon|pancetta|guanciale|prosciutto|\bham\b|tallow|lard|dripping|dried shrimp|powder/.test(i)) continue;
    if(/chicken|turkey|duck/.test(i)) out.add('Chicken and other poultry: 165°F (74°C) in the thickest part.');
    else if(/(italian|pork|breakfast|toulouse|cumberland|lamb|fresh)[\w ]* sausages?|bratwurst/.test(i)&&!/smoked|cooked/.test(i)) out.add('Fresh sausage: 160°F (71°C) all the way through.');
    else if(/ground|mince|sausage meat/.test(i)&&/beef|pork|lamb|veal|meat/.test(i)) out.add('Ground meat: 160°F (71°C) all the way through.');
    else if(/\bbeef|steak|pork|lamb|veal|brisket|\bribs?\b(?! of)|ribeye|sirloin|chuck|tenderloin/.test(i)&&!/celery|tomato/.test(i)) out.add('Whole cuts of beef, pork, lamb and veal: 145°F (63°C), then rest 3 minutes.');
    else if(/salmon|cod\b|haddock|tuna steak|white fish|fish fillet|sea bass|halibut|squid|shrimp|prawn/.test(i)) out.add('Fish: 145°F (63°C). Shrimp and squid: cook until firm and opaque.');
  }
  return [...out];
}
// raw or soft eggs: said in the recipe, or known from the dish when the wording doesn't give it away
const RAW_EGG=new Set(['korean-sundubu-jjigae','classic-tiramisu','spaghetti-carbonara','eggs-benedict','molten-chocolate-lava-cakes','japanese-omurice','miso-ramen','classic-chocolate-mousse','classic-caesar-salad','japanese-beef-sukiyaki','japanese-tonkotsu-ramen','japanese-chicken-katsudon','classic-scotch-egg','classic-baked-alaska','turkish-pide','french-chocolate-souffle','classic-opera-cake','georgian-adjaruli-khachapuri','mexican-chilaquiles-rojos','turkish-menemen']), SOFT=/yolks?[^.]{0,20}runny|runny (?:yolk|egg)|sunny[- ]side|soft[- ]boiled|\bsoft eggs?\b|poached eggs?|jammy yolk/i;
const RAW_FISH=/sushi[- ]grade|sashimi[- ]grade|ceviche/i;
// "Ground beef, 80/20 - 2 lb" -> "2 lb ground beef, 80/20"
const amountFirst=i=>{const m=/^([^\d].*?) - (\d[^,(]*(?:\([^)]*\))?)(.*)$/.exec(i); return m?`${m[2].trim()} ${m[1][0].toLowerCase()+m[1].slice(1)}${m[3]}`:i};
const heading=t=>/^(ingredients|also):?$/i.test(t.trim())?'':t&&t.trim()[0].toUpperCase()+t.trim().slice(1).toLowerCase();

function legacy(slug,html){ // reads the pages the Muse agents publish into /recipes
  const m=html.match(/ld\+json">\s*([\s\S]*?)<\/script>/); if(!m) return null;
  let d; try{d=JSON.parse(m[1])}catch{return null}
  const side=(html.match(/<aside[\s\S]*?<\/aside>/)||[''])[0];
  const groups=[]; for(const g of side.matchAll(/(?:<h3>([\s\S]*?)<\/h3>\s*)?<ul>([\s\S]*?)<\/ul>/g))
    groups.push({title:g[1]?heading(unesc(g[1])):'',items:[...g[2].matchAll(/<li>([\s\S]*?)<\/li>/g)].map(x=>amountFirst(unesc(x[1]).trim()))});
  const file=u=>u?u.split('/').pop():'';
  const isoTxt=x=>{const m=/^PT(?:(\d+)H)?(?:(\d+)M)?$/.exec(x||'');return m?human((+m[1]||0)*60+(+m[2]||0)):undefined};
  // a description and a first-published date written into the page are used if they're there
  return {slug,about:d.description&&d.description.length>50&&!/step-by-step photos/.test(d.description)?unesc(d.description):'',published:/^\d{4}-\d\d-\d\d/.exec(d.datePublished||'')?.[0]||'',prepTime:isoTxt(d.prepTime),cookTime:isoTxt(d.cookTime),allTime:isoTxt(d.totalTime),title:unesc(d.name),country:({'Türkiye':'Turkey','USA':'United States','UK':'United Kingdom','Korea':'South Korea'})[d.recipeCuisine]||d.recipeCuisine,servings:d.recipeYield||'',groups,ingredients:(d.recipeIngredient||[]).map(amountFirst),
    steps:(d.recipeInstructions||[]).map(s=>({title:'',text:unesc(s.text),file:file(s.image)})),coverFile:file(d.image?.[0]),sources:[]};
}
// a recipe that bakes but never says to heat the oven: said in the first step, or in the last long wait before the baking
const NO_OVEN=new Set(['mexican-chicken-quesadilla','classic-french-toast','classic-brussels-waffles','classic-baked-alaska','margherita-pizza','garlic-butter-lobster-tails']); // a warm holding oven, a torch, a broiler, or already said
const LONG=/overnight|\b(hours?|hrs?)\b|(?:[3-9]\d|1\d\d)(?:\s*(?:[–-]|to)\s*\d+)?\s*min/i, WAITS=/overnight|chill|refrigerat|freez|rest|ris(e|ing)|proof|soak|marinat|simmer|doubled|stand|leave|cool|dry/i;
export function ovenFirst(r){
  if(NO_OVEN.has(r.slug)) return false;
  const t=r.steps.map(s=>s.text), i=t.findIndex(x=>/\b(bake|roast|oven)\b/i.test(x)&&/\d{3}°F/.test(x)); if(i<0) return false;
  if(t.some(x=>/(heat|preheat|turn|set|warm)[^.]{0,40}\boven\b|oven (heats|to \d)/i.test(x))) return false;
  const temp=/\b(?:bake|roast|cook in a|oven)\b[\s\S]*?(\d{3}°F(?: \(\d+°C\))?)/i.exec(t[i])?.[1]; if(!temp) return false;
  let j=i-1; while(j>=0&&!(LONG.test(t[j])&&WAITS.test(t[j]))) j--;
  if(j>=0) r.steps[j].text=t[j].replace(/([^.!?])$/,'$1.')+` Start heating the oven to ${temp} about 20 minutes before you bake.`;
  else r.steps[0].text=`Heat the oven to ${temp}. `+t[0];
  return true;
}
export function load(){
  const seenPath=path.join(root,'content/first-seen.json'); const seen=JSON.parse(fs.readFileSync(seenPath));
  const today=new Date().toISOString().slice(0,10), out=new Map(), warn=[];
  const old=path.join(root,'recipes');
  if(fs.existsSync(old)) for(const slug of fs.readdirSync(old)){
    const f=path.join(old,slug,'index.html'); if(!fs.existsSync(f)) continue;
    const r=legacy(slug,fs.readFileSync(f,'utf8')); if(!r||r.steps.length<3){warn.push(`${slug}: unreadable, skipped`);continue}
    if(!r.ingredients.length){warn.push(`${slug}: no ingredients, skipped`);continue}
    out.set(slug,r);
  }
  for(const f of fs.readdirSync(path.join(root,'content/studio'))){ if(!f.endsWith('.json')) continue;
    const r=JSON.parse(fs.readFileSync(path.join(root,'content/studio',f))); out.set(r.slug,r); }
  // the same dish published twice: only the kept page is built, the other forwards to it
  const {_note,...merged}=JSON.parse(fs.readFileSync(path.join(root,'content/merged.json'))), about=JSON.parse(fs.readFileSync(path.join(root,'content/descriptions.json')));
  for(const [gone,kept] of Object.entries(merged)){ if(out.has(kept)) out.delete(gone); else { warn.push(`merged.json: ${kept} isn't a recipe, so ${gone} stays`); delete merged[gone]; } }
  const held=new Map(), {_note:_n,_date:timesDate,_waits:waits,...times}=JSON.parse(fs.readFileSync(path.join(root,'content/times.json')));
  for(const [slug,f] of Object.entries(JSON.parse(fs.readFileSync(path.join(root,'content/fixes.json'))))){ const r=out.get(slug); if(!r||!f.when||!JSON.stringify(r).includes(f.when)) continue;
    if(f.hold){out.delete(slug); held.set(slug,f.hold); warn.push(`${slug}: held back, ${f.hold}`); continue}
    if(f.ingredients){const fix=a=>a.map(i=>i in f.ingredients?f.ingredients[i]:i).filter(Boolean); r.ingredients=fix(r.ingredients); r.groups?.forEach(g=>g.items=fix(g.items))}
    if(f.servings) r.servings=f.servings; r.revised=f.date||'';
    if(f.replace) for(const [a,b] of Object.entries(f.replace)){ if(!r.steps.some(s=>s.text.includes(a))) warn.push(`fixes.json: ${slug} has no "${a.slice(0,50)}" to replace`); r.steps.forEach(s=>s.text=s.text.replace(a,()=>b)); }
    if(f.steps){if(f.steps.length!==r.steps.length) throw Error(`fixes.json: ${slug} needs ${r.steps.length} steps`); r.steps.forEach((s,i)=>s.text=f.steps[i])}
    if(f.pics){if(f.pics.length!==r.steps.length) throw Error(`fixes.json: ${slug} needs ${r.steps.length} pics`); r.steps.forEach((s,i)=>s.img=String(f.pics[i]+1).padStart(2,'0'))} // which original picture goes with each step
    warn.push(`${slug}: repaired from content/fixes.json`);}
  const {_note:_m,_date:notesDate,...notes}=JSON.parse(fs.readFileSync(path.join(root,'content/notes.json')));
  for(const s of Object.keys(notes)) if(!out.has(s)) warn.push(`notes.json: no recipe called ${s}`);
  const list=[...out.values()].map(r=>{
    r.notes=notes[r.slug]; if(american(r)) r.revised=[r.revised||'','2026-12-28'].sort().pop(); if(ovenFirst(r)) r.revised='2026-12-29';
    const local=fs.existsSync(path.join(imgDir(r.slug),'00.webp'));
    const base=cfg.museImageBase.replace(/\/$/,'');
    r.shots=[]; r.photo=false;
    if(local){ r.photo='local'; r.steps.forEach((s,i)=>s.n=s.img||String(i+2).padStart(2,'0')); }
    else if(base&&r.coverFile){ r.photo='remote'; r.cover=`${base}/${r.slug}/${r.coverFile}`; r.steps.forEach(s=>s.url=s.file?`${base}/${r.slug}/${s.file}`:''); }
    r.date=seen[r.slug]||r.published||(r.lede!==undefined&&r.order!==undefined?'2026-09-23':today); r.dated=r.date!==today||!!seen[r.slug]||!!r.published; r.about=r.lede||about[r.slug]||r.about||''; if(!r.about) warn.push(`${r.slug}: no description yet, a plain one is used (content/descriptions.json)`);
    // no times in the recipe: use the ones worked out from its method, waiting included
    const w=waits[r.slug], t=Array.isArray(w)?w:!(r.prepTime&&r.cookTime)&&times[r.slug]; // _waits: their own times stand, but the marinating, rising or chilling was never counted
    if(typeof w==='number'){ r.wait=w; r.revised=[r.revised||'',timesDate].sort().pop(); for(const k of ['prepTime','cookTime']) r[k]=r[k].replace(/\s*\+.*$/,''); }
    if(typeof w==='object') r.wait=0;
    if(t){ r.prepTime=human(t[0]); r.cookTime=t[1]?human(t[1]):'No cooking'; r.wait=t[2]; }
    const p=time(r.prepTime),c=time(r.cookTime);
    r.p=p; r.c=c; r.known=!!(r.prepTime&&r.cookTime); if(!r.known) warn.push(`${r.slug}: no times yet (content/times.json)`);
    r.active=r.known?p.min+c.min:0; if(r.known&&!r.wait&&r.allTime) r.wait=Math.max(0,time(r.allTime).min-r.active); // totalTime beyond prep and cooking is waiting
    r.total=r.active+(r.wait||0); r.revised=[r.revised,t?timesDate:'',r.notes?notesDate:'',r.date].filter(Boolean).sort().pop(); r.open=r.wait||typeof w==='number'?false:t?false:p.open||c.open||(p.min+c.min<240&&/overnight|(refrigerat|chill|freeze|marinat|rest)[^.;]{0,25}?((\d+(\s*\d\/\d)?\s*[–-]?\s*)+(hr|hour)|(4[5-9]|[5-9]\d)([–-]\d+)? min)/i.test(r.steps.map(s=>s.text).join(' ')));
    r.groups=r.groups?.length?r.groups:[{title:'',items:r.ingredients}]; r.groups.forEach(g=>{ if(/^ingredients:?$/i.test(g.title)) g.title=''; });
    const words=r.slug+' '+r.ingredients.join(' ')+' '+r.steps.map(s=>s.text).join(' ');
    r.rawFish=RAW_FISH.test(words); r.done=doneness(r.ingredients).filter(d=>!(r.rawFish&&/^Fish/.test(d))); r.rawEgg=RAW_EGG.has(r.slug)||SOFT.test(words);
    r.cslug=slugify(r.country); return r;});
  list.sort((a,b)=>(!!b.photo-!!a.photo)||a.title.localeCompare(b.title));
  return {list,warn,held,merged};
}
export const TAGS={chicken:/chicken(?! (stock|broth|bouillon|powder))/i,beef:/\bbeef(?! (stock|broth))|steak|brisket|ribeye/i,pork:/pork|bacon|pancetta|guanciale|sausage/i,shrimp:/shrimp|prawn/i,fish:/salmon|\bcod\b|haddock|tuna|white fish|fish fillet/i,eggs:/\beggs?\b(?! noodles?)/i,rice:/\brice\b(?! (vinegar|wine|flour|noodle|paper|cake))/i,pasta:/pasta|spaghetti|fettuccine|penne|ziti|lasagna|linguine|macaroni/i,noodles:/noodles|ramen|udon|vermicelli/i,potatoes:/potato(?! starch)/i,tomatoes:/tomato/i,onions:/\bonions?\b/i,garlic:/garlic/i,mushrooms:/mushroom/i,peppers:/bell pepper|(?<!(?:crushed|ground|dried) )(?:red|green) peppers?\b(?! flake|corn)|capsicum/i,cheese:/cheese|mozzarella|cheddar|parmesan|feta|gruy|paneer|halloumi/i,milk:/\bmilk\b(?<!coconut milk)/i,cream:/\bcream\b(?! of)/i,yogurt:/yogh?urt/i,beans:/\bbeans?\b(?! sprout)|chickpea/i,lentils:/lentil|\bdal\b/i,flour:/\bflour\b/i,butter:/butter(?!milk)/i,lemon:/lemon(?!grass)/i,lime:/\blimes?\b/i,ginger:/ginger/i,'soy sauce':/soy sauce/i,'coconut milk':/coconut (milk|cream)/i,cabbage:/cabbage/i,carrots:/carrot/i,spinach:/spinach/i,chocolate:/chocolate|cocoa/i};
export const tagsOf=r=>Object.keys(TAGS).filter(t=>r.ingredients.some(i=>TAGS[t].test(i)));
