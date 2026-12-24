// The kitchen engine: photographs on a ring, lit by local time, that cook themselves. Plain WebGL2, no libraries.
const VS=`#version 300 es
precision highp float; in vec2 p; const float PH=1.7777778;
uniform float uTh,uR,uFlat,uE,uF,uAsp,uD,uFlip,uZ; uniform vec3 uT; uniform vec4 uRect; out vec2 vUv;
void main(){ vUv=vec2(p.x+.5,p.y);
 if(uFlat>.5){gl_Position=vec4(mix(uRect.x,uRect.z,vUv.x),mix(uRect.y,uRect.w,p.y),0.,1.);return;}
 float th=uTh+p.x*mix(1.002,.975,uZ)/uR; vec3 w=vec3(uR*sin(th),(p.y-.5)*PH,uR*cos(th)-uR); if(uFlip>.5)w.y=-PH-w.y-.02;
 vec3 q=w-uT; float c=cos(uE),s=sin(uE); vec3 v=vec3(q.x,c*q.y-s*q.z,s*q.y+c*q.z); float d=uD-v.z;
 gl_Position=vec4(uF/uAsp*v.x,uF*v.y,(120.05*d-12.)/119.95,d); }`;
const FS=`#version 300 es
precision highp float; in vec2 vUv; out vec4 o;
uniform sampler2D uA,uB,uAt,uP; uniform vec4 uAr,uBox; uniform vec2 uM,uFull; uniform vec3 uWall,uInk;
uniform float uMix,uTime,uH,uFoc,uSt,uPaint,uS,uZ,uSeed,uFlat,uFlip,uRtl,uAlpha,uLit;
const vec3 L=vec3(.299,.587,.114);
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*ns(p);p=p*2.03+17.1;a*=.5;}return s;}
float bx(float x,float r,float e){return smoothstep(r+e,r-e,abs(x));}
vec3 at(vec2 u){u=clamp(u,.004,.996);return texture(uAt,uAr.xy+u*uAr.zw).rgb;}
void main(){
 vec2 uv=vUv; float al=uAlpha; if(uv.y>1.){al*=1.-clamp(uZ*14.,0.,1.);uv.y=2.-uv.y;} if(al<.01)discard;
 // fake depth: the wall is far, the table runs toward you, the dish stands up off it
 vec2 dc=(uv-vec2(.5,.27))*vec2(2.1,3.4); float dep=smoothstep(.47,0.,uv.y)*.85+.4*exp(-dot(dc,dc));
 uv=vec2(.5,.012)+(uv-vec2(.5,.0))*vec2(.95,.965); uv.x+=(uS*.12+uM.x*.022)*dep-uM.x*.006; uv.y+=uM.y*.014*dep;
 float act=uMix*(1.-uMix)*4., n=fbm(uv*7.+uSeed), d=length((uv-vec2(.5,.27))*vec2(1.,1.25));
 uv+=act*.007*exp(-d*d*5.)*vec2(sin(uv.y*70.-uTime*9.+n*6.),cos(uv.x*50.+uTime*7.));
 vec3 c; float band=0.;
 if(uFull.x<1.||uMix>0.&&uFull.y<1.) c=at(uv); 
 if(uFull.x>0.){ vec3 a=texture(uA,uv).rgb; if(uMix>0.){ float e=uMix*1.75-.27, m=1.-smoothstep(e-.14,e+.02,d+(n-.5)*.36); m*=uFull.y; a=mix(a,texture(uB,uv).rgb,m); band=m*(1.-m)*4.*act; } c=uFull.x<1.?mix(c,a,uFull.x):a; }
 float wl=max(dot(uWall,L),.05), cl=dot(c,L);
 // sign-painted greeting: sits on the plaster, behind plants, shelves and pans
 vec2 pr=(vUv-uBox.xy)/uBox.zw;
 float k=texture(uP,clamp(pr,0.,1.)).r;
 if(uPaint>0.&&k>.004&&pr.x>0.&&pr.x<1.&&pr.y>0.&&pr.y<1.){ vec3 cn=c/(cl+.03), wn=uWall/(wl+.03);
  float same=(1.-smoothstep(.2,.42,length(cn-wn)))*smoothstep(.34,.56,cl/wl); float gx=mix(pr.x,1.-pr.x,uRtl);
  float rv=smoothstep(0.,.16,uPaint*1.3-gx-(n-.5)*.2), wear=smoothstep(.16,.42,fbm(vUv*vec2(46.,70.)+uSeed)+.02);
  c=mix(c,uInk*clamp(cl/wl,.5,1.35),k*same*rv*(.55+.4*wear)); }
 // real local time -> light
 float day=smoothstep(5.3,8.2,uH)*(1.-smoothstep(16.8,19.6,uH)), gold=exp(-pow((uH-18.2)/1.5,2.))+.8*exp(-pow((uH-6.7)/1.2,2.)), sun=clamp((uH-12.)/6.5,-1.,1.);
 vec2 w=vec2(vUv.x-.5+sun*.26+(vUv.y-.72)*(.55*sun+.12),vUv.y-.73); float pane=bx(w.x,.2,.03)*bx(w.y,.17,.02)*(1.-.8*bx(w.x,.008,.008))*(1.-.8*bx(w.y,.006,.006)); 
 vec3 dayc=c*(1.+pane*.3*smoothstep(.44,.52,vUv.y)); dayc*=mix(vec3(1.),vec3(1.14,.96,.76),clamp(gold,0.,1.));
 vec2 lp=(vUv-vec2(.5,.31))*vec2(1.2,1.55); float pool=exp(-dot(lp,lp)*2.6);
 vec3 nightc=c*mix(vec3(.2,.24,.36),vec3(.17,.23,.42),uZ)+c*mix(vec3(1.2,.96,.7),vec3(1.25,.92,.58),uZ)*pool*mix(mix(.7,1.22,uFoc),1.4,uZ)+vec3(.05,.03,.01)*pool;
 c=mix(nightc,dayc,uFlat>.5?1.:day); c=mix(c,c*uLit,1.-uFlat); c*=1.+.22*uZ*day;
 c+=vec3(1.,.5,.16)*band*.3;
 if(uSt>.01){ vec2 q=vec2(vUv.x*3.2+.25*sin(vUv.y*9.+uTime*.7),vUv.y*2.5-uTime*.17); float s=fbm(q+1.4*vec2(fbm(q*1.6+uTime*.06),fbm(q*1.6+9.)));
  float mk=exp(-pow((vUv.x-.5)/.23,2.))*smoothstep(.2,.38,vUv.y)*(1.-smoothstep(.44,.78,vUv.y)); c+=vec3(1.,.96,.9)*pow(s,2.2)*mk*uSt*mix(1.05,.8,day); }
 c=mix(c,.72+.28*(1.-exp(-(c-.72)/.28)),step(.72,c));
 if(uFlat<.5){ float ed=min(vUv.x,1.-vUv.x); c*=mix(.42,1.,smoothstep(0.,.06,ed)); }
 if(uFlat<.5&&!gl_FrontFacing){ c=mix(c,vec3(.80,.73,.61),.5); }
 if(uFlip>.5){ al*=.2*(1.-smoothstep(0.,.5,vUv.y)); }
 c+=(h21(gl_FragCoord.xy+fract(uTime)*61.)-.5)*.022;
 o=vec4(clamp(c,0.,1.)*al,al); }`;
