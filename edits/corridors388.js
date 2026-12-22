// Shared road section for GPS, patrols, autonomous traffic and parking rules.
function avenue388(l){
 if(!l||l.cut143||l.span88||frontage88.has(l.key))return false;
 const run=roadRun94(l);return run?run.main:!!(l.dx?avenues89.z[l.j]:avenues89.x[l.i])
}
function avenueOffset388(t,outer=false){
 const blend=easeBody(portion(Math.min(t,SPAN-t),10,32));
 return mix(travelLane,outer?5.39:1.94,blend)
}
const sides388=new Map();
function clearOuter388(l){
 if(!sides388.has(l.key)){
  let free=true;
  for(let t=14;t<SPAN-12;t+=4)if(nearbyStripe(lanePoint(l,t,5.39))){free=false;break}
  sides388.set(l.key,free)
 }
 return sides388.get(l.key)
}
function cruise388(c,l){
 const at=cl(alongLeg(l,c),0,SPAN),ahead=cl(at+cl(abs(c.s)*.59,4.6,8.34),0,SPAN);
 // Don't move every car to the outside: keep a stable lane for this leg,
 // merging before a circle or turn. Yield to loading bays and bus stops.
 const outer=c.id%3===0&&!c.patrol&&!c.taking88&&!isOpenRide(c)&&clearOuter388(l);
 return lanePoint(l,ahead,avenueOffset388(ahead,outer))
}