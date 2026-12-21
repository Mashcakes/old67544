// This never calls the player's booking code or creates a car. Only a cab
// already on this street network can accept. If none can, keep walking.
let nextTaxi71=0;
function tryCab71(a,v,goal){
 v.tried=true;
 if(!G.flags.traffic||watching||G.rideJob||a.purse<12||dist(a,goal)<335||a.ride||dist(a,outside())>86||worldTime<nextTaxi71)return false;
 if(G.cars.some(c=>c.hire71))return false;
 nextTaxi71=worldTime+4;
 const list=G.cars.filter(c=>c.type===9&&dist(a,c)<260&&dist(a,c)>9&&!c.turnTo&&available61(c,'taxi')).sort((x,y)=>dist(a,x)-dist(a,y));
 for(const c of list.slice(0,2)){
  const g=localPath71(c,a,true);if(!g||g.length>348)continue;
  const q=boardingSpot71({...g.end.here,type:c.type},1);
  if(idx(q.x)!==idx(a.x)||idx(q.z)!==idx(a.z)||dist(q,a)>65||!clearLine(q,a,.35))continue;
  v.path=[q];v.guide71=g;claimLocal71(a,v,c);return true
 }
 return false
}
function localPath71(c,q,pickup=false){
 const g=serviceRoute61(c,q,pickup);if(!g)return null;
 g.mode='passenger';g.kind='gps';g.limit=38;g.goal=q;return g
}
function claimLocal71(a,v,c){
 c.hire71=a.id;c.ai=false;c.stand=false;c.serviceRide=true;c.turnTo=null;c.plan=null;c.vacant=false;
 v.car71=c;v.tried=true;v.time71=0;v.wait71=0
}
function releaseLocal71(a,v){
 const c=v?.car71;if(!c)return;
 delete v.car71;delete v.guide71;delete v.exchange71;
 if(c.hire71!==a.id)return;
 delete c.hire71;
 if(a.ride===c.id){a.ride=0;Object.assign(a,boardingSpot71(c,1))}
 if(!c.removed&&!c.stolen&&c!==car())release61(c,{state:'dispatch',speed:10.4})
}
function restoreLocal71(){
 nextTaxi71=0;
 for(const a of people()){
  const id=a.taxi71;if(!id)continue;delete a.taxi71;
  const c=G.cars.find(x=>x.id===id&&x.type===9&&!x.removed&&!x.hire71&&!x.own&&!x.stolen&&!x.booking&&x.id!==G.rideJob?.carId&&x.id!==p.ride);
  if(!c||!a.resume70||a.lot||a.ride&&a.ride!==id||G.house.includes(a.id)){if(a.ride===id)a.ride=0;continue}
  if(!a.ride){c.ai=true;c.stand=false;continue}
  const v={to:a.resume70,path:[],inside:false};delete a.resume70;
  claimLocal71(a,v,c);traveling70(a,v);Object.assign(a,coords(c));a.flavor='In a taxi to '+L[v.to].n
 }
}
function seatedLocal71(c){
 if(!c.hire71)return null;const a=G.people[c.hire71],e=journeys65.get(a)?.exchange71;
 return a?.ride===c.id&&(!e||entered71(e))?a.f:null
}
function localRide71(a,v,dt){
 const c=v.car71,l=L[v.to],on=a.ride===c.id;
 const walk=()=>{releaseLocal71(a,v);v.joined=false;footLeg70(a,v);return true};
 if(c.removed||c.stolen||c===car()||!G.flags.autonomy||!G.flags.lifeSimSchedules)return walk();
 if(v.exchange71){
  const e=v.exchange71;e.time+=dt;c.door=swing71(e.time/e.duration);
  if(e.time>=e.duration){
   c.door=0;delete v.exchange71;
   if(e.kind==='drop')return walk();
   Object.assign(a,coords(c));c.hazards=false;v.wait71=0;delete v.guide71;
   a.flavor='In a taxi to '+l.n
  }
  return true
 }
 v.time71+=dt;
 if(!on&&(!G.flags.traffic||v.time71>72))return walk();
 if(!v.guide71){
  if(v.wait71>worldTime)return true;
  v.wait71=worldTime+3;
  v.guide71=localPath71(c,l.entry||l);if(!v.guide71){if(halt61(c))return walk();return true}
 }
 const g=v.guide71;
 if(g.at+.002<g.length){
  runGuide61(c,dt,g);if(on)Object.assign(a,coords(c));
  if(g.wait>9){if(!on)return walk();g.wait=0;const retry=localPath71(c,l.entry||l);if(retry)v.guide71=retry}
 }else{
  c.s=0;c.braking=c.hazards=true;setTurn(c,0);
  if(!halt61(c)){if(!on)return walk();delete v.guide71;return true}
  const target=boardingSpot71(c,1);
  if(on||dist(a,target)<.29){
   if(!on){if(a.purse<12)return walk();a.purse-=12}
   a.ride=c.id;a.motion=0;c.doorSide=1;
   v.exchange71={c,kind:on?'drop':'board',target,side:1,time:0,duration:1.72};return true
  }
  v.path=[target]
 }
 if(!on&&v.path.length)journeyStep65(a,dt);
 return true
}