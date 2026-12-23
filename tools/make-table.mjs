// Authoring step: writes content/table.json and fetches a tiny font subset for each wall phrase.
import fs from 'node:fs'; import path from 'node:path'; import {createRequire} from 'node:module'; import {root} from '../src/lib.mjs';
const sharp=createRequire(path.join(process.env.SHARP_DIR||root,'package.json'))('sharp');
// slug, city, time zone, longitude, phrase, language, meaning, typeface, steam 0-1
const T=[
['miso-ramen','Sapporo','Asia/Tokyo',141.3,'いただきます','ja','I humbly receive this','Yuji Syuku',1],
['classic-korean-beef-bulgogi','Seoul','Asia/Seoul',127,'잘\u00a0먹겠습니다','ko','I will eat well','Song Myung',.9],
['filipino-chicken-adobo','Manila','Asia/Manila',121,'Kain tayo!','fil','Let’s eat','Lobster',.8],
['indonesian-chicken-nasi-goreng','Jakarta','Asia/Jakarta',106.9,'Selamat makan','id','Happy eating','Chonburi',.8],
['lemongrass-chicken-banh-mi','Ho Chi Minh City','Asia/Ho_Chi_Minh',106.7,'Mời cả nhà ăn cơm','vi','Everyone, please eat','Lobster',0],
['chinese-kung-pao-chicken','Chengdu','Asia/Shanghai',104,'慢慢吃','zh-Hans','Take your time eating','Ma Shan Zheng',1],
['thai-pad-kra-pao','Bangkok','Asia/Bangkok',100.5,'กินข้าวกัน','th','Let’s eat together','Chonburi',1],
['indian-butter-chicken','Delhi','Asia/Kolkata',77.2,'आइए, खाना खाइए','hi','Come, have some food','Yatra One',1],
['georgian-adjaruli-khachapuri','Batumi','Asia/Tbilisi',41.6,'გემრიელად მიირთვით','ka','Eat deliciously','Noto Serif Georgian:wght@800',.7],
['lebanese-chicken-shawarma-wraps','Beirut','Asia/Beirut',35.5,'صحتين','ar','Double health to you','Rakkas',.4],
['chicken-kyiv','Kyiv','Europe/Kyiv',30.5,'Смачного!','uk','May it be tasty','Lobster',.6],
['classic-beef-stroganoff','Saint Petersburg','Europe/Moscow',30.3,'Приятного аппетита','ru','A pleasant appetite','Yeseva One',.9],
['turkish-menemen','İzmir','Europe/Istanbul',27.1,'Afiyet olsun','tr','May it bring you health','Yeseva One',1],
['greek-moussaka','Athens','Europe/Athens',23.7,'Καλή όρεξη','el','Good appetite','GFS Didot',.6],
['polish-potato-cheese-pierogi','Kraków','Europe/Warsaw',19.9,'Smacznego!','pl','May it be tasty','Berkshire Swash',.7],
['hungarian-goulash','Budapest','Europe/Budapest',19,'Jó étvágyat!','hu','Good appetite','Berkshire Swash',1],
['swedish-meatballs','Stockholm','Europe/Stockholm',18.1,'Smaklig måltid','sv','Have a tasty meal','Fredericka the Great',.8],
['austrian-wiener-schnitzel','Vienna','Europe/Vienna',16.4,'Mahlzeit!','de','Mealtime','UnifrakturCook:wght@700',.4],
['classic-lasagna','Bologna','Europe/Rome',11.3,'Buon appetito','it','Good appetite','Playball',.8],
['harissa-shakshuka','Tunis','Africa/Tunis',10.2,'شاهية طيبة','ar','Good appetite','Rakkas',1],
['classic-chicken-cordon-bleu','Zürich','Europe/Zurich',8.5,'En Guete!','gsw','Have a good one','Fredericka the Great',.4],
['beef-bourguignon','Dijon','Europe/Paris',5,'Bon appétit','fr','Good appetite','Playball',1],
['classic-brussels-waffles','Brussels','Europe/Brussels',4.4,'Smakelijk!','nl','Tasty eating','Limelight',.3],
['nigerian-party-jollof-rice','Lagos','Africa/Lagos',3.4,'Come chop!','pcm','Come and eat','Shrikhand',.9],
['beef-wellington','London','Europe/London',-.1,'Tuck in','en-GB','Start eating','Abril Fatface',.5],
['classic-seafood-paella','Valencia','Europe/Madrid',-.4,'¡Que aproveche!','es','May it do you good','Shrikhand',1],
['moroccan-chicken-tagine','Marrakesh','Africa/Casablanca',-8,'بالصحة والراحة','ar','With health and ease','Rakkas',1],
['portuguese-piri-piri-chicken','Lisbon','Europe/Lisbon',-9.1,'Bom apetite','pt','Good appetite','Limelight',.7],
['brazilian-feijoada-completa','Rio de Janeiro','America/Sao_Paulo',-43.2,'Tá na mesa!','pt-BR','It’s on the table','Shrikhand',1],
['argentine-beef-empanadas','Buenos Aires','America/Argentina/Buenos_Aires',-58.4,'¡A comer!','es-AR','Time to eat','Limelight',.5],
['haitian-griot-pikliz','Port-au-Prince','America/Port-au-Prince',-72.3,'Bon apeti!','ht','Good appetite','Shrikhand',.4],
['classic-canadian-poutine','Montréal','America/Toronto',-73.6,'Bon appétit','fr-CA','Good appetite','Abril Fatface',.8],
['jamaican-jerk-chicken-rice-peas','Kingston','America/Jamaica',-76.8,'Come nyam!','jam','Come and eat','Shrikhand',.8],
['peruvian-lomo-saltado','Lima','America/Lima',-77,'¡Provecho!','es-PE','Enjoy it','Lobster',.9],
['classic-cuban-sandwich','Havana','America/Havana',-82.4,'¡Buen provecho!','es-CU','Enjoy your meal','Limelight',.2],
['classic-new-orleans-jambalaya','New Orleans','America/Chicago',-90.1,'Dig\u00a0in, y’all','en-US','Start eating','Rye',1],
['beef-birria-tacos','Guadalajara','America/Mexico_City',-103.3,'¡Provecho!','es-MX','Enjoy it','Rye',.8],
['protein-style-burger','Los Angeles','America/Los_Angeles',-118.2,'Let’s eat','en-US','No translation needed','Pacifico',.2]];
const UA={'user-agent':'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'};
const by={}; for(const t of T)(by[t[7]]??=new Set()).add(t[4]);
fs.mkdirSync(path.join(root,'src/fonts/walls'),{recursive:true}); let css='';const fam={};let k=0;
for(const [f,ps] of Object.entries(by)){
  const [name,axis]=f.split(':'); const text=[...new Set([...ps].join(''))].join('');
  const u=`https://fonts.googleapis.com/css2?family=${name.replace(/ /g,'+')}${axis?':'+axis:''}&text=${encodeURIComponent(text)}`;
  const r=await fetch(u,{headers:UA}); if(!r.ok){console.error('FONT FAIL',f,r.status);process.exit(1)}
  const src=(await r.text()).match(/url\((https[^)]+)\)/)[1], id='w'+k++; fam[f]=id;
  fs.writeFileSync(path.join(root,'src/fonts/walls',id+'.woff2'),Buffer.from(await (await fetch(src)).arrayBuffer()));
  css+=`@font-face{font-family:${id};src:url(fonts/walls/${id}.woff2) format("woff2");font-display:swap}\n`; console.log(id,name,fs.statSync(path.join(root,'src/fonts/walls',id+'.woff2')).size);
}
const out=[];
for(const [slug,city,tz,lon,say,lang,means,f,steam] of T){
  new Intl.DateTimeFormat('en',{timeZone:tz}); const im=sharp(path.join(root,'images',slug,'00.webp')); const m=await im.metadata();
  const st=await im.extract({left:Math.round(m.width*.15),top:Math.round(m.height*.2),width:Math.round(m.width*.7),height:Math.round(m.height*.25)}).stats();
  const lum=(st.channels[0].mean*.299+st.channels[1].mean*.587+st.channels[2].mean*.114)/255;
  out.push({slug,city,tz,lon,say,lang,means,font:fam[f],steam,wall:+lum.toFixed(2)});
}
fs.writeFileSync(path.join(root,'content/table.json'),JSON.stringify(out,null,1)); fs.writeFileSync(path.join(root,'src/walls.css'),css);
console.log(out.map(o=>o.slug+' '+o.wall).join('\n'));
