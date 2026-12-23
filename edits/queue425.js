// Functions here use scene references only for the life of this title town.
// No copy of a statement, witness or vehicle is used as a dispatch resource.
function disabled425(c){return c.removed||c.hp<=0||c.fuel<=0||c.flooded||c.stolen||c.stored}
function availableBeat425(c){
 return onBeat(c)&&!callerBusy(c)&&!c.deck88&&c!==exchange?.c&&!(c.stopFor>worldTime)&&
  !streetStops.some(s=>s.unit===c||s.driver===c)&&(!watching||!c.detail416&&!returning384.has(c)&&!c.reviewId)
}
function busy425(a){
 if(callerBusy(a)||a.patrol&&(disabled425(a)||a.response||a.booking||a.detail416||returning384.has(a)))return true;
 for(const s of G.responses416?.values()||[])if(s.speaker===a||s.hurt===a||s.car===a||s.unit===a||s.officer===a)return true;
 return false
}
function lost425(s){
 const c=s.unit;
 return disabled425(c)||c.detail416!==s||c.booking||!G.cars.includes(c)||!!c.pilot||!!c.serviceRide||streetStops.some(v=>v.unit===c||v.driver===c)
}
function retain425(e){
 if(!watching||!e.road426)return false;
 if(G.responses416?.has(e.id))return true;
 for(const d of detainees.values())if(d.event===e.id)return true;
 return false
}
function standDown425(s){
 const c=s.unit;
 if(c.detail416===s){
  delete c.detail416;plans384.delete(c);
  if(!c.booking&&!c.pilot&&!c.serviceRide&&!c.stolen&&!streetStops.some(v=>v.unit===c)){
   // Leave the real car in place. The ordinary merge can only run after
   // service is restored, and can never put a removed car back on the road.
   if(!c.removed&&G.cars.includes(c))departUnit(c);
   if(disabled425(c)){c.s=0;c.braking=true;c.out425=!!c.hazards;c.hazards=true}
  }
 }
 s.unit=null;s.check=0;s.relieved425=c.id;s.delay425=worldTime+.75;
 s.deadline=Math.max(s.deadline||0,s.age+47);s.e.status='Replacement patrol requested';G.next425=0
}
function allocate425(){
 if(worldTime<G.next425)return;
 const queue=[];
 for(const s of G.responses416.values()){
  if(s.unit||!s.e.reported||s.e.resolved||s.delay425>worldTime)continue;
  s.queued425??=worldTime;
  const wait=worldTime-s.queued425;
  // An injury takes precedence over a routine check. Waiting time then
  // promotes an older call instead of starving it behind closer new calls.
  const rank=(s.fatal?3:s.serious?2:0)+Math.floor(wait/28);
  const radio=s.e.statements.find(n=>n.unit&&n.filed&&!n.failed&&n.radio);
  queue.push({s,rank,radio:radio&&G.cars.find(c=>c.id===radio.radio)})
 }
 if(!queue.length)return;
 G.next425=worldTime+.42;
 // Re-score the remaining offers after every assignment. A car on another
 // detail, still boarding, transporting or returning is not spare capacity.
 while(queue.length){
  let pick=null;
  for(const v of queue){
   if(pick&&v.rank<pick.rank)continue;
   const direct=availableBeat425(v.radio),s=v.s;
   v.unit=direct?v.radio:patrol384(s.e,v);if(!v.unit)continue;
   if(direct)v.seconds=dist(v.unit,s.e)/13;
   v.cost=v.seconds-(worldTime-s.queued425)*.63;
   if(!pick||v.rank>pick.rank||v.cost<pick.cost||v.cost===pick.cost&&s.e.id<pick.s.e.id)pick=v
  }
  if(!pick)break;
  const {s,unit,seconds}=pick;queue.splice(queue.indexOf(pick),1);
  prepareUnit(unit);unit.response=true;unit.detail416=s;s.unit=unit;
  s.deadline=s.age+Math.max(57,seconds*1.85+54);s.assigned425=worldTime;
  s.e.status=s.relieved425?'Replacement patrol dispatched':'Patrol dispatched'
 }
 // Driving to Central and walking back can take longer than the old 125 s
 // timeout. Keep a second scene open while a working car is tied up. Don't
 // hold traffic forever if every patrol is disabled or the route is blocked.
 if(!queue.length)return;
 const tied=G.cars.some(c=>c.patrol&&!disabled425(c)&&(c.booking||c.detail416||c.returnNav||returning384.has(c)||streetStops.some(v=>v.unit===c)));
 for(const {s} of queue){
  if(tied)s.deadline=Math.max(s.deadline||0,Math.min(s.age+50,360));
  s.e.status=s.relieved425?'Awaiting replacement patrol':'In queue for an available patrol'
 }
}