// An escort uses the same collision and navigation rules as every walker.
// The nearer person passes the doorway first. Only change maps at the door.
function toCruiser525(t,a,dt){
 const o=t.staff384,c=t.c,pace=1.64,inside=a.lot,sep=dist(a,o);
 const step=(b,q,v,stop)=>{
  const from=coords(b);b.motion=0;
  if(v>0&&dist(b,q)>stop)walkToward(b,q,dt,v,stop);
  if(b===p){const moved=dist(from,b);runAnim=moved>.0001?b.motion:0;phase458(moved)}
 };
 if(inside){
  const lead=t.front525?o:a,second=lead===a?o:a;
  step(lead,door,sep>2.2?0:pace,.23);
  step(second,door,sep<.82?0:pace+.16,1.02);
  if(dist(lead,door)>.28||dist(second,door)>1.28)return true;
  const out=freeFoot(L[inside].entry),yaw=angle(out,c);
  let first;
  for(const side of [0,.54,-.54,1.14,-1.14,1.6,-1.6]){
   const pt={x:out.x+sin(yaw+side)*.91,z:out.z-cos(yaw+side)*.91};
   if(canStand(pt,.32)&&footSegment(out,pt,'',.31)){first=pt;break}
  }
  if(!first)return true;
  for(const b of [lead,second])Object.assign(b,b===lead?first:out,{a:yaw,lot:'',path:null,endPath:null,motion:0});
  guests=[];residentSteps.clear();camMode=0;camYaw=yaw;camPitch=.26;camZoom=1;camHold=0;
  syncPerspective();hudTimer=0;Sound.play('enter221');return true
 }
 const passenger=freeFoot(sideSpot(c,1)),driver=freeFoot(sideSpot(c,-1));
 // Stay within walking distance. The two paths split at the vehicle.
 const near=dist(a,c)<5.3||dist(o,c)<5.3,wait=sep>2.36&&!near;
 const ahead=dist(a,c)<dist(o,c),close=sep<.81&&!near;
 // Different routes around a planter can put both walkers equally far
 // from the car. Regroup at the leader, rather than taking turns stalling.
 step(a,wait&&!ahead?o:passenger,wait&&ahead||close&&!ahead?0:pace,.49);
 step(o,wait&&ahead?a:driver,wait&&!ahead||close&&ahead?0:pace,.49);
 if(dist(a,passenger)>.69||dist(o,driver)>.69)return true;
 t.load525=(t.load525||0)+dt;runAnim=o.motion=0;
 a.a=angle(a,c);o.a=angle(o,c);c.doorSide=1;c.door=cl(t.load525/.58,0,1);
 if(t.load525<.72)return true;
 a.ride=c.id;Object.assign(a,coords(c));c.vacant=false;t.staff384=null;t.approach384=false;t.driver=a.f;t.boarding=.84;
 return false
}
