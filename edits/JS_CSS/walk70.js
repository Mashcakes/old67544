function traveling70(a,v){
 a.motion=0;a.target=a.path=null;a.nextMove=worldTime+1;a.flavor='On the way to '+L[v.to].n;
 journeys65.set(a,v)
}
function footLeg70(a,v){
 const d=DEF[a.id],l=L[v.to];v.wait=0;v.retry=0;v.leave=!!a.lot;
 if(v.leave)v.path=[door];
 else{
  const goal=l.entry&&!yardParty67(l)?freeFoot(l.entry):countyPosition(a,d,v.to)||outsidePosition(a,d,v.to);
  v.path=sidewalkRoute65(a,goal)
 }
 traveling70(a,v)
}
function travelInstead65(a,d,w,inside,force,skip){
 const v=journeys65.get(a),resume=a.resume70;delete a.resume70;
 if(watching||skip||!a.where||!G.flags.lifeSimSchedules||!G.flags.autonomy||a.flee>worldTime){finishJourney65(a);return false}
 // A room refresh, including entering the destination first, never ends a walk.
 if(v&&v.to===w){v.inside=inside;return true}
 if(!v&&!resume&&(force||a.where===w))return false;
 if(residentSteps.has(a)||peerTalking65(a))return true;
 if(v&&crossers.has(a))return true;
 finishJourney65(a);
 if(a.seated){a.seated=false;if(a.lot&&!canStand(a,.31,a.lot))Object.assign(a,freeIndoor(a.x,a.z+.28,a.lot))}
 if(a.lot===w){
  if(!resume||!inside)return false;
  traveling70(a,{to:w,inside,enter:true,path:[spacedPoint(freeIndoor((d.i%3-1)*3.17,-2+d.i%4,w),w,a)],wait:0});return true
 }
 footLeg70(a,{to:w,inside});return true
}
function atDoor70(a,v){
 if(v.leave){
  // Change coordinate systems at the very same door, not at the next venue.
  const l=L[a.lot],q=freeFoot(l.entry||l);
  Object.assign(a,q,{lot:'',a:l.v<0?0:PI,anchor:q});markArrival(a);footLeg70(a,v);return
 }
 if(v.inside&&!a.lot&&L[v.to].entry){
  a.lot=v.to;Object.assign(a,door);a.a=0;a.path=null;v.enter=true;
  const i=DEF[a.id].i,q=freeIndoor((i%3-1)*3.17,-2+i%4,a.lot);
  v.path=[spacedPoint(q,a.lot,a)];v.wait=0;return
 }
 if(!a.lot&&!v.joined&&L[v.to].entry&&!yardParty67(L[v.to])){
  // Spread co-workers into the forecourt rather than stacking every
  // arrival at the same coordinate. Entering first still takes priority.
  v.joined=true;const q=outsidePosition(a,DEF[a.id],v.to);
  if(dist(a,q)<8&&footSegment(a,q)){v.path=[q];return}
 }
 // The last footstep is the new anchor. Do not randomize the arrival again.
 finishJourney65(a);a.where=v.to;a.anchor=coords(a);a.visit=0;a.flavor=personalActivity65(a)||L[v.to].n;markArrival(a)
}
function journeyStep65(a,dt){
 const v=journeys65.get(a);if(!v)return false;
 if(a.flee>worldTime||G.house.includes(a.id)||!G.flags.autonomy||!G.flags.lifeSimSchedules){finishJourney65(a);return false}
 if(a.pause>worldTime){a.motion=0;return true}
 const t=v.path[0];if(!t){atDoor70(a,v);return true}
 const nearby=a.lot||dist(a,outside())<92;
 if(dist(a,t)<(v.path.length===1?.21:.43)){crossers.delete(a);v.path.shift();v.wait=0;a.path=null;return true}
 if(t.cross&&!crossers.has(a)){
  const light=signalColor(t.i,t.j,t.cross==='x'?1:0);v.wait+=dt;
  if(v.wait<.4||light>=0&&light!==2||G.cars.some(c=>!c.removed&&abs(c.s)>1&&abs(c.x-road(t.i))<15&&abs(c.z-road(t.j))<15)){
   a.motion=0;return true
  }
  crossers.set(a,{axis:t.cross,go:true})
 }
 if(!nearby&&!a.lot){
  // In the distant simulation advance only along these same sidewalk legs.
  // Signals and crossings still belong to the traffic system.
  const delta=Math.min(dist(t,a),dt*(t.cross?2.25:2.05)*walkRate(a.f));a.a=angle(a,t);
  moveActor(a,sin(a.a)*delta,-cos(a.a)*delta,.303);a.motion=.55;a.ph=(a.ph||0)+dt*6;
  if(delta>0&&v.last!=null&&abs(v.last-dist(a,t))<.001)v.detour=true;v.last=dist(a,t);
  if(!v.detour)return true
 }
 if(v.retry>worldTime){a.motion=0;return true}
 const speed=a.lot?1.56:t.cross?2.22:1.92,old=coords(a);
 // Long straight sidewalks do not require a full 100 m collision probe
 // every second. Route only the next few metres around a parked obstacle.
 const length=dist(a,t),dest=length>11?{x:mix(a.x,t.x,9/length),z:mix(a.z,t.z,9/length)}:t;
 walkToward(a,dest,dt,speed,.15);
 if(dist(old,a)<.002){v.retry=worldTime+.58;a.path=null;a.motion=0}
 else if(v.detour)v.detour=false;
 return true
}
function commutes70(dt){
 for(const d of residentDefs){
  const a=G.people[d.id],v=journeys65.get(a);if(!v)continue;
  if(a.ride||a.down||a.dead||a.ward||detained(a)||a.visit>now()||G.house.includes(a.id)){finishJourney65(a);continue}
  if(callerBusy(a)||speakingWith(a)||incoming?.a===a||isSceneActor(a)||residentSteps.has(a)||a===routineGuest())continue;
  if(!a.lot&&dist(a,outside())>92){
   v.bank=(v.bank||0)+dt;if(v.bank<.21)continue;
   journeyStep65(a,v.bank);v.bank=0
  }else journeyStep65(a,dt)
 }
}