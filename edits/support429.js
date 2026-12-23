// Cinematic lighting and the live game on the sports channel have their
// own clocks. Only unpaused time in this town accrues toward care.
function townClock429(dt){
 const h=dt/95;G.clock416+=h;
 if(h>0&&activeMedical.size)careClock(h)
}
// Never aim halfway between a promenade and a passenger now miles away.
function pair429(a,b){
 const anchor=a.prom.anchor;
 const here=w=>!w.dead&&!w.ride&&!w.lot&&dist(w,anchor)<22&&(!w.gone||runs201.get(personKey(w))?.q.phase<2);
 if(!here(a))return here(b)?b:anchor;
 if(!here(b)||dist(a,b)>9)return a;
 return {x:(a.x+b.x)/2,z:(a.z+b.z)/2}
}
function support429(s,a,dt){
 const {hurt,car,officer:o,age}=s;
 if(a.down||a.dead||a.gone||a.ride||a.inCare||a.lot||age<.5||age>32)return;
 const run=runs201.get(s.e.victimKey),point=run?.q||hurt;
 if(run?.q.phase>=3||dist(a,point)>13)return;
 a.stay416=worldTime+.4;a.flee=0;a.promAct='';
 const face=q=>{a.a+=ad(a.a,angle(a,q))*Math.min(1,dt*9)};
 if(callerBusy(a)){face(point);return}
 const crew=!!run&&(run.q.phase>=1||dist(point,run.c)<14);
 const police=o&&!o.in428&&dist(a,o)<4.5&&clearLine(a,o,.12);
 const gap=dist(a,point),radius=crew?2.85:1.39;
 // Approach the near side of the person, not the far door of the car.
 // Leave the same way as the crew rolls in. Never walk across a patient.
 if(!s.near429||s.clear429!==crew||!footSegment(a,s.near429)){
  const axis={...point,a:angle(point,a)};
  s.near429=[0,.39,-.39,.77,-.77].map(turn=>localPoint({...axis,a:axis.a+turn},0,radius)).find(q=>canStand(q,.365)&&footSegment(a,q));
  s.clear429=crew
 }
 const spot=s.near429;
 const walking=spot&&dist(a,spot)>.21&&(!crew||gap<radius-.15);
 if(walking)walkToward(a,spot,dt,crew?2.3:1.73,.17);
 else a.motion=0;
 const angry=s.angry&&!police&&!s.left&&!crew&&age>8&&age<11.3&&dist(a,car)<7;
 // Don't cancel the turning step by aiming back at the patient mid-stride.
 if(!walking)face(police?o:angry?car:point);
 a.reactUntil=worldTime+.37;
 a.react=walking?'':police?'talk':angry?'hands':crew?'':gap<1.94?'reach':'';
 a.shout=police&&s.check<2.7?'I saw what happened.':crew?run.q.phase===1&&run.q.age<2.7?'I’ll give you room.':'':angry?'What were you thinking?!':gap>2.2?'':s.left?'Get the plate!':run?'Stay with me. Help is coming.':'Can you hear me?'
}