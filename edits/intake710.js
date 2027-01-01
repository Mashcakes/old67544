// Street, check-in and pickup use one physical car. A bay is not a home
// stall and cannot be summoned to the curb while its keys are at the shop.
let roll710=null;
const rolling710=()=>!!roll710&&roll710.g===G&&roll710.actor===p;
const inShop710=()=>p?.lot==='paint'||p?.lot==='service';
const here710=c=>!!c?.bay710&&p?.lot===c.bay710.id;
const occupant710=(id,lane,cars=G.cars)=>cars.find(c=>c.bay710?.id===id&&c.bay710.lane===lane);
const inspecting710=()=>inShop710()&&['bay658','watch702'].includes(current()?.id)&&here710(bay658?.c)?bay658.c:null;
const liftX710=n=>n===1?-3.61:3.61;
const size710=c=>CAR[c.type].l<=6.5&&CAR[c.type].h<3.25&&CAR[c.type].w<2.68&&!c.coach175;
function front710(q,id=''){
 const r=lane701(q);if(!r||q.bay710||id&&r.id!==id||r.z<r.door.front-.37||r.z>r.door.front+(q===p?4.18:10.4))return;
 if(q!==p&&abs(r.dx)>5.05&&abs(r.x)>3.71)return;
 return r
}
function park710(c,id,lane,owner){
 const z=cl(CAR[c.type].l*.5-1.82,.32,1.03);
 Object.assign(c,{bay710:{id,lane,owner},x:liftX710(lane),z,a:0,ai:false,removed:true,stored:false,stand:false,vacant:true,door:0,s:0,braking:false,slip:0,steer:0});
 if(c.cargo)c.cargo.air=false;delete c.deck88
}
function restore710(g,raw){
 const rows=new Map(arr(raw.cars).filter(v=>v?.bay710).map(v=>[v.id,v.bay710]));
 const put=(c,v)=>{
  if(!c||!v||!shops646.includes(v.id)||![1,2].includes(v.lane)||occupant710(v.id,v.lane,g.cars)||!size710(c)||c.stored||c.pilot||c.claim||c.booking)return false;
  const owner=g.house.includes(v.owner)?v.owner:'me';park710(c,v.id,v.lane,owner);
  for(const a of Object.values(g.people))if(a.ride===c.id){a.ride=0;a.lot=v.id;Object.assign(a,door,{a:0})}
  return true
 };
 for(const c of g.cars)if(rows.has(c.id))put(c,rows.get(c.id));
 // 87–88 wrote an outdoor position at the lift and a separate paid order.
 // Migrate paid jobs first, then unbooked, parked cars inside the shutters.
 for(const j of arr(raw.orders702)){
  const c=j&&g.cars.find(v=>v.id===j.car);if(!c||c.bay710||!valid702(j.op))continue;
  const a=lane701(c);if(a?.id===j.shop&&a.lane===j.lane&&a.z<6)put(c,{id:j.shop,lane:j.lane,owner:j.owner})
 }
 for(const c of g.cars){
  if(c.removed||c.ai||c.stored||c.bay710||!c.own&&!c.stolen&&!c.loan)continue;
  const a=lane701(c);if(!a||a.z>=a.door.front||abs(a.dx)>4.35)continue;
  if(!put(c,{id:a.id,lane:a.lane,owner:g.active}))Object.assign(c,{x:a.door.x,z:a.door.z+5*a.b.face,s:0})
 }
 for(const id of g.house){const a=g.people[id];if(!a||a.lot||a.ride)continue;
  const r=lane701(a);if(r&&r.z<r.door.front&&abs(r.x)<17){a.lot=r.id;Object.assign(a,door,{a:0})}
 }
}
function obstacle710(x,z,r,lot){
 if(!G)return false;
 for(let n=1;n<=2;n++){
  const dx=abs(x-liftX710(n));if(dx>2.54+r)continue;
  if(abs(dx-2.24)<.156+r&&abs(z-.19)<.19+r)return true;
  if(dx>1.47+r)continue;
  const c=occupant710(lot,n);if(c&&dx<CAR[c.type].w*.5+.045+r&&abs(c.z-z)<CAR[c.type].l*.5+r)return true
 }return false
}
function approach710(c,id){
 const r=front710(c,id);
 if(!r||abs(r.dx)>4.55)return toast('Pull up in front of a numbered garage door.');
 if(!serviceOpen(r.l)||occupant710(id,r.lane))return show('reception701',{id});
 if(!size710(c))return toast('This vehicle is too large for the lift.');
 if(car()!==c||!atWheel()||!canTravel()||abs(c.s)>.86||c.pilot||c.booking||c.response||c.pursuit||c.flooded||p.q.length||G.accident||G.surrender||G.access?.forced||parkAssist||washJob||p.down||held338()||rolling710()||sealed289(id)||inOtherUse(c))return toast('Stop outside the door and finish your current activity.');
 if(!access700(c))return show('key700',{c});
 if(roadTrip())stopRoadTrip();cruiseOff();c.s=c.slip=0;c.braking=true;
 closeAll();doorway157();Sound.play('garage221');hudTimer=0;
 roll710={actor:p,g:G,c,id,lane:r.lane,door:r.door,t:0,phase:'open',start:coords(c),angle:c.a,view:camMode};
 if(!rate)rate=1
}
function laneSpot710(c){
 const {id,lane}=c.bay710,b=L[id].bay701,d=b.doors[lane-1];
 for(const beyond of [0,1.45,2.84,4.16]){
  const q={x:d.x,z:d.z+b.face*(CAR[c.type].l*.5+1.46+beyond),a:mod(b.yaw+PI,TAU),type:c.type};
  if(blockedAt(c,q.x,q.z,q.a))continue;
  const hit=a=>a!==p&&!a.ride&&!a.lot&&!a.gone&&!a.dead&&inCarBounds(q,a.x,a.z,.34);
  if(!people().some(hit)&&!walkers.some(hit))return q
 }
}
function depart710(c){
 if(!here710(c)||!G.cars.includes(c)||rolling710())return;
 if(c.order702)return openOrder702(c);
 if(p.q.length||!canTravel()||G.accident||p.ride||p.down||G.surrender||!c.hp||!footPowered(c)&&!c.fuel||G.access?.forced)return toast('The car is not ready to drive out.');
 if(!access700(c))return show('key700',{c});
 if(!laneSpot710(c))return toast('The driveway is blocked. Wait for a clear exit.');
 const {id,lane}=c.bay710,d=L[id].bay701.doors[lane-1];
 closeAll();doorway157();Sound.play('garage221');bay658=null;hudTimer=0;
 roll710={actor:p,g:G,c,id,lane,door:d,t:0,phase:'out',view:camMode};if(!rate)rate=1
}
function step710(dt){
 const s=roll710,{c,id,lane,door:d,phase}=s,b=L[id].bay701;
 if(!G.cars.includes(c)||p.down||G.over||(phase==='open'?car()!==c:!here710(c))){roll710=null;return}
 s.t+=calm95.matches?dt*3.5:dt;const t=s.t;
 if(phase==='open'){
  d.open=easeBody(portion(t,0,1.44));
  const near=CAR[c.type].l*.5+.79,initial=(s.start.z-d.z)*b.face,run=Math.max(0,initial-near);
  const time=Math.max(1.86,1.01+run*.54),u=easeBody(portion(t,.54,time));
  const x=mix(s.start.x,d.x,u),z=s.start.z-u*b.face*run,a=s.angle+ad(s.angle,b.yaw)*u;
  if(!blockedAt(c,x,z,a)){
   c.wheel=(c.wheel||0)+Math.hypot(x-c.x,z-c.z)/.34;
   Object.assign(c,{x,z,a});Object.assign(p,{x,z,a})
  }
  if(t<time)return;
  if(!serviceOpen(L[id])||occupant710(id,lane)||G.heat){roll710=null;return toast('Bay unavailable.')}
  leaveCar();if(p.ride){roll710=null;return}
  delete parkingBook().parked[c.id];park710(c,id,lane,p.id);
  Object.assign(p,L[id].entry);s.phase='in';s.t=0;enterLot(id);
  if(!here710(c)){roll710=null;return}
  const side=c.x-Math.sign(c.x)*(CAR[c.type].w/2+.59);
  Object.assign(p,freeIndoor(side,c.z-.61,id));p.a=angle(p,c);camYaw=p.a;camPitch=.28;camHold=2;
  $('banner').classList.remove('show');Sound.cue440('start',c);saveTimer=39;return
 }
 if(phase==='in'){
  d.open=1-easeBody(portion(t,2.58,3.93));
  if(t<3.96)return;
  roll710=null;doorway157();camMode=s.view;camYaw=p.a;camPitch=.29;camHold=2;
  Sound.cue440('park',c);hudTimer=0;
  if(shop647(c))open658(c,id==='paint'?'paint':'service');return
 }
 d.open=easeBody(portion(t,0,1.35));if(t<3.95)return;
 const target=laneSpot710(c);roll710=null;doorway157();
 if(!target||!access700(c))return toast('Pickup paused. Check the driveway and your keys.');
 exitLot(target);if(p.lot)return;
 delete c.bay710;Object.assign(c,target,{s:0,slip:0,removed:false,stored:false,braking:true,door:0});
 camMode=s.view;camYaw=c.a;camHold=1.8;camPitch=.236;setTurn(c,0);sitIn(c);saveTimer=39;hudTimer=0
}
function prompts710(list){
 if(!G||!p||p.q.length||exchange||G.heat||G.rideJob||G.surrender||inFacility()||p.down||dialogue||onShift159()||rolling710())return;
 const set=(key,label,fn)=>{for(let i=list.length-1;i>=0;i--)if(list[i][0]===key)list.splice(i,1);list.unshift([key,label,fn])};
 if(!p.lot){
  const c=car(),a=front710(c||p);if(!a||c&&!atWheel())return;
  const {l,id,lane}=a,open=serviceOpen(l);
  if(!c){
   if(abs(a.x)>2.83&&abs(a.dx)>4.5)return;
   const alias=list.find(v=>v[0]==='o'&&v[1].endsWith(l.n));if(alias)alias[3]={alias560:true};
   set('e',open?'Enter '+names658[id][0]:'Closed · '+names658[id][0],()=>open?enterLot(id):show('place',{id}));return
  }
  if(abs(a.dx)>4.55||abs(c.s)>4.5)return;
  const label=!open?'Shop closed':occupant710(id,lane)?'Bay 0'+lane+' · Occupied':abs(c.s)>.86?'Stop at door 0'+lane:'Enter with '+(isOpenRide(c)?'vehicle':'car')+' · Bay 0'+lane;
  set('e',label,()=>approach710(c,id));return
 }
 if(!inShop710())return;
 const c=nearLift710(),j=c?.order702,id=p.lot;
 if(dist(p,door)<1.47){set('e','Exit '+names658[id][0],exitLot);return}
 if(c&&dist(c,p)<3.75){
  if(j)set('e',stage702(j)+' · '+left702(j),()=>openOrder702(c));
  else{
   set('f','Drive out',()=>depart710(c));
   set('e','Bay 0'+c.bay710.lane+' · '+(id==='paint'?'Customize':'Service'),()=>open658(c,id==='paint'?'paint':'service'))
  }
 }
 if(!list.some(r=>r[0]==='g'))list.push(['g','Service desk',()=>show('reception701',{id})]);
 if(!list.some(r=>r[0]==='b'))list.push(['b','Leave on foot',exitLot])
}
function nearLift710(){return [occupant710(p.lot,1),occupant710(p.lot,2)].filter(Boolean).sort((a,b)=>dist(a,p)-dist(b,p))[0]}
function cards710(){return G.cars.filter(c=>c.bay710&&!c.order702&&c.own).map(c=>{
 const {id,lane}=c.bay710;
 return tile('car',esc(CAR[c.type].n),names658[id][0]+' · Bay 0'+lane+' · Ready for pickup',()=>here710(c)?show('reception701',{id}):pinLocation(L[id]),'',!here710(c)&&!phone361())
}).join('')}
function desk710(o){
 const id=o.id,l=L[id],here=p.lot===id,open=serviceOpen(l),n=names658[id],c=car();
 let html=`<div class="desk701"><b>${esc(n[1])}</b><p>${here?'Use the desk or walk to a vehicle to inspect it.':'Stop in front of an empty numbered door and choose Enter with car. Walk in through reception to collect it.'}</p></div>`;
 for(let i=1;i<=2;i++){
  const v=occupant710(id,i),j=v?.order702;
  html+=`<div class="box"><div class="between"><b>Bay 0${i}</b><span>${v?esc(CAR[v.type].n):open?'Available':'Closed'}</span></div>`;
  if(v){html+=`<p>${esc(plate62(v))} · ${j?esc(j.label)+' · '+when702(j.end):'Ready for pickup'}</p>`;
   if(j)html+=btn(here?'View work':'Order details',()=>openOrder702(v),'small',false,'tool');
   else if(here)html+=`<div class="actions">${btn('Inspect',()=>open658(v,id==='paint'?'paint':'service'),'small',!shop647(v),'tool')}${btn('Drive out',()=>depart710(v),'small',false,'car')}</div>`
  }else if(!here&&c&&front710(c,id)?.lane===i&&open)html+=btn('Enter with car',()=>approach710(c,id),'small',abs(c.s)>.86,'car');
  html+='</div>'
 }
 if(!open)html+=waitForOpening(l);
 return panel(n[0],hoursLabel(l),html,btn('Back',back,'grow')+(here?btn('Leave on foot',exitLot,'grow',!!p.q.length,'door'):!c&&open&&distanceToLot(p,l)<9?btn('Enter shop',()=>enterLot(id),'primary grow',false,'tool'):''),'narrow','tool')
}
function debug710(c,quick){
 const a=lane701(c),id=c.bay710?.id;
 return group371('Workshop bays',id?names658[id][0]+' · Bay 0'+a.lane+' · Inside':a?'At '+names658[a.id][0]:'Stop outside a numbered door during opening hours.',
  action371(...shops646.map(id=>btn(names658[id][0],()=>show('reception701',{id}),'small',false,'tool')))+
  action371(...shops646.map(id=>btn('GPS · '+names658[id][0],()=>pinLocation(L[id]),'small',!phone361(),'pin')))+
  (a?timeFact('Shutter',Math.round(a.door.open*100)+'% open')+action371(btn('Inspect car',()=>open658(c),'small',!shop647(c),'tool'),here710(c)?btn('Drive out',()=>depart710(c),'small',!!c.order702,'car'):btn('Enter with car',()=>approach710(c,a.id),'small',car()!==c||!front710(c)||!serviceOpen(a.l),'car')):''))
}
