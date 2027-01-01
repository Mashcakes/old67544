// A stop isn't a fault. Carry a legitimate wait back down the same queue,
// independently of the speedometer (a blocked wheel may still be turning).
const motion768=new WeakMap(),claims768=new WeakMap();
function record768(c){
 let m=motion768.get(c);
 if(!m||m.when>worldTime){m={...coords(c),since:worldTime,until:0,retry:0};motion768.set(c,m)}
 m.when=worldTime;return m
}
function held768(c){
 return c&&(motion768.get(c)?.until>worldTime||c.stopFor>worldTime||c.avoid>now()||c.hold416||c.post296)
}
function wait768(c,hold){
 const m=record768(c);
 if(hold)m.until=worldTime+.4;
 if(hold||dist(c,m)>1.48){m.x=c.x;m.z=c.z;m.since=worldTime}
 return m
}
function claimsBox768(c,i,j){
 const h=claims768.get(c);
 if(!c||c.removed||c.hp<=0||c.stand)return false;
 if(h?.i===i&&h.j===j&&h.until>worldTime&&!held768(c))return true;
 if(abs(c.x-road(i))>11.4||abs(c.z-road(j))>11.4||idle598(c))return false;
 const m=motion768.get(c);
 return !m||worldTime-m.since<4.6||abs(c.s)>1
}
// The rear bumper has to make it over the far crosswalk. A free stop
// line on this side isn't enough. Test only the intended receiving lane.
function room768(c,exit){
 const tail=boundsFor(c,exit.x,exit.z,exit.a);tail.l+=1.21;tail.w+=.13;
 for(const other of indexed139?cars139.around(exit.x,exit.z,14):G.cars){
  if(other===c||other.removed||other.laid512||abs(other.s)>2.2||abs(exit.x-other.x)>13||abs(exit.z-other.z)>13)continue;
  if(separate88(exit.deck88,exit.x,exit.z,other))continue;
  if(overlap(tail,boundsFor(other)))return false
 }
 if(!indexed139)for(const other of police)if(other!==c&&!other.removed&&abs(other.s)<2.2&&!separate88(exit.deck88,exit.x,exit.z,other)&&overlap(tail,boundsFor(other)))return false;
 for(const b of near136)if(b.speed<2.2&&abs(b.x-exit.x)<13&&abs(b.z-exit.z)<13&&overlap(tail,b.shell))return false;
 return true
}
function junctionBusy(c){
 const i=c.ix,j=c.iz,id=i+':'+j,lock=crossingLocks.get(id),x=road(i),z=road(j),d=Math.max(abs(c.x-x),abs(c.z-z));
 if(lock!==c&&claimsBox768(lock,i,j))return true;
 const ride=G.rideJob&&tripCar();if(ride&&ride!==c&&abs(ride.x-x)<12&&abs(ride.z-z)<12)return true;
 for(const b of near136){
  if(abs(b.x-x)>12.8||abs(b.z-z)>12.8)continue;
  if(b.speed>.35&&abs(cos(b.a-c.a))<.78)return true
 }
 const m=approach766.get(c);
 if(m&&m.l.I===i&&m.l.J===j&&d<29&&!room768(c,center766(m.to,12.9+half767(c),m.wide)))return true;
 if(c.hp>0&&d<13.5+half767(c)+Math.max(0,c.s)*.41){
  claims768.set(c,{i,j,until:worldTime+.66});crossingLocks.set(id,c)
 }
 return false
}
function keepClear768(c,g,e){
 const q=roadSample(g,Math.min(g.length,e.end+3.2+half767(c)));
 return !room768(c,q)
}
function walkSafe768(c,q){
 const check=a=>a!==c&&!a.lot&&!a.ride&&!a.gone&&!a.dead&&(a.deck88||0)===(c.deck88||0)&&dist(a,q)<7&&inCarBounds({type:c.type,...q},a.x,a.z,.74);
 if(check(p))return false;
 if(!c.deck88){
  for(const a of indexed139?crowd139.around(q.x,q.z,8):walkers)if(check(a))return false;
  if(hitsCoach136(c,q.x,q.z,q.a))return false
 }
 return true
}
// Re-use parking's swept manoeuvres to get out of an abnormal stop. No
// warping, driving through other bodies or replacing a visible vehicle.
function escape768(c,m){
 if(!c.ai||c===car()||c.stand||c.removed||c.hp<1||c.plan?.length||c.booking||c.pilot||c.serviceRide||m.retry>worldTime||held768(c)||callerBusy(c))return;
 const blocked=worldTime-m.since;
 if(blocked<(m.bus>worldTime?3.2:5.8)||lightRide(c)||carCuts143.has(c))return;
 m.retry=worldTime+2.7+mod(c.id,9)*.14;
 const deck=!!c.deck88,l=deck?directed88(c):inbound766(c);if(!l)return;
 const t=alongLeg(l,c),left=(l.span88||SPAN)-t;
 if(!deck&&(!c.turnTo&&left<18||circle89(l.i,l.j)&&t<16||t< -15||t>SPAN+5))return;
 const multi=deck?nearEnd88(l,t)>166:avenue388(l),outer=multi&&right766(l,c,t),list=nearby767(c,l,49);
 if(flow767.get(c)?.change&&blocked<8.3)return;
 const u=Math.min(t+14,(l.span88||SPAN)-12);
 const options=[];
 if(multi&&t>10&&clear767(c,l,t,!outer,8,list,null))options.push(center766(l,u,!outer));
 options.push(center766(l,Math.max(u,10),outer));
 if(deck&&!multi&&t>30&&left>40)options.push(path767(l,u,width88(nearEnd88(l,u))-side767(c)-.41));
 for(const target of options){
  if(blockedAt(c,target.x,target.z,target.a,list,true,l.deck88||0))continue;
  const steps=maneuverPlan(c,target),end=steps.at(-1);
  if(!end||dist(end,target)>2.65||abs(ad(end.a,target.a))>.84)continue;
  if(steps.some(q=>{
   if(!walkSafe768(c,q))return true;
   const s=alongLeg(l,q);if(deck||s<10)return false;
   const r=offset766(l,q,s);return r<side767(c)+.12||r>7.7-side767(c)||cycleZone152(q)
  }))continue;
  m.plan=steps;m.leg=l;m.exit=!!c.turnTo;m.since=worldTime;
  const shift=acrossLeg(l,end)-acrossLeg(l,c);if(abs(shift)>.54)setTurn(c,Math.sign(shift));
  flow767.delete(c);passing534.delete(c);around597.delete(c);approach766.delete(c);return
 }
}
function track768(c,hold){
 const m=wait768(c,hold);
 if(!hold&&worldTime-m.since>3.1&&!m.plan)escape768(c,m)
}
function step768(c,dt){
 const m=motion768.get(c);if(!m?.plan)return false;
 const next=m.plan[0];
 if(!next||!walkSafe768(c,next)||blockedAt(c,next.x,next.z,next.a,null,true,c.deck88||0)||c.hp<=0||c.stopFor>worldTime||!c.ai){
  c.braking=true;c.s=0;m.plan=null;m.since=worldTime;return true
 }
 const r=dist(c,next),speed=next.reverse?-1.42:3.14,amount=cl(abs(speed)*dt/Math.max(.001,r),0,1);
 c.s=speed;c.braking=next.reverse;c.steer=cl(ad(c.a,next.a)*Math.sign(speed),-.58,.58);
 const hit=moveVehicle(c,(next.x-c.x)*amount,(next.z-c.z)*amount,ad(c.a,next.a)*amount);
 if(hit){c.s=0;m.plan=null;m.since=worldTime;return true}
 c.km+=amount*r*.001;
 if(amount>=1)m.plan.shift();
 if(!m.plan.length){
  if(m.exit){circleRuns89.delete(c);c.turnTo=null}
  m.plan=null;c.stall=0;m.since=worldTime;m.x=c.x;m.z=c.z;setTurn(c,0)
 }
 return true
}
