// A book you can pick up and leaf through: the real print pages, wire-bound, bending as they turn.
const root=document.querySelector('[data-flip]'), B=document.body.dataset.base, calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const $=s=>root.querySelector(s), host=$('.flip'), range=$('input'), out=$('output'), zoom=$('[data-zoom]');
const PW=816, PH=1056, N=10, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), el=(c,p)=>{const d=document.createElement('div');d.className=c;p?.append(d);return d};
const css=`:host{display:block}.scene{position:relative;margin:auto;perspective:2800px;perspective-origin:50% 38%;touch-action:pan-y pinch-zoom;user-select:none;-webkit-user-select:none;cursor:grab}.scene.held{cursor:grabbing}.zoomed .scene{cursor:default;touch-action:auto}
.book{position:absolute;top:0;left:0;transform-style:preserve-3d}.side,.f{position:absolute;overflow:hidden;background:#fff}.side{top:0}.edge{position:absolute;top:3px;background:repeating-linear-gradient(90deg,#fffdf6 0 1.5px,#c9bfa9 1.5px 2.5px);box-shadow:0 24px 40px -10px rgba(60,38,10,.55),0 4px 8px rgba(60,38,10,.35)}
.in{position:absolute;top:0;left:0;width:${PW}px;height:${PH}px;transform-origin:0 0;overflow:hidden}.in>*{position:absolute;left:-12px;top:-12px}.in>.cvr{left:0;top:0;width:${PW}px;height:${PH}px}.in>.blank{inset:0}.in>.holes{left:auto;top:0}:host(:focus-visible){outline:none}:host(:focus-visible) .scene{outline:3px solid #1c1a14;outline-offset:8px;border-radius:6px}
.holes{position:absolute;top:0;bottom:0;width:22px;background:radial-gradient(circle at 50% 50%,#6e6148 0 3.6px,rgba(80,60,30,.35) 4px,transparent 4.6px) 0 0/22px 24px}.sh{position:absolute;inset:0;pointer-events:none}
.strip{position:absolute;top:0;left:0;transform-origin:0 0;transform-style:preserve-3d;will-change:transform}.f{top:0;left:0;height:100%;backface-visibility:hidden;-webkit-backface-visibility:hidden}.f.b{transform:rotateY(180deg)}
.coil{position:absolute;top:0;pointer-events:none;transform:translateZ(2px);background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 44 24'%3E%3Cpath d='M7 14C9 4 35 1 37 11' fill='none' stroke='%23000' stroke-opacity='.28' stroke-width='4' stroke-linecap='round' transform='translate(1 3)'/%3E%3Cpath d='M7 13C9 3 35 0 37 11' fill='none' stroke='%23191919' stroke-width='3.6' stroke-linecap='round'/%3E%3Cpath d='M11 7.5C16 3.6 28 3 33 6.2' fill='none' stroke='%23fff' stroke-opacity='.5' stroke-width='1' stroke-linecap='round'/%3E%3C/svg%3E") 50% 0/100% auto repeat-y}
[data-p]{cursor:pointer}[data-p]:hover td{background:#fbeec5}`;
let D,R,scene,book,L={},F=[],single,W,H,S,i=0,busy=false,lay,seen=false;
const tpl=h=>{const t=document.createElement('template');t.innerHTML=h.replaceAll('~images/',B+'images/');return t.content.firstElementChild};
const max=()=>single?F.length-1:F.length/2, right=k=>single?F[k]:F[2*k], left=k=>single?null:F[2*k-1], under=k=>single?PAPER:F[2*k-1];
const PAPER={n:null,node:null};
const fill=(box,f,hole,dx=0)=>{ box.replaceChildren(); if(!f) return; const q=el('in',box); q.style.transform=`translateX(${-dx}px) scale(${S})`; if(f.node) q.append(f.node.cloneNode(true)); else{const x=el('blank',q);x.style.background=f.bg||'#fbf8f0'} const h=el('holes',q); h.style[hole]='7px'; };
function size(){ const vw=root.clientWidth, was=single; single=vw<760; const z=root.classList.contains('zoomed');
  W=single?Math.min(vw-52,440):Math.min((vw-110)/2,innerHeight*.8*PW/PH,640); if(z) W=Math.min(W*(single?1.9:1.55),PW*1.1); W=Math.round(W); H=Math.round(W*PH/PW); S=W/PW;
  if(was!==undefined&&was!==single&&D){ const p=was?(i?Math.floor(i/2)+1:0):Math.max(0,2*i-1); build(); i=clamp(single?Math.max(0,p-(p>1?1:0)):p,0,max()); }
  scene.style.width=(single?W+30:2*W+26)+'px'; scene.style.height=H+26+'px'; book.style.cssText=`width:${single?W:2*W}px;height:${H}px;left:${single?24:13}px;top:4px`;
  const x=single?0:W; for(const [n,l] of [['l',0],['r',x]]){L[n].style.cssText=`left:${l}px;width:${W}px;height:${H}px`} L.coil.style.cssText=`left:${x-22*S*1.15}px;width:${44*S*1.15}px;height:${H}px;background-size:100% ${24*S}px`; L.leaf=null; L.leafBox.replaceChildren(); range.max=max(); rest(); }
