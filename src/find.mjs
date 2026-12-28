// The search on the wall. Followers type what they half remember from a video, so spelling, filler words and other names are forgiven.
// find(list,text) → {hits, exact}. exact is false when nothing matched as typed and these are the closest dishes.
export const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,'').replace(/đ/g,'d').replace(/ł/g,'l');
const words=s=>norm(s).split(/[^a-z0-9]+/).filter(Boolean);
const FILLER=new Set('a an the and n of in on for to with my your i me how do you make making made cook cooking recipe recipes easy best simple quick homemade authentic real viral tiktok video dish food step by'.split(' '));
// other names → words our titles use
const ALSO=[['potstickers','gyoza dumplings'],['pot stickers','gyoza dumplings'],['potsticker','gyoza dumplings'],['spag bol','spaghetti bolognese'],['gyro','gyros'],['bubble tea','boba'],['burger','cheeseburger burger'],['burgers','cheeseburger burger'],['hamburger','cheeseburger burger'],['egg rolls','lumpia spring rolls'],['egg roll','lumpia spring rolls'],['dubai bar','dubai chocolate'],['korean bbq','bulgogi galbi'],['soup dumpling','soup dumplings'],['xiao long bao','soup dumplings'],['xiaolongbao','soup dumplings'],['pad kra pow','pad kra pao'],['pad krapow','pad kra pao'],['basil chicken','pad kra pao'],['quesabirria','birria'],['elote','street corn'],['macaroni','mac cheese'],['macaroni cheese','mac cheese'],['garlic knots','garlic bread'],['california roll','sushi'],['cottage pie','shepherds pie'],['calamari','fried shrimp'],['chicken nuggets','popcorn chicken karaage'],['nuggets','popcorn chicken karaage'],['chicken tenders','fried chicken'],['chicken strips','fried chicken'],['lava cake','lava cakes'],['doughnuts','donuts'],['doughnut','donuts'],['fries','frites poutine'],['yoghurt','yogurt'],['prawn','shrimp'],['prawns','shrimp'],['aubergine','eggplant'],['courgette','zucchini'],['coriander','cilantro'],['mince','ground beef'],['parmigiana','parmesan'],['chicken parmigiana','chicken parmesan'],['parmo','parmesan'],['mashed potatoes','mash'],['mashed potato','mash'],['stake','steak'],['fettuccine alfredo','alfredo'],['fettucine alfredo','alfredo'],['fetuccine alfredo','alfredo']];
const near=(a,b)=>{ // edit distance, a swap of two letters counts once
  const d=Array.from({length:a.length+1},(_,i)=>[i]); for(let j=1;j<=b.length;j++) d[0][j]=j;
  for(let i=1;i<=a.length;i++) for(let j=1;j<=b.length;j++){ d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]!==b[j-1])); if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1]) d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1) }
  return d[a.length][b.length] };
const slack=n=>n<4?0:n<7?1:2;
const ready=new WeakMap, prep=r=>{ let p=ready.get(r); if(!p){ p={t:norm(r.t),k:norm(`${r.t} ${r.c} ${r.g.join(' ')}`),tw:words(r.t),w:[...new Set(words(`${r.t} ${r.c} ${r.g.join(' ')}`))]}; p.join=p.t.replace(/[^a-z0-9]/g,''); ready.set(r,p) } return p };
const one=x=>x.length>4&&x.endsWith('ies')?x.slice(0,-3):x.length>3&&x.endsWith('s')&&!x.endsWith('ss')?x.slice(0,-1):x;
// how well one typed word fits a dish: 0 is not at all. A word in the title beats one in the ingredients.
function fit(x,p,loose){ const s=one(x);
  if(p.tw.some(w=>w===x||one(w)===s)) return 6; if(p.tw.some(w=>w.startsWith(s))) return 5; if(p.t.includes(s)) return 4; if(p.w.some(w=>w.startsWith(s))) return 3; if(p.k.includes(s)) return 2;
  if(!loose||x.length<4) return 0; const ok=slack(x.length), hit=ws=>ws.some(w=>w[0]===x[0]||x.length>5?Math.abs(w.length-x.length)<=ok&&near(x,w)<=ok:false)||(x.length>4&&ws.some(w=>w.length>x.length&&near(x,w.slice(0,x.length))<=1));
  return hit(p.tw)?3:hit(p.w)?1:0 }
export function find(list,text){ const all=words(text), kept=all.filter(x=>!FILLER.has(x)), ask=kept.length?kept:all; if(!ask.length) return {hits:[],exact:true};
  const rank=(ws,loose,need)=>list.map(r=>{ const p=prep(r), f=ws.map(x=>fit(x,p,loose)), n=f.filter(Boolean).length; return {r,n,v:f.reduce((a,b)=>a+b,0)-p.tw.length*.05+(r.p?.1:0)} }).filter(x=>x.n>=need).sort((a,b)=>b.n-a.n||b.v-a.v);
  let l=rank(ask,false,ask.length); const said=ask.join(' '), glued=said.replace(/ /g,'');
  const also=ALSO.filter(([a])=>said===a||` ${said} `.includes(` ${a} `)&&!l.length); // other names: added after what matched as typed
  if(also.length){ const seen=new Set(l.map(x=>x.r)); for(const [a,b] of also){ const rest=words(said.replace(a,'')), m=list.filter(r=>{ const p=prep(r), bs=b.split(' '); return !seen.has(r)&&(bs.every(w=>p.tw.includes(w))||bs.some(w=>w.length>4&&p.tw.includes(w)&&!['fried','chicken','spring','ground','street','soup','bread'].includes(w)))&&rest.every(x=>fit(x,p,true)) }); m.forEach(r=>{ seen.add(r); l.push({r}) }) } }
  if(l.length) return {hits:l.map(x=>x.r),exact:true};
  if(glued.length>4){ const g=list.filter(r=>prep(r).join.includes(glued)); if(g.length) return {hits:g,exact:true} }
  l=rank(ask,true,ask.length); if(!l.length&&ask.length>1){ l=rank(ask,true,1); const top=l[0]?.n; l=l.filter(x=>x.n===top&&x.v>=l[0].v-2).slice(0,12) }
  return {hits:l.slice(0,24).map(x=>x.r),exact:false} }
