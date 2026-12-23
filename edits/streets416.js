// The title camera is not an eyewitness. People actually in the lane, not
// just pedestrians registered for a marked crossing, enter stopping sight.
function yield416(c){
 let gap=crossingGap(c);
 if(c.deck88||!indexed139)return gap;
 const sn=sin(c.a),cs=cos(c.a),d=CAR[c.type],look=cl(5+c.s*.78+c.s*c.s/17,7,32);
 for(const w of crowd139.around(c.x,c.z,look+3)){
  if(w===p||w.gone||w.ride||w.ward||w.lot||w.atRest||w.inCare||w.dead||w.unit===c.id)continue;
  const x=w.x-c.x,z=w.z-c.z,near=x*sn-z*cs-d.l*.5;
  if(near<-.48||near>look||abs(x*cs+z*sn)>d.w*.5+.61)continue;
  if(!clearLine(c,w,.09))continue;
  gap=Math.min(gap,near-1.26);
  if(near<6.7&&c.s>3.6&&!w.down&&w.f&&!(w.stay416>worldTime)&&!callerBusy(w)&&!(w.nextStartle>worldTime)){
   w.nextStartle=worldTime+7;w.reactUntil=worldTime+.86;w.react='hands';w.shout='Hey! Watch it!'
  }
 }
 return gap
}
function report416(c,a,damage,serious,fatal,speed,notes,left){
 if(c.hold416||a.lastReport416>worldTime)return;
 const r=citizen(c),limit=localLimit(c),hitCrossing=!!crossers.get(a)?.go;
 const reckless=speed*3.6>limit+11||speed>14||hitCrossing||r.strikes>=2;
 const level=fatal?3:left||a.unit||serious&&reckless?2:1;
 const kind=fatal?'Fatal road collision':left?'Leaving an injury crash':level===2?'Dangerous driving causing injury':hitCrossing?'Failure to yield · pedestrian injury':'Injury collision';
 if(!left&&!notes.some(s=>s.call)){
  // An injured witness who is down cannot place a phone call. The driver
  // who stays can still report the location without proving negligence.
  notes.push({id:'driver'+c.id,name:driverOf(c).name,unit:false,vehicle:true,call:true,person:true})
 }
 const e=drivingIncident(c,kind,level,serious?120+damage*3:55,serious?3:1,notes,a);
 if(!e)return;
 a.lastReport416=worldTime+24;
 const scene={e,car:c,hurt:a,serious,fatal,left,age:0,check:0,watch:0,oldHazards:!!c.hazards};
 // An officer can report synchronously, before the log call above returns.
 e.review='';e.outcome=0;
 if(e.reported)e.status='Patrol notified';
 G.responses416.set(e.id,scene);
 const peers=notes.map(callerFor).filter(w=>w&&w!==a&&w!==c&&w.type==null&&!w.unit&&!w.down&&!w.gone&&!w.ward&&!w.lot);
 scene.helper=peers.find(w=>w.prom&&w.prom.group===a.prom?.group)||peers[0];
 scene.speaker=serious?scene.helper:a;
 const personality=scene.speaker&&citizen(scene.speaker);
 scene.angry=!!personality&&(personality.temper>.55||personality.stress>56||r.strikes>0);
 scene.defiant=scene.angry&&r.temper>.64&&r.restraint<.56;
 if(!left){
  c.s=0;c.plan=null;c.braking=true;c.hold416=scene;c.hazards=true;
  c.driverLine=serious?'I stopped. Is help coming?':'Are you all right?';c.lineUntil=worldTime+6
 }
 if(serious&&!fatal)a.groundUntil=worldTime+90;
 if(!serious){a.flee=0;a.stay416=worldTime+2;a.stumble=worldTime+.71}
 if(scene.helper)scene.helper.flee=0
}
// Retain the actual impact point during the stagger. Do not pop a pedestrian
// sideways through the body of a car, or keep sweeping after the driver stops.
function deflect416(s,r,f,sign){
 const {car:c,hurt:a}=s,h=CAR[c.type].l*.5;
 const end=localPoint(c,r+(r>0?.26:-.26),sign*Math.max(h+.86,abs(f)+.51));
 const patient=runs201.get(personKey(a));
 if(!canStand(end,.31))return;
 if(patient){Object.assign(patient.q,end);Object.assign(a,end);return}
 if(knownActor(a)){Object.assign(a,end);return}
 s.from=coords(a);s.to=end
}
function activeUnit416(){
 for(const s of G.responses416?.values()||[])if(s.unit&&!s.unit.removed)return s.unit
}
function clear416(s,reason=''){
 const {car:c,unit:u,e}=s;
 if(reason&&!e.resolved)e.status=reason;
 if(s.driver&&!e.resolved){c.vacant=false;c.door=0}
 if(c.hold416===s){delete c.hold416;c.hazards=s.oldHazards;c.braking=false;c.lineUntil=0;c.stopFor=worldTime+1.84;c.stall=0}
 if(u){if(!u.booking&&!u.removed)departUnit(u);delete u.detail416}
 G.responses416.delete(e.id)
}
function speaker416(s,dt){
 const {speaker:a,hurt,car,age,officer:o}=s;
 if(!a||a.down||a.dead||a.gone||a.ride||a.lot||a.inCare||callerBusy(a)||age<.79||age>18)return;
 const calm=!!o&&dist(o,a)<4.5;
 const shout=s.angry&&!calm&&!s.left;
 const check=s.serious&&age<5;
 const point=check?hurt:car;
 a.stay416=worldTime+.38;a.flee=0;
 const target=check?localPoint({...hurt,a:car.a},1.13,0):sideSpot(car,calm?1:-1,calm?1.83:.77);
 if(!s.left&&a.wid!=null&&dist(a,target)>.52&&dist(a,target)<12&&canStand(target))walkToward(a,target,dt,shout?2.5:1.61,.43);
 else a.motion=0;
 a.a+=ad(a.a,angle(a,point))*Math.min(1,9*dt);a.reactUntil=worldTime+.38;
 a.shout=calm?'I’ll give a statement.':s.left?'Get the plate!':check?'Stay with me. Help is coming.':shout?age<9?'What were you thinking?!':'Get out here and look!':s.serious?'Please stay here.':'You hit me. Don’t move the car.';
 a.react=check?'reach':shout&&dist(a,car)<2.4&&age<11?'hands':'talk';
 if(shout&&s.defiant&&age>7&&age<10&&dist(a,car)<2.7){a.react=sin(age*9)>0?'giving':'hands';car.driverLine='Hey, back off the door!';car.lineUntil=worldTime+2}
}
function roadCall416(s,dt){
 const {car:c,e,unit:u,hurt:a,officer:o}=s;s.age+=dt;
 if(s.from&&!a.gone&&!a.inCare){const k=1-(1-cl(s.age/.46,0,1))**2;Object.assign(a,{x:mix(s.from.x,s.to.x,k),z:mix(s.from.z,s.to.z,k)});if(k===1)s.from=null}
 speaker416(s,dt);
 if(s.age>Math.max(125,s.deadline||0)||c.removed||u&&(u.removed||u.hp<=0)||o?.down)return clear416(s,e.reported?'Follow-up required · no officer contact':'No completed call');
 if(e.resolved||!e.pending&&!e.reported&&s.age>13)return clear416(s);
 if(!e.reported)return;
 const reports=e.statements.filter(n=>n.filed&&!n.failed),seen=reports.some(n=>n.unit||n.vehicle&&n.id!=='driver'+c.id);
 if(!u){
  if((s.next||0)>worldTime)return;
  const calling=reports.find(n=>n.unit&&n.radio),first=calling&&G.cars.find(x=>x.id===calling.radio);
  const unit=onBeat(first)?first:patrol384(e);
  if(!unit){s.next=worldTime+2;e.status='In queue for an available patrol';return}
  prepareUnit(unit);unit.response=true;unit.detail416=s;s.unit=unit;s.deadline=dist(unit,c)/7+52;
  e.status='Patrol dispatched';return
 }
 if(!o){
  // A fleeing driver is not tracked through walls or by GPS. A reported
  // car must come into view before the officer can signal it to stop.
  if(s.left&&seen&&dist(u,c)<37&&clearLine(u,c,.32)){
   c.stopFor=worldTime+4;
   if(abs(c.s)<.66){s.left=false;c.hold416=s;c.hazards=true;c.s=0}
  }
  unitTick(u,dt,s.left?e:c);return
 }
 if(o.emerging>0){officerTick(o,u,dt,c);return}
 if(s.left){s.check+=dt;if(s.check>4)clear416(s,seen?'Reported vehicle · investigation open':'No vehicle identification');return}
 if(!s.driver){
  const side=doorSide(c,-1)||1,target=sideSpot(c,side,.78);
  if(dist(o,c)>2.65||!clearLine(o,c,.12)){
   if(dist(o,c)>3.4||dist(o,target)>.59){walkToward(o,freeFoot(target),dt,2.42,.35);return}
  }
  if(dist(o,c)>3.45)return;
  o.motion=0;o.a=angle(o,c);s.check+=dt;
  // Someone who stayed to help may give an account in person instead of
  // making a second call. A driver's own call is still not corroboration.
  const w=s.speaker;
  if(!seen&&s.check>1&&s.check<2.7&&w&&!w.down&&!w.gone&&!w.dead&&!w.lot&&!w.ride&&!w.inCare&&dist(o,w)<4.5&&clearLine(o,w,.12)){
   const note=e.statements.find(n=>!n.failed&&!n.filed&&!n.remote&&n.vehicle&&callerFor(n)===w);
   if(note){note.filed=true;note.inPerson=true;w.a=angle(w,o);w.react='talk';w.shout='I saw the car hit them.'}
  }
  e.status=s.check<2.7?'Officer taking statements':'Checking driver and vehicle';
  o.react=s.check<2.7?'talk':'notes';
  if(s.check<5.9)return;
  if(!seen||!e.actorKey)return clear416(s,'Statements taken · evidence insufficient');
  if(e.level>1){
   // Named residents already have a walking actor in the custody system.
   if(knownActor(actorFor(e.actorKey)))u.escort384=o;
   else{
    const start=freeFoot(sideSpot(c,side));if(dist(start,c)>3)return;
    s.driver={...start,a:c.a,lot:'',motion:0,ph:0,f:driverOf(c)};c.vacant=true;c.doorSide=side;s.exited=0
   }
  }
 }
 if(s.driver){
  const driver=s.driver;s.exited+=dt;c.door=sin(PI*cl(s.exited/1.19,0,1));
  if(s.exited<1.19)return;
  e.status='Under arrest · walk to patrol car';o.react='';c.door=0;
  const gate=freeFoot(sideSpot(u,1)),walking=dist(driver,gate)>.65&&dist(driver,u)>1.98;
  if(walking)walkToward(driver,gate,dt,1.83,.49);else driver.motion=0;
  if(dist(o,u)>2.19||!walking&&dist(o,driver)>3.42){
   walkToward(o,freeFoot(sideSpot(u,walking?-1:1)),dt,2.05,.39);return
  }
  o.motion=0;o.a=angle(o,driver);if(walking)return
 }
 caseResult(e,true,s);clear416(s)
}
function streetFilm416(dt){
 G.clock416+=dt/95;
 trafficTick(dt);rideTick(dt);walkerTick(dt);roadsideTick(dt);residentMotion(dt);
 processReports(dt);return384(dt);
 for(const s of G.responses416.values())roadCall416(s,dt);
 if(runs201.size)rescueTick201(dt,false);
 if(tripsToStation.size)moveTransports(dt);
 if(detainees.size)justiceClock(false)
}
function drawScene416(){
 for(const s of G.responses416.values()){
  const o=s.officer,d=s.driver;
  if(o&&visible(o,2))humanoid(o.f,o.x,o.z,o.a,o.ph,o.motion,0,1,o.react||'');
  if(d&&visible(d,2))humanoid(d.f,d.x,d.z,d.a,d.ph,d.motion,0,1,s.exited<1.1?'hands':'')
 }
}
// Use the spectator canvas, never the player's HUD or phone. Only a nearby
// visible participant gets a subtitled line, not an omniscient police feed.
function voice416(g){
 const used=[];
 const say=(q,h,text,col)=>{
  if(!q||q.gone||!text||dist(p,q)>30||!visible(q,1.3)||!clearLine(p,q,.12))return;
  const a=project(q.x,h+lift126(q.x,q.z),q.z);if(!a||a.d>32)return;
  const size=cl(Math.round(W/107),11,14);g.font='600 '+size+'px system-ui';
  const w=g.measureText(text).width+22,x=a.x-w/2,y=a.y-29;
  if(x<8||x+w>W-8||y<56||y>H-75||used.some(b=>abs(b.y-y)<34&&abs(b.x-x)<w+4))return;
  used.push({x,y});g.beginPath();g.roundRect(x,y,w,26,9);g.fillStyle='#0c1322eb';g.fill();g.fillStyle=col;g.textAlign='left';g.textBaseline='middle';g.fillText(text,x+11,y+12.5)
 };
 g.save();
 for(const s of G.responses416.values()){
  const {e,officer,car:c,speaker}=s;
  for(const v of e.statements)if(v.call&&!v.filed&&!v.failed)say(callerFor(v),2.22,'Calling 911…','#ffda8f');
  if(officer)say(officer,2.35,s.check>0?e.status:'Please give us room.','#a4d9ff');
  if(speaker?.reactUntil>worldTime)say(speaker,2.28,speaker.shout,'#fff0da');
  if(c.lineUntil>worldTime&&!s.left)say(c,CAR[c.type].h+.75,c.driverLine,'#ffda8f')
 }
 g.restore()
}