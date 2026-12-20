function departures135(i){return service134(i).map(r=>next134(r,i,sec134()+2.23)).sort((a,b)=>departed134(a)-departed134(b))}
function departInfo135(i){const h=departures135(i)[0],r=lines134[h.key];return r.id+' · '+lineName134(r,i)+' · '+away134(departed134(h)-sec134())}
function transitHead135(i){
 return `<div class="head135"><div class="pole135"><span>PT</span><i></i></div><div><small>PALMERA TRANSIT</small><strong>${place134(i)}</strong><span>${stationHere135(i)?'You’re here':usDistance44(Math.round(dist(hub134(i),outside())))+' away'} · ${fareTitle135()}</span></div></div>`
}
function departList135(o,i){
 const choose=h=>{
  const r=lines134[h.key];o.first=h.key;o.mode='all';o.to=leg134(h).to;redraw()
 };
 return `<div class="between"><h3>Departures</h3><small>At 1× speed</small></div><div class="depart135">${departures135(i).map(h=>{
  const r=lines134[h.key],wait=departed134(h)-sec134(),p=r.rail?'Platform '+(r.reverse?'2':'1'):'Street level';
  return `<button ${action(()=>choose(h))}>${shield135(r)}<div><strong>${lineName134(r,i)}</strong><small>${r.rail?'Subway':'Bus'} · ${p}</small></div><b>${wait<r.dwell-1?'Boarding':away134(wait)}</b></button>`
 }).join('')}</div>`
}
function stopSelect135(o,i){
 const options=Object.fromEntries(stations134.map(id=>[id,place134(id)]));
 const set=(key,v)=>{o[key]=+v;delete o.first;if(o.to===o.from)o.to=0;redraw(true)};
 const end=Object.fromEntries(stations134.filter(j=>j!==i).map(j=>[j,place134(j)]));
 return `<div class="from135">${select('From',i,options,t=>set('from',t))}${select('To',o.to||0,{0:'Choose a stop',...end},t=>set('to',t))}</div>`
}
function itinerary135(o,hops){
 const total=arrival134(hops.at(-1))+2.34-sec134(),groups=group134(hops),why=tapBlock135(o.from);
 const info=groups.map((h,k)=>{
  const r=lines134[h.key],label=h.list.length+' stop'+(h.list.length>1?'s':'');
  return `<div class="leg135" style="--line135:${r.color}">${k?`<small>Change at ${place134(h.from)}</small>`:''}<div>${shield135(r)}<div><b>${r.rail?'Subway':'Bus'} to ${place134(h.to)}</b><small>${r.rail?'Platform '+(r.reverse?'2':'1'):'Street level'} · ${label}</small></div><strong>${clock134(departed134(h))}</strong></div>${h.list.length>1?`<details><summary>Via ${place134(h.list[0])}</summary>${h.list.map(place134).join(' → ')}</details>`:''}</div>`
 }).join('');
 const foot=stationHere135(o.from)?`<div class="actions">${btn('Ride · '+(pass134()?'Covered':'$6'),()=>start135(hops,false),'primary grow',!!why,'play')}${btn('Simulate',()=>start135(hops,true),'grow',!!why,'clock')}</div><p>${why||'Ride joins the next service. Simulate advances the same trip, including transfers.'}</p>`:btn('Set GPS · '+place134(o.from),()=>pinLocation(hub134(o.from)),'primary fill',false,'pin')+'<p>Board in person. Times update when you reach the stop.</p>';
 return `<div class="itinerary135"><div class="between"><b>Arrive ${clock134(sec134()+total)}</b><small>${Math.max(1,Math.ceil(cityMinutes105(total)))} city min · ${groups.length>1?groups.length-1+' change'+(groups.length===2?'':'s'):'Direct'}</small></div>${info}</div>${foot}`
}
V.bus=o=>{
 const i=o.from=hub134(o.from)?+o.from:byDistance134(outside())[0],page=o.page||'plan',near=stationHere135(i),mode=o.mode||'all';
 const nav=tabs({plan:'Plan',lines:'Lines',card:'Pass'},page,v=>{o.page=v;redraw()});
 let b='';
 if(page==='card')b=myCard135();else if(page==='lines')b=routePanel135(o,i);else{
  b=stopSelect135(o,i);
  if(hub134(o.to)&&i!==o.to){
   const plan=plan134(i,+o.to,mode,sec134(),o.first);
   const reset=k=>{o.mode=k;delete o.first;redraw(true)};
   if(o.first)b+=`<div class="between"><small>Start on ${lines134[o.first].id}</small>${btn('All routes',()=>reset('all'),'small')}</div>`;
   else b+=`<div class="filter135">${tabs({all:'Fastest',bus:'Bus only',rail:'Subway only'},mode,reset)}</div>`;
   if(plan)b+=itinerary135(o,plan);
   else b+=`<p>${mode==='rail'?'This trip needs a bus connection.':'Choose another departure.'}</p>${btn('Find fastest trip',()=>reset('all'),'fill')}`
  }else{
   if(near&&platform134(i))b+=btn('Enter subway station',()=>enterPlatform135(i),'entry135 fill',!!tapBlock135(i,true),'map');
   b+=departList135(o,i);
   if(!near)b+=btn('Set GPS to stop',()=>pinLocation(hub134(i)),'primary fill',false,'pin');
   b+=`<p>Choose a departure to ride one stop, or select a destination for connections.</p>`
  }
 }
 return panel('Palmera Transit',usClock44(G.h)+' · '+money(G.cash),nav+(page==='plan'?transitHead135(i):'')+b,btn('Back',back)+btn('City map',()=>{openMap(hub134(i).id);mapGroup='transit135';redraw()},'grow',false,'map'),'narrow service135','map')
}