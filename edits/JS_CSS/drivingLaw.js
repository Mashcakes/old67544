// Both kinds of driver use the same posted limit, review delay and charge.
function localLimit(c){let k=district(c.x,c.z);return ['Civic Center','Westgate Campus','Mercy Heights','Downtown','Market Row','Little Sol'].includes(k)?50:60}
function trafficPace(c,goal,red,D){
 if(!G.flags.streetLife||red||c.turnTo||D<24||c.type===8||c.type===11||c.serviceRide)return goal;
 if(!(c.paceCheck>worldTime)){
  let r=citizen(c),delay=busyHour()?1.18:nightLife()?1.5:.84;
  c.hurried=r&&!(r.lastTicket>now()-8)&&Math.random()<cl((.015+(1-r.restraint)*.16+r.temper*.04)*delay,.01,.34);
  c.paceCheck=worldTime+rnd(8,18)
 }
 let cap=localLimit(c)/3.6;return c.hurried&&G.weather!=='Rain'?Math.min(CAR[c.type].max,cap+4.1):Math.min(goal,cap)
}
function observeDriving(c,dt,mine,sand=false){
 if(!mine&&(!G.flags.streetLife||c.type===8||c.type===11||c.serviceRide||!occupiedCar(c)))return;
 const limit=localLimit(c),speeding=!sand&&abs(c.s)*3.6>limit+4;c.fast=cl((c.fast||0)+dt*(speeding?1:-2),0,10);
 if(!speeding||c.fast<1.75||worldTime<(mine?G.nextSpeedFine||0:c.noTicket||0))return;
 const unit=patrolObserver(c);if(!unit)return;
 speedNotice(c,unit);c.noTicket=worldTime+63;if(mine)G.nextSpeedFine=worldTime+63;else{c.hurried=false;c.stopFor=worldTime+4;c.driverLine='I’ll slow down.';c.lineUntil=c.stopFor}c.fast=0
}
function speedNotice(c,unit){
 if(!unit)return;let notes=observeCrime(c,1,{npc:c===car()?null:c,vehicle:c,officialOnly:true}).filter(s=>s.unit);if(!notes.length)return;
 const charge=Math.round(40+Math.max(0,abs(c.s)*3.6-localLimit(c))*1.25);
 if(c!==car())return drivingIncident(c,'Excess speed',1,charge,1,notes);
 const e=logDispatch('Excess speed',c,{level:1,player:p.id,charge,points:1,citation:true,registered:!!c.own,vehicle:vehicleTag(c),carId:c.id,statements:notes});queueReport(e);return e
}
function drivingIncident(c,kind,level,charge,points,statements,victim=null){
 if(c.booking||c.response||c===car()||!occupiedCar(c)||c.type===8||c.serviceRide)return;
 if(!c.pilot)bindCitizen(c);const who=personKey(c),target=victim===p||victim===car()&&victim?p.id:'';
 const e=logDispatch(kind,c,{local:dist(c,outside())<56,level,charge:Math.round(charge),points,citation:level===1,vehicle:vehicleTag(c),carId:c.id,registered:!c.pilot,target,actorKey:who,witnessed:!!target||!p.lot&&dist(c,p)<26&&clearLine(c,p,.12),statements,suspect:-1});
 const r=recordOf(who);if(r){r.last=now();r.lastKind=kind}
 queueReport(e);if(target)msg('Palmera services','You can give a statement about '+kind.toLowerCase()+' in Fines & reports → Neighborhoods.');return e
}
function reviewOtherDriver(e,calls){
 let officer=calls.find(s=>s.unit);
 if(!officer&&!calls.some(s=>s.vehicle||s.person)){e.status='No confirmed identification';return}
 e.review='review';e.reviewer=officer?.name||'Traffic desk';e.reviewAt=now()+(officer?callTime(11):.51);e.status='Reported · driver under review';
 if(e.local&&officer&&e.witnessed)toast('Traffic stop · '+e.kind,'var(--gold)')
}
function finishOtherReview(e){
 e.review='';if(!e.actorKey||!e.reported||e.resolved)return;
 const notes=e.statements.filter(s=>s.filed&&!s.failed);let verified=notes.some(s=>s.unit)||notes.some(s=>s.vehicle)&&e.registered||notes.filter(s=>s.person).length>1;
 if(!verified){e.status='Unconfirmed · no citation';return}
 if(e.kind==='Property damage'&&e.charge<46&&e.points===1&&!(recordOf(e.actorKey)?.points>=3)){e.status='Warning only · no charge';e.resolved=true;return}
 caseResult(e,true)
}
function issueNPCTicket(e,fee,pts){
 const r=recordOf(e.actorKey);if(!r)return;let due=fee-civilSpend(e.actorKey,fee);r.fine=(r.fine||0)+due;r.points=(r.points||0)+pts;r.strikes=(r.strikes||0)+1;r.lastTicket=now();r.stress=cl(r.stress+8,0,100);
 let a=actorFor(e.actorKey);if(knownActor(a)){logMemory(e.kind+' · '+money(fee)+' citation.','tense',a);stress(7,a)}
 if(e.witnessed&&e.local)recordCase('City citation',r.name,e.kind+' · '+money(fee)+(pts?' · '+pts+' pt':''))
}
function npcImpact(c,b,hit,old,speed,nv,otherV){
 if(hit.environment||c===car()||c.booking||c.response||c.serviceRide||!c.ai||c.type===8||speed<5.1||-nv*old<=Math.max(1.6,otherV*.78)||abs(old)<3.2||c.lastCivil>worldTime)return;
 c.lastCivil=worldTime+7;
 if(b!==car()){impact(c,speed);if(b)impact(b,speed*.79)}
 if(!b&&speed<7.4)return;
 const a=b&&occupiedCar(b)&&b!==car()?b:null;
 let notes=observeCrime(c,1,{npc:c,vehicle:c,driver:a});
 drivingIncident(c,b?b.type===8?'Municipal vehicle damage':'Collision damage':'Property damage',1,(b?35:18)+speed*2.7,speed>16?2:1,notes,b);
 if(speed>16){let v=c.pilot?actorFor(c.pilot):c;if(v)hurtCivilian(v,Math.round((speed-10)*1.7))}
}
function driverInjury(c,a,damage,serious,fatal,v){
 if(!c.ai||c.type===8||c.booking||c.serviceRide||c===car())return;
 const witnesses=observeCrime(c,serious?2:1,{npc:c,vehicle:c,victim:a}),left=serious&&!fatal&&citizen(c)?.restraint<.27&&Math.random()<.31;
 const level=fatal?3:left||a.unit||v>18?2:1;
 drivingIncident(c,fatal?'Fatal road collision':left?'Leaving an injury crash':level>1?'Dangerous driving causing injury':'Injury collision',level,serious?120+damage*3:55,serious?3:1,witnesses,a);
 if(!left)c.stopFor=worldTime+9
}
function takeVehicle(s,b){
 const a=s.actor;if(b.own||b.loan||b.pilot||b===car()||b.type===8||b.type===11||b.serviceRide||b.hp<5)return;
 if(occupiedCar(b)){
  const q=freeFoot(sideSpot(b,1)),key=personKey(b),f=driverOf(b);
  // The driver who steps out is the same person and profile as before.
  const dr={...q,pilot:key,witnessKey:'owner'+b.id,f,hp:recordOf(key)?.well||97,dir:1,s:1.24,ph:0,a:b.a,horizontal:true,base:q.z,lo:q.x-26,hi:q.x+26,flee:worldTime+5,arrivedAt:worldTime,memory:'My car was taken.'};
  walkers.push(dr);markArrival(dr);bindCitizen(dr);
  for(let note of s.event.statements)if(note.id==='driver'+b.id){note.id=dr.witnessKey;note.name=f.name;speaking.set(note,dr)}
 }
 b.pilot=personKey(a);b.driver=clone(a.f);b.vacant=false;b.stand=true;b.takenUntil=now()+.84;b.returnNav=coords(streetAccess(b));b.departAt=worldTime+2.2;b.ai=false;b.s=0;
 a.ride=b.id;if(!knownActor(a))a.gone=true;s.stage='drive';s.getaway=b;s.event.carId=b.id;s.event.vehicle=vehicleTag(b)
}
function returnVehicle(c){
 const k=c.pilot;if(!k)return;
 c.pilot='';c.driver=null;c.returnNav=null;c.vacant=true;c.s=0;c.stand=false;c.ai=false;c.takenUntil=0;
 const a=actorFor(k);if(!a)return;a.ride=0;Object.assign(a,freeFoot(sideSpot(c,-1)));markArrival(a);if(!boundToDesk(a)){a.gone=false;a.base=a.horizontal?a.z:a.x;let s=a.horizontal?a.x:a.z;a.lo=s-34;a.hi=s+34}
}
