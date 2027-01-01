// Writes the picture queue at the top of MUSE-DRAFTS.md: every recipe there that has no pictures yet, earliest date first. Run: node tools/picture-queue.mjs
import fs from 'node:fs'; import {load} from '../src/lib.mjs';
const f=new URL('../MUSE-DRAFTS.md',import.meta.url), {list}=load(), by=new Map(list.map(r=>[r.slug,r]));
const s=fs.readFileSync(f,'utf8').replace(/<!-- queue -->[\s\S]*?<!-- \/queue -->\n*/,'');
const M={January:1,February:2,March:3,April:4}, left=[];
for(const m of s.matchAll(/^## (\d+)\. (.+)\n\*\*Slug\*\* `([^`]+)`.*?\*\*Publish by (\w+) (\d+)/gm)){ const r=by.get(m[3]); if(!r?.photo) left.push({n:+m[1],t:m[2],s:m[3],d:`${m[4]} ${m[5]}`,k:(M[m[4]]||9)*100+ +m[5],p:(r?.steps.length||0)+2}); }
left.sort((a,b)=>a.k-b.k||a.n-b.n);
const q=left.length?`<!-- queue -->\n## Picture queue: ${left.length} left\n\nTheir pages are live with the text. Work from the top. Finish one recipe and publish it before you start the next.\n\n| | Recipe | Slug | Pictures live by | Pictures (cover, ingredients, one per step) |\n|---|---|---|---|---|\n${left.map((x,i)=>`| ${i+1} | ${x.n}. ${x.t} | \`${x.s}\` | ${x.d} | ${x.p} |`).join('\n')}\n<!-- /queue -->\n\n`:'';
fs.writeFileSync(f,s.replace(/^(?=## 1\. )/m,()=>q)); console.log(left.length,'recipes waiting for pictures');
// one short, plain file per recipe that still needs pictures, numbered in the order to make them
const dir=new URL('../pictures-to-make/',import.meta.url), want=new Set(['README.md']); fs.mkdirSync(dir,{recursive:true});
const had=new Map(fs.readdirSync(dir).map(n=>n.match(/^(\d+)-(.+)\.md$/)).filter(Boolean).map(m=>[m[2],m[1]])); let top=Math.max(0,...[...had.values()].map(Number)); // a file keeps its number, so nobody loses their place
left.forEach((x,i)=>{ const b=s.slice(s.indexOf(`\n## ${x.n}. `)+1).split(/\n## (?=\d+\. )/)[0], cut=b.indexOf('**Steps**'), end=b.indexOf('**If it goes wrong**'), name=`${had.get(x.s)||String(++top).padStart(2,'0')}-${x.s}.md`; want.add(name);
  const ing=[...b.slice(0,cut).matchAll(/^(- .*|\*\*[^*]+\*\*)$/gm)].map(m=>m[1].replace(/^\*\*(.*)\*\*$/,'\n### $1\n')), steps=[...b.slice(cut,end<0?undefined:end).matchAll(/^(\d+)\. (.*)\n\s+→ (.*)$/gm)];
  if(cut<0||!ing.length||steps.length+2!==x.p) console.log('CHECK',x.s,ing.length,steps.length,x.p);
  fs.writeFileSync(new URL(name,dir),`# ${x.t}\n\nThe recipe is already live: https://dishbystep.com/recipes/${x.s}/\n\nPictures needed: ${x.p}, in \`muse-photos/${x.s}/\` on the photos branch. The cover, the ingredients, and one for each step.\n\nDate: ${x.d}\n\n## Ingredients\n\n${ing.join('\n')}\n\n## Steps\n\n${steps.map(m=>`${m[1]}. ${m[2]}\n   Picture: ${m[3]}\n`).join('\n')}`); });
for(const n of fs.readdirSync(dir)) if(!want.has(n)) fs.unlinkSync(new URL(n,dir));
fs.writeFileSync(new URL('README.md',dir),`# Recipes that need pictures\n\n${left.length} files, one per recipe, numbered in the order to make them. The recipe pages are already live with finished text.\n\nA recipe is done when its pictures are on the photos branch. Its file is then removed from this folder.\n`);
