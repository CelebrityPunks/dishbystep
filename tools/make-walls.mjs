// Authoring step: finds each kitchen's plaster colour, and packs the 38 table kitchens into one small atlas.
import fs from 'node:fs'; import path from 'node:path'; import {createRequire} from 'node:module'; import {root,imgDir} from '../src/lib.mjs';
const sharp=createRequire(path.join(process.env.SHARP_DIR||root,'package.json'))('sharp'); const out={};
const lin=c=>{c/=255;return c<=.03928?c/12.92:((c+.055)/1.055)**2.4}, Lum=c=>.2126*lin(c[0])+.7152*lin(c[1])+.0722*lin(c[2]), con=(a,b)=>{const x=Lum(a),y=Lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const mode=async(slug,x0,x1,y0,y1)=>{const im=sharp(path.join(imgDir(slug),'00-s.webp')),m=await im.metadata();
  const {data,info}=await im.extract({left:Math.round(m.width*x0),top:Math.round(m.height*y0),width:Math.round(m.width*(x1-x0)),height:Math.round(m.height*(y1-y0))}).removeAlpha().raw().toBuffer({resolveWithObject:true});
  const h=new Map(); for(let i=0;i<data.length;i+=info.channels){const k=(data[i]>>4)<<8|(data[i+1]>>4)<<4|data[i+2]>>4;const e=h.get(k)||[0,0,0,0];e[0]++;e[1]+=data[i];e[2]+=data[i+1];e[3]+=data[i+2];h.set(k,e)}
  const top=[...h.values()].sort((a,b)=>b[0]-a[0]).slice(0,4),n=top.reduce((s,e)=>s+e[0],0); return [1,2,3].map(j=>top.reduce((s,e)=>s+e[j],0)/n)};
const REGION={'haitian-griot-pikliz':[.36,.62,.03,.2],'turkish-menemen':[.4,.7,.02,.12]};
const DARK=[22,20,16],CREAM=[255,247,230];
for(const slug of ['images','muse-images'].flatMap(d=>fs.existsSync(path.join(root,d))?fs.readdirSync(path.join(root,d)):[])){ if(!fs.existsSync(path.join(imgDir(slug),'00-s.webp')))continue;
  { const full=path.join(imgDir(slug),'00.webp'), mid=path.join(imgDir(slug),'00-m.webp'); // the cover at the size a phone shows it
    if(fs.existsSync(full)&&(!fs.existsSync(mid)||fs.statSync(mid).mtimeMs<fs.statSync(full).mtimeMs)) await sharp(full).resize({width:560,withoutEnlargement:true}).webp({quality:60}).toFile(mid); }
  const wall=await mode(slug,...(REGION[slug]||[.12,.88,.06,.40])); // push the plaster just far enough to read on: darker keeps its colour, lighter turns chalky
  const push=(ink,to,min)=>{let pg=[...wall],k=0;while(con(pg,ink)<min&&k++<60)pg=pg.map((c,j)=>to?c+(to[j]-c)*.04:c*.965);return{pg,ink,cost:Math.hypot(...pg.map((c,j)=>c-wall[j]))*(to?1.7:1)}};
  const {pg:page,ink}=[push(DARK,[255,250,240],7),push(CREAM,null,6.2)].sort((a,b)=>a.cost-b.cost)[0]; const hex=c=>'#'+c.map(v=>Math.round(v).toString(16).padStart(2,'0')).join(''); out[slug]={w:hex(wall),bg:hex(page),ink:hex(ink)}; }
// how each photo is framed on the wall: [height of the crop as a multiple of its width, how far down the dish sits 0-1]
const frameFor=async slug=>{const W=90,H=160,d=await sharp(path.join(imgDir(slug),'00-s.webp')).removeAlpha().resize(W,H,{fit:'fill'}).raw().toBuffer(),row=new Float64Array(H);
  for(let y=1;y<H;y++)for(let x=1;x<W;x++){const p=(y*W+x)*3;let e=0;for(let k=0;k<3;k++)e+=Math.abs(d[p+k]-d[p-3+k])+Math.abs(d[p+k]-d[p-W*3+k]);row[y]+=Math.max(0,e-24)*(x>9&&x<81?1:.35)}
  const t=row.reduce((a,b)=>a+b,0);let c=0,a=0,b=H;for(let y=0;y<H;y++){c+=row[y];if(!a&&c>t*.05)a=y;if(b===H&&c>t*.95)b=y}
  return [+Math.max(.98,Math.min(1.5,(b-a)/H*1.778*1.16)).toFixed(2),+((a+b)/2/H).toFixed(3)]};
// largest clear patch of plaster (2:1) for the painted greeting, as [x, y from bottom, w, h]
const boxFor=async(slug,wall)=>{const im=sharp(path.join(imgDir(slug),'00-s.webp')),m=await im.metadata(),W=95,H=Math.round(W*m.height/m.width);const {data,info}=await im.resize(W,H).removeAlpha().raw().toBuffer({resolveWithObject:true});
  const L=c=>(c[0]*.299+c[1]*.587+c[2]*.114)/255,wl=L(wall),wn=wall.map(c=>c/255/(wl+.03)),I=new Float64Array((W+1)*(H+1));
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=[0,1,2].map(j=>data[(y*W+x)*info.channels+j]),l=L(c),dd=Math.hypot(...c.map((v,j)=>v/255/(l+.03)-wn[j]));const ok=dd<.27&&l/wl>.5&&l/wl<1.7?1:0;I[(y+1)*(W+1)+x+1]=ok+I[y*(W+1)+x+1]+I[(y+1)*(W+1)+x]-I[y*(W+1)+x]}
  let best=[-1];for(let w=.42;w<=.861;w+=.04){const pw=Math.round(w*W),ph=Math.round(pw/2);for(let y=Math.round(H*.135);y+ph<H*.5;y+=2)for(let x=Math.round(W*.06);x+pw<=W*.94;x+=2){const a=(I[(y+ph)*(W+1)+x+pw]-I[y*(W+1)+x+pw]-I[(y+ph)*(W+1)+x]+I[y*(W+1)+x])/(pw*ph);const sc=w*Math.pow(a,7)*(1-Math.abs(x+pw/2-W/2)/W*.35);if(sc>best[0])best=[sc,x/W,1-(y+ph)/H,w,ph/H,a]}}
  return best.slice(1).map(v=>+v.toFixed(3))};
const T0=new Set(JSON.parse(fs.readFileSync(path.join(root,'content/table.json'))).map(t=>t.slug));
for(const slug in out){const h=out[slug].w,b=await boxFor(slug,[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)));out[slug].b=b[4]<.8?null:b.slice(0,4);out[slug].f=await frameFor(slug);if(b[4]<.85&&T0.has(slug))console.log('busy wall',slug,b.join())}
fs.writeFileSync(path.join(root,'content/walls.json'),JSON.stringify(out,null,0).replace(/\},/g,'},\n'));
const T=JSON.parse(fs.readFileSync(path.join(root,'content/table.json'))),w=200,h=356,cols=19;
await sharp({create:{width:w*cols,height:h*2,channels:3,background:'#000'}}).composite(await Promise.all(T.map(async(t,i)=>({input:await sharp(path.join(imgDir(t.slug),'00.webp')).resize(w,h,{fit:'fill'}).toBuffer(),left:(i%cols)*w,top:Math.floor(i/cols)*h})))).webp({quality:68}).toFile(path.join(root,'src/atlas.webp'));
console.log(Object.keys(out).length,'walls; atlas',fs.statSync(path.join(root,'src/atlas.webp')).size);
