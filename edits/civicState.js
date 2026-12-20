// IDs survive role changes. The ledger only stores small, mutable facts;
// physical people and cars are never copied into a save or incident.
const justiceSites=['station','benchHall','county'];
const kitOptions={wrap:'Adjustable sports wrap',support:'High-support sports top',guard:'Athletic guard',none:'No sports support'};
const stageName={transit:'Police transport',holding:'Station holding',court:'Court hearing',prison:'Serving sentence',closed:'Closed'};
const civicKeyText=v=>typeof v==='string'&&/^[rwdg][\w:-]{1,64}$/.test(v)?v:'';
const householdKey=k=>!!k&&k[0]==='r'&&G.house.includes(k.slice(1));
const personKey=a=>!a?'':a.pilot||(a.f&&a.id&&G.people[a.id]===a?'r'+a.id:Number.isInteger(a.wid)?'w'+a.wid:a.source?'g'+a.source:a.type!==undefined?'d'+a.id:a.unit?'d'+a.unit:'');
const personalId=()=>personKey(p);
const residentsByKey=new Map(),detainees=new Map(),tripsToStation=new Map();
const recordOf=a=>G?.civic?.people[typeof a==='string'?a:personKey(a)];
const courtFor=a=>detainees.get(typeof a==='string'?a:personKey(a));
const detained=a=>!!courtFor(a);
const careOf=a=>recordOf(a)?.care;
const needsCrutches=a=>!!careOf(a)?.aid;
const inFacility=()=>!!p&&(detained(p)||!!p.ward);
const excusedToday=()=>!!G&&(G.civic.excused===G.day||detained(main())||!!main().ward);
const boundToDesk=a=>a&&(detained(a)||!!a.ward||!!a.inCare||a.dead||a.down||a.ride);
const readableName=k=>recordOf(k)?.name||'City resident';
function markArrival(a){a.arrivedAt=worldTime;a.arrivedGame=now()}
// Street identities are seeded. Only the route and a dismounted driver's
// appearance need storing in addition to the regular resident / fleet save.
function footState(a){return [a.x,a.z,a.base,a.lo,a.hi,a.dir,a.horizontal?1:0,a.atRest?1:0].map(v=>Math.round(v*100)/100)}
function resumeFoot(a,r){
 if(!r.foot||a.dead||a.gone)return;
 const [x,z,base,lo,hi,dir,horizontal,rest]=r.foot;
 const q=freeFoot({x,z});Object.assign(a,q,{base,lo,hi,dir,horizontal:!!horizontal,atRest:!!rest,gone:!!rest,a:horizontal?dir*PI/2:dir>0?PI:0})
}
function civicData(raw={}){
 const v=raw||{},state={people:{},cases:[],seq:int(v.seq),excused:int(v.excused),next:num(v.next),alerts:[],nextGuest:num(v.nextGuest)};
 for(const [k,c] of Object.entries(v.people||{}).slice(0,1300)){
  if(!civicKeyText(k)||!c)continue;
  let a={name:text(c.name,'Resident',32),gear:{}};if(c.origin)a.origin=civicKeyText(c.origin);
  if(/^[wd]\d+$/.test(k)&&Array.isArray(c.foot)&&c.foot.length===8&&c.foot.every(Number.isFinite)){
   const [x,z,base,lo,hi,dir,h,rest]=c.foot;
   if(lo<=hi&&[x,z,base,lo,hi].every(v=>v>=WORLD_MIN-45&&v<=OUTER_LIMIT+45)&&x>=WORLD_MIN&&z>=WORLD_MIN&&x<=OUTER_LIMIT&&z<=OUTER_LIMIT)a.foot=[x,z,base,lo,hi,dir===-1?-1:1,h,rest]
  }
  if(c.face&&typeof c.face==='object'&&['d','g'].includes(k[0]))a.face=profile(c.face);
  for(let id of ['cash','next','grace','debt','stress','fatigue','shift','last','fine','points','strikes','arrests','convictions','victim','visits','receipts','paid','kitDay','sun','check','lastConcern','absence','lastCold','careDue','lastSleep','driver','lastAid','protectedDay','lastPrivate','checked','feeDay','influence','lastTicket','aidDay','well','lastWork'])if(c[id]!=null)a[id]=num(c[id],0,-1,1e8);
  for(let id of ['wrap','support','guard','personal','sunblock','barrier','hygiene'])if(c.gear?.[id])a.gear[id]=int(c.gear[id],0,0,200);
  if(c.trusted)a.trusted=text(c.trusted,'',36);if(c.friend)a.friend=text(c.friend,'',36);
  if(c.lastKind)a.lastKind=text(c.lastKind,'',48);
  if(c.nightOnly)a.nightOnly=true;if(c.missed)a.missed=true;
  if(c.care)a.care=loadPlan(c.care);if(c.bill)a.bill=loadPlan(c.bill);
  state.people[k]=a
 }
 for(let z of arr(v.cases).filter(Boolean).slice(-90)){
  if(!civicKeyText(z.key))continue;
  let c={key:z.key,name:text(z.name,'Resident',36),charge:text(z.charge,'Public incident',120),area:text(z.area,'Palmera',40),stage:valid(z.stage,Object.keys(stageName),'closed'),result:text(z.result,'',92),plea:valid(z.plea,['review','service','mitigate'],''),prior:int(z.prior),visitor:!!z.visitor};
  for(let k of ['id','event','started','until','booked','hearing','decision','released','basis','time','fee','level','ride','distance','roll','service','lastVisit','hours'])c[k]=num(z[k]);
  if(c.id>0&&c.level>0&&state.people[c.key]){state.cases.push(c);state.seq=Math.max(c.id,state.seq)}
 }
 for(let t of arr(v.alerts).filter(Boolean).slice(-24))if(civicKeyText(t.owner)&&civicKeyText(t.by))state.alerts.push({owner:t.owner,by:t.by,kind:valid(t.kind,['bias','control','pressure','belittle','outing'],'bias'),at:num(t.at),where:text(t.where,'Palmera',48),line:text(t.line,'',198),answer:text(t.answer,'',62),closed:!!t.closed});
 return state
}
function saveCivic(){
 const c=G.civic,people={};
 for(let [k,r] of Object.entries(c.people)){
  if(k[0]==='g'&&!r.care&&!r.debt&&!detained(k)&&now()>(r.last||0)+72&&!c.cases.some(x=>x.key===k))continue;
  const {sense,temper,restraint,prejudice,dayJob,starting,baseCash,face,foot,...s}=r;
  const a=actorFor(k);
  if(a&&a.type===undefined&&(a.wid!=null||a.witnessKey)&&!a.dead&&!a.ride&&(!a.gone||a.atRest||a.witnessKey))s.foot=footState(a);
  if(a?.witnessKey||k[0]==='g'&&(r.care||detained(k)||G.local.log.some(e=>e.actorKey===k&&!e.resolved)))s.face=a?.f||face;
  if(!Object.keys(s.gear||{}).length)delete s.gear;people[k]=s
 }
 return {...c,people}
}
function citizen(a,key=personKey(a)){
 if(!key)return null;
 let f=a?.f||(a?.type!==undefined?driverOf(a):null);
 const r=G.civic.people[key]??={name:f?.name||'Resident',gear:{}};
 if(r.temper!==undefined)return r;
 let hash=G.seed*17;for(let c of r.origin||key)hash=Math.imul(hash^c.charCodeAt(0),16777619);
 const rr=rng(hash),v=f?.personality||[5,5,5,5,5];
 // Independent traits, never a probability attached to sex or identity.
 r.restraint=cl(.18+rr()*.63+v[4]*.021,0,1);r.temper=rr();r.prejudice=rr();r.sense=rr();
 r.dayJob=pickSeed(rr,['Food service','Office hours','Evening retail','Early shift','Freelance','Student']);
 r.baseCash=int(rr(48,285));r.cash??=r.baseCash;r.stress??=int(rr(10,45));r.fatigue??=int(rr(13,40));r.shift??=int(rr(5,12));r.last??=now();r.well??=100;
 if(key[0]==='r'&&G.people[key.slice(1)])r.name=G.people[key.slice(1)].f.name;
 return r
}
function bindCitizen(a){let k=personKey(a);if(k){residentsByKey.set(k,a);return citizen(a,k)}}
function registerVisitor(a){
 const r=bindCitizen(a);if(!r||r.care?.stay||detained(a))return false;markArrival(a);
 if(a.role==='Staff'&&(justiceSites.includes(p.lot)||p.lot==='clinic')){
  const court=p.lot==='benchHall',clinic=p.lot==='clinic';
  a.title=clinic?'Nurse':court?'Magistrate':'Intake officer';a.rest=1e7;a.f.shades=false;
  a.f.look=court?6:16;a.f.pal.shirt=clinic?'#52a4aa':court?'#262939':'#345078';a.f.pal.pants=clinic?'#327780':'#252d41';
  Object.assign(a,court?{x:0,z:-3.71,platform:.35}:clinic?{x:0,z:-4.25}:{x:-.65,z:-4.25});
  if(clinic&&p.ward)Object.assign(a,{x:3.24,z:1.8,a:PI*.56});
 }
 return true
}
function staffFacility(){populateRoom();guests=guests.filter(a=>a.role==='Staff')}
function adoptRecord(w,a){
 let old=personKey(w),key=personKey(a),r=recordOf(w);if(!r||!old||old===key)return;
 G.civic.people[key]=r;delete G.civic.people[old];residentsByKey.delete(old);bindCitizen(a);a.purse=r.cash;a.hp=w.hp??r.well;
 r.origin=old;if(activeMedical.delete(old))activeMedical.add(key);
 for(const e of G.local.log){if(e.actorKey===old)e.actorKey=key;if(e.victimKey===old)e.victimKey=key}
 for(const c of G.civic.cases)if(c.key===old)c.key=key;
 for(const t of G.civic.alerts)if(t.by===old)t.by=key
}
function actorFor(k){return k?.startsWith('r')?G.people[k.slice(1)]:residentsByKey.get(k)}
function cashOn(k){const a=actorFor(k);return householdKey(k)?G.cash:a?.purse??recordOf(k)?.cash??0}
function civilSpend(k,amount){
 const a=actorFor(k),r=recordOf(k),v=Math.min(cashOn(k),Math.max(0,Math.round(amount)));if(!r)return 0;
 if(a?.purse!=null)a.purse-=v;else r.cash=Math.max(0,r.cash-v);return v
}
function civilEarn(k,v){const a=actorFor(k),r=recordOf(k);if(a?.purse!=null)a.purse+=v;else if(r)r.cash+=v}
function seedSidewalks(){
 const near=['sol','market','club','diner','bodega','outfit','cafe','pawn','theater','office','stacks','commons','harbor','gym','park','bank','mariner','library','clinic','home','college','walt','studio','depot','salon','market','club','sol','cannery'];
 for(let a of walkers){if(a.wid<140)continue;
  const l=L[near[(a.wid-140)%near.length]]||L.park,r=rng(G.seed+a.wid*481),q=l.entry||l,roadZ=road(street(q.z));
  const base=roadZ+(roadZ>q.z?-1:1)*(9.1+r(0,1.81)),lo=Math.max(road(idx(q.x))+9,q.x-29),hi=Math.min(road(idx(q.x)+1)-9,q.x+29);
  let pos=freeFoot({x:cl(q.x+r(-19,19),lo,hi),z:base});Object.assign(a,pos,{horizontal:true,base,lo,hi,beat:l.id});
 }
}
function initCommunity(){
 residentsByKey.clear();detainees.clear();tripsToStation.clear();activeMedical.clear();clinicTick=0;streetSurvey=0;
 for(const [key,r] of Object.entries(G.civic.people))if(r.care)activeMedical.add(key);
 for(let d of G.civic.cases)if(d.stage!=='closed')detainees.set(d.key,d);
 for(const [k,r] of Object.entries(G.civic.people))if(k[0]==='d'&&r.face&&r.foot&&!G.cars.some(c=>c.id===+k.slice(1)&&!c.pilot&&occupiedCar(c))){
  walkers.push({pilot:k,witnessKey:'owner'+k.slice(1),f:r.face,hp:r.well??100,s:1.24,ph:0,memory:'My car was taken.'})
 }
 for(let a of [...people(),...walkers]){
  let r=bindCitizen(a);markArrival(a);if(a.wid!=null||a.witnessKey)resumeFoot(a,r);
  if(a.wid!=null){if(!a.dead&&r.well<100)a.hp=r.well;if(a.gone&&!a.dead&&!G.intros.some(d=>d.wid===a.wid)&&r.care)a.down=false}
  if(a.ward&&!r.care)beginCare(a,true,'',true);
  if(a.wid!=null&&a.down&&!a.dead&&!r.care&&!r.careDue)r.careDue=now()+.1;
  if(r.care?.stay||detained(a))pauseCitizen(a,r.care?.stay?'care':'custody');
 }
 for(let c of G.cars){
  if(c.booking)continue;
  if(c.pilot&&actorFor(c.pilot)){let a=actorFor(c.pilot);a.ride=c.id;Object.assign(a,coords(c));if(!knownActor(a))a.gone=true;if(!c.ai){c.returnNav=coords(streetAccess(c));c.departAt=worldTime+1}}
  else if(occupiedCar(c)||c.returnKey)bindCitizen(c);
 }
 const first=recordOf(p);if(!first.starting&&!first.kitDay){first.kitDay=G.day;first.gear.hygiene=2;first.gear.personal=p.f.cycle?3:0;first.gear.sunblock=1}
}
function pauseCitizen(a,reason){
 if(!a)return;const k=personKey(a);let carRef=a.type!==undefined?a:a.ride?G.cars.find(c=>c.id===a.ride):null;
 if(carRef&&!carRef.booking){carRef.wasStand=!!carRef.stand;carRef.ai=false;carRef.vacant=true;carRef.stand=false;carRef.s=0;carRef.returnNav=null;carRef.returnKey=k;carRef.braking=true}
 if(a.type!==undefined)return;
 a.motion=a.moving=0;a.seated=false;a.ride=0;a.path=a.target=null;
 if(reason==='custody')a.inCustody=true;else a.inCare=true;
 if(a.wid!=null||a.source||a.witnessKey){a.gone=true;if(a.source)guests=guests.filter(b=>b!==a)}
 if(a===incoming?.a)forgetHello();if(a.id&&G.people[a.id]===a){a.q=[];a.visit=0;for(let m of G.plans)if(planActive(m)&&(m.owner===a.id||m.id===a.id))m.state='cancelled'}
}
function resumeCitizen(k,where){
 const a=actorFor(k),r=recordOf(k);if(!a||a.dead||detained(k)||r?.care?.stay)return;
 if(a.type!==undefined){resumeDriver(a);return}
 a.down=a.inCustody=a.inCare=a.ward=a.seated=a.atRest=false;a.release=0;a.path=a.target=null;a.flee=0;a.visit=0;a.ride=0;markArrival(a);
 if(a.wid!=null||a.witnessKey){a.gone=false;delete G.local.custody[a.wid];delete G.casualties[a.wid];a.hp=r?.well||78;
  const q=freeFoot(L[where].entry);Object.assign(a,q);a.horizontal=true;a.base=q.z;a.lo=q.x-41;a.hi=q.x+41;a.dir=1;return
 }
 if(knownActor(a)){a.lot='';a.where=where;a.flavor='Just released';Object.assign(a,freeFoot(L[where].entry||L[where]));a.anchor=coords(a);a.visit=now()+.64;
  if(a===p){G.access=null;p.q=[];guests=[];camMode=0;camYaw=p.a=L[where].v<0?PI:0;camPitch=.23;camZoom=1;walkTarget=null;resetKeys();hudTimer=0}}
}
function resumeDriver(c){if(!c||c.removed||c===car()||!c.returnKey)return;c.returnKey='';c.vacant=false;c.stand=!!c.wasStand;c.ai=!c.stand;c.stopFor=worldTime+1.2;c.braking=false}
function ambientTime(dt){
 const h=G.h,away=!p.lot;
 for(let [k,a] of residentsByKey){let r=recordOf(k);if(!r||k[0]==='r'||a.dead||a.removed)continue;
  if(k[0]==='g'&&!guests.includes(a)&&!r.care&&!detained(k)){residentsByKey.delete(k);continue}
  let rest=mod(h-r.shift,24)>=16,work=mod(h-r.shift,24)<8,held=detained(k)||r.care?.stay;
  r.fatigue=cl(r.fatigue+dt*(rest||held?-7.2:work?3.1:1.8),0,100);r.stress=cl(r.stress+dt*(rest?-3:held?1:work?1.4:-.35),5,96);
  if(a.wid!=null&&!a.inCare&&!a.inCustody&&!a.ride&&!a.down&&!isSceneActor(a)&&!callerBusy(a)&&!G.intros.some(d=>d.wid===a.wid)&&(!away||dist(a,p)>58)){
   if(a.atRest&&!rest)markArrival(a);a.atRest=rest;a.gone=rest||!!(a.release>now())
  }
  if(G.day!==r.lastWork&&mod(h-r.shift,24)>=8&&mod(h-r.shift,24)<19){r.lastWork=G.day;if(!held)r.cash=cl(r.cash+Math.round(39+r.restraint*40),0,5000);r.cash=Math.max(0,r.cash-37);r.points=Math.max(0,(r.points||0)-1);settleNPC(k)}
  if(!held&&G.flags.biology&&!r.care&&!(r.lastCold>now()-96)&&!a.gone&&!a.ride&&!a.down&&!isSceneActor(a)&&!callerBusy(a)&&a.type!==8&&!a.serviceRide&&!a.booking&&!a.pilot&&a!==car()&&Math.random()<dt*.00062*(1+r.fatigue/60)){r.lastCold=now();beginCare(a,false,'illness')}
 }
 for(let c of G.cars){if(c.pilot&&c.takenUntil<=now())returnVehicle(c);if(c.returnKey&&!detained(c.returnKey)&&!careOf(c.returnKey)?.stay)resumeDriver(c)}
}
function settleNPC(k){const r=recordOf(k);if(!r||householdKey(k))return;for(let what of ['debt','fine'])if(r[what]>0){const amount=civilSpend(k,Math.min(Math.ceil(cashOn(k)*.52),r[what]));r[what]-=amount;if(what==='debt')r.paid=(r.paid||0)+amount}}
let streetSurvey=0,clinicTick=0;
function communityTime(dt,sleep,skipped){
 const t=now();careClock(dt,sleep);justiceClock(skipped);
 if((clinicTick-=dt)<=0){clinicTick=.12;medicalResponse();healthWatch();supportClock()}
 if(streetSurvey===0)streetSurvey=t-dt;
 if(t-streetSurvey>=.48){ambientTime(Math.min(.56,t-streetSurvey));streetSurvey=t}
 if(skipped){if(scene&&t-scene.started>.36)finishScene();processReports();if(G.local.streetDue<=t)districtClock()}
}
