// A preview is kept on the open fare screen, never on the save. It owns
// neither the driver nor a charge until the player confirms a request.
const preview105=new WeakMap();
const service105=id=>({go:'Vylo Go',comfort:'Vylo Comfort',taxi:'City taxi',express:'Vylo Express',lift:'Lift'})[id]||'Vylo Go';
const product105=o=>o.express?'express':o.type==='taxi'?'taxi':o.comfort105?'comfort':'go';
const goCars105=[0,1,2,3,5,6,7,14,15,27,28,31,32,33,34,36,37,38,41,42,44,46,47,48],comfortCars105=[3,5,6,14,27,28,32,33,34,41,42,46,47,48];
const point105=()=>p.lot?L[p.lot].entry||L[p.lot]:p;
const marketRoll105=(q,tag,id=0)=>mix69(G.seed,Math.floor(now()*10),street(q.x),street(q.z),tag,id)/4294967296;
function market105(q=point105(),l=null){
 const area=district(q.x,q.z),time=G.h,late=time<5.5||time>=22,peak=busyHour(),rain=G.weather==='Rain',weekend=(G.day-1)%7>=4;
 const risk=areaWeight(area),end=l?areaWeight(district(l.x,l.z)):0,nightOut=weekend&&late&&['Downtown','Little Sol','West Yards','Market Row','Palmera Beach'].includes(area);
 const cars=G.flags.traffic?G.cars.filter(c=>c.ai&&!c.turnTo&&!c.stall&&dist(c,q)<344&&goCars105.includes(c.type)&&available61(c,'share')):[];
 const sparse=G.flags.traffic&&cars.length<2,remote=['Arroyo Heights','Redwood Cut','Canyon Palms','Citrus Grove','Millhaven'].includes(area);
 const volume=(peak?.17:0)+(rain?.16:0)+(nightOut?.21:0)+(sparse?.06:0),surge=1+Math.round(volume*10)*.1;
 // Demand sets the fare. A difficult pickup changes driver willingness,
 // not what the passenger pays for the neighborhood they live in.
 const caution=cl((risk-.88)*.56,0,.68),far=cl((end-1.31)*.11,0,.14);
 const busy=cl(caution*(late?1.12:.76)+far+(late?.17:0)+(remote?.074:0)+volume*.65,0,.92);
 const reason=risk>=1.08?(late?'Fewer drivers accept late pickups here':'Limited pickups in this area'):nightOut?'Weekend crowds':rain?'Rain is slowing traffic':peak?'Rush hour':late?'Overnight service':sparse||remote?'Few cars nearby':'Normal demand';
 return {area,cars,late,risk,peak,rain,remote,reason,busy,surge,declines:risk>=1.08}
}
function rating105(c){return (4.65+mod(mix69(G.seed,c.id,3129),35)*.01).toFixed(2)}
function match105(start,l,product,wide,market=market105(start,l)){
 const plus=product==='comfort',types=plus?comfortCars105:goCars105;
 const pin=l?.entry||l,offset=wide?73:0,roll=(key,id)=>marketRoll105(start,key+offset,id);
 const load=cl(market.busy+(plus?.09:0)-(wide?.134:0),0,.95);
 const avoid=bookOfTrips().log105.filter(x=>x.score&&x.score<=2).map(x=>x.plate);
 const options=market.cars.filter(c=>types.includes(c.type)&&c.fuel>=8&&dist(c,start)>34&&(wide||dist(c,start)<253)&&!avoid.includes(plate62(c)));
 options.sort((a,b)=>dist(a,start)-dist(b,start));
 let attempts=0,preferred=null;
 const consider=(c,fresh)=>{
  const g=serviceRoute61(c,start,true);if(!g||g.length<(fresh?154:28)||g.length>(wide?865:fresh?621:414))return false;
  // `waiting` is reserved for a car already stopped at the curb.
  const eta=estimate105(g,c,cruise105(product,c));
  if(preferred&&eta>=preferred.eta)return false;
  const at={...c,...g.end.here,deck88:0,s:0,ai:false},onward=pin&&serviceRoute61(at,pin);
  if(pin&&!onward)return false;
  preferred={c,g,fresh,eta,onward,attempts};return eta<19
 };
 // Some drivers are not on shift; others turn down a specific pickup.
 // Rerendering or cancelling the modal never rerolls their decision.
 for(const c of options.slice(0,wide?9:5)){
  attempts++;if(roll(51,c.id)<load*.85+.125||roll(42,c.id)<load*.52)continue;
  if(consider(c,false)||preferred&&attempts>=3)break
 }
 if(preferred)return preferred;
 // Finite out-of-view supply, not a guaranteed car. A wider search can
 // reach one more neighborhood, and is a different (slower) offer.
 const pool=Math.max(0,load*(market.declines?.88:.69)-(wide?.075:.032));
 if(roll(38,plus?1:0)<pool)return null;
 const model=types[Math.floor(roll(4)*types.length)],color=paints[Math.floor(roll(29)*paints.length)];
 const c=makeCar(nextCarId(),model,0,0,0,color),i=cl(street(start.x),EDGE,9),j=cl(street(start.z),EDGE,9),from=[];
 for(const d of [0,1,2,3])for(const n of (wide?[3,4,5]:[2,3]))for(const side of [0,1,-1]){
  const [dx,dz]=roadAxes[d],leg=roadLeg(i-n*dx+side*dz,j-n*dz-side*dx,d);if(!leg)continue;
  const pt=lanePoint(leg,20+roll(173,64*d+side+n*5)*47),r=dist(pt,start);
  if(r<(wide?273:193)||r>(wide?602:383)||blockedAt(c,pt.x,pt.z,pt.a)||G.cars.some(b=>!b.removed&&dist(pt,b)<14))continue;
  from.push({...pt,cost:r+abs(side)*36})
 }
 for(const pt of from.sort((a,b)=>a.cost-b.cost).slice(0,7)){
  const test={...c,...drivingPoint(pt),s:6.38,transient:true};
  if(consider(test,true)||preferred&&preferred.eta<43)break
 }
 return preferred
}
function offer105(o){
 const start=point105(),l=o.l,product=product105(o),wide=!!o.wide105;
 const key=[product,wide,start.x,start.z,now(),worldTime,G.weather,G.seed].join('/');
 let cache=preview105.get(o);if(!cache||cache.l!==l){cache={l,offers:new Map()};preview105.set(o,cache)}
 if(cache.offers.has(key))return cache.offers.get(key);
 const market=market105(start,l),taxi=product==='taxi',express=product==='express';
 const assignment=taxi?dispatch61('taxi',{},start):match105(start,l,express?'go':product,wide,market);
 const car=assignment?.c,g=assignment?.g,curb=g?.end.here,lower=routeLen(outside(),l),speed=cruise105(product,car);
 const at=curb?{...car,...curb,s:0,ai:false,deck88:0}:null;
 const leg=assignment?.onward||(at&&serviceRoute61(at,l.entry||l));
 const pickup=g?assignment.eta??estimate105(g,car,speed):Math.round((wide?40:18)+market.busy*20+(market.remote?9:0));
 const walk=at?dist(boardingSpot71(at,1),start):15,boarding=1.75+walk/3.18;
 const meters=leg?.length??lower,ride=leg?estimate105(leg,at,speed,worldTime+pickup+boarding):Math.ceil(lower/8.8)+9;
 const base=fare105(lower,product,market),fare=base+(express?skipFee({base}):0);
 const out={assignment,leg,product,market,start:coords(start),from:pickupName(),l,g,pickup,ride,walk,boarding,meters,speed,fare,base,wide,seconds:pickup+boarding+ride};
 cache.offers.set(key,out);return out
}
function ready105(v){
 if(!v?.assignment||!v.leg||!v.g||v.walk>80)return false;
 const {c,fresh}=v.assignment;if(!fresh&&(!available61(c,v.product==='taxi'?'taxi':'share')||dist(c,v.g.points[0])>.63))return false;
 return !fresh||!G.cars.some(t=>t.id===c.id)
}
function problem105(v){
 if(v?.assignment)return 'No clear curb for this route. Try another stop. No charge.';
 return v?.market.declines?'No driver accepted this pickup. Try a busier street or a city taxi. No charge.':'No drivers available here. Try a different time or a city taxi. No charge.'
}