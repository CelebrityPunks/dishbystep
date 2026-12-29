// The dish tile, shared by the build (which bakes today's wall into the page) and the browser (search, magnets, "put up more").
// r is a row of data.json: s slug, t title, c country, p number of photos, f food, h frame height, y where the dish sits.
export const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
export const down=(y,h)=>Math.max(0,Math.min(1,(y*1.778-h/2)/(1.778-h)))*100;
export const RIBBON='<svg viewBox="0 0 16 20" aria-hidden="true"><path d="M2 1.5h12v16.2l-6-4.4-6 4.4z"/></svg>';
export const frame=(src,h,y,{srcset='',lazy=true,alt='',first=false}={})=>`<span class="w-ph" style="aspect-ratio:1/${h.toFixed(3)};--p:${down(y,h).toFixed(0)}%"><img src="${src}"${srcset?` srcset="${srcset}" sizes="(max-width:760px) 45vw, 320px"`:''} alt="${alt}"${lazy?' loading="lazy"':''}${first?' fetchpriority="high"':''} decoding="async" draggable="false"></span>`;
export function dish(r,n,b,{lazy=true}={}){ if(!r.p) return `<div class="wt w-dish"><a class="w-plain p${r.s.length%4}" href="${b}recipes/${r.s}/"><b>${esc(r.t)}</b></a></div>`;
  const h=Math.min(1.5,(r.h||1.2)*[1,1.2,1.08,1.3][n%4]), u=f=>`${b}images/${r.s}/${f}.webp`;
  return `<div class="wt w-dish" data-s="${r.s}" data-n="${r.p}"><a href="${b}recipes/${r.s}/">${frame(u('00-s'),h,r.y||.64,{srcset:`${u('00-s')} 380w, ${u('00-m')} 560w, ${u('00')} 900w`,lazy,first:n<2&&!lazy})}<b>${esc(r.t)}</b></a><button class="w-keep" data-keep="${r.s}" aria-pressed="false" aria-label="Save ${esc(r.t)}">${RIBBON}</button></div>`; }
