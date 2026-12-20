// One address book for phone trips, street hails, map orders and lifts.
function readTripBook(v){
 const ids=(a,n)=>[...new Set(arr(a).filter(k=>typeof k==='string'&&own(L,k)))].slice(0,n);
 return {saved:ids(v?.saved,500),recent:ids(v?.recent,12)}
}
function bookOfTrips(){return G.tripBook??=readTripBook()}
function rememberDestination(l){if(!l?.id||!own(L,l.id))return;let b=bookOfTrips();b.recent=[l.id,...b.recent.filter(k=>k!==l.id)].slice(0,12)}
function changeDestination(o){o.l=null;o.express=false;o.browsed=false;redraw()}
function selectDestination(o,l){if(!l||!publicStop(l))return;o.returnTo={id:l.id,scroll:$('ride-list')?.scrollTop||0};o.l=l;o.browsed=true;o.express=false;redraw()}
const fmtRoad=n=>n<1000?Math.round(n)+' m':(n/1000).toFixed(1)+' km';
const pickupName=()=>p.lot?L[p.lot].n:district(p.x,p.z);
const rideTitle=o=>o.type==='lift'?'Ask for a lift':o.source.carId?'Hail a taxi':o.type==='taxi'?'Order a taxi':'Rideshare';
const travelIcon=l=>l.campus?'book':l.coast?'water':l.template==='clinic'?'care':({home:'home',work:'job',life:'sun',shop:'bag',civic:'file',garage:'car',fuel:'fuel'})[l.kind]||'pin';
const stopColor=l=>l.col||'#ffad6c';
function tripFilterData(o){
 const base=outside(),b=bookOfTrips(),g=goal(),fav=b.saved,rows=[],listed=new Set();
 const aliases={
  home:'home my house apartment sleep',college:'college university campus school education',clinic:'clinic hospital doctor medical health meds treatment',office:'parole appointment vance check in',station:'police cops jail',benchHall:'court hearing',county:'prison visitation',
  service:'mechanic car repair auto shop service',paint:'respray mechanic car repair auto shop tune',dealer:'new cars car dealership showroom car shop',taxi:'taxi cab',forecourt:'gas station fuel petrol electric ev charger charging',
  outfit:'clothes clothing wardrobe fashion',salon:'haircut barber hair salon',club:'nightclub bar dancing',park:'park',depot:'job work',bodega:'grocery store supermarket groceries food supplies',market:'market shop store',diner:'restaurant food meal dinner',cafe:'cafe coffee lunch',motel:'hotel motel room sleep',shelter:'pets adoption',theater:'cinema movies theater',arcade:'games arcade',gym:'gym fitness exercise',studio:'art studio',exhibit:'art gallery',bank:'bank cash atm'
 };
 const priority=[G.pin?.id,g.id,'home',p.job?.id,G.uni?.room,...fav,...b.recent,'college','clinic','beach','depot','diner','market'].filter(Boolean);
 for(let l of [G.pin,...destinations()]){
  if(!l)continue;l=L[l.id]||l;if(!publicStop(l)||listed.has(l.id))continue;listed.add(l.id);
  const area=district(l.x,l.z),id=l.id,t=l.template||id,here=distanceToLot(base,l)<10,d=Math.round(routeLen(base,l)),fare=quote(l,o.type);
  const index=priority.indexOf(id),rank=(here?5000:0)+(l===G.pin?-4:index>=0?index:l.extra?3000:100)+d*.0001;
  const note=l===G.pin||id&&id===G.pin?.id?'GPS':id===g.id?'Objective':id==='home'?'Home':id===p.job?.id?'Work':'';
  const keywords=foldText([aliases[t],note,l.campus?'campus':'',l.coast?'beach coast':'',id===p.job?.id?'my job work workplace':''].join(' '));
  const terms=[l.n,area,l.desc,l.short,kinds[l.kind],keywords].filter(Boolean).join(' ');
  rows.push({l,area,rank,d,here,fare,search:foldText(terms),name:foldText(l.n),keywords,note})
 }
 return rows
}
const foldText=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
function destinationView(o){
 const b=bookOfTrips();o.scope??='all';o.query??='';
 const chips=[['all','All'],['near','Nearby'],['saved','Saved'],['recent','Recent']];
 return panel('Where to?',rideTitle(o)+' · '+money(G.cash)+' available',`<div class="trip-columns"><div class="trip-side">
  <div class="trip-field"><div class="from-line"><i></i><span>Pickup</span><b>${esc(pickupName())}</b></div>
   <div class="query-line">${ic('pin',18)}<input type="text" id="destination-search" aria-label="Search destinations" placeholder="Search places, streets or districts" value="${esc(o.query)}" maxlength="72" autocomplete="off" spellcheck="false"><button id="drop-query" aria-label="Clear search" ${o.query?'':'hidden'}>${ic('close',16)}</button></div></div>
  <div class="ride-scope">${chips.map(([k,n])=>`<button data-scope="${k}" aria-pressed="${o.scope===k}">${n}</button>`).join('')}<button class="ride-map-mode" aria-label="Toggle map" aria-pressed="${!!o.mapOnly}">${ic('map',17)} Map</button></div>
  <div class="result-summary"><span id="result-count" aria-live="polite"></span><span>${o.type==='lift'?'Distance':'Est. fare'}</span></div><div id="ride-list" aria-label="Destinations"></div></div>
  <div class="trip-map"><canvas width="880" height="880" id="trip-atlas" aria-label="Choose a drop-off on the map"></canvas><div class="trip-zoom"><button aria-label="Zoom in" data-zoom="1">${ic('plus',18)}</button><button aria-label="Zoom out" data-zoom="-1">${ic('minus',18)}</button><button aria-label="Reset map" data-zoom="0">${ic('full',17)}</button></div><button id="map-choice"></button></div></div>`,btn('Back',back)+`<small class="trip-tips">${ic('star',14)} ${b.saved.length?'Your starred places are in Saved.':'Star a place to save it for next time.'}</small>`,'trip-picker','car')
}
function setupDestinations(o){
 const box=$('destination-search'),list=$('ride-list'),atlas=$('trip-atlas'),pin=$('map-choice'),data=tripFilterData(o),b=bookOfTrips(),base=outside(),shell=$('panel'),mobile=matchMedia('(max-width:710px)');
 const mid=MAP_CENTER+8;let cx=mid,cz=mid,zoom=1,dragging=null,rows=[],hot=0,selected=null,pins=[];
 const at=(x,z)=>[(x-cx)*scale()+440,(z-cz)*scale()+440],scale=()=>880*zoom/(MAP_SPAN+54);
 function draw(){
  if(!atlas.offsetWidth)return;
  const ctx=atlas.getContext('2d'),s=scale(),l=selected?.l;
  ctx.fillStyle='#163849';ctx.fillRect(0,0,880,880);ctx.save();ctx.translate(440,440);ctx.scale(s,s);ctx.translate(-cx,-cz);
  ctx.fillStyle='#202a3a';ctx.fillRect(WORLD_MIN,WORLD_MIN,445-WORLD_MIN,445-WORLD_MIN);
  for(let [i,j] of cityBlocks())mapBlock(ctx,road(i),road(j),i,j,zoneCode(i,j),false,s);
  ctx.strokeStyle='#98a5b155';ctx.lineWidth=2.4/s;ctx.beginPath();for(let i=EDGE;i<=9;i++){ctx.moveTo(WORLD_MIN,road(i));ctx.lineTo(440,road(i));ctx.moveTo(road(i),WORLD_MIN);ctx.lineTo(road(i),440)}ctx.stroke();
  ctx.fillStyle='#1e2636af';for(let v of solids)if(v.w>5&&v.d>5&&abs(v.x-cx)<500/s&&abs(v.z-cz)<500/s)ctx.fillRect(v.x-v.w*.5,v.z-v.d*.5,v.w,v.d);
  coastMap(ctx,s,true);ctx.restore();
  const circle=(x,y,r,col,edge='#182335',w=3)=>{ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=edge;ctx.lineWidth=w;ctx.stroke()};
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 21px City, sans-serif';ctx.lineJoin='round';
  for(const name of ['Cypress Ridge','Northgate','Coral Bluffs','West Yards','Downtown','Little Sol','Harbor Row','Sunset Terrace','Orchard Hill']){
   const d=districtStyle(name),[x,y]=at(center(d[3]),center(d[4]));ctx.strokeStyle='#172232';ctx.lineWidth=5;ctx.strokeText(name,x,y);ctx.fillStyle='#edf3f7c7';ctx.fillText(name,x,y)
  }
  pins=[];for(const r of rows){let v=r.l,[x,y]=at(v.x,v.z);if(x<0||x>880||y<0||y>880||r.here||v.extra&&!o.query&&o.scope==='all'&&zoom<2&&!b.saved.includes(v.id))continue;
   pins.push({r,x,y});circle(x,y,b.saved.includes(v.id)?12:v.extra?6:9,stopColor(v));
  }
  const [x,y]=at(base.x,base.z);
  if(l){let [ex,ey]=at(l.x,l.z);ctx.beginPath();ctx.moveTo(x,y);for(let v of roadRoute(base,l))ctx.lineTo(...at(v.x,v.z));ctx.lineTo(ex,ey);ctx.lineCap='round';
   for(let [c,w] of [['#202838',15],['#ff9b54',8]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()}
   circle(ex,ey,26,'#ff8643','#fff3d8',4);circle(ex,ey,9,'#362533','#362533',0);
  }
  circle(x,y,29,'#8bdcff42','#8bdcff7a',2);circle(x,y,13,'#47b8fd','#f0fbff',5)
 }
 function focus(r,move=false){selected=r||null;
  if(!r){pin.innerHTML=`${ic('pin',21)}<b>Tap a marker or street to choose</b>`;pin.disabled=true}
  else{pin.disabled=false;pin.innerHTML=`<span class="place-icon" style="--tone:${stopColor(r.l)}">${ic(travelIcon(r.l),21)}</span><span><b>${esc(r.l.n)}</b><small>${esc(r.area)} · ${fmtRoad(r.d)}</small></span>${ic('right',18)}`;
   if(move&&zoom>1){const [x,y]=at(r.l.x,r.l.z);if(x<25||x>855||y<25||y>810){cx=r.l.x;cz=r.l.z}}
  }
  list.querySelector('.hovered')?.classList.remove('hovered');list.children[hot]?.classList.add('hovered');draw()
 }
 function update(reset=true){
  const words=foldText(o.query).split(' ').filter(Boolean),needle=words.join(' '),mode=o.scope;
  rows=data.filter(r=>(mode==='saved'?b.saved.includes(r.l.id):mode==='recent'?b.recent.includes(r.l.id):mode==='near'?!r.here&&r.d<360:true)&&words.every(w=>r.search.includes(w)));
  function order(r){
   if(!needle)return mode==='near'?r.d:mode==='saved'?b.saved.indexOf(r.l.id):mode==='recent'?b.recent.indexOf(r.l.id):r.rank;
   const match=r.name===needle?0:r.l.id===p.job?.id&&['job','work','my job'].includes(needle)?1:(' '+r.keywords+' ').includes(' '+needle+' ')?2:r.name.startsWith(needle)?3:(' '+r.name).includes(' '+needle)?4:r.name.includes(needle)?5:6;
   return match*100+(r.l.extra?30:0)+(r.here?15:0)+r.d*.001
  }
  rows.sort((a,b)=>order(a)-order(b));
  $('result-count').textContent=needle?rows.length+(rows.length===1?' result':' results'):mode==='all'?'Suggested destinations':mode==='near'?'Within 360 m':mode==='saved'?'Saved destinations':'Recent trips';
  $('drop-query').hidden=!o.query;shell.classList.toggle('map-only',!!o.mapOnly);
  for(const t of shell.querySelectorAll('[data-scope]'))t.setAttribute('aria-pressed',String(t.dataset.scope===o.scope));
  shell.querySelector('.ride-map-mode').setAttribute('aria-pressed',String(!!o.mapOnly));
  const y=reset?0:list.scrollTop;
  list.innerHTML=rows.map((r,i)=>{let {l,area,here,fare,note,d}=r,saved=b.saved.includes(l.id);
   return `<div class="ride-row" data-result="${i}"><button class="ride-stop" data-stop="${i}"><span class="place-icon" style="--tone:${stopColor(l)}">${ic(travelIcon(l),19)}</span><span><b>${esc(l.n)}</b><small>${note?`<em>${esc(note)}</em> · `:''}${esc(area)}${here?'':o.type==='lift'?'':' · '+fmtRoad(d)}</small></span><strong>${here?'Here':o.type==='lift'?fmtRoad(d):money(fare)}</strong></button>${l.id?`<button data-fav="${i}" aria-label="${saved?'Unsave':'Save'} ${esc(l.n)}" aria-pressed="${saved}">${ic('star',17)}</button>`:'<span></span>'}</div>`}).join('')||`<div class="trip-empty">${ic('search',22)}<strong>${needle?'No places found':mode==='saved'?'No saved places yet':mode==='recent'?'No recent trips':'Nothing nearby'}</strong><button class="btn small" data-reset="1">Show all places</button></div>`;
  const last=o.returnTo;delete o.returnTo;
  list.scrollTop=last?.scroll??y;hot=last?.id?Math.max(0,rows.findIndex(r=>r.l.id===last.id)):0;focus(rows[hot]);
 }
 box.oninput=()=>{o.query=box.value;o.scope='all';o.mapOnly=false;update()};box.onkeydown=e=>{
  if(!rows.length)return;
  if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();hot=cl(hot+(e.key==='ArrowDown'?1:-1),0,rows.length-1);focus(rows[hot],true);list.children[hot]?.scrollIntoView({block:'nearest'})}
  if(e.key==='Enter'){e.preventDefault();selectDestination(o,rows[hot].l)}
 };
 function reset(){box.value=o.query='';o.scope='all';o.mapOnly=false;update();box.focus()}
 $('drop-query').onclick=reset;
 list.onclick=e=>{let el=e.target.closest('button');if(!el)return;const {fav,stop}=el.dataset;
  if(stop!=null)selectDestination(o,rows[+stop].l);
  else if(fav!=null){const id=rows[+fav].l.id;if(b.saved.includes(id))b.saved=b.saved.filter(v=>v!==id);else b.saved.unshift(id);o.returnTo={id,scroll:list.scrollTop};update(false)}else reset()
 };
 list.onpointermove=e=>{const el=e.target.closest('[data-result]');if(!el||e.pointerType==='touch'||hot===+el.dataset.result)return;hot=+el.dataset.result;focus(rows[hot],true)};
 list.onfocusin=e=>{const el=e.target.closest('[data-result]');if(el){hot=+el.dataset.result;focus(rows[hot],true)}};
 for(const t of shell.querySelectorAll('[data-scope]'))t.onclick=()=>{o.scope=t.dataset.scope;o.mapOnly=false;box.value=o.query='';update()};
 shell.querySelector('.ride-map-mode').onclick=()=>{o.mapOnly=!o.mapOnly;shell.classList.toggle('map-only',o.mapOnly);shell.querySelector('.ride-map-mode').setAttribute('aria-pressed',String(o.mapOnly));draw()};
 pin.onclick=()=>{if(selected)selectDestination(o,selected.l)};
 for(const t of shell.querySelectorAll('[data-zoom]'))t.onclick=()=>{let z=+t.dataset.zoom;zoom=z?cl(zoom*(z>0?1.5:1/1.5),1,7):1;if(zoom===1)cx=cz=mid;else if(z>0&&zoom<1.6){cx=selected?.l.x??base.x;cz=selected?.l.z??base.z}draw()};
 atlas.onpointerdown=e=>{atlas.setPointerCapture(e.pointerId);dragging={x:e.clientX,y:e.clientY,cx,cz,moved:false}};
 atlas.onpointermove=e=>{if(!dragging)return;let dx=e.clientX-dragging.x,dy=e.clientY-dragging.y;if(Math.hypot(dx,dy)<6&&!dragging.moved)return;dragging.moved=true;const t=880/atlas.clientWidth/scale();cx=cl(dragging.cx-dx*t,WORLD_MIN,435);cz=cl(dragging.cz-dy*t,WORLD_MIN,435);draw()};
 atlas.onpointercancel=()=>dragging=null;
 atlas.onpointerup=e=>{const d=dragging;dragging=null;if(!d||d.moved)return;
  const rect=atlas.getBoundingClientRect(),x=(e.clientX-rect.left)*880/rect.width,y=(e.clientY-rect.top)*880/rect.height;
  let best=null,rad=26;for(let h of pins){const n=Math.hypot(x-h.x,y-h.y);if(n<rad){best=h.r.l;rad=n}}
  if(!best){let q={x:cl((x-440)/scale()+cx,WORLD_MIN+8,444),z:cl((y-440)/scale()+cz,WORLD_MIN+8,444)};
   best=entrances.find(l=>publicStop(l)&&abs(l.bounds.x-q.x)<l.bounds.w*.5&&abs(l.bounds.z-q.z)<l.bounds.d*.5);
   if(!best){let t=freeFoot(solid(q.x,q.z,.4)?streetAccess(q):q);best={...coords(t),id:'',n:'Map pin · '+district(t.x,t.z)}}
  }
  selectDestination(o,best)
 };
 update();if(!mobile.matches&&!touchMode())box.focus({preventScroll:true});
 const resize=new ResizeObserver(()=>{if(!atlas.isConnected){resize.disconnect();return}draw()});resize.observe(atlas)
}
function fareView(o){
 const {l,type,source}=o,person=ridePerson(source),lift=type==='lift',hail=!!source.carId,ready=canTravel(),near=distanceToLot(outside(),l)<10;
 const d=routeLen(outside(),l),chosen=o.express?'express':type,rateFor=k=>k==='express'?travelPrice(l):quote(l,k),fare=rateFor(chosen),price=n=>n?money(n):'Free';
 const choices=lift?['lift']:hail?['taxi']:['share','taxi','express'];
 let body=`<div class="route-card"><div><span class="trip-dot"></span><small>From</small><strong>${esc(pickupName())}</strong></div><div>${ic('pin',17)}<small>To</small><strong>${esc(l.n)}</strong></div>${btn('Change',()=>changeDestination(o),'small',false,'search')}</div><div class="trip-summary"><span>${fmtRoad(d)} by road${busyHour()?' · Peak traffic':''}${G.weather==='Rain'?' · Rain':''}${G.pass>G.day?' · Pass discount':''}</span><strong>${money(G.cash)}</strong></div>`;
 if(l.entry&&!serviceOpen(l))body+=`<p class="closed-stop">${esc(hoursLabel(l))} · Drop-off outside</p>`;
 if(person)body+=`<div class="mindhero">${portrait(person)}<div><strong>${esc(person.f.name)}</strong><small>${hail?' · Street pickup':' · Personal lift'}</small></div></div>`;
 body+='<div class="stack">'+choices.map(k=>{
  const active=chosen===k,v=rateFor(k),fast=k==='express',label=fast?'Express rideshare':rideNames[k],mins=fast?Math.max(6,Math.round(4+d/12.5)):Math.ceil(d/(k==='taxi'?9.4:12.4)+3);
  return `<button class="tile ride-card ${active?'selected':''}" aria-pressed="${active}" ${action(()=>{o.express=fast;if(!fast)o.type=k;redraw(true)})}>${ic(fast?'play':'car',22)}<div><strong>${label}</strong><small>${lift?'They may decline':fast?'Skip pickup & ride · '+mins+' game min':(k==='taxi'?'Metered cab':'Priority pickup')+' · ~'+mins+' min'}</small></div><b>${price(v)}</b><i>${active?ic('check',13):''}</i></button>`
 }).join('')+'</div>';
 const note=near?'You’re already here. Choose a different stop.':!ready?'Stop driving and finish any timed job or pursuit before booking.':G.cash<fare?'Short by '+money(fare-G.cash)+'. Pick a cheaper ride or another destination.':lift?'Ask first. Your driver can decline.':o.express?'Fast-forward to the drop-off. The full fare is shown below.':'Meet the driver outside. Press F or tap Get in when they arrive. Cancel before boarding for a refund.';
 const label=lift?'Ask for a lift':o.express?'Ride now':type==='share'?'Request rideshare':hail?'Hail taxi':'Order taxi';
 return panel(lift?'Ask for a lift':hail?'Hail a taxi':'Book a ride',esc(district(l.x,l.z))+' · Drop-off',body+`<div class="note ride-note">${note}</div>`,btn('Back',back)+btn(label+(fare?' · '+money(fare):''),()=>o.express?travel(l):requestTrip(o),'primary',near||!ready||G.cash<fare,'car'),'narrow fare-panel','car')
}
