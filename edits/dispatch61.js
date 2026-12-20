// Keep navigation data out of saves. Reloading reconstructs the route from
// the real car, destination and pickup, without booking or charging again.
const ridePaths61=new WeakMap();
const curbOK61=v=>!!(v.street&&!v.reason||v.reason==='Passenger pickup only');
function halt61(c){return abs(c.s)<.26&&curbOK61(checkCurb(c))&&doorSide(c,1)===1}
function fareMinutes61(k,d,hail=false){
 if(k==='express')return Math.max(6,Math.round(4+d/12.5));
 const base=(hail?8:k==='taxi'?29:k==='lift'?36:21)+6,duration=d/(k==='taxi'?8.25:9.3)*1.15;
 return Math.max(1,Math.ceil((base+duration)*(busyHour()?1.16:1)*(G.weather==='Rain'?1.32:1)*opt.timeScale/2))
}
function facePickup61(pt){
 const yaw=angle(p,pt);
 for(const off of [0,.48,-.48,.97,-.97,1.34,-1.34]){
  const a=yaw+off;if(!clearLine(p,localPoint({...p,a},0,-3.4),.14))continue;
  camYaw=a;camHold=1.45;camPitch=.26;return
 }
 camPitch=.53
}
function serviceRoute61(c,pin,pickup=false,hail=false){
 const parked=G.cars.filter(b=>b!==c&&!b.removed&&!b.ai&&!b.response&&!b.pilot&&!b.serviceRide&&!b.returnNav);
 const start=depart61(c,parked);if(!start.length)return null;
 const clamp=n=>cl(n,road(EDGE)+.38,road(9)-.38),target={x:clamp(pin.x),z:clamp(pin.z)};
 const ends=curbArrivals(c,target,parked,false,true).filter(e=>{
  const side=sideSpot({...e.here,type:c.type},1);
  if(!canStand(side,.35)||pickup&&inCarBounds({...e.here,type:c.type},pin.x,pin.z,.88))return false;
  // An empty space between parked cars isn't enough. There must also be
  // room to pull back into this lane without clipping the next parked car.
  const out=lanePoint(e.edge,alongLeg(e.edge,e.here)+10.46);
  if(!clearDrivePath(c,[e.here,...guideCurve(e.here,out,4)],parked))return false;
  e.walk=dist(side,pin);
  e.cost=e.walk*(hail?2:10)+(e.cost>e.walk*5+32?74:0)+(clearLine(pin,side,.28)?0:165);
  return true
 });
 if(!ends.length)return null;
 const near=Math.min(...ends.map(e=>e.walk));
 const best=ends.filter(e=>e.walk<=near+(hail?39:pickup?16:10));
 const route=connectRoads(c,start,best);return route?assembleGuide(c,route):null
}
function depart61(c,parked){
 const starts=roadDepartures(c,parked);if(starts.length)return starts;
 const lane=legAt(c,roadFrame(c).d);
 if(lane&&abs(c.s)<.3&&acrossLeg(lane,c)>5&&acrossLeg(lane,c)<7.1){
  for(const back of [1.65,3.6,5.15]){
   const t=alongLeg(lane,c)-back;if(t<15)break;
   const from=drivingPoint(c),rear={...lanePoint(lane,t,curbLane),cap:1.6,back:true};
   const path=[from,rear,...guideCurve(rear,lanePoint(lane,t+8.4),3.35)];
   if(clearDrivePath(c,path,parked))return [{edge:lane,t:t+8.4,path,cost:pathMeters(path)+12}]
  }
 }
 // Reload during a turn: complete the arc onto a forward-facing exit.
 const i=street(c.x),j=street(c.z);if(Math.hypot(c.x-road(i),c.z-road(j))>17)return [];
 for(const d of [0,1,2,3]){
  const edge=roadLeg(i,j,d);if(!edge||abs(ad(c.a,edge.a))>1.46)continue;
  const from=drivingPoint(c),end=lanePoint(edge,19),path=[from,...guideCurve(from,end,4)];
  if(clearDrivePath(c,path,parked))starts.push({edge,t:19,path,cost:pathMeters(path)+abs(ad(c.a,edge.a))*14})
 }
 return starts
}
function available61(c,type){
 if(!c||c.removed||c.stolen||c.own||c.loan||c.response||c.pilot||c.booking||c.pursuit||c.serviceRide||c.returnNav||c.vacant||c.hp<58||!occupiedCar(c)||callerBusy(c)||G.task?.ride===c.id||streetStops.some(s=>s.driver===c))return false;
 return type==='taxi'?c.type===9:!isOpenRide(c)&&![8,9,11,12,17,18].includes(c.type)
}
function dispatch61(type,source,start){
 if(source.carId){
  const c=G.cars.find(v=>v.id===source.carId);
  if(!available61(c,type)||dist(c,start)>25)return null;
  if(halt61(c)&&serviceRoute61(c,start))return {c,waiting:true};
  const f=roadFrame(c),look=localPoint(c,curbLane-f.offset,cl(16+c.s*1.05,17,34));
  const near=serviceRoute61(c,look,false,true),g=near&&near.length<82&&dist(start,near.end.here)<55?near:serviceRoute61(c,start,true,true);
  return g?{c,g}:null
 }
 // Prefer a matching real driver who is already on a nearby street. Do
 // not assign a random citizen to play the part of a particular friend.
 if(type!=='lift'&&G.flags.traffic){
  const floor=type==='taxi'?95:67;
  const current=G.cars.filter(c=>c.ai&&!c.turnTo&&dist(c,start)>=floor&&dist(c,start)<295&&available61(c,type)).sort((a,b)=>dist(a,start)-dist(b,start));
  for(const c of current.slice(0,5)){
   const g=serviceRoute61(c,start,true);
   if(g&&g.length>=floor&&g.length<(type==='taxi'?350:255))return {c,g}
  }
 }
 // If the nearby fleet is busy, dispatch from beyond the visible range on
 // a connected incoming lane. Never insert a car beside the passenger.
 const taxi=type==='taxi',v=makeCar(nextCarId(),taxi?9:pick([0,6,14]),0,0,0,taxi?'#f8ba33':pick(['#e3dcd4','#234362','#225f5b','#a6b5bf']));
 const i=cl(street(start.x),EDGE,9),j=cl(street(start.z),EDGE,9),options=[];
 for(const d of [0,1,2,3])for(const n of [2,3])for(const side of [0,1,-1]){
  const [dx,dz]=roadAxes[d],l=roadLeg(i-n*dx+side*dz,j-n*dz-side*dx,d);if(!l)continue;
  const pt=lanePoint(l,rnd(22,64)),r=dist(pt,start);if(r<191||r>376||blockedAt(v,pt.x,pt.z,pt.a))continue;
  if(G.cars.some(b=>!b.removed&&dist(pt,b)<17))continue;
  options.push({...pt,r:r+abs(side)*43})
 }
 for(const pt of options.sort((a,b)=>a.r-b.r).slice(0,7)){
  Object.assign(v,drivingPoint(pt),{s:6.7,transient:true});const g=serviceRoute61(v,start,true);if(g)return {c:v,g,fresh:true}
 }
 return null
}
function requestTrip(o){
 if(!canTravel())return;
 const {l,type,source={}}=o;if(!l)return;
 const fare=quote(l,type);if(G.cash<fare)return;const a=ridePerson(source);if(type==='lift'&&!acceptsLift(o))return;
 if(p.lot)exitLot();if(car())leaveCar();if(p.lot||car()||exchange)return;
 const start=coords(p),assignment=dispatch61(type,source,start);
 if(!assignment)return toast('No open pickup curb. Try a nearby street. No charge.');
 const {c,g,waiting,fresh}=assignment;if(!spend(fare,rideNames[type]+' · '+l.n))return;
 if(fresh)G.cars.push(c);
 closeAll();if(type!=='lift')useHands(type==='taxi'?'dial':'texting',2.6);
 p.q=[];p.armed=false;walkTarget=null;camMode=0;
 c.ai=false;c.vacant=false;c.serviceRide=true;c.plan=null;c.turnTo=null;c.hazards=!!waiting;setTurn(c,0);
 if(a){c.driver=clone(a.f);if(a.id){a.ride=c.id;a.seated=false;a.lot=''}else if(!source.carId)a.gone=true}
 const driver=driverOf(c),j=G.rideJob={carId:c.id,type,driver:driver.name,person:a?.id||'',walker:!source.indoor?source.walker:null,base:fare,fare,hurry:false,state:waiting?'waiting':'dispatch',speed:type==='taxi'?10.6:type==='lift'?11.4:12.5,origin:start,dest:{...coords(l),n:l.n,id:l.id||''},pickup:coords(c),route:[],prep:type==='lift'&&fresh?5:0,elapsed:0,service:true};
 if(g)setFareRoute61(j,c,g);if(j.prep)c.s=0;
 facePickup61(j.pickup);hudTimer=0;
 if(!touchMode())banner(type==='lift'?'Lift accepted':type==='taxi'?'Taxi booked':'Driver assigned',driver.name+' · '+CAR[c.type].n,1900);Sound.play('action')
}