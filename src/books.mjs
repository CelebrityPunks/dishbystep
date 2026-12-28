// The bookshelf: which recipe lives in which book. Every recipe belongs to at most one book, so no buyer pays for the same recipe twice.
import fs from 'node:fs'; import path from 'node:path'; import {root,cfg,esc} from './lib.mjs';
export function loadBooks(list,held=new Map()){
  const raw=JSON.parse(fs.readFileSync(path.join(root,'content/books.json'))), by=new Map(list.map(r=>[r.slug,r])), owner=new Map(), links=cfg.bookLinks||{};
  const books=raw.books.map(b=>{ const slugs=b.slugs.split(/\s+/);
    for(const s of slugs){ if(!by.has(s)&&!held.has(s)) throw Error(`books.json: ${b.id} lists "${s}", which isn't a recipe`);
      if(owner.has(s)) throw Error(`books.json: ${s} is in both ${owner.get(s)} and ${b.id}`); owner.set(s,b.id); }
    const rs=slugs.map(s=>by.get(s)).filter(Boolean), need=slugs.filter(s=>by.get(s)?.photo!=='local');
    if(b.cover&&!slugs.includes(b.cover)) throw Error(`books.json: the cover of ${b.id} isn't one of its recipes`);
    return {...b,slugs,rs,need,ready:!need.length,link:links[b.id]||'',printLink:cfg.printLinks?.[b.id]||''}; });
  return {books,library:{...raw.library,link:links.library||'',count:owner.size},sampler:raw.sampler,bookOf:slug=>books.find(b=>b.id===owner.get(slug))};
}
// One cover design, used by the site, the PDFs and the shop pictures. Sizes are in cqw so it scales with its box.
export const cover=(b,img,tag='h3')=>{ const words=b.title.split(' '), long=Math.max(...words.map(w=>w.length)), linesAt=z=>words.reduce((a,w)=>{const c=(a[a.length-1]+' '+w).trim(); c.length*z*.47<=90.5?a[a.length-1]=c:a.push(w); return a},['']).length;
  let size=Math.min(24,Math.floor((long>10?186:150)/long)); while(linesAt(size)>2&&size>15) size--; // three lines or more would run into the food
  return `<div class="cvr${img?'':' type'}" style="--c:${b.color};--i:${b.ink};--fs:${size}cqw">${img?`<img src="${img}" alt="" loading="lazy">`:''}<div class="ct"><${tag}>${esc(b.title)}</${tag}></div><div class="cf"><p>${esc(b.sub)}</p><b>DishByStep</b><span>${b.slugs.length} recipes</span></div></div>`};
export const coverCSS=`.cvr{container-type:inline-size;position:relative;aspect-ratio:8.5/11;background:var(--c);color:var(--i);overflow:hidden}.cvr img{position:absolute;inset:auto 0 0;width:100%;height:70%;object-fit:cover;object-position:50% 92%;-webkit-mask:linear-gradient(transparent,#000 26%);mask:linear-gradient(transparent,#000 26%)}.cvr .ct{position:absolute;inset:0;padding:6.5cqw 6.5cqw 0}.cvr .ct :is(h1,h2,h3){margin:0;font:400 var(--fs)/.82 Rakkas,R;letter-spacing:-.01em;color:inherit;max-width:none}.cvr .cf{position:absolute;left:0;right:0;bottom:0;padding:16cqw 6.5cqw 4.5cqw;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;color:#fff7e6;background:linear-gradient(transparent,rgba(6,12,9,.55) 45%,rgba(6,12,9,.82))}.cvr .cf p{flex:0 0 100%;text-wrap:balance;margin:0 0 3cqw;font:600 4.1cqw/1.25 Schibsted,S;color:inherit}.cvr .cf b{font:400 4.6cqw/1 Rakkas,R}.cvr .cf span{font:600 3.2cqw/1.4 Schibsted,S}.cvr.type .cf{color:inherit;background:none}.cvr.type .ct{display:flex;flex-direction:column;justify-content:center;padding-bottom:16cqw}`;
