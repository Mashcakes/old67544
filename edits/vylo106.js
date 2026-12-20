const app106=o=>!!o&&o.type!=='lift'&&!o.source?.carId;
const tracked106=j=>!!j&&j.type!=='lift'&&!j.street77;
const miles106=d=>usDistance44(Math.round(Math.max(0,d)));
const funds106=bank=>bank?'Palmera Trust':'Cash';
const total106=t=>t.paid+t.tip;
const minutes106=s=>Math.max(1,Math.ceil(cityMinutes105(s)));
function address106(){
 if(p.lot)return pickupName();
 const near=entrances.find(l=>dist(p,l.entry)<13);if(near)return near.n;
 const at=district(p.x,p.z),d=street(p.x),e=street(p.z),way=abs(road(d)-p.x)<abs(road(e)-p.z)?avenues89.x[d]:avenues89.z[e];
 return way?way+' · '+at:at
}
function carArt106(type='go',paint=''){
 const van=type==='comfort',cab=type==='taxi',fast=type==='express',c=isColor(paint)?paint:cab?'#ffbe2e':van?'#253c40':fast?'#99d77f':'#becbc6';
 const shape=van?'M5 26L8 12L12 10L49 10Q56 10 70 22L83 25L88 31V37H4Z':'M5 26L18 23L32 13Q37 11 52 12L69 22L82 25Q88 26 88 33L87 37H4L3 32Z';
 const wheel=x=>`<circle cx="${x}" cy="36" r="7.65" fill="#132022"/><circle cx="${x}" cy="36" r="4.06" fill="#c2cecd"/><circle cx="${x}" cy="36" r="1.85" fill="#4c6464"/>`;
 return `<svg aria-hidden="true" class="art106" viewBox="0 0 92 48"><ellipse cx="46" cy="40" rx="45" ry="2.95" fill="#152d2826"/>${cab?'<path d="M37 12V7H51V12" fill="#6a4a27"/><rect width="11" height="3" x="38" y="8" fill="#ffd673"/>':''}<path d="${shape}" fill="${c}" stroke="#25363a" stroke-width="1"/><path d="M4 32L87 32L87 37H4Z" fill="#132022" opacity=".26"/><path d="M${van?'12 13H42V22H10Z':'23 23L34 14H43V22Z'} M46 14H51L65 22H47Z" fill="#25363a" stroke="#b8d1d3" stroke-width=".85"/><path d="M31 32L63 31 M44 23L45 34 M50 26H54" stroke="#334e4e"/><path d="M5 28H12" stroke="#cf563b" stroke-width="3"/><path d="M79 27L86 29" stroke="#fcfde1" stroke-width="3"/>${cab?'<path d="M31 28H62" stroke="#51391d" stroke-width="3" stroke-dasharray="3"/>':''}${fast?'<path d="M0 12H19M2 17H14M6 22H10" stroke="#337361" stroke-width="2.2"/>':''}${wheel(20)}${wheel(71)}</svg>`
}
function shell106(body,opts={}){
 const {cls='',activity=false,home=false,backAction=back,extra='',close=true}=opts;
 $('panel').className='vylo106 '+cls;
 const btn=(name,key,fn)=>`<button class="round106" aria-label="${name}" ${action(fn)}>${ic(key,17)}</button>`;
 const menu=activity?`<button class="history106" ${action(()=>show('activity106'))}>${ic('clock',16)} Activity</button>`:'';
 return `<div class="head top106">${home&&ui.length===1?'':btn('Back','back',backAction)}<strong class="brand106">${ic('vylo',25)}Vylo</strong><time id="vtime106">${usClock44(G.h)}</time>${extra}${menu}${close?btn('Close','close',closeAll):''}</div>`+body
}
function moneyButton106(){
 const a=bookOfTrips().account105;return `<button class="pay106" aria-label="Payment method" ${action(()=>show('wallet106'))}>${ic(a?'cards':'money',19)}<span><b>${funds106(a)}</b><small>${money(balance105(a))} available</small></span>${ic('right',14)}</button>`
}
function picker106(o,content){
 const a=quickMarket105();
 return shell106(`<div class="vtBody106">${content}</div><div class="tray106"><span class="supply106 ${a.busy>.49?'limited106':''}"><i></i>${esc(o.type==='taxi'?'City taxi dispatch':a.reason)}</span>${moneyButton106()}</div>`,{cls:'trip-picker search106',home:true,activity:true})
}
function stops106(from,to,fn){
 return `<div class="stops106"><div><span><i></i>${esc(from)}</span><span><i></i>${esc(to)}</span></div>${fn?`<button ${action(fn)}>Change</button>`:''}</div>`
}
function mapBox106(tag=''){
 return `<div class="geo106"><canvas id="fareMap106" aria-label="Trip route on the Palmera city map"></canvas>${tag?`<div class="mapTag106" id="mapTag106">${tag}</div>`:''}</div>`
}
function pick106(o,k){
 o.comfort105=k==='comfort';o.type=k==='taxi'?'taxi':'share';o.express=k==='express';o.failed106=false;o.search106=null;redraw(true)
}
function productRows106(o,v){
 const d=routeLen(outside(),o.l),m=v.market;
 const rows=[['go','Everyday rides'],['comfort','More space, extra comfort'],['taxi','Licensed city cab'],['express','Skip pickup and ride']];
 return `<div class="fares106" aria-label="Choose a ride">${rows.map(([k,description])=>{
  const selected=k===v.product,base=fare105(d,k,m),price=base+(k==='express'?skipFee({base}):0);
  return `<button aria-pressed="${selected}" ${action(()=>pick106(o,k))}>${carArt106(k)}<span><b>${service105(k)}</b><small>${description}</small></span><strong>${money(price)}</strong><i></i></button>`
 }).join('')}</div>`
}
function quoteCard106(v){
 const t=v.product==='express',m=v.market,late=m.busy>.35,limit=!ready105(v);
 const playback=s=>duration105(s).split(' at ')[0];
 const tip=t?'Skip pickup and travel. The same trip time passes.':`At ${rate||1}× speed · ${playback(v.pickup)} to pickup + ${playback(v.ride)} on the road`;
 const demand=v.product==='taxi'?'City dispatch':m.reason+(m.surge>1?' · '+m.surge.toFixed(1)+'× fare':'');
 const walk=limit?'Estimate before matching':miles106(v.walk)+' walk to pickup';
 return `<div class="routeInfo106"><div class="eta106"><span><small>${t?'Clock advances':'Pickup in'}</small><b>${t?minutes106(v.seconds)+' min':window105(v.pickup,late?4:1)}</b></span><span><small>${t?'Ride distance':'Ride time'}</small><b>${t?miles106(v.meters):minutes106(v.ride)+' min'}</b></span><span><small>Arrive around</small><b>${usClock44(now()+minutes106(v.seconds)/60)}</b></span></div><div class="remark106"><i></i><span>${esc(demand)}</span></div><div class="hint106">${esc(tip)}${t?'':'<br>'+esc(walk)}</div></div>`
}
function find106(o,v){
 if(o.search106||!canTravel()||balance105(bookOfTrips().account105)<v.fare)return;
 const delay=960+(v.assignment?.attempts??4)*175+v.market.busy*1410+(v.wide?480:0);
 o.search106={v,until:performance.now()+delay};o.failed106=false;redraw()
}
function stopSearch106(o){o.search106=null;o.failed106=false;redraw()}
function completeSearch106(o,s){
 if(current()?.arg!==o||o.search106!==s)return;
 o.search106=null;const v=s.v;
 if(!ready105(v)||v!==offer105(o)){o.failed106=true;redraw();return}
 if(o.express){redraw();travel(o.l,o);return}
 requestTrip(o);
 if(G.rideJob&&G.rideJob.carId===v.assignment.c.id)show('trip');else if(current()?.arg===o)redraw()
}
function matchPage106(o,v){
 const fail=o.failed106,wide=o.wide105,taxi=v.product==='taxi';
 const title=!fail?wide?'Searching farther out':'Matching your ride':v.assignment?'No open curb':'No match nearby';
 const explain=fail?problem105(v):taxi?'Checking with city dispatch…':v.market.busy>.47?'Checking more drivers. Pickup requests are taking longer here.':'Looking for a driver with a clear route to your pickup.';
 const more=fail?`${!wide&&!taxi?`<button class="cta106" ${action(()=>{o.wide105=true;find106(o,offer105(o))})}>Search farther away ${ic('right',17)}</button>`:''}${!taxi?`<button class="soft106" ${action(()=>pick106(o,'taxi'))}>Try City taxi</button>`:''}<button class="link106" ${action(()=>stopSearch106(o))}>See ride options</button>`:`<button class="soft106" ${action(()=>stopSearch106(o))}>Cancel search</button>`;
 return shell106(`${mapBox106()}<div class="vtBody106 match106">${!fail?'<div class="seek106"></div>':''}<h1>${title}</h1><p role="status">${esc(explain)}</p>${stops106(v.from,o.l.n)}<div class="matchPrice106"><b>${service105(v.product)}</b><span>${money(v.fare)} · ${funds106(bookOfTrips().account105)}</span></div>${more}</div>`,{cls:'finding106',backAction:()=>stopSearch106(o)})
}
function fare106(o){
 const v=offer105(o),t=v.product==='express';
 if(o.search106||o.failed106)return matchPage106(o,v);
 const near=distanceToLot(outside(),o.l)<10,funds=balance105(bookOfTrips().account105),off=near?'Already at this stop':!canTravel()?'Finish your current journey':funds<v.fare?'Short by '+money(v.fare-funds):'';
 const info=arrivalHint(o.l,v.product,v.meters,false,minutes106(v.seconds));
 const side=`<div class="routePane106">${mapBox106(miles106(v.meters)+' by road')}${stops106(v.from,o.l.n,()=>changeDestination(o))}${quoteCard106(v)}</div>`;
 const receipt=`<div class="order106"><h1>Choose a ride</h1>${productRows106(o,v)}<div class="when106">${info}</div></div>`;
 return shell106(`<div class="select106">${side}${receipt}</div><div class="tray106">${moneyButton106()}<button class="cta106" ${action(()=>find106(o,v))} ${off?'disabled':''}>${off||((t?'Take ':'Request ')+service105(v.product)+' · '+money(v.fare))}${off?'':ic('right',17)}</button></div>`,{cls:'orderPage106',activity:true})
}
function bindVylo106(u){
 const o=u.arg,canvas=$('fareMap106');if(!canvas)return;
 const draw=()=>{if(!canvas.isConnected)return;if(u.id==='trip')stamp106(o,true);else drawRoute106(canvas,offer105(o))};draw();
 const resize=new ResizeObserver(()=>{if(!canvas.isConnected){resize.disconnect();return}draw()});resize.observe(canvas);
 const s=o.search106;if(s)setTimeout(()=>completeSearch106(o,s),Math.max(0,s.until-performance.now()))
}