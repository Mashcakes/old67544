function trainBoard281(r){
 const trains=fleet281(r).sort((a,b)=>a.track281-b.track281||a.number281-b.number281);
 const rows=trains.map(b=>{
  const l=leg134(b),route=lines134[b.key],waiting=b.age<0,turn=b.turn281,location=place134(waiting?l.from:l.to);
  const due=turn?b.return281-sec134():waiting?-b.age:l.seconds-b.age;
  const where=turn?'Terminal':waiting?'At '+location:'To '+place134(route.stops.at(-1));
  const sub=(waiting||turn?where:'Next · '+location)+' · '+railStatus281(b);
  return `<button aria-label="Train ${trainName281(b)}, ${location}" ${action(()=>show('train281',{line:r.id,number:b.number281}))}><b>${trainName281(b)}</b><span><strong>${turn?location:'To '+place134(route.stops.at(-1))}</strong><small>${sub}</small></span><time>${turn||waiting?'Leaves':'Due'} ${away134(due)}</time>${ic('right',14)}</button>`
 });
 return `<div class="dispatch252 fleet281" style="--route252:${r.color}"><div><b>Train positions</b><time>${deviceTime237(G.h,handUnit(!!workspace83()))}</time></div>${rows.join('')}</div>`
}
function trainArt281(color,no){
 const panes=Array.from({length:5},(_,i)=>`<rect x="${6+i*13}" y="21" width="10" height="12" rx="1.8"/>`).join('');
 return `<svg class="vehicle254" viewBox="0 0 154 80" aria-hidden="true"><path stroke="#638ca6" opacity=".4" stroke-width="1.5" d="M2 67h150M3 72h149M12 65l-5 10m21-10-4 10m20-10-3 10m23-10-1 10m22-10 1 10m20-10 2 10m18-10 4 10m11-10 4 10"/><path fill="#273946" d="M7 37h131v25L86 66 7 56z"/><path fill="#8399ad" d="M12 7h104l9 9H7z"/><path d="M2 10h119q8 0 13 8l11 23-3 18-58 4L2 52z" fill="#afc8cc"/><path fill="#e4ece7" d="M2 10h84l-5 6H2z"/><path d="M82 10h44q5 0 8 6l11 25-3 18-58 4-5-33z" fill="#506980"/><path d="M2 16h74v22L2 34zm83-2h40q5 0 7 6l10 23-54 3-6-21z" fill="#162435"/><g fill="#597988">${panes}<path d="m86 25 43-1 8 16-48 2z"/></g><path d="M2 36l83 5 3 7 57-4-1 6-57 5-85-13z" fill="${color}"/><path stroke="#1e3745" fill="#94afb9" d="m23 19 13 1v35l-13-2zm32 2 15 1v37l-15-2z"/><path stroke="#162435" stroke-width="4" d="M27 22v13m5-13v13m28-10v12m5-12v12"/><path stroke="#ffedc9" stroke-width="3" d="m94 52 9-1m26-2 9-1"/><text x="107" y="22" fill="#ffd180" font-size="8" font-weight="bold" text-anchor="middle">PT ${no}</text><g fill="#7f98a9" stroke="#0c1729" stroke-width="4"><circle cx="16" cy="57" r="4"/><circle cx="69" cy="63" r="4"/></g></svg>`
}
V.train281=o=>{
 const b=train281(o.line,o.number);if(!b)return V.bus({page:'metro'});
 const r=lines134[b.key],l=leg134(b),here=b.age<0?l.from:l.to,id=o.line,title='Train '+trainName281(b),clock=handUnit(!!workspace83());
 const cars=b.cars281.map(c=>`<div><small>Car ${c.number}</small><i>${[1,2,3,4,5,6].map(k=>`<em class="${c.load>=k?'lit281':''}"></em>`).join('')}</i></div>`).join('');
 const text=b.turn281?'Changing ends · '+place134(l.to):'To '+place134(r.stops.at(-1));
 let h=b.turn281?{unit:b.unit,key:id+(r.reverse?'':'r'),dep:b.return281,index:0}:{key:b.key,index:b.index,unit:b.unit,dep:b.dep};
 const rows=[];
 const at=(i,time,lead)=>{
  const others=patterns134.filter(([key,,,st])=>key!==id&&st.includes(i)).map(([key])=>shield135(lines134[key])).join('');
  rows.push(`<button aria-label="Departures at ${place134(i)}" ${action(()=>stationPage280(i))}><div><strong>${place134(i)}</strong><span>${others}</span></div><time>${lead?'Departs · ':''}${clock134(time)}</time>${ic('right',14)}</button>`)
 };
 if(b.turn281||b.age<0)at(leg134(h).from,h.dep,true);
 while(h){at(leg134(h).to,arrival134(h),false);h=follow134(h)}
 const body=`<div class="unit254 rail281" style="--route254:${r.color}"><div class="cab254"><div>${trainArt281(r.color,o.number)}<div>${shield135(r)}<b>${title}</b></div><small>Vireo S3 · 3 cars<br>${railStatus281(b)}</small></div><div class="progress254"><b>${place134(l.from)}</b><b>${place134(l.to)}</b><span style="--pos:${100*cl(b.metres/l.length,0,1)}%"></span></div><div class="now254">${text}<strong>${away134(b.turn281?b.return281-sec134():b.age<0?-b.age:l.seconds-b.age)}</strong></div></div><div class="label254"><b>Car loads</b><small>Front to rear</small></div><div class="cars281">${cars}</div><div class="label254"><b>${b.turn281?'Return service':'Upcoming stops'}</b><small>Station time</small></div><div class="stops254">${rows.join('')}</div><p>Tap a station for departures and connections.</p></div>`;
 const hereNow=atLift280(here);
 return panel(title,r.name+' · '+deviceTime237(G.h,clock),body,btn('Back',back)+btn(hereNow?'Enter platform':'Map · '+place134(here),()=>hereNow?enterPlatform135(here):mapStation280(here),'primary grow',false,hereNow?'rail280':'pin'),'narrow service135','rail280')
};