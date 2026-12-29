// "How much for 25 people?": the same sum in the build and in the browser. Always rounds up to something you can buy.
const F=['','1/4','1/2','3/4'], num=x=>{ const w=Math.floor(x+1e-9), f=Math.round((x-w)*4); return f===4?String(w+1):[w||'',F[f]].filter(Boolean).join(' ')||'0' }, up=(x,s)=>Math.ceil(x/s-1e-9)*s, say=(x,one,many)=>`${num(x)} ${x<=1?one:many}`;
export function howMany(q,unit,n){ const x=q*n;
  if(unit==='lb') return say(up(x,x<2?.25:x<10?.5:1),'pound','pounds');
  if(unit==='dry') return say(up(x,x<4?.25:x<12?.5:1),'cup','cups');
  if(unit==='cup') return x<=6?say(up(x,x<2?.25:.5),'cup','cups'):x<=12?say(up(x/4,.5),'quart','quarts'):say(up(x/16,x<64?.25:.5),'gallon','gallons');
  const [one,many=one+'s']=unit.split('|'), k=Math.ceil(x-1e-9); return `${k} ${k===1?one:many}` }
