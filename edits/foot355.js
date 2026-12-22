// Keep the passing choice stable until the other pedestrian is behind us.
// Nearby commuters already have a per-tick crowd index; never scan the city.
function pass355(a,v,goal,dt,speed){
 if(!indexed139||p.lot||dist(a,goal)<.72)return false;
 const heading=angle(a,goal),sx=sin(heading),cz=cos(heading);
 let other,near=1.34,off=0;
 for(const b of crowd139.around(a.x,a.z,1.7)){
  if(b===a||b.ride||b.lot||b.gone||b.down||b.atRest||b.dead||!Number.isInteger(b.wid))continue;
  const x=b.x-a.x,z=b.z-a.z,front=x*sx-z*cz,side=x*cz+z*sx;
  if(front<.015||front>=near||abs(side)>.59)continue;
  other=b;near=front;off=side
 }
 if(!other){v.yield355=null;return false}
 const y=v.yield355?.peer===other.wid?v.yield355:(v.yield355={peer:other.wid,side:off>.18?-1:1,elapsed:0});
 y.elapsed+=dt;if(y.elapsed>1.8)return false;
 const f=cl((near-.54)*.87,0,.84),h=dt*speed;
 for(const dir of [y.side,-y.side]){
  const side=dir*Math.sqrt(1-f*f),dx=f*sx+side*cz,dz=-f*cz+side*sx;
  const q={x:a.x+dx*h,z:a.z+dz*h},ahead={x:a.x+dx*.57,z:a.z+dz*.57};
  if(!canStand(ahead,.324)||!canStand(q,.304)||dist(q,other)<Math.min(.57,dist(a,other)))continue;
  const r=roadFrame({...ahead,a:heading});if(abs(r.offset)<7.77&&abs(roadFrame(a).offset)>7.78)continue;
  const start=coords(a);moveActor(a,dx*h,dz*h,.303);
  const moved=dist(a,start);if(moved<.001)continue;
  a.a+=ad(a.a,heading+dir*.5)*Math.min(1,9*dt);a.ph+=moved*4.1;a.motion=.5;
  a.path=null;paths147.delete(a);y.side=dir;return true
 }
 a.motion=0;return true
}