// Kitchen questions typed into the search box: "how long to boil eggs", "can you freeze soup", "buttermilk substitute", "soup too salty".
// ask(help,text) → {top, asked, rest}. help is help.json: u url, t title, n name, a answer, k other words, y kind (use, crowd, cook, last, swap, save, more).
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,''), one=w=>w.length>4&&w.endsWith('oes')?w.slice(0,-2):w.length>4&&w.endsWith('ies')?w.slice(0,-3)+'y':w.length>3&&w.endsWith('s')&&!w.endsWith('ss')?w.slice(0,-1):w;
const words=s=>norm(s).split(/[^a-z0-9]+/).filter(Boolean).map(one);
const KIND=[
 ['use',/\b((?<!\b(?:freez\w*|how long|keep|good|safe)\b.*)left ?overs?(?!.*\b(?:last|keep|good|days?|freez\w*)\b)|stale|use up|extra|what to (?:do|make) with|what (?:can|do|should) i (?:do|make) with)\b/g],
 ['crowd',/\b(per person|per guest|how much|how many(?! minutes)|for a crowd|for \d+ (?:people|guests|adults|kids)|people|guests|crowd|party)\b/g],
 ['swap',/\b(substitut\w*|subs?|instead|replac\w*|swaps?|alternatives?|out of|ran out|dont have)\b/g],
 ['save',/\b(too (?!long)|didnt|wont|broken?|split|burnt|burned|runny|lumpy|grainy|seized|cracked|mushy|overwhipped|fix|rescue|save)/g],
 ['last',/\b(lasts?|keeps?|good for|still good|fridge|refrigerat\w*|freez\w*|frozen|leftovers?|stor(?:e|ed|ing|age)|expir\w*|gone? (?:bad|off)|spoil\w*|safe to eat|days?)\b/g],
 ['cook',/\b(how long|how many minutes|long|times?|minutes?|temp\w*|degrees?|bak(?:e|ed|ing)|boil\w*|roast(?:ing)?|grill\w*|broil\w*|when is|done)\b/g]];
const FILL=new Set(words('a an the and or of in on for to with my i me how do does did it is are be can could you your will what whats when should at from after before cook cooked cooking make making left out have use using much many per pound oven pan stove lb pound ounce oz inch recipe raw fresh best way up need buy serve feed there cup tablespoon teaspoon'));
export function ask(help,text){ const t=norm(text).replace(/\b(crock ?pots?|slow cook(?!er)\w*)\b/g,'slow cooker').replace(/^.*\b(?:(?:tablespoons?|teaspoons?|tbsps?|tsps?|cups?|ounces?|oz|fl oz|pints?|quarts?|gallons?|grams?|sticks?|ml|lit(?:er|re)s?|pounds?|lbs?)\b.*\b(?:in|to|is|are|make|into)\b.*\b(?:tablespoons?|teaspoons?|tbsps?|tsps?|cups?|ounces?|oz|pints?|quarts?|gallons?|grams?|sticks?|ml|lit(?:er|re)s?|pounds?|lbs?)|celsius|gas mark|(?:kitchen|cooking|baking|measur\w*) (?:conver\w*|measure\w*))\b.*$/,'convertunit').replace(/^(?=.*air ?fryer)(?=.*\b(?:conver\w*|oven|instead)\b).*$/,'airconvert').replace(/\b(?:baking |cake )?(?:pan|tin|dish) (?:sizes?|conver\w*|substitut\w*|swaps?)\b/g,'pansize'), hit=KIND.find(([,re])=>t.search(re)>=0), kind=hit?.[0];
  let rest=t; if(hit) rest=t.replace(kind==='save'?/$^/:hit[1],' '); if(kind==='last') rest=rest.replace(KIND.at(-1)[1],' ');
  const w=[...new Set(words(rest))].filter(x=>!FILL.has(x)&&!/^\d+$/.test(x)); if(!w.length) return {top:[],asked:false,rest:''};
  // "roast chicken" is a dish and "how long to roast chicken" is a question
  const plain=kind==='cook'&&!/\b(how|long|times?|minutes?|temp\w*|degrees?|when|done)\b/.test(t), all=words(t);
  const got=help.map(h=>{ const n=words(h.n), k=words(`${h.n} ${h.t} ${h.k}`); let s=0, miss=0; for(const x of w){ const p=x.length>3; if(n.some(y=>y===x||p&&y.startsWith(x))) s+=3; else if(k.some(y=>y===x||p&&y.startsWith(x))) s+=1; else miss++ }
    if(kind){ if(h.y===kind) s+=2; else if(!(kind==='cook'&&h.u.includes('safe-cooking'))) return null } return miss?null:{h,s:s-n.length*.05+all.filter(x=>!w.includes(x)&&!FILL.has(x)&&words(h.t).some(y=>y===x)).length*.4,name:w.every(x=>n.some(y=>y===x||x.length>3&&y.startsWith(x)))} }).filter(Boolean).filter(x=>kind||x.name&&(x.h.y!=='swap'||words(x.h.n).every(y=>w.includes(y)))||x.h.y==='more'||w.includes('fryer')||w.includes('slow')).sort((a,b)=>b.s-a.s);
  return {top:got.filter(x=>x.s>got[0].s-1.8).slice(0,2).map(x=>x.h),asked:!!kind&&!plain&&!!got.length,rest:w.join(' ')} }
