// Pulls finished recipes and clean step photos out of the local recipe studio.
// Usage: node tools/import-studio.mjs [path-to-food-recipe-studio]
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os';
import {createRequire} from 'node:module'; import {pathToFileURL,fileURLToPath} from 'node:url';
const studio = path.resolve(process.argv[2] || path.join(os.homedir(),'Desktop/SetupClawAgents/food-recipe-studio'));
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
// sharp: run `npm install` here once, or point SHARP_DIR at a folder that has it.
const sharp = createRequire(path.join(process.env.SHARP_DIR||root,'package.json'))('sharp');
const {recipes} = await import(pathToFileURL(path.join(studio,'recipe-data.js')));
const jobs=[];
recipes.forEach((r,order)=>{
  const dir=path.join(root,'images',r.slug); fs.mkdirSync(dir,{recursive:true});
  const frames=r.frames.filter(f=>f.layout!=='ingredients-card' && !/ingredients-card/.test(f.image));
  const pad=i=>String(i).padStart(2,'0');
  frames.forEach((f,i)=>jobs.push({src:path.join(studio,f.image),out:path.join(dir,pad(i)),cover:i===0}));
  let meta={}; try{meta=JSON.parse(fs.readFileSync(path.join(studio,'recipes',r.slug,'recipe.json')))}catch{}
  const src=[...(Array.isArray(meta.research)?meta.research:[]),...(Array.isArray(meta.sources)?meta.sources:[])]
    .map(x=>typeof x==='string'?{url:x}:{name:x.source||x.title||x.name,url:x.url})
    .concat(typeof meta.source==='string'?[{url:meta.source}]:[]).filter(x=>/^https?:/.test(x.url||''));
  const rec={slug:r.slug,title:r.title,country:r.country,order,lede:r.lede||r.identity||'',servings:r.servings,
    prepTime:r.prepTime,cookTime:r.cookTime,ingredients:r.ingredients,
    steps:frames.slice(2).map((f,i)=>({title:f.title,text:f.detail?`${f.body} ${f.detail}`:f.body,img:pad(i+2)})),
    sources:[...new Map(src.map(x=>[x.url,x])).values()]};
  fs.writeFileSync(path.join(root,'content/studio',r.slug+'.json'),JSON.stringify(rec,null,1));
});
let n=0; const one=async j=>{
  if(!fs.existsSync(j.out+'.webp')) await sharp(j.src).resize({width:900,withoutEnlargement:true}).webp({quality:70}).toFile(j.out+'.webp');
  if(!fs.existsSync(j.out+'-s.webp')) await sharp(j.src).resize({width:380}).webp({quality:62}).toFile(j.out+'-s.webp');
  if(j.cover && !fs.existsSync(path.dirname(j.out)+'/pin.jpg')) await sharp(j.src).resize({width:1000,height:1500,fit:'cover',position:'bottom'}).jpeg({quality:80,mozjpeg:true}).toFile(path.dirname(j.out)+'/pin.jpg');
  if(++n%200===0) console.log(n,'/',jobs.length)};
await Promise.all(Array.from({length:6},async()=>{while(jobs.length) await one(jobs.pop())}));
console.log('recipes',recipes.length,'frames',n);
