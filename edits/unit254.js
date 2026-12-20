// Do not manufacture passengers when the clock passes rush hour. Regulars
// change only at a stop. The front-right seat stays accessible to the player.
function background254(b,commit=false){
 const r=lines134[b.key],l=leg134(b),cycle=Math.round((b.dep-r.offset-b.unit*r.interval-l.start)/r.loop);
 const id=token134(b),code=cycle*r.links.length+l.index+Number(b.age>=l.seconds);
 const load=link134().load254;
 if(load[id]?.[0]===code)return load[id][1];
 const count=Math.min(5,(G.h>6&&G.h<19?3:2)+Number(busyHour())*2+b.unit%2);
 if(commit)load[id]=[code,count];
 return count
}
function busStatus254(b){
 const why=hold252(b);
 return why||(b.age<0?b.door>.32?'Doors open':'At stop':b.brake252?'Slowing down':speedNumber(b.speed*3.6)+' '+speedUnit())
}
function coachCard254(b){
 const l=leg134(b),station=b.age<0,stamp=station?-b.age:l.seconds-b.age;
 const name=place134(station?l.from:l.to),hint=busStatus254(b),load=load253(b);
 return `<button aria-label="Bus ${unit252(b)}, ${name}, ${hint}, ${load}" ${action(()=>show('unit254',{key:b.key,unit:b.unit}))}><b>${unit252(b)}</b><span><strong>${name}</strong><small>${hint} · ${load}</small></span><time>${station?'Leaves':'Due'} ${away134(stamp)}</time>${ic('right',14)}</button>`
}
V.unit254=o=>{
 const r=lines134[o.key],b=fleet252(r).find(h=>h.unit===o.unit),label=r.name+' · '+deviceTime237(G.h,handUnit());
 if(!b)return panel('Bus '+unit252(o),label,'<p>Out of service. Check the line for the next departure.</p>',btn('Back',back,'fill'),'narrow service135','map');
 const l=leg134(b),station=b.age<0,here=station?l.from:l.to;
 const stops=[],x=station?0:cl(b.metres/l.length,0,1),sv=streetCoach254(r.color);
 let h={key:b.key,unit:b.unit,dep:b.dep,index:b.index};
 for(let i=0;i<r.stops.length;i++){
  const leg=leg134(h),id=leg.to,at=arrival134(h),changes=patterns134.filter(([k,,,list])=>k!==b.key&&list.includes(id));
  const other=changes.map(([key])=>shield135(lines134[key])).join('');
  const visit=()=>show('bus',{from:id});
  stops.push(`<button aria-label="Departures at ${esc(place134(id))}" ${action(visit)}><div><strong>${esc(place134(id))}</strong>${other?'<span>'+other+'</span>':''}</div><time>${clock134(at)}</time>${ic('right',14)}</button>`);
  h=follow134(h)
 }
 const info=`<div class="unit254" style="--route254:${r.color}"><div class="cab254"><div>${sv}<div>${shield135(r)}<b>Bus ${unit252(b)}</b></div><small>${busStatus254(b)} · ${load253(b)}</small></div><div class="progress254"><b>${place134(l.from)}</b><b>${place134(l.to)}</b><span style="--pos:${100*x}%"></span></div><div class="now254">${station?'Leaves '+place134(l.from):'Next: '+place134(l.to)}<strong>${station?away134(-b.age):away134(l.seconds-b.age)}</strong></div></div><div class="label254"><b>Upcoming stops</b><small>Estimated arrival</small></div><div class="stops254">${stops.join('')}</div><p>Select a stop to check departures. Estimates include current holds, not future traffic.</p></div>`;
 const nearby=stationHere135(here),go=()=>nearby?busRide(here):pinLocation(hub134(here));
 return panel('Bus '+unit252(b),label,info,btn('Back',back,'grow')+btn((nearby?'Departures':'GPS')+' · '+place134(here),go,'grow primary',false,nearby?'clock':'pin'),'narrow service135','map')
};
function streetCoach254(c){
 return `<svg class="vehicle254" viewBox="0 0 158 74" aria-hidden="true"><path fill="none" stroke="#FFFFFF18" stroke-width="1.4" d="M3 64h155M21 61V31h17V17h24v43m51-11V8h18v12h16v40"/><ellipse cx="78" cy="64" rx="73" ry="4" fill="#071223"/><path fill="#839baf" d="m26 10 5-5h58l8 5zm87 0 6-4h13l6 5"/><path fill="#eef3e9" d="M8 14q0-5 7-5h110l18 6 7 17v27l-20 5L8 58Z"/><path fill="${c}" d="M8 42h118l24-5v7l-24 6-118-3Z"/><path fill="#3b5365" d="m126 10 17 5 7 17v27l-24 5Z"/><path fill="#0c2235" d="M9 15h115v26H9zm120 1 12 2 6 15v9l-18 3Z"/><path fill="#83a9b8" d="m130 23 11 2 5 14-16 3Z"/><path fill="#ffd687" d="m130 18 11 2v2l-11-2Z"/><path stroke="#577787" stroke-width="15" d="M13 29h90m8 0h10"/><path stroke="#142534" stroke-width="2" d="M27 18v21m12-21v21m12-21v21m13-21v21m14-21v21m13-21v21"/><path fill="#172232" d="M53 17h20v42H53zm46 0h17v43H99z"/><path stroke="#516c81" stroke-width="6" d="M59 21v31m8-31v31m37-31v31m7-31v31"/><path stroke="#ffedb7" stroke-width="3" d="m130 55 5-1m9-1 4-1"/><path stroke="#172433" stroke-width="5" d="m127 62 25-5M8 55l118 7"/><g fill="#9cb2b9" stroke="#0c1524" stroke-width="5"><circle cx="29" cy="56" r="6.5"/><circle cx="86" cy="58" r="7"/></g></svg>`
}
