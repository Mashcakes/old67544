// Itineraries are ephemeral, local to a suspended Maps window. Only pedestrian
// preference, the existing pin and per-device history belong in a saved city.
function shareDraft362(u,a,id){
 const l=L[id];if(!l||l.private||!publicStop(l)||!canSend(a)||bridge305(u))return toast('This place cannot be shared right now.');
 const d=draft305(u,a),start=()=>{
  if(!canSend(a)||bridge305(u)||l.private||!publicStop(l))return;
  saveDraft305(u,a,{body:d?.body||'',site:l.id});openThread305(a)
 };
 if(d&&(d.post||d.photo||d.site&&d.site!==l.id))return confirmBox('Replace attachment?','Your draft text will stay. Attach '+l.n+' instead?',()=>{back();start()},'Replace');
 start()
}
const footPath362=(a,b)=>dist(a,b)<3?[b]:sidewalkRoute65(a,b);
const preview362=l=>current()?.id==='map'&&current().arg.route362?.dest===l?current().arg.route362.path:null;
const walkPin362=l=>!!preview362(l)&&current().arg.route362.mode==='walk';
const clock362=n=>deviceTime237(mod(n,24),unit361())+(forDay(n)>G.day?' +'+(forDay(n)-G.day)+'d':'');
const meters362=x=>usDistance44(Math.round(x));
function walking362(a,b){
 const path=footPath362(a,b),meters=routeLen(a,b,path),cross=path.filter(q=>q.cross).length;
 const pace=(1-legPain120(p)*.0029)*walkRate(p.f)*(needsCrutches(p)?.59:1)*(trait('athlete')?1.16:1)*(1+p.skills.body*.014)*(p.bio.ill?.78:1)*cl(1-p.bio.injury*.019,.56,1);
 return {path,meters,cross,seconds:meters/(3.8*pace)+cross*(G.flags.traffic?4:1),duration:meters/(1.38*pace)+cross*15}
}
function road362(a,b){
 const path=dist(a,b)<3?[b]:roadRoute(a,b),meters=routeLen(a,b,path),traffic=G.flags.traffic;
 const flow=traffic?quickMarket105():null,wet=['Rain','Storm'].includes(G.weather),slow=flow?.peak||flow?.busy>=4;
 const seconds=meters/(slow?7.6:10.8)*(wet?1.19:1)+Math.max(0,Math.floor(meters/110))*(traffic?(slow?5.8:3):1.2)+(meters>25?8:0);
 return {path,meters,seconds,desc:[traffic?(slow?'Heavy traffic':'Usual traffic'):'Quiet streets',wet?'Wet roads':'',meters>25?'Parking time varies':''].filter(Boolean).join(' · ')}
}
function transit362(a,b){
 const from=byDistance134(a).slice(0,2),to=byDistance134(b).slice(0,2);let best=null;
 for(const i of from)for(const j of to){
  if(i===j)continue;
  // The next departure is relative to the time you reach the platform.
  let origin=hub134(i),foot=walking362(a,doorMark76(origin)),hops;
  for(let t=0;t<2;t++){
   hops=plan134(i,j,'all',sec134()+foot.seconds);if(!hops)break;
   const first=lines134[hops[0].key].rail?lift280(i)||hub134(i):hub134(i);
   if(first===origin)break;
   origin=first;foot=walking362(a,doorMark76(origin))
  }
  if(!hops||departed134(hops[0])<sec134()+foot.seconds)continue;
  const dest=lines134[hops.at(-1).key].rail?lift280(j)||hub134(j):hub134(j);
  const last=walking362(doorMark76(dest),b),wait=departed134(hops[0])-sec134()-foot.seconds;
  const moving=arrival134(hops.at(-1))-departed134(hops[0]);
  const mins=Math.max(1,Math.ceil((foot.seconds+last.seconds+Math.max(0,wait))*opt.timeScale/2+cityMinutes105(moving)));
  if(best&&best.mins<=mins)continue;
  const path=foot.path.slice(),legs=[];
  for(const h of hops){
   const r=lines134[h.key],e=leg134(h);
   const exit=r.rail?lift280(e.to)||hub134(e.to):hub134(e.to);
   if(e.path?.points){for(let k=0;k<e.path.points.length;k+=4)path.push(e.path.points[k])}
   path.push(doorMark76(exit));
   if(legs.at(-1)?.line===r)legs.at(-1).exit=exit;else legs.push({line:r,exit})
  }
  best={path:path.concat(last.path),origin,dest,i,j,mins,legs,foot,last,duration:foot.duration+last.duration+wait+moving,wait:Math.ceil(Math.max(0,wait)/60),meters:foot.meters+last.meters}
 }
 return best
}
function itinerary362(l,mode){
 const a=coords(outside()),b=coords(doorMark76(l)),road=road362(a,b),walk=walking362(a,b);
 // The world clock can run a minute per second. Keep street-scale duration
 // separate from the accelerated in-game arrival used by opening hours.
 const time=t=>Math.max(1,Math.ceil(t.seconds*opt.timeScale/2));
 const trip=t=>Math.max(1,Math.ceil((t.duration??t.seconds)/60));
 const transit=dist(a,b)>100&&net361()?transit362(a,b):null;
 if(mode==='transit'&&!transit)mode='walk';
 const selected=mode==='transit'?transit:mode==='walk'?walk:road,mins=selected.mins||time(selected);
 const arrival=now()+mins/60,closed=!!l.entry&&!l.private&&!serviceOpen(l,mod(arrival,24),forDay(arrival));
 const slot=p.job?.id===l.id?shiftSlot():null,late=slot&&arrival>slot.to;
 return {a,b,dest:l,mode,road,walk,transit,mins,arrival,closed,late,path:selected.path,meters:selected.meters,
  choices:[['drive','Drive','car',trip(road)],['walk','Walk','user',trip(walk)],['transit','Transit','rail280',transit&&trip(transit)]]}
}
function viewTrip362(l,mode=mapOwner361().mode){
 const o=current().arg;if(!l||mapPick!==l||current()?.id!=='map')return;
 o.route362=itinerary362(l,mode);o.search='';o.show361=false;
 if(mode==='walk'||mode==='drive'){mapOwner361().mode=mode;saveTimer=38}
 redraw(true);fit160(l);
 if(!pc361()&&innerWidth<=710)revealChoice();else $('panel').querySelector('.sheet160')?.scrollTo(0,0)
}
function directionsButton362(l){
 const show=!!preview362(l),pc=pc361(),why=pc&&bridge305(unit361()),link=why&&why.startsWith('Link ');
 const lead=btn(show?'Fit route':'Directions',()=>show?fit160(l):viewTrip362(l),'small '+(show?'':'lead160'),false,'map');
 const send=link?btn('Link phone',()=>pair305(unit361()),'small',false,'phone'):btn(pc?'Send to phone':'Set GPS',()=>pinLocation(l),'small '+(show?'lead160':''),!!why,pc?'phone':'pin');
 return lead+send+(why?`<small class="relay362">${link?'Pair in Messages to transfer directions.':esc(why)}</small>`:'')
}
function steps362(t){
 if(t.mode==='transit'){
  const v=t.transit;
  return [[`Walk ${meters362(v.foot.meters)}`,v.origin.n],...v.legs.map(k=>[k.line.id+' · '+k.line.name,k.exit.n]),['Walk '+meters362(v.last.meters),name353(t.dest)]]
 }
 let last=t.a;
 const out=[];
 for(const q of t.path){
  const meters=dist(last,q);if(meters<.45)continue;
  const bearing=angle(last,q),dir=mod(Math.round(bearing/(PI/2)),4),old=out.at(-1);
  const road=street286({...last,x:(q.x+last.x)/2,z:(q.z+last.z)/2,a:bearing});
  if(old&&old.dir===dir){old.sum+=meters;if(meters>old.long){old.long=meters;old.road=road}}
  else out.push({dir,road,long:meters,sum:meters,cross:false});
  if(q.cross)out.at(-1).cross=true;last=q
 }
 return out.map((s,i)=>{const turn=i?mod(s.dir-out[i-1].dir,4):0;
  const action=turn?['Continue','Right','Turn back','Left'][turn]:'Head '+['north','east','south','west'][s.dir];
  return [action+' · '+meters362(s.sum),(s.cross?'Crosswalk · ':'')+(i===out.length-1?name353(t.dest):s.road||'Continue')]
 })
}
function tripCard362(o,l){
 if(!preview362(l))return '';
 const t=o.route362,m=t.mode,v=t.transit;
 const nav=t.choices.map(([mode,label,icon,d])=>`<button aria-pressed="${m===mode}" ${d?'':'disabled'} ${action(()=>viewTrip362(l,mode))}>${ic(icon,16)} ${label}<b>${d?spanLabel(d/60):'—'}</b></button>`).join('');
 const desc=m==='transit'?`${fareTitle135()} · ${v.wait} min wait at first stop`:m==='walk'?`${t.walk.cross} crossing${t.walk.cross===1?'':'s'} · ${needsCrutches(p)?'Reduced pace':'Walking pace'}`:t.road.desc;
 const actions=m==='transit'?`<div class="actions">${btn('Check departures',()=>busRide(v.i,v.j),'small',false,'clock')}${btn('First stop',()=>select361(v.origin),'small',false,'pin')}</div>`:'';
 const details=steps362(t).map(([title,detail])=>`<li><b>${esc(title)}</b><span>${esc(detail)}</span></li>`).join('');
 return `<section class="itinerary362"><nav aria-label="Travel mode">${nav}</nav><div class="between"><b>${meters362(t.meters)}${m==='transit'?' on foot':''}</b><span>City ETA ~${clock362(t.arrival)}</span></div><p>${esc(desc)}</p>${t.closed||t.late?`<p class="warning362">${t.closed?'Closed at estimated arrival.':'Your shift ends before arrival.'}</p>`:''}${actions}<details><summary>Route steps</summary><ol>${details||'<li>Already nearby</li>'}</ol><p>Trip times use street distances. ETA accounts for Palmera’s faster clock. ${m==='transit'?'Rail segments are schematic. Confirm departure at the stop.':'Conditions can change. Follow posted signs and signals.'}</p></details></section>`
}