function build(){ const inner={n:null,bg:'#f9f5ec'}, P=D.pages.map((h,k)=>({n:k+1,node:tpl(h)})), a={n:'cover',node:tpl(D.front)}, z={n:'back',node:tpl(D.back)}; z.node.style.left='-12px'; F=single?[a,...P,z]:[a,inner,...P,inner,z]; }
const shift=k=>single?0:k<=0?-W/2:k>=max()?W/2:0;
function edges(k){ const m=max(), t=10*S/.7, r=k>=m?0:(1-k/m)*t, l=single||k<=0?0:k/m*t; L.er.style.cssText=`left:${single?0:W}px;width:${W+r}px;height:${H}px;display:${k>=m&&!single?'none':'block'}`; L.el.style.cssText=`left:${-l}px;width:${W+l}px;height:${H}px;display:${single||k<=0?'none':'block'}`; }
function label(){ const a=left(i), b=right(i), ns=[a,b].filter(f=>f&&typeof f.n==='number').map(f=>f.n), c=[a,b].find(f=>f&&typeof f.n==='string'); out.textContent=ns.length?`Page ${ns.join('–')} of ${D.total}`:c?.n==='back'?'Back cover':'Front cover'; range.value=i; range.setAttribute('aria-valuetext',out.textContent); $('[data-prev]').disabled=i<=0; $('[data-next]').disabled=i>=max(); }
function rest(){ L.leafBox.style.display='none'; fill(L.l,left(i),'right'); fill(L.r,right(i),'left'); L.l.style.display=left(i)?'':'none'; L.r.style.display=right(i)?'':'none'; edges(i); book.style.transform=`translateX(${shift(i)}px)`; label(); warm(); }
// fetch the photos of the next pages so they are there before the page lifts
function warm(){ for(const k of [i+1,i-1]) for(const f of [left(k),right(k)]) f?.node?.querySelectorAll('img').forEach(m=>{if(!m.w){m.w=new Image;m.w.src=m.getAttribute('src')}}); }
// a turning leaf is ten strips, each at its own angle, so the paper bends
function leaf(a,b){ // from resting place a to b, a<b
  const w=W/N; L.leafBox.replaceChildren(); L.strips=Array.from({length:N},(_,j)=>{ const s=el('strip',L.leafBox); s.style.width=w+'px'; s.style.height=H+'px'; const fr=el('f',s), bk=el('f b',s); for(const x of [fr,bk]) x.style.width=w+(j<N-1?.8:0)+'px';
    fill(fr,right(a),'left',j*w); fill(bk,under(b),'right',(N-1-j)*w-(j<N-1?.8:0)); return {s,f:el('sh',fr),b:el('sh',bk)} });
  fill(L.l,left(a),'right'); fill(L.r,right(b),'left'); L.l.style.display=left(a)?'':'none'; L.r.style.display=right(b)?'':'none'; L.sl=el('sh',L.l); L.sr=el('sh',L.r); L.leafBox.style.cssText=`position:absolute;top:0;left:${single?0:W}px;transform-style:preserve-3d;display:block`;
  L.leaf={a,b,stiff:a===0||(b===max()&&!single)}; }
function bend(t){ const {a,b,stiff}=L.leaf, k=stiff?.07:.42, w=W/N; let x=0,z=.6; const st=u=>u*u*(3-2*u);
  const ang=s=>{const p=clamp(t*(1+k)-k*(1-s),0,1); return Math.PI*(p*.55+st(p)*.45)}, dark=(g,side)=>clamp(.25*(1-side*Math.cos(g))+Math.sin(g)*.06,0,.42), ink=v=>`rgba(42,26,6,${v.toFixed(3)})`;
  L.strips.forEach((q,j)=>{ const g=ang((j+.5)/N), g0=ang(j/N), g1=ang((j+1)/N); q.s.style.transform=`translate3d(${x}px,0,${z}px) rotateY(${-g}rad)`; x+=w*Math.cos(g); z+=w*Math.sin(g)+.02;
    q.f.style.background=`linear-gradient(90deg,${ink(dark(g0,1))},${ink(dark(g1,1))})`; q.b.style.background=`linear-gradient(270deg,${ink(dark(g0,-1))},${ink(dark(g1,-1))})`; });
  const lift=Math.sin(Math.PI*t), reach=clamp(x/W,-1,1)*100; if(L.sr) L.sr.style.background=`linear-gradient(90deg,rgba(40,24,6,${.34*lift}),rgba(40,24,6,${.1*lift}) ${clamp(reach+14,8,100)}%,transparent ${clamp(reach+34,20,130)}%)`; if(L.sl) L.sl.style.background=`linear-gradient(270deg,rgba(40,24,6,${.3*lift}),transparent ${clamp(30-reach,16,120)}%)`;
  book.style.transform=`translateX(${shift(a)+(shift(b)-shift(a))*st(t)}px)`; if(single) L.leafBox.style.opacity=clamp((1-t)*4,0,1); L.leaf.t=t; }
