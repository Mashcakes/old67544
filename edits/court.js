// The same dated docket handles the controlled character, residents,
// passersby and drivers. Moving time forward advances the very same cases.
const stationOf=d=>d.stage==='prison'?'county':d.stage==='court'?'benchHall':'station';
function nextHearing(t){for(const h of [9,15,33]){let s=Math.floor(t/24)*24+h;if(s>=t+1.75)return s}return t+18}
function closeActivity(){
 if(exchange)endExchange();if(scene)finishScene();if(G.rideJob)closeTrip();if(car())car().s=0;
 p.ride=0;p.armed=false;p.armor=0;p.lot='';p.q=[];G.task=null;G.pin=null;G.accident=null;G.access=null;guests=[];walkTarget=null;runAnim=jump=jumpV=0;camMode=0;camPitch=.26;camZoom=1;resetSurf();resetKeys();forgetHello();
 if(ui.length)closeAll();rate=Math.max(1,Math.min(2,rate));hudTimer=0
}
function bookPlayer(){
 const unit=police.find(c=>G.officers.some(o=>o.unit===c.id&&!o.down))||police[0],c=car(),wanted=G.local.trail;
 let reasons=G.local.bolos.filter(b=>b.person===p.id||b.id===wanted?.id||c&&b.carId===c.id),latest=G.local.log.find(e=>e.id===wanted?.id);
 let level=cl(Math.max(1,G.heat,...reasons.map(b=>b.level)),1,5),what=[...new Set(reasons.map(b=>b.kind))].join(', ')||G.warrant?.kinds.join(', ')||'Public disturbance';
 let e={id:latest?.id||0,kind:what,area:district(outside().x,outside().z),known:!!(latest?.known||wanted?.person),statements:latest?.statements||[],level};
 const q=coords(outside());closeActivity();Object.assign(p,q);if(unit)police=police.filter(b=>b!==unit);
 clearHeat();resolveCustody(c);custodyStock();G.stat.arrests++;fear('arrest');G.civic.excused=G.day;
 beginBooking(personalId(),e,level,unit);moodlet('worried','Arrested. Waiting for a hearing.',6,58,p,true);Sound.play('bad');saveGame(AUTO,true)
}
function beginBooking(key,e,level,unit){
 let a=actorFor(key),r=recordOf(key);if(!r||detained(key))return;
 const here=key===personalId(),at=a?.lot?L[a.lot]:a||e;
 const q=coords(at),calls=(e.statements||[]).filter(t=>t.filed&&!t.failed),basis=cl((e.known?1:0)+calls.length+(calls.some(s=>s.unit)?1:0),1,6);
 const distance=routeLen(q,L.station),eta=Math.max(.14,distance/840+.11),id=++G.civic.seq;
 let d={id,key,name:r.name,charge:e.kind,level,area:e.area,stage:'transit',event:e.id,started:now(),until:now()+eta,prior:r.convictions||0,distance,roll:Math.random(),basis,ride:0,plea:'',fee:0,time:0,booked:0,hearing:0,decision:0,released:0,lastVisit:0};
 G.civic.cases.push(d);if(G.civic.cases.length>70){let i=G.civic.cases.findIndex(v=>v.stage==='closed');if(i>=0)G.civic.cases.splice(i,1)}
 detainees.set(key,d);r.arrests=(r.arrests||0)+1;r.next=now()+24;
 if(a?.ride){const ride=G.cars.find(c=>c.id===a.ride);if(ride?.pilot===key)returnVehicle(ride)}
 pauseCitizen(a,'custody');
 if(a?.wid!=null)G.local.custody[a.wid]=now()+240;
 if(knownActor(a)){a.lot='';a.where='station';a.flavor='In police transport';a.ride=0;logMemory('Arrested in '+e.area+'.','tense',a)}
 scheduleTransit(d,q,unit);
 if(here)banner('In custody','Central Police Station · E for case details',3000);
 else if(knownActor(a)&&relation(a.id).met)msg('Central Station',r.name+' was arrested. Check Court for their hearing.')
}
function scheduleTransit(d,location,unit){
 let a=actorFor(d.key),c=unit;
 if(!c)c=closestBeat(location,32);
 if(!c){let q=streetAccess(location);c=makeCar(nextCarId(),8,q.x,q.z,angle(q,L.station),'#263e63');Object.assign(c,parkingSpot(c)||q);c.transient=true}
 if(!G.cars.includes(c))G.cars.push(c);
 prepareUnit(c);Object.assign(c,{ai:false,pursuit:false,response:true,stand:true,booking:d.id,s:0,returnNav:null,vacant:false,door:0,braking:false});d.ride=c.id;
 const dock=streetAccess(L.station),route=streetRoute(c,dock);
 const t={c,d,route,dock,boarding:1.85,blocked:0,driver:a?.f||a?.driver||recordOf(d.key)?.face,elapsed:0};tripsToStation.set(d.id,t);
 if(knownActor(a)){a.ride=c.id;Object.assign(a,coords(c))}if(a===p){camYaw=c.a;camHold=0}
}
function restoreInstitution(){
 for(const d of detainees.values()){
  if(d.stage==='transit'){let c=G.cars.find(v=>v.id===d.ride);scheduleTransit(d,c||actorFor(d.key)||L.station,c);tripsToStation.get(d.id).boarding=0}
  else putInside(d,stationOf(d))
 }
 if(p.ward&&careOf(p)?.stay&&!detained(p))medicalRoom(p);
 if(inFacility()){G.access=null;G.heat=0;resetKeys()}
}
function moveTransports(dt){
 for(let [id,t] of tripsToStation){let {c,d,dock}=t;if(!detainees.has(d.key))continue;
  let a=actorFor(d.key),here=d.key===personalId(),far=!here&&(!!p.lot||dist(c,p)>115);
  t.elapsed+=dt;if(t.boarding>0){t.boarding-=dt;c.doorSide=1;c.door=cl(t.boarding,0,1);continue}c.door=0;
  if(dist(c,dock)<5.5){arriveStation(d);continue}
  if(!followPlan(c,t,dt)){
   while(t.route.length>1&&dist(c,t.route[0])<3.75)t.route.shift();
   const next=t.route[0]||dock,delta=ad(c.a,angle(c,next)),turn=cl(delta,-dt*1.85,dt*1.85),goal=abs(delta)>1.4?1.3:abs(delta)>.49?5.2:Math.min(16,Math.max(5,dist(c,next)*.66));
   c.s+=cl(goal-c.s,-10*dt,5.3*dt);const hit=moveVehicle(c,sin(c.a+turn)*c.s*dt,-cos(c.a+turn)*c.s*dt,turn);
   t.blocked=hit?t.blocked+dt:Math.max(0,t.blocked-dt*.18);
   if(t.blocked>.68){t.plan=maneuverPlan(c,next);t.blocked=0;t.stops=(t.stops||0)+1;if(t.stops>3)t.route=streetRoute(c,dock)}
  }
  if(knownActor(a)){Object.assign(a,coords(c));a.a=c.a}
  if(here&&camHold<=0)camYaw+=ad(camYaw,c.a)*Math.min(1,dt*3.5);
  if(t.elapsed>Math.max(18,d.distance/9+15)||far&&d.until<=now()){if(here)toast('Transfer completed via escort.');arriveStation(d)}
 }
}
function arriveStation(d){
 if(d.stage!=='transit')return;const t=tripsToStation.get(d.id);if(t){let c=t.c;c.booking=0;tripsToStation.delete(d.id);departUnit(c);if(c.transient&&dist(c,outside())>100)c.removed=true}
 d.ride=0;d.booked=now();d.hearing=nextHearing(now());d.until=d.hearing;d.stage='holding';putInside(d,'station');caseUpdate(d,'Booked · hearing '+dayStamp(d.hearing));
 if(d.key===personalId())banner('Central Station','Holding cell · Hearing '+dayStamp(d.hearing),2900)
}
function putInside(d,lot){
 let a=actorFor(d.key);if(knownActor(a)){
  a.ride=0;a.lot=a.where=lot;a.motion=0;a.flavor=stageName[d.stage];a.a=0;
  const standing=people().filter(v=>v!==a&&v.lot===lot&&detained(v)).length;
  Object.assign(a,lot==='benchHall'?{x:standing%2,z:1.06}:{x:4.19+standing%2*1.33,z:.02-Math.floor(standing/2)%2*1.24});
  if(a===p){camYaw=0;camPitch=.23;camMode=0;camZoom=1;G.access=null;staffFacility();hudTimer=0}
 }
}
function caseUpdate(d,status){
 const e=G.local.log.find(x=>x.id===d.event);if(e){e.status=status;e.resolved=true;e.outcome=0}
 if(d.key===personalId()){recordCase('Court #'+d.id,d.charge,status);msg('Palmera Court',status);hudTimer=0}
}
function startHearing(d){
 d.stage='court';d.decision=now()+.5;d.until=d.decision;putInside(d,'benchHall');caseUpdate(d,'Hearing in progress');
 if(d.key===personalId()){banner('Palmera Courthouse','Your case is ready · E to attend');hudTimer=0}
}
function decideCase(d,plea){
 if(!d||d.stage!=='court')return;
 const self=d.key===personalId(),r=recordOf(d.key);d.plea=plea||'mitigate';d.decision=now();
 const weak=d.basis<2||d.basis===2&&d.roll<(plea==='review'?.4:.16),severe=d.level>=3||d.prior>0&&d.level>=2;
 const daysHeld=cl(Math.ceil((d.level-1)*.85+Math.min(3,d.prior)*.6-(plea==='mitigate'?.4:0)),1,6);
 d.fee=weak?0:Math.round((55+d.level*48)*(plea==='mitigate'?.74:plea==='service'?.44:1));
 d.time=!weak&&severe?daysHeld*24:0;d.service=!weak&&!severe&&plea==='service'?4:0;
 if(!weak){r.convictions=(r.convictions||0)+1;
  if(self){G.fines.push({name:'Court order #'+d.id,amount:d.fee,due:G.day+Math.ceil(d.time/24)+4,civil:false,paid:false,late:false});compliance(-4);G.rep=cl(G.rep-4,-100,100)}
  else r.fine=(r.fine||0)+d.fee-civilSpend(d.key,d.fee)
 }
 d.result=weak?'Dismissed · insufficient evidence':d.time?'Convicted · '+daysHeld+(daysHeld===1?' day':' days')+' in prison':d.service?'Convicted · 4h community service':'Convicted · noncustodial fine';
 if(d.time){d.stage='prison';d.until=now()+d.time;putInside(d,'county');caseUpdate(d,d.result);if(self)banner('Harbor Prison','Release '+dayStamp(d.until))}
 else{if(self&&d.service){advance(d.service);G.rep=cl(G.rep+2,-100,100)}releaseCase(d)}
}
function releaseCase(d){
 const where=stationOf(d),a=actorFor(d.key),r=recordOf(d.key);d.stage='closed';d.released=now();d.until=0;detainees.delete(d.key);r.next=now()+36;
 if(careOf(d.key)?.stay&&knownActor(a))medicalRoom(a);else resumeCitizen(d.key,where);
 if(a?.wid!=null)delete G.local.custody[a.wid];
 caseUpdate(d,d.result+(d.fee?' · '+money(d.fee):''));
 if(d.key===personalId()){
  p.inCustody=false;G.civic.excused=G.day;G.pin=null;closeAll();
  if(d.fee)strike('Court conviction');if(!G.over){banner('Released',d.result,3500);saveGame(AUTO,true)}
 }else if(knownActor(a)){logMemory('Released · '+d.result,'calm',a);if(relation(a.id).met&&!silenced(a))msg(a.f.name,'I’m out now. I could use a friendly voice.')}
}
function justiceClock(skipped){
 const t=now();for(let d of [...detainees.values()]){
  const self=d.key===personalId(),a=actorFor(d.key);if(self)G.civic.excused=G.day;
  if(knownActor(a)){a.bio.stress=cl(a.bio.stress,4,95);for(let k of ['food','water','energy','hygiene','bladder'])a.need[k]=Math.max(a.need[k],60)}
  if(d.until>t+.00001)continue;
  if(d.stage==='transit'){if(skipped||!tripsToStation.has(d.id))arriveStation(d)}
  else if(d.stage==='holding')startHearing(d);
  else if(d.stage==='court'&&!self)decideCase(d,recordOf(d.key).restraint>.5?'mitigate':'review');
  else if(d.stage==='prison')releaseCase(d)
 }
}
function facilityTick(dt){
 runAnim=0;walkTarget=null;trafficTick(dt);walkerTick(dt);residentMotion(dt);processReports(dt);streetTick(dt);advance(dt*opt.timeScale/120);
 if(saveTimer>35&&!G.over)saveGame(AUTO,true)
}
function fastFacility(){
 const d=courtFor(p),m=careOf(p);if(!d&&!m)return;
 const stage=d?.stage;closeAll();
 if(stage==='court'){show('facility');return}
 let h=d?Math.max(.01,d.until-now()+.001):Math.max(.08,m.stay/1.28+.005);
 if(stage==='transit'){advance(Math.max(.02,h));if(d.stage==='transit')arriveStation(d)}else advance(h,p);
 if(!G.over&&inFacility()){saveGame(AUTO,true);show('facility')}
}
function attendPlea(option){let d=courtFor(p);if(!d||d.stage!=='court')return;closeAll();advance(.5);decideCase(d,option);if(G.over)return;saveGame(AUTO,true);if(inFacility())show('facility');else show('case',{id:d.id})}
function transitLabels(){if(!p.lot&&opt.bubbles)for(let t of tripsToStation.values())if(t.c!==car()&&dist(t.c,p)<34)screenLabel(t.c,2.36,'Police transport','#9fd8ff','Central Station',()=>show('case',{id:t.d.id}),38)}
function passenger3(c){const f=tripsToStation.get(c.booking)?.driver;if(!f)return;oval(.29,1.12,.54,.14,.163,.135,f.pal.skin,7);box(.29,.83,.55,.4,.21,.22,f.pal.shirt);if(f.hair>=0)oval(.29,1.21,.54,.154,.102,.14,f.pal.hair,7)}
