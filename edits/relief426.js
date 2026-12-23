// An eyewitness can call for assistance. Only an officer who reached the
// right driver in an assigned, working car can write a ticket or take custody.
function contact426(e,s){
 if(!s||!e.reported||G.responses416.get(e.id)!==s||!s.unit||lost425(s)||s.guard426||s.check<5.9)return false;
 const o=s.officer;
 return !!o&&!o.down&&o.unit===s.unit.id&&dist(o,s.driver||s.car)<=3.5&&
  e.statements.some(n=>n.filed&&!n.failed&&(n.unit||n.vehicle&&n.id!=='driver'+s.car.id))
}
function recall426(c,o){
 if(c.removed||c.stolen||!G.cars.includes(c)||c.booking)return;
 c.officer426=o;departUnit(c);delete c.officer426
}
function release426(s){
 const {c,o}=s.guard426;o.react='';recall426(c,o);s.guard426=null
}
function disengage426(s,dt){
 const {unit:c,officer:o}=s;
 if(!o||c.detail416!==s){s.officer=null;standDown425(s);return}
 // Finish the current physical step, or back out through the same doors.
 if(o.emerging>0&&!c.removed){officerTick(o,c,dt,s.car);return}
 if(s.driver&&s.exited<1.19){escort423(s,dt);return}
 if(s.board423){
  escort423(s,-Math.min(dt,s.board423.time));if(s.board423.time>0)return;
  s.board423=null;c.door=0
 }
 o.react='';o.step423=0;o.motion=0;c.door=0;
 if(disabled425(c)&&!c.removed&&!c.stolen){c.s=0;c.out425??=!!c.hazards;c.hazards=c.braking=true}
 if(s.driver&&!s.guard426&&!c.removed&&!c.stolen){
  // Hold the scene on foot while dispatch finds a second car. The first
  // car remains occupied by this detail, never a spare radio resource.
  s.guard426={c,o};delete c.detail416;plans384.delete(c);c.pursuit=false;c.response=true;
  c.s=0;c.duty='hold'
 }else{
  delete c.detail416;recall426(c,o)
 }
 s.officer=null;standDown425(s)
}
function cover426(s,dt){
 const {o}=s.guard426,d=s.driver;d.motion=0;d.a+=ad(d.a,angle(d,o))*Math.min(1,dt*5);
 if(dist(o,d)>2.1)walkToward(o,freeFoot(localPoint(d,1.06,-.27)),dt,2.19,.51);
 else{o.motion=0;o.a=angle(o,d);o.react=s.unit?'talk':'call'}
}
function accept426(s,dt){
 const {officer:o,driver:d}=s;
 if(dist(o,d)>2.75||!clearLine(o,d,.18)){
  walkToward(o,freeFoot(localPoint(d,-1.02,.37)),dt,2.22,.39);return false
 }
 o.motion=0;o.a=angle(o,d);o.react='notes';s.e.status='Officers confirming handoff';s.check+=dt;
 if(s.check<1.9)return false;
 s.check=6;o.react='';release426(s);return true
}
function hold426(t){
 const {c,d}=t;c.s=0;c.braking=true;
 if(t.transfer426||c.removed||c.stolen)return;
 const e=t.event427||G.local.log.find(v=>v.id===d.event);
 if(!e||G.responses416.has(e.id))return;
 c.out425=!!c.hazards;c.hazards=true;t.transfer426=true;
 // The arrest and its evidence are already recorded. A ride change must
 // never open a second booking, report, or hearing.
 const s={e,transfer426:t,car:c,street425:street286(c),age:0,check:0,relieved425:c.id};
 G.responses416.set(e.id,s);G.next425=0;e.status='Transport stopped · relief requested'
}
function relay426(s,dt){
 const t=s.transfer426,{unit:u,car:c,officer:o,e}=s;
 if(!u)return;
 if(!o){unitTick(u,dt,c);return}
 if(o.emerging>0){officerTick(o,u,dt,c);return}
 if(s.guard426&&!accept426(s,dt))return;
 if(!s.driver){
  const side=doorSide(c,1);if(!side)return;
  const step=freeFoot(localPoint(c,side*1.61,-.51));if(dist(step,c)>2.4)return;
  if(dist(o,step)>1.18){walkToward(o,step,dt,2.28,.4);return}
  o.a=angle(o,c);o.motion=0;o.react='notes';s.check+=dt;e.status='Confirming transport details';
  if(s.check<1.75||!t.driver)return;
  s.driver={...localPoint(c,side*.48,-.51),a:c.a,lot:'',motion:0,ph:0,f:t.driver};
  c.doorSide=side;s.step423=step;s.exited=0;t.driver=null
 }
 if(!escort423(s,dt))return;
 const d=t.d,actor=actorFor(d.key);
 if(tripsToStation.get(d.id)!==t||d.stage!=='transit'||c.booking!==d.id)return;
 c.booking=0;c.door=0;c.vacant=false;departUnit(c);
 if(knownActor(actor))actor.ride=u.id;
 scheduleTransit(d,u,u);const replacement=tripsToStation.get(d.id);
 replacement.driver=s.driver.f;replacement.boarding=0;
 e.status='Transport resumed · Central Station';delete u.detail416;G.responses416.delete(e.id)
}