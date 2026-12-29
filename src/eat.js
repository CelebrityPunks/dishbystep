// "I want to eat at 6": turns each range of hours in the chart into a time to start
(()=>{ const box=document.getElementById('eat'), at=document.getElementById('eatat'); if(!box) return; box.hidden=false;
  const num=t=>t.split(' ').reduce((a,p)=>a+(p.includes('/')?p.split('/')[0]/p.split('/')[1]:+p),0);
  const cells=[...document.querySelectorAll('table.times td')].flatMap(td=>{ const m=td.textContent.match(/to ([\d /]+) hours$/); if(!m) return []; const s=document.createElement('small'); s.className='startat'; td.append(s); return [[s,num(m[1].trim())]] });
  const show=()=>{ if(!at.value) return; const [h,m]=at.value.split(':').map(Number); for(const [s,n] of cells){ let t=h*60+m-n*60; const y=t<0; t=(t+1440)%1440; const H=Math.floor(t/60); s.textContent=`start by ${H%12||12}:${String(t%60).padStart(2,'0')} ${H<12?'AM':'PM'}${y?' the day before':''}`; } };
  at.addEventListener('input',show); show(); })();
