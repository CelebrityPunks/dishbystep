// Tells Bing and the other IndexNow search engines which pages are new or changed. Runs after each deploy.
// node tools/indexnow.mjs <state file>   (the state file remembers what was sent last time)
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import {root,cfg} from '../src/lib.mjs';
const state=process.argv[2]||'.indexnow.json', S=cfg.siteUrl.replace(/\/$/,''), dist=path.join(root,'dist');
const old=fs.existsSync(state)?JSON.parse(fs.readFileSync(state)):{}, now={};
for(const [,url] of fs.readFileSync(path.join(dist,'sitemap.xml'),'utf8').matchAll(/<loc>(.*?)<\/loc>/g)){
  // the structured data changes when a recipe or a list does, but not with the daily wall
  const html=fs.readFileSync(path.join(dist,url.slice(S.length),'index.html'),'utf8'), data=[...html.matchAll(/ld\+json">([\s\S]*?)<\/script>/g)].map(m=>m[1]).join();
  now[url]=crypto.createHash('sha1').update(data).digest('hex').slice(0,12); }
const urlList=Object.keys(now).filter(u=>now[u]!==old[u]);
if(!cfg.indexNowKey||!urlList.length){ console.log('IndexNow: nothing to send'); process.exit() }
const res=await fetch('https://api.indexnow.org/indexnow',{method:'POST',headers:{'content-type':'application/json; charset=utf-8'},body:JSON.stringify({host:new URL(S).host,key:cfg.indexNowKey,keyLocation:`${S}/${cfg.indexNowKey}.txt`,urlList:urlList.slice(0,10000)})});
console.log(`IndexNow: ${urlList.length} pages, answer ${res.status}`);
if(!res.ok){ console.log(await res.text()); process.exit(1) }
fs.writeFileSync(state,JSON.stringify(now));
