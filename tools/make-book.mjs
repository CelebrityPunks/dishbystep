// Builds the paid books and the free sampler as PDFs, OUTSIDE this public repo.
// SHARP_DIR=... node tools/make-book.mjs            every book whose photos are all in, plus the sampler
//               node tools/make-book.mjs --status   what each book is still waiting for
//               node tools/make-book.mjs --print [id...]   spiral-bound print edition (interior + cover) for Lulu, US Letter with bleed; needs macOS 26, or ENLARGE=script.py (in.png out.png) elsewhere
//               node tools/make-book.mjs --proof [id...]   reading copies of unfinished books, with blanks where photos are missing
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import {createRequire} from 'node:module'; import {execFileSync} from 'node:child_process'; import {pathToFileURL} from 'node:url';
import {root,esc,load,imgDir} from '../src/lib.mjs'; import {loadBooks,cover,coverCSS} from '../src/books.mjs'; import {pagesCSS,printCSS,bookPages,backPicks,backCover,backCSS} from '../src/pages.mjs';
const fonts=`@font-face{font-family:S;src:url(${pathToFileURL(path.join(root,'src/fonts/schibsted.woff2')).href});font-weight:400 900}@font-face{font-family:R;src:url(${pathToFileURL(path.join(root,'src/fonts/rakkas.woff2')).href})}`;
const args=process.argv.slice(2), sharp=args[0]==='--status'?null:createRequire(path.join(process.env.SHARP_DIR||root,'package.json'))('sharp'), out=path.join(os.homedir(),'dishbystep-products'), work=path.join(out,'.work');
const chrome=process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'; fs.mkdirSync(work,{recursive:true});
const {list,held}=load(), shelf=loadBooks(list,held);
if(args[0]==='--status'){for(const b of shelf.books) console.log(`${b.ready?'READY  ':'waiting'} ${b.title.padEnd(28)} ${String(b.slugs.length-b.need.length).padStart(2)}/${b.slugs.length} photographed${b.link?'  on sale':''}`); process.exit()}
const blank=`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><path fill="#dcd6c8" d="M0 0h10v10H0z"/></svg>')}`;
const jpg=async(r,n,kind)=>{if(r.photo!=='local') return blank; const f=path.join(work,`${r.slug}-${n}-${kind}.jpg`); if(!fs.existsSync(f)){const s=sharp(path.join(imgDir(r.slug),n+'.webp')); await (kind==='full'?s.resize(1100,1424,{fit:'cover',position:'bottom'}):s.extract(await box(r,n)).resize(kind==='sqp'?460:330,kind==='sqp'?460:330)).jpeg({quality:kind==='full'?80:kind==='sqp'?84:76,mozjpeg:true}).toFile(f)} return pathToFileURL(f).href};
const box=async(r,n)=>{const m=await sharp(path.join(imgDir(r.slug),n+'.webp')).metadata(); return {left:0,top:Math.round((m.height-m.width)*.92),width:m.width,height:m.width}};
// Full-page photos need about 2600 px across in print; the originals are about 900, so they go through tools/enlarge.swift once and are kept.
const big=async r=>{ const dir=path.join(out,'.print-photos'), f=path.join(dir,r.slug+'.jpg'); if(!fs.existsSync(f)){ fs.mkdirSync(dir,{recursive:true}); const bin=path.join(dir,'enlarge'), a=path.join(dir,'in.png'), z=path.join(dir,'out.png');
    if(!process.env.ENLARGE&&!fs.existsSync(bin)) execFileSync('swiftc',['-O',path.join(root,'tools/enlarge.swift'),'-o',bin],{stdio:'inherit'});
    const st=path.join(os.homedir(),'Desktop/SetupClawAgents/food-recipe-studio/recipes',r.slug,'images'), own=fs.existsSync(st)&&fs.readdirSync(st).find(x=>/^00.*\.png$/.test(x)); let src;
    if(own) src=path.join(st,own); else try{ src=execFileSync('git',['-C',root,'show',`origin/photos:muse-photos/${r.slug}/${r.coverFile}`],{maxBuffer:5e7,stdio:['ignore','pipe','ignore']}) }catch{ src=path.join(imgDir(r.slug),'00.webp') }
    await sharp(src).png().toFile(a); process.env.ENLARGE?execFileSync('python3',[process.env.ENLARGE,a,z],{stdio:'ignore'}):execFileSync(bin,[a,z],{stdio:'ignore'}); await sharp(z).resize(2625,3375,{fit:'cover',position:'bottom'}).jpeg({quality:86,mozjpeg:true,chromaSubsampling:'4:4:4'}).toFile(f); fs.rmSync(a);fs.rmSync(z) } return pathToFileURL(f).href};
