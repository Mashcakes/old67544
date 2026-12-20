// Velocity lives only for contiguous walking frames. Never carry momentum
// between a door, a vehicle, an animation, a teleport or a loaded world.
let stride113=null;
function pace113(yaw,amount,dt,guided){
 if(dt<=0)return;
 const air=jump>0||jumpV>0,wet=G.weather==='Rain'&&!p.lot;
 const wanted=amount/dt,dx=sin(yaw)*wanted,dz=-cos(yaw)*wanted;
 if(guided||inSurf()||p.ride||p.q.length||swimming()||quiet52){stride113=null;if(amount)moveActor(p,dx*dt,dz*dt);return}
 const v=stride113?.a===p&&p.lot===stride113.lot&&abs(worldTime-stride113.at-dt)<.012&&dist(p,stride113)<.14?stride113:{vx:0,vz:0};
 const delta=Math.hypot(dx-v.vx,dz-v.vz),stopping=!amount;
 const friction=air?2.9:wet?19.5:28.6,turn=Math.min(1,dt*friction*(stopping&&!air?1.43:1)/Math.max(.0001,delta));
 let vx=mix(v.vx,dx,turn),vz=mix(v.vz,dz,turn);if(!amount&&abs(vx)+abs(vz)<.01){stride113=null;return}
 const x=p.x,z=p.z;moveActor(p,vx*dt,vz*dt);
 stride113={a:p,x:p.x,z:p.z,lot:p.lot,at:worldTime,vx:(p.x-x)/dt,vz:(p.z-z)/dt}
}
function grip113(c,speed){
 const rain=G.weather==='Rain',wet=rain?1-.19-.095*cl(speed/24,0,1):1;
 const condition=cl((c.service??100)/38,0,1),ground=seaward(c)>sandLine&&!onPier(c)?.67:1;
 return wet*(.83+condition*.17)*ground
}
function doorSpace113(a,v,dt){
 if(!v.leave&&(!v.inside||v.enter)||v.cross)return false;
 const lot=v.leave?'':v.to,point=v.leave?L[a.lot]?.entry:door;if(!point||p.lot!==lot)return false;
 if(!people().some(b=>b!==a&&b.lot===lot&&!unavailable(b)&&!b.ride&&dist(b,point)<.72))return false;
 v.doorWait113=(v.doorWait113||0)+dt;if(v.doorWait113>1.69)return false;
 a.motion=0;return true
}
function yield113(a,v,dest,dt,speed){
 const bore=angle(a,dest),sx=sin(bore),cz=cos(bore),goal=dist(a,dest);
 let nearest=1.83,other=null,side=0;
 for(const b of people()){
  if(a===b||a.lot!==b.lot||b.ride||b.down||b.ward||b.dead||abs(b.x-a.x)>2||abs(b.z-a.z)>2)continue;
  const dx=b.x-a.x,dz=b.z-a.z,front=dx*sx-dz*cz,cross=dx*cz+dz*sx;
  if(front<.07||front>Math.min(nearest,goal+.36)||abs(cross)>.718)continue;
  other=b;nearest=front;side=cross
 }
 if(!other){v.wait113=0;return false}
 const now=(v.wait113||0)+dt;v.wait113=now;
 if(now>1.86||goal<.36)return false;
 if(v.peer113!==other.id||!v.side113){v.peer113=other.id;v.side113=side<.2?1:-1}
 const forward=cl((nearest-.6)*.66,0,.81),step=dt*speed;
 for(const dir of [v.side113,-v.side113]){
  const lateral=Math.sqrt(1-forward*forward)*dir,dx=forward*sx+lateral*cz,dz=-forward*cz+lateral*sx;
  const p1={x:a.x+dx*step,z:a.z+dz*step},p2={x:a.x+dx*.43,z:a.z+dz*.43};
  if(!canStand(p2,.32,a.lot)||dist(p1,other)<.596&&dist(p1,other)<dist(a,other))continue;
  const last=coords(a);moveActor(a,dx*step,dz*step,.303);if(dist(last,a)<.005)continue;
  a.a+=ad(a.a,bore+dir*.32)*Math.min(1,dt*8);a.ph=(a.ph||0)+dt*5.4;a.motion=.44;v.side113=dir;
  a.path=null;return true
 }
 a.motion=0;return true
}