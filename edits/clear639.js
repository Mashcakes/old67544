// 639 · Wrecks and abandoned cars get cleared. A disabled car used to count as
// driving, so no tow could ever be sent for it, and an empty one was reported
// only when it held up a bus. Now: the driver gets out (or leaves with the
// ambulance), someone calls it in, and the tow desk clears it. Your own car
// keeps its notice, citation and release desk; nothing here touches it.
const wait639=new WeakMap();let next639=0;
const lane639=/traffic lane|Intersection|crossing clear|through lanes|expressway/i;
// Nothing is towed with a patient in it, or before the crew has left.
const care639=c=>{const k=personKey(c),r=k&&recordOf(k);return !!r&&!!(r.rescue201||r.standby557||r.careDue)||[...runs201.values()].some(v=>v.a===c)};
const cop639=c=>c.type===8&&c.hp<=0&&!G.heat&&!c.response&&!c.pursuit;
const busy639=c=>c===car()||c.own||c.loan||c.booking||c.serviceRide||c.response||c.pursuit||c.ems201||c.transient||c.returnNav||c.patrol&&!cop639(c)||c.claim||c.unit557||c.engine289!==undefined||[11,18].includes(c.type)||c.type===8&&!cop639(c)||c===exchange?.c||c.id===G.task?.ride||c.id===G.rideJob?.carId||unsafe289(c)||streetStops.some(s=>s.driver===c||s.unit===c)||people().some(a=>a.ride===c.id);
const dead639=c=>c.hp<=0||c.ai&&c.fuel<=0;
// These go to the tow yard. Working cars are still moved to a legal bay.
const yard639=c=>!!c&&G.cars.includes(c)&&!c.own&&!c.removed&&!c.stored&&!busy639(c)&&!occupiedCar(c)&&(c.hp<=0||c.stolen||!!c.deck88);
function leave639(c){
 if(care639(c))return false;
 if(c.type===8){Object.assign(c,{ai:false,stand:false,vacant:true,s:0,plan:null,turnTo:null,braking:false,hazards:true});return true}
 const k=personKey(c),r=k&&recordOf(k);
 // Paramedics come first: nobody walks away from an open medical call.
 if(k&&!r?.care&&!detained(k)){
  const f=driverOf(c),side=doorSide(c,1)||1,at=freeFoot(sideSpot(c,side,1.1));
  const a={pilot:k,witnessKey:'owner'+c.id,f,hp:r?.well??100,s:1.24,ph:0,dir:side,horizontal:true,memory:'My car is finished. I am waiting for the tow.'};
  walkers.push(a);Object.assign(a,at,{lot:'',ride:0,gone:false,atRest:false,seated:false,a:c.a,motion:0,base:at.z,lo:at.x-25,hi:at.x+25});
  c.pilot='';c.driver=null;markArrival(a);bindCitizen(a)
 }
 Object.assign(c,{ai:false,stand:false,vacant:true,s:0,plan:null,turnTo:null,braking:false,hazards:true});return true
}
function tick639(){
 if(watching||worldTime<next639&&next639-worldTime<2)return;
 const step=Math.min(2,Math.max(0,worldTime-next639+1));next639=worldTime+1;
 for(const t of jobs163())if(t.eta279&&!t.hold&&now()-t.start>1.5)t.eta279=Math.min(t.eta279,sec134()-.1);
 for(const c of G.cars){
  if(c.removed||c.stored||abs(c.s)>.25||busy639(c)||!dead639(c)&&(occupiedCar(c)||!lane639.test(checkCurb(c).reason||''))){wait639.delete(c);continue}
  const w=wait639.get(c)||{t:0,at:now()};w.t+=step;wait639.set(c,w);
  const late=now()-w.at>.8;
  if(occupiedCar(c)){if((w.t>12||late)&&!(G.accident&&dist(c,p)<40))leave639(c);continue}
  if(w.t<26&&!late||call163(c)||care639(c))continue;
  jobs163().push({id:c.id,x:c.x,z:c.z,kind:'lane',line279:'',reason:c.hp<=0?'Disabled vehicle':'Abandoned in the road',start:now(),due:now()+45*pickupRate279(),eta279:sec134()+45,ticket:0,fee:0,hold:false});saveTimer=Math.max(saveTimer,30)
 }
}
// Off to the yard, and another commuter takes the place in traffic, out of sight.
function haul639(c,t,jobs,index){
 if(dist(c,t)>1.5){jobs.splice(index,1);return}
 if(sec134()<t.eta279||care639(c))return;
 // Do not lift it in front of your eyes unless you keep staring at it.
 if(!p.lot&&dist(c,p)<60&&visible(c,3)&&sec134()-t.eta279<20&&now()-t.start<1.5)return;
 jobs.splice(index,1);const near=!p.lot&&dist(c,p)<48,label=vehicleTag(c),stolen=c.stolen;
 c.removed=true;const n=G.cars.indexOf(c);if(n>=0)G.cars.splice(n,1);wait639.delete(c);
 if(stolen)recordCase('Vehicle recovered',label,'Towed to the police yard');
 if(!stolen&&G.cars.filter(v=>v.ai).length<200)for(let i=0;i<40;i++){
  const e=roadLeg(Math.floor(rnd(EDGE,10)),Math.floor(rnd(EDGE,10)),Math.floor(rnd(0,4)));if(!e)continue;
  const at=lanePoint(e,rnd(30,70));
  if(dist(at,p)<230||G.cars.some(v=>!v.removed&&dist(v,at)<16))continue;
  if(blockedAt({...c,deck88:0},at.x,at.z,e.a))continue;
  G.cars.push(Object.assign(makeCar(nextCarId(),c.type,at.x,at.z,e.a,c.col),{ai:true,d:e.d,ix:e.I,iz:e.J,s:0,cruise:c.cruise||11,...(c.patrol?{patrol:true}:{})}));break
 }
 if(near)toast('Road cleared · towed to the yard','var(--green)');hudTimer=0;saveTimer=38
}
// A mouse or finger press must not leave the control focused: the next key
// press lit its outline, and Space could press it again. Keyboard use keeps it.
document.addEventListener('click',e=>{if(e.detail)e.target.closest?.('#hud button,#touch button')?.blur()});
