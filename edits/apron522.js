// A shop's front door is a walking destination, not a parking space. Long
// journeys still use the lane graph. Finish a local approach on the right,
// signal through the curve and wait for actual traffic, walkers and buses.
const aprons522=new WeakMap();
function approach522(c,target,dt,d){
 const t=G.local.trail,l=t?.lot&&L[t.lot],g=plans384.get(c);
 if(c.response||!c.pursuit)return false;
 if(g?.apron522&&g.apron522!==l){plans384.delete(c);setTurn(c,0);c.nav=null}
 if(!l||target!==l.entry||c.deck88||d>64||c.s<-.15||onPike143(c))return false;
 if(c.duty==='park'){parkUnit(c,dt);return true}
 if(c.duty!=='respond')return false;
 if(plans384.has(c)){
  if(g.apron522)return false;
  if(g.length-g.at>.29||d>59)return false;
  plans384.delete(c);c.duty='park';c.stopTime=0;parkUnit(c,dt);return true
 }
 const r=roadFrame(c),edge=legAt(c,r.d);
 if(!edge||r.offset<.9||r.offset>6.85||r.along<14||abs(ad(c.a,r.a))>.43||frontage88.has(edge.key))return false;
 const available=v=>{
  const rule=checkCurb(v);
  // A responding unit can stage briefly at the outside edge of a two-
  // lane avenue. No ordinary parking exception or reserved stop access.
  return (rule.street&&!rule.reason||rule.reason==='Through lanes · use a side street or parking lot')&&
   !nearbyStripe(v)&&!cycleZone152(v)&&doorSide(v,1)===1
 };
 if(r.offset>=5.79&&c.s<2.1&&available(c)){
  c.duty='park';c.stopTime=0;parkUnit(c,dt);return true
 }
 const last=aprons522.get(c);
 if(last?.lot===l&&last.after>worldTime)return false;
 const a={lot:l,after:worldTime+1};aprons522.set(c,a);
 const start=alongLeg(edge,c),brake=G.weather==='Rain'?6:8,run=Math.max(11,c.s*c.s/(brake*1.28)+2.2);
 const vehicles=[...G.cars,...police].filter(b=>b!==c&&!b.removed&&!b.stored&&!b.deck88&&dist(b,c)<65);
 for(const delta of [run,run+5,run+11,run+17]){
  if(start+delta>SPAN-19)break;
  const here=lanePoint(edge,start+delta,curbLane),end={...c,...here},walk=dist(here,target);
  if(walk>60||!available(end))continue;
  const path=[drivingPoint(c),...guideCurve(c,here,4.8)];
  if(!clearDrivePath(c,path,vehicles)||near136.length&&path.some(v=>hitsCoach136(c,v.x,v.z,v.a)))continue;
  const plan=assembleGuide(c,{end:{edge,here,path,arrival:'curb'}});if(!plan)continue;
  Object.assign(plan,{apron522:l,aim384:coords(target),mode:'passenger'});plans384.set(c,plan);
  if(r.offset<5.4)setTurn(c,1);
  if(!c.pad384){c.pad384=true;G.search=Math.max(G.search,plan.length/4+walk/2.55+15)}
  break
 }
 return false
}
