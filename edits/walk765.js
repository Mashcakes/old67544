// Pedestrians and vehicles enter the upper level through the same mouths.
// A ground-level sidewalk crossing under a viaduct is NOT on that road.
function gate765(x,z){
 if(abs(x-road(0))>7&&abs(abs(z-road(0))-7*SPAN)>7)return 0;
 const legs=junctions88.get(64*street(x)+street(z));if(!legs)return 0;
 for(const e of legs){
  const d=at88(e,x,z);if(d<10.2||d>14.9)continue;
  const side=abs((z-e.z)*e.dx-(x-e.x)*e.dz);
  if(side<width88(d)+.42)return e.deck88
 }
 return 0
}
function clear765(id,q,r=.31){
 const e=belt88[id];if(!e)return false;
 const t=at88(e,q.x,q.z),d=nearEnd88(e,t),side=abs(acrossLeg(e,q)-bend88(e,t));
 if(d>11.69&&(side<.195+r||side>width88(d)-.201-r))return false;
 const blocked=c=>!c.removed&&abs(c.x-q.x)<7&&abs(c.z-q.z)<7&&(c.deck88===id||!c.deck88&&d<19)&&inCarBounds(c,q.x,q.z,r);
 for(const c of indexed139?cars139.around(q.x,q.z,8):G.cars)if(blocked(c))return false;
 if(!indexed139)for(const c of police)if(blocked(c))return false;
 return d>18||!onCoach136(q.x,q.z,r)
}
function try765(a,x,z,r){
 const id=a.deck88||gate765(x,z),e=belt88[id],q={x,z};
 if(e){
  const d=nearEnd88(e,at88(e,x,z));
  if(d>10.24){
   // No snapping up the side of a retaining wall or across the median.
   if(!a.deck88&&d>=11.69)return false;
   if(!clear765(id,q,r))return false;
   a.deck88=id;a.x=x;a.z=z;return true
  }
 }
 if(!canStand(q,r))return false;
 delete a.deck88;a.x=x;a.z=z;return true
}
function step765(dx,dz,r){
 const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.16));
 for(let j=0;j<n;j++){
  const x=p.x+dx/n,z=p.z+dz/n;
  if(try765(p,x,z,r))continue;
  if(dx)try765(p,x,p.z,r);if(dz)try765(p,p.x,z,r)
 }
}
function path765(a,b){
 const q={...coords(a),deck88:a.deck88},n=Math.max(1,Math.ceil(dist(a,b)/.18));
 for(let i=1;i<=n;i++)if(!try765(q,mix(a.x,b.x,i/n),mix(a.z,b.z,i/n),.31))return null;
 return [b]
}
// Ray against the actual grade for touch / click-to-walk, not the city
// plane eight metres underneath. The loop runs only on pointer release.
function ray765(c,dx,dy,fy,t){
 const vx=c.F[0]+dx*c.R[0]+dy*c.U[0],vz=c.F[2]+dx*c.R[2]+dy*c.U[2];
 let id=p.deck88||0;
 for(let u=0;u<t&&u<105;u+=.18){
  const x=c.eye[0]+vx*u,z=c.eye[2]+vz*u;
  id=id||gate765(x,z);if(!id)continue;
  const e=belt88[id],at=at88(e,x,z),d=nearEnd88(e,at);
  if(d<=10.24||abs(acrossLeg(e,{x,z})-bend88(e,at))>width88(d))continue;
  const height=c.eye[1]+fy*u-rise88(d);
  if(height<=0){const touch=u-height/fy;return {x:c.eye[0]+vx*touch,z:c.eye[2]+vz*touch,deck88:id}}
 }
}
function shoulder765(){
 const e=directed88(p),t=at88(e,p.x,p.z);
 const c=nearestCar(),list=[];
 if(c)list.push(['f',(c.own||c.loan?'Enter ':occupiedCar(c)?'Carjack ':'Take ')+CAR[c.type].n,()=>enterCar(c)]);
 const nearest=t<e.span88/2?edges88[(e.deck88-1)*2+(e.sign>0?1:0)].end:e.end;
 list.push(['e','SR '+e.sr+' · '+usDistance44(Math.round(nearEnd88(e,t)))+' to '+nearest,()=>show('belt88')]);
 return list
}