// The shopping list on a weekly plan: ticks are remembered on this device, and Copy takes what isn't ticked yet.
const w=document.querySelector('.shop');if(w){const k='week:'+w.dataset.week,all=[...w.querySelectorAll('input')],say=w.querySelector('[role=status]');let on=[];try{on=JSON.parse(localStorage[k]||'[]')}catch{}
all.forEach((x,i)=>{x.checked=on.includes(i);x.onchange=()=>{try{localStorage[k]=JSON.stringify(all.flatMap((y,j)=>y.checked?[j]:[]))}catch{}}});
w.querySelector('.shopbtns').hidden=false;
w.querySelector('[data-copylist]').onclick=async()=>{const t=[...w.querySelectorAll('section')].map(s=>{const l=[...s.querySelectorAll('label')].filter(x=>!x.querySelector('input').checked).map(x=>'- '+x.querySelector('span').textContent);return l.length?s.querySelector('h3').textContent+'\n'+l.join('\n'):''}).filter(Boolean).join('\n\n');try{await navigator.clipboard.writeText(t);say.textContent='Copied. Paste it into your notes or a text.'}catch{say.textContent='Your browser blocked copying. Print the list instead.'}};
w.querySelector('[data-printlist]').onclick=()=>print();
w.querySelector('[data-clearlist]').onclick=()=>{all.forEach(x=>x.checked=false);try{localStorage.removeItem(k)}catch{}say.textContent='All ticks cleared.'}}
