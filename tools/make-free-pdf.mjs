// Makes content/free/DishByStep-Five-Fast-Dinners.pdf from the built print page. Needs Playwright with Chromium.
// Run after "node build.mjs" whenever one of the five recipes, their pictures or the book's design changes.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright'), root=path.join(import.meta.dirname,'..'), dist=path.join(root,'dist'), T={'.html':'text/html','.webp':'image/webp','.woff2':'font/woff2','.jpg':'image/jpeg'};
const s=http.createServer((q,r)=>fs.readFile(path.join(dist,decodeURIComponent(q.url.split('?')[0])),(e,d)=>{r.writeHead(e?404:200,{'content-type':T[path.extname(q.url)]||'application/octet-stream'});r.end(d)})).listen(0,async()=>{
  const b=await chromium.launch(), p=await b.newPage(), bad=[]; p.on('response',r=>{if(r.status()>399)bad.push(r.url())});
  await p.goto(`http://localhost:${s.address().port}/free/print.html`,{waitUntil:'networkidle'}); await p.evaluate(async()=>{await document.fonts.ready; await Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode().catch(()=>{})}))});
  // Chromium stores WebP uncompressed in a PDF (28 MB); as JPEG the book is small enough for a phone
  await p.evaluate(async()=>{for(const i of document.images){const c=document.createElement('canvas');const k=Math.min(1,Math.max(i.clientWidth/i.naturalWidth,i.clientHeight/i.naturalHeight)*2.1);c.width=Math.round(i.naturalWidth*k);c.height=Math.round(i.naturalHeight*k);const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(i,0,0,c.width,c.height);i.removeAttribute('srcset');i.src=c.toDataURL('image/jpeg',.82);await i.decode()}});
  if(bad.length) throw new Error('missing: '+bad.join(', '));
  const out=path.join(root,'content/free/DishByStep-Five-Fast-Dinners.pdf'); fs.mkdirSync(path.dirname(out),{recursive:true}); await p.pdf({path:out,width:'8.5in',height:'11in',printBackground:true,preferCSSPageSize:true}); console.log(out,(fs.statSync(out).size/1e6).toFixed(1)+' MB'); await b.close(); s.close()});