let raf; function run(to,ms,done){ cancelAnimationFrame(raf); const from=L.leaf.t, t0=performance.now(), d=ms*Math.max(.35,Math.abs(to-from)); const f=n=>{const u=clamp((n-t0)/d,0,1), e=u<.5?2*u*u:1-(2-2*u)**2/2; bend(from+(to-from)*(L.leaf.eased?1-(1-u)**2:e)); u<1?raf=requestAnimationFrame(f):done()}; raf=requestAnimationFrame(f); }
function go(j,ms=850){ j=clamp(j,0,max()); if(busy||j===i) return; if(calm){i=j;rest();return} busy=true; const fwd=j>i; edges(Math.min(i,j)); leaf(Math.min(i,j),Math.max(i,j)); bend(fwd?0:1); run(fwd?1:0,ms,()=>{i=j;busy=false;rest()}); }
function drag(){ let d; const at=e=>(e.clientX-book0)/W; let book0;
  scene.addEventListener('pointerdown',e=>{ if(busy||e.button||root.classList.contains('zoomed')||e.target.closest?.('a')) return; const r=scene.getBoundingClientRect(); book0=r.left+(single?24:13+W+shift(i)); d={x:e.clientX,y:e.clientY,id:e.pointerId,s:at(e)}; });
  scene.addEventListener('pointermove',e=>{ if(!d||e.pointerId!==d.id) return; const dx=e.clientX-d.x; if(!d.on){ if(Math.abs(dx)<7) return; const fwd=dx<0, j=i+(fwd?1:-1); if(j<0||j>max()){d=null;return} d.on=1; d.j=j; d.fwd=fwd; busy=true; scene.setPointerCapture(e.pointerId); scene.classList.add('held'); edges(Math.min(i,j)); leaf(Math.min(i,j),Math.max(i,j)); bend(fwd?0:1); }
    const span=single?W*1.05:Math.max(W*.7,(d.fwd?1+d.s:1-d.s)*W); d.v=(d.v||0)*.7+(e.movementX||0)*.3; bend(calm?(d.fwd?0:1):clamp(d.fwd?-dx/span:1-dx/span,0,1)); });
  const up=e=>{ if(!d) return; const q=d; d=null; scene.classList.remove('held'); if(!q.on){ if(e.type==='pointercancel') return; const row=e.composedPath().find(n=>n.dataset?.p); if(row) return page(+row.dataset.p); if(!single||Math.abs(at(e)-.5)>.15) go(i+(at(e)>(single?.5:0)?1:-1)); return }
    const t=L.leaf.t, done=q.fwd?(t>.38||q.v<-3)&&q.v<3:(t<.62||q.v>3)&&q.v>-3; L.leaf.eased=1; run(done?(q.fwd?1:0):(q.fwd?0:1),620,()=>{ if(done) i=q.j; busy=false; rest() }); };
  scene.addEventListener('pointerup',up); scene.addEventListener('pointercancel',up); }
const page=n=>go(single?n:Math.floor(n/2)+1,950);
async function start(){ const r=await fetch('inside.json'); if(!r.ok) throw 0; D=await r.json(); R=host.attachShadow({mode:'open'}); R.innerHTML=`<style>${D.css}${css}</style>`; scene=el('scene',R); book=el('book',scene);
  L.el=el('edge',book); L.er=el('edge',book); L.l=el('side',book); L.r=el('side',book); L.leafBox=el('leaves',book); L.leafBox.setAttribute('aria-hidden','true'); L.coil=el('coil',book); single=root.clientWidth<760; build(); size(); drag();
  $('[data-prev]').onclick=()=>go(i-1); $('[data-next]').onclick=()=>go(i+1); range.oninput=()=>{ out.textContent='…' }; range.onchange=()=>{const v=+range.value; busy?label():go(v,950)}; host.addEventListener('keydown',e=>{const s={ArrowRight:1,ArrowLeft:-1}[e.key]; if(s){e.preventDefault();go(i+s)}});
  zoom.onclick=()=>{ if(busy) return; const z=root.classList.toggle('zoomed'); zoom.setAttribute('aria-pressed',z); zoom.textContent=z?'Zoom out':'Zoom in'; size(); if(z) host.scrollLeft=single?0:(host.scrollWidth-host.clientWidth)/2 };
  let w=root.clientWidth; new ResizeObserver(()=>{if(root.clientWidth!==w&&!busy){w=root.clientWidth;size()}}).observe(root);
  new IntersectionObserver((e,o)=>{ if(e[0].isIntersecting&&!seen){seen=true;o.disconnect();setTimeout(()=>{if(i===0)go(1,1300)},350)} },{threshold:.55}).observe(host); }
if(root){ root.hidden=false; host.style.minHeight='60vh'; const o=new IntersectionObserver(e=>{ if(!e.some(x=>x.isIntersecting)) return; o.disconnect(); start().then(()=>host.style.minHeight='').catch(()=>root.hidden=true) },{rootMargin:'900px'}); o.observe(root); }
