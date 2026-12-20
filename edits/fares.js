const rideNames={share:'Rideshare',taxi:'City taxi',lift:'Lift'};
function canTravel(){return !G.heat&&!G.task?.time&&!G.task?.ride&&!G.rideJob&&!exchange&&abs(car()?.s||0)<1.5}
function quote(l,type='share'){
 if(type==='lift')return 0;
 const d=routeLen(outside(),l),taxi=type==='taxi';
 return Math.max(5,Math.ceil((taxi?6+d*.063:10+d*.083)*(busyHour()?(taxi?1.04:1.13):1)*(G.weather==='Rain'?1.08:1)*(G.pass>G.day?.8:1)*(perk('navigator')?.85:1)))
}
const hurryFee=j=>Math.max(4,Math.ceil(j.base*.4));
const skipFee=j=>Math.max(9,Math.ceil(j.base*1.24));
function travelPrice(l){let base=quote(l);return base+skipFee({base})}
function visitAt(l){
 if(car()){car().s=0;p.ride=0}p.lot='';p.q=[];guests=[];G.access=null;G.pin=null;walkTarget=null;jump=jumpV=0;camMode=0;camPitch=.24;camZoom=1;
 let actual=L[l.id],position=actual?.entry&&dist(actual,l)<3?actual.entry:l;
 let q=freeFoot(position);Object.assign(p,q);p.a=actual?.v<0?PI:0;camYaw=p.a;camHold=0;
 if(l.id&&actual&&!G.visited.includes(l.id))G.visited.push(l.id);syncNPCs(true);hudTimer=0
}
function travel(l){
 if(!canTravel()){toast('Stop first and finish any active ride, timed assignment or pursuit.');return}
 const fare=travelPrice(l),d=routeLen(outside(),l),driver=randomProfile({gender:pick(['man','woman'])}),minutes=Math.max(6,Math.round(4+d/12.5));
 if(!spend(fare,'Express rideshare · '+l.n))return;
 closeAll();advance(minutes/60);visitAt(l);G.stat.fares++;changeNeed({comfort:8});logMemory('Express ride with '+driver.name+' to '+l.n+'.','calm');
 banner(l.n,'Express rideshare · '+minutes+' min · −'+money(fare),2100);Sound.play('action');
}
function rideShare(l){openRides('share',l)}
function hailTaxi(vc){openRides('taxi',null,{carId:vc.id})}
function askLift(c){openRides('lift',null,{carId:c.id})}
function trafficNear(taxi){return G.cars.filter(v=>!v.removed&&!v.returnNav&&!v.serviceRide&&occupiedCar(v)&&dist(v,p)<(taxi?18:11)&&(taxi?v.type===9:![8,9,11,18].includes(v.type))&&clearLine(v,p,.13)).sort((a,b)=>dist(a,p)-dist(b,p))[0]}
function openRides(type='share',dest=null,source={}){
 if(G.rideJob){show('trip',{});return}
 let g=goal(),currentGoal=g.id&&own(L,g.id)?L[g.id]:null;
 let l=dest||G.pin||(currentGoal&&dist(currentGoal,outside())>28?currentGoal:L.home);
 show('rides',{type,l,source})
}
function rideChoices(o){
 let opts=[...places].sort((a,b)=>a.n.localeCompare(b.n));if(!opts.some(l=>l.id===o.l.id))opts.unshift(o.l);
 if(G.pin&&!opts.some(l=>l.id===G.pin.id))opts.unshift(G.pin);
 return select('Destination',o.l.id||'pin',Object.fromEntries(opts.map(l=>[l.id||'pin',l.n])),v=>{o.l=opts.find(l=>(l.id||'pin')===v);redraw(true)})
}
function ridePerson(source){
 if(source.resident)return G.people[source.resident];
 if(source.carId){let c=G.cars.find(c=>c.id===source.carId);return c?{f:driverOf(c)}:null}
 if(source.walker!=null)return(source.indoor?guests:walkers)[source.walker];
 return null
}
V.rides=o=>{
 let l=o.l,d=routeLen(outside(),l),type=o.type,source=o.source,person=ridePerson(source),lift=type==='lift',vc=source.carId&&G.cars.find(a=>a.id===source.carId),ready=canTravel();
 let headline=lift?'Ask for a lift':vc?'Hail a taxi':'Book a ride';
 let body=`<div class="between location-top">${tag(esc(p.lot?L[p.lot].n:district(p.x,p.z)))}<strong class="good">${money(G.cash)}</strong></div>`+rideChoices(o);
 let choices=lift?['lift']:vc?['taxi']:['share','taxi'];
 if(person)body+=`<div class="mindhero">${portrait(person)}<div><strong>${esc(person.f.name)}</strong><p>${vc?CAR[vc.type].n:'Resident'} · ${Math.round(d)} m to destination</p></div></div>`;
 else body+=`<p>${Math.round(d)} m by road${busyHour()?' · Peak traffic':''}${G.weather==='Rain'?' · Rain':''}${G.pass>G.day?' · Pass discount':''}</p>`;
 body+='<div class="stack">'+choices.map(k=>{
  let price=quote(l,k),selected=type===k;
  return `<button class="tile ride-card ${selected?'selected':''}" ${action(()=>{o.type=k;redraw(true)})}>${ic(selected?'check':'car',21)}<div><strong>${rideNames[k]}</strong><small>${k==='lift'?'They may decline.':(k==='taxi'?'Metered cab':'Priority pickup')+' · '+Math.ceil(d/(k==='taxi'?9.4:12.4)+3)+' min ride'}</small></div><strong>${money(price)}</strong></button>`
 }).join('')+'</div>';
 let fare=quote(l,type),near=dist(l,outside())<10;
 let note=near?'Choose a destination farther away.':!ready?'Stop the vehicle first. Pickups are unavailable during pursuits and driving assignments.':lift?'Drivers decide whether they can take you. Most strangers will say no.':'Meet your driver outside. Board with F or tap Get in. You can hurry for '+money(hurryFee({base:fare}))+' or skip for '+money(skipFee({base:fare}))+' extra.';
 return panel(headline,vc?'Street pickup':'Palmera · Transport',body+`<div class="note ride-note">${note}</div>`,btn('Back',back)+btn(lift?'Ask for a lift':(type==='share'?'Request rideshare':vc?'Hail taxi':'Order taxi')+' · '+money(fare),()=>requestTrip(o),'primary',near||!ready||G.cash<fare,'car'),'phone','car')
};
function acceptsLift(o){
 let a=ridePerson(o.source);if(!a||a.dead||a.down||a.ward||a.ride)return false;
 let f=a.f,r=a.id?relation(a.id):null,trust=r?.trust||0,k='lift'+f.name.replace(/[^a-zA-Z]/g,''),d=dist(outside(),o.l),atWork=a.id&&DEF[a.id]?.work===a.where;
 let willingness=.057+G.rep*.0014+(f.personality[4]-5)*.012+Math.max(0,trust)*.007-(r?.tension||0)*.003+(G.weather==='Rain'?.052:0)-d*.000061+(p.skills.social*.006)-(atWork?.09:0);
 const cooldown=G.cool[k]>now();let yes=!cooldown&&!(a.flee>worldTime)&&Math.random()<cl(willingness,.01,.75);
 G.cool[k]=now()+5;
 if(!yes){
  let why=cooldown?'I’ve already said no.':atWork?'I can’t leave in the middle of a shift.':d>550?'That’s too far out of my way.':pick(['Sorry, I’ve got somewhere to be.','I’m not comfortable with that.','Sorry, not today.','I’m heading the other way.']);
  moodlet('uncomfortable','Couldn’t get a lift this time.',1,19);
  replace('refused',{why,n:f.name,l:o.l});return false
 }
 if(r)changeRel(a,3);return true
}
V.refused=o=>panel('Lift declined',esc(o.n),`<div class="speech">“${esc(o.why)}”</div><p>${esc(o.l.n)} · Other ways to get there</p><div class="stack">${tile('car','Order taxi',money(quote(o.l,'taxi')),()=>openRides('taxi',o.l))}${tile('pin','Set GPS','Go on your own',()=>pinLocation(o.l))}</div>`,btn('Say goodbye',closeAll,'fill'),'phone','chat');