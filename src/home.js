import {Engine,clamp,lerp,smooth,hex} from './engine.js';
const $=(s,e=document)=>e.querySelector(s),B=document.body.dataset.base,world=$('[data-world]'),pin=$('.pin',world),cv=$('canvas',world),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const TAU=Math.PI*2,D=await fetch(B+'table.json').then(r=>r.json()),N=D.length,mod=(a,n)=>((a%n)+n)%n,near=(a)=>{a=mod(a,N);return a>N/2?a-N:a};
// ---- real clocks
const fmt=D.map(d=>new Intl.DateTimeFormat('en-US',{timeZone:d.tz,hour:'numeric',minute:'2-digit',hourCycle:'h23'}));
const clocks=()=>{const now=new Date;D.forEach((d,i)=>{const p=Object.fromEntries(fmt[i].formatToParts(now).map(x=>[x.type,x.value]));d.h=(+p.hour%24)+p.minute/60;d.t=`${(+p.hour%12)||12}:${p.minute} ${+p.hour<12?'am':'pm'}`})};clocks();
const Q=new URLSearchParams(location.search),forced=Q.get('at'); // ?at=slug opens a given kitchen
const dinner=()=>{const gap=d=>Math.min(Math.abs(d.h-19.25),24-Math.abs(d.h-19.25)),m=Math.min(...D.map(gap)),c=D.map((d,i)=>[i,gap(d)]).filter(x=>x[1]<=Math.max(m+.05,.8));return c[Math.floor(Math.random()*c.length)][0]};
let start=forced?Math.max(0,D.findIndex(d=>d.slug===forced)):dinner();
const word=h=>h>=17.5&&h<21.6?'It’s dinnertime':h>=11.5&&h<14.5?'It’s lunchtime':h>=5.5&&h<10.5?'It’s breakfast time':h>=21.6||h<2?'It’s late':h<5.5?'Everyone’s asleep':'It’s '+(h<12?'mid-morning':'the afternoon');
// ---- engine
let E;try{E=new Engine(cv)}catch(e){document.documentElement.classList.add('nogl')}
const el={h1:$('.open',world),when:$('.when',world),dish:$('.dish',world),gloss:$('.gloss',world),go:$('.go',world),cap:$('.cap3',world),num:$('.cap3 b',world),ct:$('.cap3 h3',world),cp:$('.cap3 p',world),hud:$('.hud',world),sel:$('select',world),ring:$('[data-ring]',world),bar:$('.cookbar i',world),hint:$('.hint',world),lab:$('.ringlabel',world)};
let cur=-1;const info=i=>{const d=D[i];el.when.textContent=`${word(d.h)} in ${d.city}. ${d.t}`;el.dish.textContent=d.title;el.dish.href=el.go.href=`${B}recipes/${d.slug}/`;el.gloss.innerHTML='';const q=document.createElement('q');q.lang=d.lang;q.textContent=d.say;el.gloss.append(q,` means “${/^I /.test(d.means)?d.means:d.means[0].toLowerCase()+d.means.slice(1)}”`);el.sel.value=i;if(cur!==i){cur=i;el.hud.animate?.([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:calm?0:420,easing:'cubic-bezier(.2,.8,.2,1)'})}};
D.forEach((d,i)=>{const row=Math.floor(i/19);d.rect=[(i%19)/19,1-(row+1)/2,1/19,1/2];d.wall3=hex(d.wall);d.lum=d.wall3[0]*.3+d.wall3[1]*.59+d.wall3[2]*.11;const inks=[[.38,.08,.05],[.09,.15,.36],[.06,.23,.17],[.16,.1,.07]];d.ink=d.lum>.46?inks[i%4]:[1,.9,.68];d.pt=0;d.rtl=d.lang==='ar';d.seq=['00','01',...d.steps.map(s=>s[0]),'00'].map(n=>`${B}images/${d.slug}/${n}.webp`)});
el.sel.innerHTML=[...D.keys()].sort((a,b)=>D[a].country.localeCompare(D[b].country)).map(i=>`<option value="${i}">${D[i].country}: ${D[i].title}</option>`).join('');
info(start);
if(!E){$('.poster',world).src=`${B}images/${D[start].slug}/00.webp`;el.h1.classList.add('gone')}
if(E){
  // ---- state
  let pos=start,target=start,vel=0,z=0,zt=0,drag=null,prog=0,intro=null,last=0,vis=true,settled=0,m=[0,0],hover=-1,fontsReady=false;
  const seen=sessionStorage.getItem('dbs');sessionStorage.setItem('dbs',1);const introLen=seen?2.1:4.6;
  if(!calm&&!Q.has('still')){intro=0;z=zt=1;document.documentElement.classList.add('intro')}else el.h1.classList.add('gone');
  const atlas=new Image;atlas.src=B+'atlas.webp';await atlas.decode();E.atlas=E.make(atlas);cv.classList.add('on');
  Promise.all([...new Set(D.map(d=>d.font))].map(f=>{const d=D.find(x=>x.font===f);return document.fonts.load(`40px ${f}`,D.filter(x=>x.font===f).map(x=>x.say).join(''))})).then(()=>fontsReady=true);
  const travel=(d,to)=>{target=to??Math.round(target)+d;zt=0;if(intro!==null)endIntro();home()};
  const home=()=>{if(scrollY>world.offsetTop+20)scrollTo({top:world.offsetTop,behavior:calm?'auto':'smooth'})};
  const endIntro=()=>{intro=null;zt=0;el.h1.classList.add('gone');document.documentElement.classList.remove('intro')};
  const wake=()=>{if(intro!==null)endIntro()};
  // ---- input
  cv.addEventListener('pointerdown',e=>{if(e.button)return;drag={x:e.clientX,y:e.clientY,p:pos,moved:0,t:performance.now(),lx:e.clientX};vel=0;cv.setPointerCapture(e.pointerId);cv.classList.add('grab');wake()});
  cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();m=[(e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2];if(drag){const dx=e.clientX-drag.x;drag.moved=Math.max(drag.moved,Math.abs(dx));const px=pxPer();target=pos=drag.p-dx/px;vel=-(e.clientX-drag.lx)/px;drag.lx=e.clientX}else if(z>.5)hover=pick(e)});
  const up=e=>{if(!drag)return;cv.classList.remove('grab');const tap=drag.moved<7;drag=null;if(tap){const i=pick(e);if(z>.5){if(i>=0){target=pos+near(i-pos);zt=0}}else if(i>=0&&i!==mod(Math.round(pos),N)){travel(0,Math.round(pos)+near(i-Math.round(pos)))}else if(i>=0)location.href=el.go.href}else{target=pos+clamp(vel*7,-3,3);if(zt<.5)target=Math.round(target+(Math.abs(vel)>.004?Math.sign(vel)*.32:0))}};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',()=>{drag=null;target=Math.round(pos)});
  const pxPer=()=>z>.5?Math.max(20,Math.abs(E.project(TAU/N).x-E.project(0).x)):E.unit;
  const pick=e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left;let b=-1,bd=1e9;D.forEach((d,i)=>{const p=E.project(near(i-pos)*TAU/N);if(!p.front)return;const q=Math.abs(p.x-x);if(q<bd){bd=q;b=i}});return b};
  world.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)*1.2){e.preventDefault();wake();target+=e.deltaX/(z>.5?90:420);clearTimeout(world.w);world.w=setTimeout(()=>{if(zt<.5)target=Math.round(target)},140)}},{passive:false});
  $('[data-prev]',world).onclick=()=>travel(-1);$('[data-next]',world).onclick=()=>travel(1);el.sel.onchange=()=>travel(0,Math.round(pos)+near(+el.sel.value-Math.round(pos)));
  el.ring.onclick=()=>{const wasIntro=intro!==null;wake();zt=zt>.5&&!wasIntro?0:1;home();if(zt<.5)target=Math.round(target)};
  addEventListener('keydown',e=>{if(/INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName)||document.querySelector('dialog[open]')||scrollY>world.offsetTop+world.offsetHeight-innerHeight)return;if(e.key==='ArrowRight')travel(1);else if(e.key==='ArrowLeft')travel(-1);else if(e.key==='Escape'){wake();zt=zt>.5?0:1}});
  addEventListener('scroll',()=>{if(scrollY>world.offsetTop+8){wake();if(zt>.5)zt=0}},{passive:true});
  // ---- the sound of a pan: filtered noise with random crackle
  let ac,master,hiss;const snd=$('[data-sound]',world);snd.onclick=()=>{const on=snd.getAttribute('aria-pressed')!=='true';snd.setAttribute('aria-pressed',on);snd.textContent=on?'Sound on':'Sound off';if(!ac){ac=new(window.AudioContext||webkitAudioContext)();const b=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate),d=b.getChannelData(0);let c=0;for(let i=0;i<d.length;i++){if(Math.random()<.0009)c=1;c*=.985;d[i]=(Math.random()*2-1)*(.16+c*.9)}const s=ac.createBufferSource();s.buffer=b;s.loop=true;const f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=5200;f.Q.value=.45;hiss=ac.createGain();hiss.gain.value=0;master=ac.createGain();master.gain.value=0;s.connect(f).connect(hiss).connect(master).connect(ac.destination);s.start()}ac.resume();master.gain.setTargetAtTime(on?.5:0,ac.currentTime,.2)};
  // ---- frame
  const ease=t=>1-Math.pow(1-t,4);
  const frame=now=>{requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000||.016);last=now;if(!vis||document.hidden||E.lost)return;
    if(intro!==null){intro+=dt;const k=clamp(intro/introLen);pos=target=start-(seen?5:13)*(1-ease(clamp(k*1.12)));z=zt=1-smooth(clamp((k-.46)/.5));if(k>.5)el.h1.classList.add('gone');if(k>=1){endIntro();z=0;pos=target=start}}
    else{z+=(zt-z)*(calm?1:1-Math.exp(-dt*3.6));if(Math.abs(zt-z)<.001)z=zt;if(!drag){if(zt>.5&&hover<0&&!calm)target+=dt*.35;pos+=(target-pos)*(calm?1:1-Math.exp(-dt*6))}}
    E.camera(N,z);const c=mod(Math.round(pos),N),still=Math.abs(pos-target)<.02&&z<.05;settled=still?settled+dt:0;if(intro===null&&c!==cur&&z<.6)info(c);
    const ms=1-Math.exp(-dt*5);E.mouse[0]+=(m[0]-E.mouse[0])*ms;E.mouse[1]+=(m[1]-E.mouse[1])*ms;
    // cooking follows the scroll
    const span=world.offsetHeight-innerHeight,pt=clamp((scrollY-world.offsetTop)/span);prog+=(pt-prog)*(calm?1:1-Math.exp(-dt*9));if(Math.abs(pt-prog)<.0004)prog=pt;
    const d=D[c],L=d.seq.length-1,x=prog*L,i=Math.min(L-1,Math.floor(x)),mix=smooth(clamp((x-i-.3)/.62)),cov=(i===0?1-mix:0)+(i===L-1?mix:0),cooking=prog>.012;
    pin.classList.toggle('cooking',cooking&&prog<.985);pin.classList.toggle('ringview',z>.5&&intro===null);el.ring.textContent=zt>.5&&intro===null?(E.m?'Back':'Back to the kitchen'):(E.m?'Whole table':'See the whole table');
    if(cooking){const k=clamp(Math.round(x),1,L),s=k===L?null:k===1?null:d.steps[k-2];const key=c+'-'+k;if(el.cap.dataset.k!==key){el.cap.dataset.k=key;el.num.textContent=s?k-1:'';el.ct.textContent=k===1?'Start here':k===L?'Dinner’s ready':s[1];el.cp.textContent=k===1?`Everything that goes into ${d.title}.`:k===L?'Go on, cook it for real.':s[2];el.cap.animate?.([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:calm?0:360,easing:'cubic-bezier(.2,.8,.2,1)'})}el.bar.style.transform=`scaleX(${prog})`}
    if(settled>.5||cooking)for(const u of d.seq.slice(1,cooking?99:3))E.get(u);if(settled>2)d.seq.forEach(u=>E.get(u));
    if(hiss)hiss.gain.setTargetAtTime(cooking&&i>1&&i<L-1?.9*(.4+.6*Math.min(1,i/L*2)):.05*d.steam,ac.currentTime,.15);
    let made=0;E.begin(dt);const list=[];for(let j=0;j<N;j++){const o=D[j],off=near(j-pos),ab=Math.abs(off),foc=clamp(1-ab)*(1-smooth(z)),me=j===c;
      if(!o.ptx&&o.box&&fontsReady&&!made&&intro===null&&(ab<2.6||z>.5)){o.ptx=E.lettering(o.say,o.font,o.rtl);made=1}
      if(o.ptx&&intro===null&&(z>.4||ab<.75))o.pt=Math.min(1,o.pt+dt/(z>.4?.6:1.5));else if(o.ptx&&ab>=.75&&ab<2.5)o.pt=Math.max(o.pt,0);
      const full=ab<(intro===null?1.9:.6)&&z<.75;list.push({th:off*TAU/N,rect:o.rect,hour:o.h,foc,seed:j*3.7,lit:z>.5?(hover===j?1.35:1.08):lerp(.8,1,clamp(1.15-ab)),steam:o.steam*(me?Math.max(cov,i>L*.45?.45:0):.6)*(1-z*.8),a:full?o.seq[me&&cooking?i:0]:null,b:full&&me&&mix>0?o.seq[i+1]:null,mix:full&&me?mix:0,paint:{tex:o.ptx,t:o.pt*(me?cov:1),box:o.box,wall:o.wall3,ink:o.ink,rtl:o.rtl}})}
    E.drawRing(list);if(z>.02){const nh=D.reduce((a,o,j)=>{const g=Math.abs(o.h-12.6);return g<a[0]?[g,j]:a},[99,0]),k=near(nh[1]-pos)*TAU/N,f=Math.cos(k);pin.style.setProperty('--sx',50+Math.sin(k)*58+'%');pin.style.setProperty('--sy',52-f*-14+'%');pin.style.setProperty('--sa',(z*(.55+.35*Math.abs(Math.sin(k)))).toFixed(3))}else if(pin.style.getPropertyValue('--sa')!=='0')pin.style.setProperty('--sa','0');E.trim(24);
    if(z>.5&&intro===null){const h=hover>=0?hover:c,p=E.project(near(h-pos)*TAU/N,1.05);el.lab.textContent=`${D[h].city}, ${D[h].t}`;el.lab.style.transform=`translate(${p.x}px,${p.y}px) translate(-50%,-100%)`}
  };
  new IntersectionObserver(e=>{vis=e[0].isIntersecting},{rootMargin:'80px'}).observe(world);addEventListener('resize',()=>E.size());E.onlost=()=>{$('.poster',world).src=`${B}images/${D[Math.max(0,cur)].slug}/00.webp`;document.documentElement.classList.add('nogl')};
  setInterval(()=>{clocks();if(intro===null)info(cur)},20000);requestAnimationFrame(frame);window.__dbs={travel,get s(){return{pos,z,prog,intro,cur}},ring(v){wake();zt=v},D};
}
