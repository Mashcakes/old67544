function roadFocusLink(c){
 if(!offerRoadFocus(c))return '';
 return `<div class="stack guide-entry">${tile('arrow',roadTrip()?'Route in progress':'Focus on the road',roadTrip()?roadTrip().goal.n:hasAutoDrive(c)?'Auto Drive · GPS · Parking':'Follow GPS · Short moves · Park',()=>openRoadFocus(roadTrip()?.mode||'focus'))}</div>`
}
function openRoadFocus(mode='focus'){
 const c=car();if(!offerRoadFocus(c))return;
 if(mode==='auto'&&!hasAutoDrive(c))return toast('Auto Drive requires a Voltra Arc S or Rivora Ridge X.');
 const d=controlsFor(c),lot=lotAround(c,1.7),o={mode:roadTrip()?.mode||mode,kind:!G.pin&&lot&&mode==='focus'?'park':'gps',limit:d.limit||40};
 show('roadFocus',o)
}
function roadTripPrompts(){
 const g=roadTrip();return [['@driveFocus','Take over',()=>stopRoadTrip('You have the wheel.')],['v',roadName(g)+' settings',()=>openRoadFocus(g.mode)],['[','Slower',()=>bumpRoadSpeed(-3)],[']','Faster',()=>bumpRoadSpeed(3)]]
}
function tripAdvice(){
 const g=roadTrip(),cost=Math.round(g.spent);return (g.mode==='auto'?'Auto Drive · Stay alert':g.kind==='gps'?'Focus · '+(cost?'−'+cost+' Fun':g.length<=250?'Short drive':Math.max(0,Math.round(250-g.at))+' m until fatigue'):'Focus · No mood cost')+' · '+speedText(g.limit)+' cap · Brake to cancel'
}
function roadBadge(c){
 const g=roadTrip();if(!g)return '';
 return lightAhead(c)||`<div class="light-ahead" style="color:${guideTint(g)}">${roadName(g)} · ${speedNumber(g.limit)} max</div>`
}
function tripSketch(g){
 const pts=g.points.slice(g.idx-1),start=car(),end=g.end.here,walk=g.walk>7;
 const xs=pts.map(q=>q.x),zs=pts.map(q=>q.z);xs.push(g.goal.x);zs.push(g.goal.z);
 const x=Math.min(...xs),z=Math.min(...zs),w=Math.max(...xs)-x,h=Math.max(...zs)-z,scale=Math.min(296/Math.max(30,w),92/Math.max(30,h));
 const X=a=>+(163+(a-x-w/2)*scale).toFixed(1),Z=a=>+(58+(a-z-h/2)*scale).toFixed(1),point=a=>X(a.x)+','+Z(a.z);
 let lines='';for(let i=EDGE;i<=9;i++){const v=road(i);lines+=`M${X(v)},0v116 M0,${Z(v)}h326 `}
 const route='M'+point(start)+' L'+pts.slice(1).map(point).join(' '),color=guideTint(g);
 return `<div class="trip-sketch"><svg viewBox="0 0 326 116" aria-hidden="true"><path d="${lines}" stroke="#344555" stroke-width="${cl(scale*12,2,19)}"/><path d="${route}" stroke="#121825" fill="none" stroke-width="7" stroke-linejoin="round"/><path d="${route}" stroke="${color}" fill="none" stroke-width="3.3" stroke-linejoin="round"/>${walk?`<path d="M${point(end)}L${point(g.goal)}" stroke="#ffc989" stroke-width="2" stroke-dasharray="3 3"/>`:''}<circle cx="${X(g.goal.x)}" cy="${Z(g.goal.z)}" fill="#ff9c60" stroke="#fff0cd" stroke-width="1.5" r="4.7"/><g transform="translate(${point(start)}) rotate(${start.a*180/PI})"><path d="M0 -8L6 6L0 3L-6 6Z" fill="${color}" stroke="#121a27" stroke-width="1.7"/></g></svg><div class="trip-label"><b>${esc(g.goal.n)}</b><span>${Math.round(g.length-g.at)} m</span></div></div>`
}
const roadCaps={24:'Relaxed',40:'City',56:'Posted'};
function speedPicks(o){
 return `<div class="between"><h3>Speed cap</h3><b class="gold">${speedText(o.limit)}</b></div><div class="actions speed-picks">${btn('−',()=>{o.limit=Math.max(8,o.limit-4);redraw(true)},'',o.limit<=8)}${Object.entries(roadCaps).map(([k,name])=>btn(name,()=>{o.limit=+k;redraw(true)},'grow '+(+k===o.limit?'selected':''))).join('')}${btn('+',()=>{o.limit=Math.min(56,o.limit+4);redraw(true)},'',o.limit>=56)}</div>`
}
V.roadFocus=o=>{
 const c=car();if(!c||isOpenRide(c))return V.vehicles();const d=controlsFor(c),active=roadTrip(),auto=o.mode==='auto',pin=G.pin,l=L[pin?.id];
 if(auto)o.kind='gps';
 const live=active||null,cap=hasAutoDrive(c),gps=o.kind==='gps';
 const arrivals={curb:'Legal curb near pin',lot:'Park in a public lot'};
 if(l?.id===homeId()&&l.apron)arrivals.driveway='Home driveway';
 const arrival=auto?'curb':o.arrival||(l?.parking||l?.lotId?'lot':l?.id===homeId()&&l.apron?'driveway':'curb');
 const why=driveRestriction(c,o.mode);
 if(!live){
  const key=[o.mode,o.kind,arrival,pin?.x,pin?.z].join(':');
  if(o.key!==key){o.route=why||o.kind==='gps'&&!pin?null:planRoad(c,o.kind,pin,arrival);o.key=key}
  if(o.route)Object.assign(o.route,{mode:o.mode,limit:o.limit})
 }
 const g=live||o.route,matched=!!g,price=matched?Math.ceil(focusLoad(g,g.length)):0;
 const switchMode=v=>{o.mode=v;if(v==='auto')o.kind='gps';redraw()};
 let body=live?'':cap?tabs({focus:'Driver focus',auto:'Auto Drive'},o.mode,switchMode):'';
 if(!live){
  if(!auto)body+=`<div class="actions focus-options">${Object.entries({gps:'Follow GPS',park:'Park nearby',block:'One block'}).map(([k,v])=>btn(v,()=>{o.kind=k;redraw(true)},'grow '+(k===o.kind?'selected':''))).join('')}</div>`;
  if(o.kind==='gps')body+=tile('pin',pin?esc(pin.n):'Set GPS destination',pin?'Change destination on the map':'Pick a place or tap a point on the map',()=>openMap(pin?.id||''));
  if(gps&&pin&&!auto)body+=select('Arrival',arrival,arrivals,v=>{o.arrival=v;redraw(true)})
 }
 if(matched){
  body+=tripSketch(g)+`<div class="trip-landing">${ic('pin',14)}<b>${esc(g.end.title)}</b><span>${g.walk>7?Math.round(g.walk)+' m walk':g.end.lot&&meterRate(g.end.lot)?money(meterRate(g.end.lot))+'/h':''}</span></div>`;
  if(g.end.lot&&meterRate(g.end.lot)&&!permitOn())body+=`<small>${money(meterRate(g.end.lot))}/hour · Pay the meter on arrival, 08:00–20:00</small>`;
  body+=speedPicks(o);
  if(!live&&g.kind==='gps'&&!auto&&price&&G.flags.motives)body+=`<div class="trip-cost">${ic('heart',15)} <span>Focus after 250 m</span><b>≈ −${price} Fun</b></div>`;
  if(live)body+=`<div class="note">${esc(live.notice)} · ${speedText(abs(c.s)*3.6)} · ${Math.floor(100*g.at/g.length)}% complete</div>`
 }else if(!why&&(pin||o.kind!=='gps'))body+=`<p class="gold">${arrival==='lot'&&gps?'No open, accessible bay. Try curb arrival.':arrival==='driveway'&&gps?'No clear path to the garage. Try curb arrival.':'No clear approach. Move to an open lane and try again.'}</p>`;
 if(why)body+=`<p class="gold">${why}</p>`+(!live&&!beltOn(c)||driving?.off||['neutral','reverse'].includes(d.gear)?btn('Drive controls',()=>openDrive(c),'small fill',false,'car'):'');
 if(!auto&&!why&&!qualified(driverClass(c)))body+='<p class="gold">You are still the driver. Your license is not valid for this vehicle.</p>';
 body+=`<p>${auto?'The car steers, brakes and follows paved streets to the curb. Supervise the trip. Poor visibility or damage requires a handoff. No focus penalty.':g?.kind!=='gps'&&g?'Your character handles this short maneuver. No focus penalty.':'Your character drives and parks. Parking and the first 250 m have no focus penalty. Longer trips reduce Fun and raise stress.'} Local limits apply. Steer or brake to take over.</p>`;
 if(!cap&&!live)body+=`<details><summary>Which EVs have Auto Drive?</summary><p>Find the Voltra Arc S and Rivora Ridge X at Sunline Imports. ${esc(L.motorCo.n)} also stocks the Ridge X.</p>${btn('Find Sunline Imports',()=>openMap('torqueCo'),'small',false,'map')}</details>`;
 const footer=live?btn('Take over',()=>{stopRoadTrip('You have the wheel.');closeAll()})+btn('Resume',()=>{g.limit=d.limit=o.limit;closeAll()},'primary grow'):btn('Back',back)+btn(auto?'Start Auto Drive':o.kind==='park'?'Park vehicle':o.kind==='block'?'Drive one block':'Start focus',()=>startRoadTrip(o),'primary grow',!g||!!why,'arrow');
 return panel(auto?'Auto Drive':'Focus on the road',CAR[c.type].n+' · '+(auto?'Vehicle assistance':'Character driving'),`<div class="road-focus">${body}</div>`,footer,'narrow','car')
};
