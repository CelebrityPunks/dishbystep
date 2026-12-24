// Authoring step: turns flat flag SVGs into small rippling paper flags in src/flags/. Run once; the site only copies the ones it needs.
// Usage: SHARP_DIR=... node tools/make-flags.mjs <unzipped flag-icons package> [extra folder of svgs]
// Flags: flag-icons (MIT, see src/flags/LICENSE). hawaii.svg: Wikimedia Commons, public domain.
import fs from 'node:fs'; import path from 'node:path'; import {createRequire} from 'node:module'; import {root} from '../src/lib.mjs';
const sharp=createRequire(path.join(process.env.SHARP_DIR||root,'package.json'))('sharp'), [pkg,extra]=process.argv.slice(2), out=path.join(root,'src/flags');
const W=504,H=378,A=20,OH=H+A*2, files=[...fs.readdirSync(path.join(pkg,'flags/4x3')).filter(f=>/^([a-z]{2}|gb-(eng|sct|wls|nir)|es-(ct|ga|pv))\.svg$/.test(f)).map(f=>path.join(pkg,'flags/4x3',f)),...(extra?fs.readdirSync(extra).filter(f=>f.endsWith('.svg')).map(f=>path.join(extra,f)):[])];
for(const f of files){ const s=await sharp(f,{density:200}).resize(W,H,{fit:'cover',position:'left'}).ensureAlpha().raw().toBuffer(), o=Buffer.alloc(W*OH*4);
  for(let x=0;x<W;x++){ const u=x/W, a=u*6.8+.5, k=.15+.85*u, dy=Math.sin(a)*A*k, light=1-Math.cos(a)*.2*k+(u<.035?-.22:0); // still by the pick, loose at the free end
    for(let y=0;y<OH;y++){ const v=y-A-dy, v0=Math.floor(v), t=v-v0; if(v0<-1||v0>=H) continue; const p=(y*W+x)*4, i=(Math.max(0,v0)*W+x)*4, j=(Math.min(H-1,v0+1)*W+x)*4, al=(v0<0?0:s[i+3])*(1-t)+(v0+1>=H?0:s[j+3])*t, rim=v<3.5||v>H-4.5||x>W-4?.74:1;
      for(let c=0;c<3;c++) o[p+c]=Math.max(0,Math.min(255,(s[i+c]*(1-t)+s[j+c]*t)*light*rim)); o[p+3]=al; } }
  await sharp(o,{raw:{width:W,height:OH,channels:4}}).resize(168).webp({quality:82,alphaQuality:90}).toFile(path.join(out,path.basename(f,'.svg')+'.webp')); }
fs.copyFileSync(path.join(pkg,'LICENSE'),path.join(out,'LICENSE')); console.log(files.length,'flags');
