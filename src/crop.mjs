// Where the food is in a tall step picture: the square with the most going on in its middle.
// Most dishes sit low, so the answer is halfway between that square and the usual low one.
// Food has edges and color; walls and bare tables don't, once the picture is small enough to lose the wood grain.
export async function foodBox(sharp,file){ const m=await sharp(file).metadata(), room=m.height-m.width; if(room<=0) return {left:0,top:0,width:m.width,height:Math.min(m.width,m.height)};
  const w=36,h=Math.round(m.height/m.width*w), px=await sharp(file).removeAlpha().resize(w,h,{fit:'fill'}).blur(.6).raw().toBuffer(), at=(x,y,c)=>px[(y*w+x)*3+c], row=Array(h).fill(0);
  for(let y=1;y<h-1;y++) for(let x=1;x<w-1;x++){ let g=0; for(let c=0;c<3;c++) g+=Math.abs(at(x+1,y,c)-at(x-1,y,c))+Math.abs(at(x,y+1,c)-at(x,y-1,c)); row[y]+=Math.max(0,g-24)*(1-.5*Math.abs(x/w-.5)*2); }
  let best=-1,top=0; for(let t=0;t<=h-w;t++){ let s=0; for(let y=0;y<w;y++) s+=row[t+y]*(1-Math.pow(Math.abs(y/(w-1)-.5)*2,2)); if(s>best){best=s;top=t} }
  return {left:0,top:Math.min(room,Math.round((top/h*m.height+room*.92)/2)),width:m.width,height:m.width}; }
