// F follows through. Three places where one press was not enough:
//  · on the kerb side of your own car the character took five to eight
//    seconds to find a way round to the driver's door, so a second and third
//    press went into nothing. It now walks straight round the nearer end.
//  · pressed while the car was still rolling it said "stop first" and forgot.
//    It now brakes to a stop and gets out.
//  · pressed a couple of steps too far away it did nothing. It now walks to
//    the car and gets in.
// Touching the throttle or walking off cancels the intention.
let intent499=null;
function way499(c,side,dest){
 const o=localPoint(c,0,0),rx=localPoint(c,1,0),rz=localPoint(c,0,1),ux={x:rx.x-o.x,z:rx.z-o.z},uz={x:rz.x-o.x,z:rz.z-o.z};
 const loc=q=>({x:(q.x-o.x)*ux.x+(q.z-o.z)*ux.z,z:(q.x-o.x)*uz.x+(q.z-o.z)*uz.z}),me=loc(p),door=loc(dest),w=CAR[c.type].w,l=CAR[c.type].l;
 if(Math.sign(me.x)===side||abs(me.x)<w*.5-.05&&abs(me.z)>l*.5)return null;
 let best=null;
 for(const end of [-1,1]){
  const z=end*(l*.5+.85),a=localPoint(c,-side*(w*.5+.8),z),b=localPoint(c,side*(w*.5+.8),z);
  if(!canStand(a,.3)||!canStand(b,.3))continue;
  const cost=abs(me.z-z)+w+1.6+abs(z-door.z);
  if(!best||cost<best.cost)best={cost,points:abs(me.z)>l*.5+.5&&Math.sign(me.z)===end?[b]:[a,b]}
 }
 return best?.points||null
}
function follow499(dt=.016){
 const v=intent499;if(!v)return;
 if(v.city!==G||worldTime>v.until||ui.length||exchange||G.heat&&v.kind==='enter'){intent499=null;return}
 if(v.kind==='exit'){
  const c=car();if(c!==v.c||!atWheel()||key.w||key.arrowup){intent499=null;return}
  const d=Math.min(abs(c.s),3.6*dt);c.s-=Math.sign(c.s)*d;c.braking=true;
  if(abs(c.s)<=2.3){intent499=null;leaveCar(true)}
  return
 }
 const c=v.c;
 if(p.ride||p.lot||c.removed||abs(c.s)>.6||!walkTarget&&dist(p,c)>4.3){intent499=null;return}
 if(dist(p,c)<=4.2){intent499=null;walkTarget=null;enterCar(c)}
}
function reach499(){
 // Nothing within arm's reach: is there a parked vehicle a few steps away?
 let best=null,d=8.5;
 for(const c of G.cars){if(c.removed||c.ai||c.booking||c.response||c.pilot||abs(c.s)>.4||c.id===G.rideJob?.carId)continue;const v=dist(c,p);if(v<d){d=v;best=c}}
 if(!best||p.lot||G.rideJob)return false;
 const side=doorSide(best)||-1,at=sideSpot(best,side);
 if(!walkTo314(at)||!walkTarget)return false;
 intent499={kind:'enter',c:best,until:worldTime+6,city:G};toast('Walking to the '+CAR[best.type].n);return true
}