async function make(file,b,o={}){
  const pages=await bookPages(b,{full:r=>o.print?big(r):jpg(r,'00','full'),sq:(r,n)=>jpg(r,n,o.print?'sqp':'sq')},o), h=`<!doctype html><html lang="en"><meta charset="utf-8"><title>${esc(b.title)}</title><style>${fonts}@page{size:${o.print?'8.75in 11.25in':'8.5in 11in'};margin:0}body{margin:0;-webkit-print-color-adjust:exact}${pagesCSS}${o.print?printCSS:''}</style>${pages.join('')}</html>`;
  const f=path.join(work,file.replace('/','-')+'.html'), pdf=path.join(out,file+'.pdf'); fs.writeFileSync(f,h);
  execFileSync(chrome,['--headless=new','--disable-gpu','--no-pdf-header-footer','--allow-file-access-from-files',`--print-to-pdf=${pdf}`,pathToFileURL(f).href],{stdio:'ignore',timeout:300000});
  console.log(pdf,(fs.statSync(pdf).size/1e6).toFixed(1)+' MB',b.rs.length,'recipes'); return f;}
// The cover picture with its fade into the cover color already mixed in: some PDF software draws a hairline along the edge of a see-through fade.
async function faded(b,r){ const w=2588,h=Math.round(11.25*300*.7),f=path.join(work,b.id+'-faded.jpg'), src=path.join(out,'.print-photos',r.slug+'.jpg'); await big(r);
  const m=await sharp(src).metadata(), sh=Math.round(m.width*h/w), top=Math.round((m.height-sh)*.92);
  const px=await sharp(src).extract({left:0,top,width:m.width,height:sh}).resize(w,h).removeAlpha().raw().toBuffer(), c=[1,3,5].map(i=>parseInt(b.color.slice(i,i+2),16));
  for(let y=0,n=h*.26;y<n;y++) for(let x=0,i=y*w*3;x<w*3;x++,i++) px[i]=Math.round(c[x%3]+(px[i]-c[x%3])*y/n);
  await sharp(px,{raw:{width:w,height:h,channels:3}}).jpeg({quality:93,chromaSubsampling:'4:4:4'}).toFile(f); return pathToFileURL(f).href; }
// Lulu's coil cover: one 17.25 x 11.25 in sheet, back then front, 1/8 in bleed, nothing important within 1/2 in of the trim, barcode corner left clear.
async function wrap(b){ const cr=b.rs.find(r=>r.slug===b.cover), f=path.join(work,b.id+'-wrap.html'), pdf=path.join(out,'print',b.id+'-cover.pdf');
  const sq=await Promise.all(backPicks(b).map(async r=>{const g=path.join(work,r.slug+'-back.jpg'); if(!fs.existsSync(g)) await sharp(path.join(imgDir(r.slug),'00.webp')).extract(await box(r,'00')).resize(700,700).jpeg({quality:88}).toFile(g); return pathToFileURL(g).href}));
  fs.writeFileSync(f,`<!doctype html><meta charset="utf-8"><style>${fonts}@page{size:17.25in 11.25in;margin:0}*{box-sizing:border-box}body{margin:0;width:17.25in;height:11.25in;display:flex;overflow:hidden;-webkit-print-color-adjust:exact}${coverCSS}${backCSS}.cvr{width:8.625in;height:11.25in;aspect-ratio:auto}.cvr img{-webkit-mask:none;mask:none}.cvr .ct{padding:.8in .7in 0 .8in}.cvr .cf{padding:1.6in .75in .72in .8in}</style>${backCover(b,sq)}${cover(b,cr?await faded(b,cr):'')}`.replace(' loading="lazy"',''));
  execFileSync(chrome,['--headless=new','--disable-gpu','--no-pdf-header-footer','--allow-file-access-from-files',`--print-to-pdf=${pdf}`,pathToFileURL(f).href],{stdio:'ignore',timeout:180000}); console.log(pdf,(fs.statSync(pdf).size/1e6).toFixed(1)+' MB'); }
if(args[0]==='--print'){ fs.mkdirSync(path.join(out,'print'),{recursive:true}); const ids=args.slice(1); for(const b of shelf.books) if(b.ready&&(!ids.length||ids.includes(b.id))){ await make('print/'+b.id+'-interior',b,{print:true}); await wrap(b); } }
else if(args[0]==='--proof'){ const ids=args.slice(1); for(const b of shelf.books) if(ids.length?ids.includes(b.id):!b.ready) await make(b.id+'-PROOF',b,{proof:true}); }
else { for(const b of shelf.books) if(b.ready){ await make(b.id,b);
    const cr=list.find(r=>r.slug===b.cover), h=path.join(work,b.id+'-cover.html'); // shop pictures for Gumroad
    fs.writeFileSync(h,`<!doctype html><meta charset="utf-8"><style>${fonts}body{margin:0}.cvr{width:1275px}${coverCSS}</style>${cover(b,cr?await jpg(cr,'00','full'):'')}`.replace(' loading="lazy"',''));
    execFileSync(chrome,['--headless=new','--disable-gpu','--hide-scrollbars','--allow-file-access-from-files','--window-size=1275,1650',`--screenshot=${path.join(out,b.id+'-cover.png')}`,pathToFileURL(h).href],{stdio:'ignore',timeout:60000}); }
  await make('five-fast-dinners',{id:'sampler',title:'Five fast dinners',sub:'Every step pictured, all in 35 minutes or less',slugs:shelf.sampler,rs:shelf.sampler.map(s=>list.find(r=>r.slug===s))},{sampler:true}); }
