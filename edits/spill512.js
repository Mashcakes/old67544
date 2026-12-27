// Only for a small ride against a much heavier vehicle. The velocities in
// the regular contact solver are along two fixed wheel axes. Once a bike
// falls, the frame skids freely in the plane instead of becoming a wall.
const sliding512=new Map(),winded512=new WeakMap();
const rising512=a=>(winded512.get(a.f)?.until||0)>worldTime&&!a.ward&&!a.ride&&!a.lot;
function fall512(a,b,seconds){
 winded512.set(a.f,{...coords(b),start:worldTime,until:worldTime+seconds})
}
// Keep the physics position clear of the wheels. Interpolate the visible
// spill from the saddle to the landing rather than popping into a pose.
function fallPose512(f){
 const r=winded512.get(f)||winded512.get(faceActors.get(f)?.f);
 if(!r)return null;
 const elapsed=worldTime-r.start;
 if(elapsed<0||elapsed>Math.max(.8,r.until-r.start))return null;
 const t=cl(elapsed/.39,0,1),up=cl((r.until-worldTime)/.48,0,1);
 return {from:r,progress:t*(2-t),angle:1.54*t*t*(3-2*t)*up*up*(3-2*up),height:.19*sin(t*PI)}
}
function slide512(dt){
 for(const [b,v] of sliding512){
  if(!b.laid512||b.removed||b.stored||b===car()){sliding512.delete(b);continue}
  const speed=Math.hypot(v.x,v.z),t=Math.min(dt,speed/v.drag),scale=1-v.drag*t/speed;
  const n=Math.max(1,Math.ceil(speed*t/.22)),k=t*(1+scale)/2/n,cell=indexed139&&cell139(b);
  for(let j=0;j<n;j++){
   const x=b.x+v.x*k,z=b.z+v.z*k,a=b.a+v.spin*k;
   const h=blockedAt(b,x,z,a);
   if(h&&h.other!==v.source||wheels126({x,z})>.08){sliding512.delete(b);break}
   b.x=x;b.z=z;b.a=a
  }
  if(indexed139)cars139.moved(b,cell);
  if(scale<.04)sliding512.delete(b);
  else{v.x*=scale;v.z*=scale;v.spin*=scale}
 }
}
function ground512(b,h,side,v){
 // Prefer the side nearest the contact, beyond the moving wheel track.
 // Stay local even if a wall or a second vehicle closes that side off.
 const forward=(b.x-h.x)*sin(h.a)-(b.z-h.z)*cos(h.a),w=CAR[h.type].w*.5;
 for(const sign of [side,-side])for(const offset of [1.32,.8,1.76])for(const f of [1.15,.48,-.45]){
  const pt=localPoint(h,sign*(w+offset),forward+f*Math.sign(h.s||1)*cl(v*.1,.35,1.5));
  if(dist(pt,b)<4.1&&clearLine(pt,b,.24)&&canStand(pt,.34)&&!under126(pt))return pt
 }
 return freeFoot(b)
}
function unseat512(b,h,v,liable,side,secured){
 const me=car()===b,pt=ground512(b,h,side,v),motorist=h===car()&&!G.rideJob;
 if(me){
  if(roadTrip())stopRoadTrip();if(motorRun)endTrial(false);
  intent499=walkTarget=null;runAnim=jump=jumpV=0;clearDriving();resetKeys();
  Object.assign(p,pt,{ride:0,a:b.a,armed:false,seated:false,lastCollision:worldTime+1.8});
  fall512(p,b,cl(v*.14,1.02,2.8));camMode=0;camHold=1.5;camPitch=.24;
  if(liable===h)driverInjury(h,p,Math.round(v*2),v>6,false,v);
  toast((secured?'Helmet on · ':'')+'Knocked off · '+(b.hp?'Check for injuries':'Frame damaged'),'var(--red)');return
 }
 const k=personKey(b),f=driverOf(b);
 // Rebind the same civic identity. No copy of the rider remains on board.
 let a=b.pilot&&actorFor(b.pilot);
 if(!a||a===b){
  a={pilot:k,witnessKey:'owner'+b.id,f,hp:recordOf(k)?.well??100,s:1.24,ph:0,dir:side,horizontal:true,memory:'I fell in traffic.'};
  walkers.push(a)
 }
 Object.assign(a,pt,{lot:'',ride:0,gone:false,atRest:false,seated:false,a:b.a,motion:0,base:pt.z,lo:pt.x-25,hi:pt.x+25,lastCollision:worldTime+2.3});
 b.pilot='';b.driver=null;markArrival(a);const r=bindCitizen(a);
 const damage=cl(Math.round(Math.max(0,v-1.5)**1.48*1.12*(secured?.82:1)),3,93);
 a.hp=Math.max(1,a.hp-damage);const serious=damage>=15||a.hp<50;
 a.down=true;a.flavor='Injured in traffic';a.groundUntil=worldTime+(serious?90:2);
 a.recover=now()+(serious?cl(damage*.14,.5,12):.022);r.spill512=a.recover;
 fall512(a,b,serious?Infinity:2.09);injuryIntake(a,damage,serious);
 if(motorist&&liable===h){injuryReport(a,h,damage,serious,false,v);stress(serious?15:4)}
 else if(liable===h)driverInjury(h,a,damage,serious,false,v);
 if(motorist){
  recordCase('Collision',f.name,serious?'Rider injured':'Rider fell');
  toast(f.name+(serious?' is injured · check the scene':' fell · check for injuries'),serious?'var(--red)':'var(--gold)')
 }
}
function spill512(c,b,hit,speed,liable){
 const first=lightRide(c),cycle=first?c:b,h=first?b:c;
 // An upright rider keeps balance during a nudge. Do not dismount across
 // deck planes, or extract anyone from a guided pickup or a lesson.
 if(cycle.deck88||cycle.serviceRide||cycle.response||cycle.booking||cycle.laid512||lessonFor(cycle)||motorCycle(h))return false;
 const dx=(first?1:-1)*hit.nx,dz=(first?1:-1)*hit.nz;
 const ux=sin(h.a),uz=-cos(h.a),bx=sin(cycle.a)*cycle.s,bz=-cos(cycle.a)*cycle.s;
 const slip=abs((ux*h.s-bx)*dz-(uz*h.s-bz)*dx);
 const relative=Math.hypot(speed,.29*slip);
 const me=car()===cycle,occupied=me||occupiedCar(cycle)||!!cycle.pilot;
 if(relative<(occupied?2.7:1.1))return false;
 const mass=[14,17,4,19,25][cycle.type-22]+(occupied?77:0),heavy=mass385(h);
 const dv=1.07*speed*heavy/(mass+heavy),strike=Math.max(dv,relative);
 const side=(cycle.x-h.x)*cos(h.a)+(cycle.z-h.z)*sin(h.a)<0?-1:1;
 const helmet=me?beltOn(cycle):true;
 // impact() owns player health and the insurance loss. Don't charge
 // the same injury a second time as a pedestrian or cabin collision.
 impact(cycle,occupied?Math.max(3.8,strike):strike,hit,!first);
 if(me&&liable===cycle&&speed>=5.1&&!G.rideJob&&h.type!==8)settleImpact(cycle,h,'Collision damage',35+speed*2.7,1);
 const before=cycle.hp;
 cycle.hp=Math.min(before,cl(125-7.8*strike,0,100));
 if(cycle.own&&cycle.hp<before)vehicleLoss358(cycle,before-cycle.hp,'Collision');
 if(strike>7)impact(h,Math.min(6,2.2+strike*.14),hit,first);
 if(occupied)unseat512(cycle,h,strike,liable,side,helmet);
 // Apply only the equal-and-opposite longitudinal impulse to the motor
 // vehicle. A parked car stays parked; a driver keeps steering and braking.
 if(h.s)h.s=Math.sign(h.s)*Math.max(0,abs(h.s)-Math.max(0,dv*mass/heavy*(ux*dx+uz*dz)*Math.sign(h.s)));
 Object.assign(cycle,{s:0,ai:false,stand:false,vacant:true,braking:false,kicking:false,plan:null,turnTo:null,returnNav:null,tip512:worldTime,laid512:side});
 const vx=bx+dv*dx,vz=bz+dv*dz,mag=Math.hypot(vx,vz),k=mag>.01?Math.min(1,8.5/mag)*.71:0;
 if(k)sliding512.set(cycle,{x:vx*k,z:vz*k,spin:side*cl(mag*.2,.3,3),drag:G.weather==='Rain'?4.5:6.3,source:h});
 saveTimer=38;hudTimer=0;return true
}
