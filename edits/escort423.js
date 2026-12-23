function active423(){
 return G.responses416.size||returning384.size||runs201.size||tripsToStation.size||detainees.size||streetStops.length
}
// Ambient drivers have no separate pedestrian until they step through the
// door. Named residents already use embark384; never create a second copy.
function escort423(s,dt){
 const {driver:d,car:c,officer:o,unit:u,e}=s;
 if(s.exited<1.19){
  s.exited+=dt;const t=cl(s.exited/1.19,0,1),k=easeBody(portion(t,.19,.83));
  c.door=swing71(t);c.vacant=s.exited>.13;
  const start=localPoint(c,c.doorSide*.48,.36);
  d.x=mix(start.x,s.step423.x,k);d.z=mix(start.z,s.step423.z,k);d.step423=-.34*(1-k);
  d.a=c.a+c.doorSide*k*1.36;d.motion=sin(k*PI)*.48;d.ph+=dt*6;
  o.a=angle(o,d);o.react='';return false
 }
 if(!s.board423){
  const gate=freeFoot(localPoint(u,CAR[u.type].w*.5+.54,-.51));
  const waiting=dist(d,gate)>.54,post=freeFoot(sideSpot(u,-1,.52));
  e.status='Under arrest · walk to patrol car';
  if(waiting)walkToward(d,gate,dt,1.83,.4);else{d.motion=0;d.a=angle(d,u)}
  if(dist(o,post)>.55){walkToward(o,post,dt,2.05,.39);return false}
  o.motion=0;o.a=angle(o,d);
  if(waiting||dist(o,d)>3.49||dist(d,u)>2.27||dist(o,u)>2.27)return false;
  s.board423={driver:coords(d),officer:coords(o),time:0}
 }
 const start=s.board423;start.time+=dt;
 const t=cl(start.time/1.94,0,1);e.status='Boarding for Central Station';
 const step=(a,q,side,k)=>{
  const end=localPoint(u,side*.48,side===1?-.51:.38);
  a.x=mix(q.x,end.x,k);a.z=mix(q.z,end.z,k);a.step423=-.36*k;
  a.a+=ad(a.a,u.a)*Math.min(1,dt*6);a.motion=sin(k*PI)*.42;a.ph+=dt*5
 };
 step(d,start.driver,1,easeBody(portion(t,.12,.42)));
 step(o,start.officer,-1,easeBody(portion(t,.63,.93)));
 u.doorSide=t<.5?1:-1;u.door=swing71(mod(t*2,1));
 return t===1
}