const TAU=Math.PI*2, PH=16/9, F=1/Math.tan(35*Math.PI/360);
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), lerp=(a,b,t)=>a+(b-a)*t, smooth=t=>t*t*(3-2*t), hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
const linv=(a,b,x)=>clamp((x-a)/(b-a));

export class Engine{
  constructor(canvas,{flat=false,dpr=1.75}={}){
    const gl=this.gl=canvas.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:true,powerPreference:'high-performance'}); if(!gl) throw new Error('no webgl2');
    this.c=canvas; this.flat=flat; this.maxDpr=dpr; this.tex=new Map(); this.clock=0; this.mouse=[0,0]; this.lost=false;
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();this.lost=true;this.onlost?.()});
    const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o};
    const p=this.p=gl.createProgram(); gl.attachShader(p,sh(gl.VERTEX_SHADER,VS)); gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS)); gl.linkProgram(p); if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p)); gl.useProgram(p);
    this.u={}; for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const a=gl.getActiveUniform(p,i);this.u[a.name]=gl.getUniformLocation(p,a.name)}
    const v=[],nx=14,ys=[0,.5,1,1.3]; for(let j=0;j<3;j++)for(let i=0;i<nx;i++){const x0=i/nx-.5,x1=(i+1)/nx-.5,a=ys[j],b=ys[j+1];v.push(x0,a,x1,a,x0,b,x0,b,x1,a,x1,b)} this.nv=v.length/2;
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW); const l=gl.getAttribLocation(p,'p'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA); gl.uniform1i(this.u.uA,0);gl.uniform1i(this.u.uB,1);gl.uniform1i(this.u.uAt,2);gl.uniform1i(this.u.uP,3);
    this.blank=this.make(new Uint8Array([0,0,0,255]),1,1); this.atlas=this.blank; this.size();
  }
  make(src,w,h){const gl=this.gl,t=gl.createTexture();gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
    if(w)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,src);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);
    gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t}
  get(url){let e=this.tex.get(url);if(e){e.used=this.clock;return e} e={tex:this.blank,ready:false,fade:0,used:this.clock};this.tex.set(url,e);const im=new Image;im.decoding='async';im.src=url;
    e.p=im.decode().then(()=>{if(this.lost)return;e.tex=this.make(im);e.ready=true}).catch(()=>{});return e}
  trim(max){if(this.tex.size<=max)return;const old=[...this.tex].filter(([,e])=>e.ready).sort((a,b)=>a[1].used-b[1].used);for(const [k,e] of old.slice(0,this.tex.size-max)){if(this.clock-e.used<1.5)break;this.gl.deleteTexture(e.tex);this.tex.delete(k)}}
  lettering(text,family,rtl){const c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,1024,512);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='alphabetic';x.direction=rtl?'rtl':'ltr';
    const words=text.split(' '),opts=[[text]];for(let i=1;i<words.length;i++)opts.push([words.slice(0,i).join(' '),words.slice(i).join(' ')]);
    let best;for(const ls of opts){x.font=`100px ${family}`;const m=ls.map(l=>x.measureText(l)),w=Math.max(...m.map(a=>a.width)),asc=Math.max(...m.map(a=>a.actualBoundingBoxAscent)),des=Math.max(...m.map(a=>a.actualBoundingBoxDescent)),lh=(asc+des)*1.12,s=Math.min(960/w,470/(lh*ls.length),ls.length>1?2.5:3.1);if(!best||s>best.s*1.08)best={ls,s,asc,des,lh}}
    x.font=`${100*best.s}px ${family}`;const H=(best.lh*(best.ls.length-1)+best.asc+best.des)*best.s;best.ls.forEach((l,i)=>x.fillText(l,512,(512-H)/2+best.asc*best.s+i*best.lh*best.s));return this.make(c)}
  size(){const r=this.c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,this.maxDpr);this.w=r.width;this.h=r.height;const W=Math.round(r.width*d),H=Math.round(r.height*d);if(this.c.width!==W||this.c.height!==H){this.c.width=W;this.c.height=H}this.gl.viewport(0,0,W,H)}
  bind(i,t){const gl=this.gl;gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t||this.blank)}
  begin(dt){this.clock+=dt;const gl=this.gl;gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)}
  // frames: [urlA,urlB], mix 0..1
  images(a,b,mix){const A=this.get(a),B=b?this.get(b):null;for(const e of [A,B])if(e?.ready&&e.fade<1)e.fade=Math.min(1,e.fade+.07);this.bind(0,A.tex);this.bind(1,B?B.tex:this.blank);const u=this.u,gl=this.gl;gl.uniform2f(u.uFull,A.fade,B?B.fade:0);gl.uniform1f(u.uMix,mix);return A.ready}
  common(o){const gl=this.gl,u=this.u;gl.uniform1f(u.uTime,this.clock);gl.uniform2f(u.uM,this.mouse[0]*(o.foc??1),this.mouse[1]*(o.foc??1));gl.uniform1f(u.uH,o.hour??12);gl.uniform1f(u.uFoc,o.foc??1);gl.uniform1f(u.uSt,o.steam||0);gl.uniform1f(u.uS,o.s||0);gl.uniform1f(u.uSeed,o.seed||0);gl.uniform1f(u.uLit,o.lit??1);gl.uniform1f(u.uAlpha,o.alpha??1);
    const p=o.paint;gl.uniform1f(u.uPaint,p?.tex?p.t:0);if(p?.tex){this.bind(3,p.tex);gl.uniform4f(u.uBox,...p.box);gl.uniform3f(u.uWall,...p.wall);gl.uniform3f(u.uInk,...p.ink);gl.uniform1f(u.uRtl,p.rtl?1:0)}else gl.uniform3f(u.uWall,.6,.6,.6)}
  // one kitchen filling the canvas, table anchored to the bottom
  drawFlat(o){const gl=this.gl,u=this.u;gl.disable(gl.DEPTH_TEST);const w=Math.max(this.w,this.h/PH*1.0),h=w*PH,crop=Math.min(h*.05,Math.max(0,h-this.h));const x=w/this.w,y0=-1-2*crop/this.h,y1=y0+2*h/this.h;gl.uniform1f(u.uFlat,1);gl.uniform1f(u.uFlip,0);gl.uniform1f(u.uZ,0);gl.uniform4f(u.uRect,-x,y0,x,y1);this.common(o);this.images(o.a,o.b,o.mix);gl.drawArrays(gl.TRIANGLES,0,this.nv)}
  // the ring
  camera(N,z){const R=this.R=N/TAU,m=this.m=this.w<800||this.w/this.h<.9,vh=this.h,ratio=this.w/this.h; const u=this.unit=m?Math.max(this.w/1.04,vh*.76/PH):Math.max(vh*1.14/PH,this.w/3.1), B=m?vh*.245:-.05*vh*(u*PH/vh);
    const D0=F*vh/(2*u),T0=[0,-PH/2+(vh/2-B)/u,0],D1=m?20:Math.max(15.5,24/ratio),e=smooth(z);
    this.D=Math.exp(lerp(Math.log(D0),Math.log(D1),e));this.T=[0,lerp(T0[1],m?-1.1:-1.3,e),-R*e];this.E=lerp(0,.36,smooth(linv(.12,1,z)));this.z=z}
  project(th,y=0){const R=this.R,q=[R*Math.sin(th),y-this.T[1],R*Math.cos(th)-R-this.T[2]],c=Math.cos(this.E),s=Math.sin(this.E),d=this.D-(s*q[1]+c*q[2]);return{x:this.w/2+F*q[0]/d*this.h/2,y:this.h/2-F*(c*q[1]-s*q[2])/d*this.h/2,d,front:Math.cos(th)>.12}}
  drawRing(P){const gl=this.gl,u=this.u;gl.enable(gl.DEPTH_TEST);gl.uniform1f(u.uFlat,0);gl.uniform1f(u.uR,this.R);gl.uniform1f(u.uE,this.E);gl.uniform1f(u.uF,F);gl.uniform1f(u.uAsp,this.w/this.h);gl.uniform1f(u.uD,this.D);gl.uniform3f(u.uT,...this.T);gl.uniform1f(u.uZ,this.z);this.bind(2,this.atlas);
    const list=P.filter(o=>this.z>.02||Math.abs(o.th)*this.R<this.w/this.unit/2+1.2).sort((a,b)=>Math.cos(a.th)-Math.cos(b.th));
    for(const flip of this.z>.05?[1,0]:[0]){gl.uniform1f(u.uFlip,flip);for(const o of list){gl.uniform1f(u.uTh,o.th);gl.uniform4f(u.uAr,...o.rect);o.s=clamp(-(Math.sin(o.th)*this.R/this.D+o.th),-.7,.7)*(1-this.z);this.common({...o,alpha:flip?this.z:1});if(o.a)this.images(o.a,o.b,o.mix);else{gl.uniform2f(u.uFull,0,0);gl.uniform1f(u.uMix,0)}gl.drawArrays(gl.TRIANGLES,0,this.nv)}}}
}
