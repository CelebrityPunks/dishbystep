// Writes the picture queue at the top of MUSE-DRAFTS.md: every recipe there that has no pictures yet, earliest date first. Run: node tools/picture-queue.mjs
import fs from 'node:fs'; import {load} from '../src/lib.mjs';
const f=new URL('../MUSE-DRAFTS.md',import.meta.url), {list}=load(), by=new Map(list.map(r=>[r.slug,r]));
const s=fs.readFileSync(f,'utf8').replace(/<!-- queue -->[\s\S]*?<!-- \/queue -->\n*/,'');
const M={January:1,February:2,March:3,April:4}, left=[];
for(const m of s.matchAll(/^## (\d+)\. (.+)\n\*\*Slug\*\* `([^`]+)`.*?\*\*Publish by (\w+) (\d+)/gm)){ const r=by.get(m[3]); if(!r?.photo) left.push({n:+m[1],t:m[2],s:m[3],d:`${m[4]} ${m[5]}`,k:(M[m[4]]||9)*100+ +m[5],p:(r?.steps.length||0)+2}); }
left.sort((a,b)=>a.k-b.k||a.n-b.n);
const q=left.length?`<!-- queue -->\n## Picture queue: ${left.length} left\n\nTheir pages are live with the text. Work from the top. Finish one recipe and publish it before you start the next.\n\n| | Recipe | Slug | Pictures live by | Pictures (cover, ingredients, one per step) |\n|---|---|---|---|---|\n${left.map((x,i)=>`| ${i+1} | ${x.n}. ${x.t} | \`${x.s}\` | ${x.d} | ${x.p} |`).join('\n')}\n<!-- /queue -->\n\n`:'';
fs.writeFileSync(f,s.replace(/^(?=## 1\. )/m,()=>q)); console.log(left.length,'recipes waiting for pictures');
