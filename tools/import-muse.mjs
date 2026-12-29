// Turns the step photos Muse pushes to the `photos` branch into site images in muse-images/ (not committed; the deploy job rebuilds them).
// SHARP_DIR=... node tools/import-muse.mjs [folder holding muse-photos]   (without a folder it reads origin/photos from git)
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import {createRequire} from 'node:module'; import {execFileSync} from 'node:child_process'; import {root,load} from '../src/lib.mjs';
const sharp=createRequire(path.join(process.env.SHARP_DIR||root,'package.json'))('sharp'), out=path.join(root,'muse-images');
let src=process.argv[2]&&path.resolve(process.argv[2]), tmp;
if(!src){ tmp=fs.mkdtempSync(path.join(os.tmpdir(),'muse-')); src=tmp; const tar=path.join(tmp,'p.tar'); execFileSync('git',['-C',root,'archive','-o',tar,'origin/photos','muse-photos']); execFileSync('tar',['-xf',tar,'-C',tmp]); }
src=path.join(src,'muse-photos'); const {list,held}=load(), by=new Map(list.map(r=>[r.slug,r])), pad=i=>String(i).padStart(2,'0'), jobs=[], notes=[], seams=JSON.parse(fs.readFileSync(path.join(root,'content/photo-seams.json'))); let ok=0,same=0;
for(const slug of fs.readdirSync(src).sort()){ if(!/^[a-z0-9-]+$/.test(slug)) continue; const r=by.get(slug), dir=path.join(src,slug);
  if(!r){ notes.push(`${slug}: ${held.has(slug)?'held back':'photos are in, but there is no usable recipe page yet'}`); continue }
  if(fs.existsSync(path.join(root,'images',slug,'00.webp'))) continue; // studio photos win
  const have=fs.readdirSync(dir), want=[r.coverFile,have.find(f=>/^02-ingredients?\./.test(f))||r.coverFile,...r.steps.map(s=>s.file)], miss=want.filter(f=>!have.includes(f));
  if(miss.length){ notes.push(`${slug}: missing ${miss.join(', ')}`); continue }
  ok++; const to=path.join(out,slug), stamp=want.map(f=>f+fs.statSync(path.join(dir,f)).size).join('|')+(seams[slug]?'|seam'+JSON.stringify(seams[slug]):''), sf=path.join(to,'.from'); if(fs.existsSync(sf)&&fs.readFileSync(sf,'utf8')===stamp){same++;continue}
  fs.rmSync(to,{recursive:true,force:true}); fs.mkdirSync(to,{recursive:true}); want.forEach((f,i)=>jobs.push({src:path.join(dir,f),out:path.join(to,pad(i)),to,cover:!i,seam:seams[slug]?.[pad(i)]})); jobs.push({stamp,sf}); }
// Some pictures arrive with a plain wall pasted over the top and a hard line under it. content/photo-seams.json says where the line is (share of the height);
// the wall is replaced with a soft mirror of the background just below the line.
async function healed(f,at){ const {width:w,height:h}=await sharp(f).metadata(), y=Math.round(h*at), b=Math.round(h*.06), photo=await sharp(f).extract({left:0,top:y,width:w,height:h-y}).png().toBuffer();
  const top=await sharp(await sharp(f).extract({left:0,top:y,width:w,height:b}).flip().png().toBuffer()).resize(w,y,{fit:'fill'}).png().toBuffer(), join=await sharp({create:{width:w,height:h,channels:3,background:'#888'}}).composite([{input:top,left:0,top:0},{input:photo,left:0,top:y}]).png().toBuffer();
  return sharp(await sharp(join).blur(9).png().toBuffer()).composite([{input:photo,left:0,top:y}]).png().toBuffer(); }
const stamps=jobs.filter(j=>j.sf), work=jobs.filter(j=>!j.sf); let n=0;
await Promise.all(Array.from({length:8},async()=>{while(work.length){const j=work.pop(); if(j.seam) j.src=await healed(j.src,j.seam); await sharp(j.src).resize({width:900,withoutEnlargement:true}).webp({quality:66}).toFile(j.out+'.webp'); await sharp(j.src).resize({width:380}).webp({quality:60}).toFile(j.out+'-s.webp');
  if(j.cover) await sharp(j.src).resize({width:1000,height:1500,fit:'cover',position:'bottom'}).jpeg({quality:78,mozjpeg:true}).toFile(path.join(j.to,'pin.jpg')); n++;}}));
for(const s of stamps) fs.writeFileSync(s.sf,s.stamp); if(tmp) fs.rmSync(tmp,{recursive:true,force:true});
notes.forEach(x=>console.warn('note:',x)); console.log(`${ok} recipes photographed (${same} unchanged), ${n} photos converted`);
