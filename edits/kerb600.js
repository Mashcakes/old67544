// 600 · Nobody leaves a car across a neighbour's driveway, in a bicycle lane
// or in a through lane for a whole day. The town's kerbside cars were placed
// by coordinates alone. Each now takes the nearest space that is legal.
const wrong600=c=>{
 const why=checkCurb(c).reason;
 return !!why&&/driveway|entrance|Through lanes|Bicycle|Ramp|Loading|Bus stop|hydrant|crossing|Intersection|Passenger pickup/i.test(why)
};
const loose600=c=>!c.own&&!c.ai&&!c.stolen&&!c.loan&&!c.stand&&!c.pilot&&!c.response&&!c.removed&&!c.booking&&!c.serviceRide&&!c.returnKey&&!c.takenUntil&&!c.mercy557&&!c.theft594&&!lightRide(c)&&c.id>11&&c.id<74&&c.id!==p?.ride&&c.id!==G.rideJob?.carId;
function space600(c,placed){
 const i=idx(c.x),j=idx(c.z),spots=[];
 for(let a=i-1;a<=i+2;a++)for(let b=j-1;b<=j+2;b++)for(let d=0;d<4;d++){
  const l=roadLeg(a,b,d);if(!l||l.span88||l.cut143||avenue388(l)||frontage88.has(l.key))continue;
  for(let t=20;t<SPAN-20;t+=3.1){const v=lanePoint(l,t,curbLane),gap=dist(v,c);if(gap<150)spots.push([gap,v])}
 }
 spots.sort((a,b)=>a[0]-b[0]);
 for(const [,v] of spots){
  const q={type:c.type,id:c.id,x:v.x,z:v.z,a:v.a,s:0},rule=checkCurb(q);
  if(rule.reason||rule.short||!rule.street||apron557(v.x,v.z)||wheels126(v)>.09)continue;
  if(placed.some(b=>abs(b.x-v.x)<7&&abs(b.z-v.z)<7&&dist(b,v)<.5*(CAR[b.type].l+CAR[c.type].l)+.8)||blockedAt(c,v.x,v.z,v.a,placed))continue;
  if(curbs252?.around(v.x,v.z,10).some(b=>overlap(b,boundsFor(c,v.x,v.z,v.a))))continue;
  if(p&&!p.lot&&dist(p,v)<3.4)continue;
  return {x:v.x,z:v.z,a:v.a}
 }
 return null
}
function tidy600(){
 if(watching)return 0;
 const placed=G.cars.filter(c=>!c.removed&&!c.stored);let n=0;
 for(const c of G.cars)if(loose600(c)&&wrong600(c)){
  const v=space600(c,placed.filter(b=>b!==c));if(v){Object.assign(c,v);n++}
 }
 return n
}
