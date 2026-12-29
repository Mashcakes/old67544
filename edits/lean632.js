// 632 · Two wheels stay up by leaning. The angle comes from speed and how
// fast the heading changes, the same sum as on a real bike: tan(lean) is
// speed times turn rate over gravity. Slow riders wobble; parked bikes rest
// on the stand. The rider's body goes with the machine.
const leans632=new WeakMap(),most632={20:.72,21:.56,22:.44,23:.5,24:.17,25:.26,26:.42};
function lean632(c){
 if(c.showroom||c.laid512)return 0;
 const v=leans632.get(c)||{a:c.a,at:worldTime,roll:0},dt=worldTime-v.at,on=c===car()||occupiedCar(c)||!!c.pilot;
 if(dt<0||dt>.7){v.a=c.a;v.at=worldTime;if(dt<0)v.roll=0}
 else if(dt>0){
  const rate=ad(v.a,c.a)/dt,max=most632[c.type]||.4;v.a=c.a;v.at=worldTime;
  const turn=cl(Math.atan(cl(c.s*rate,-22,22)/9.81),-max,max);
  const slow=on?1-cl(abs(c.s)/2.6,0,1):0,sway=abs(c.s)>.12?.035*slow*sin(worldTime*4.7+c.id):.05*slow;
  const goal=on?turn+sway:c.type===24||c.type===25?0:-.13;
  v.roll+=(goal-v.roll)*(1-Math.exp(-dt*(on?6.5:4)))
 }
 leans632.set(c,v);return v.roll
}
// Riding into something that does not move: the rider comes off as well.
function solo632(c,hit,speed){
 if(c!==car()||!isOpenRide(c)||c.deck88||c.laid512||lessonFor(c)||G.rideJob||speed<(motorCycle(c)?6.2:4.6))return false;
 const helmet=beltOn(c),side=(c.steer||0)<0?-1:1,back=Math.min(5,speed*.24);
 if(hit.yard372&&speed>7.4&&motorCycle(c))break372(hit.yard372,c);
 impact(c,Math.max(3.8,speed),hit);if(car()!==c)return true;
 if(roadTrip())stopRoadTrip();if(motorRun)endTrial(false);cruiseOff();
 intent499=walkTarget=null;runAnim=jump=jumpV=0;clearDriving();resetKeys();
 const pt=freeFoot(localPoint(c,side*1.35,-.5));
 Object.assign(p,pt,{ride:0,a:c.a,armed:false,seated:false,lastCollision:worldTime+1.8});
 fall512(p,c,cl(speed*.14,1.02,2.8));camMode=0;camHold=1.5;camPitch=.24;
 Object.assign(c,{s:0,ai:false,stand:false,vacant:true,braking:false,kicking:false,plan:null,turnTo:null,returnNav:null,tip512:worldTime,laid512:side});
 sliding512.set(c,{x:hit.nx*back,z:hit.nz*back,spin:side*cl(speed*.12,.3,2),drag:G.weather==='Rain'?4.5:6.3,source:null});
 toast((helmet?'Helmet on · ':'')+'Thrown off · '+(c.hp?'Check for injuries':'Frame damaged'),'var(--red)');
 saveTimer=38;hudTimer=0;return true
}
