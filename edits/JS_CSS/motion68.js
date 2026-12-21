// Do not change the box score or consume any of its random stream. Entries
// are receiver numbers; first touch belongs to the previous rebounder.
const patterns68={court:[[1,2,1],[1,3,2],[1,4,3],[1,2,4]],icePark:[[4,3,1,2,1],[4,3,2,4,3],[4,3,2,1,2]],pitch:[[5,4,3,2,3,4,1,2],[5,4,1,3,4,3,2,1],[5,4,2,1,2,4,3,2]]};
function passes68(id,v,prev,drop){
 const runs=patterns68[id],via=runs[mod(Math.floor(v.i/2)+v.style,runs.length)];
 return [!prev||prev.lost?0:drop,...via,0]
}
function spacePlayers68(teams,width,depth,id){
 // Signed left/right shoves used to reverse in a single frame when two
 // runners crossed. A continuous 2D force lets them arc around each other.
 const list=teams[0].concat(teams[1]);
 for(let i=0;i<list.length;i++)for(let j=0;j<i;j++){
  const a=list[i],b=list[j],x=a.fx-b.fx,z=a.fz-b.fz,r=x*x+z*z;
  if(r>=2.56)continue;
  const soft=1-r/2.56,weight=.53*soft*soft/Math.sqrt(.26+r),bias=((i+j)%2?1:-1)*.245*soft**4;
  const dx=weight*x-bias*z,dz=weight*z+bias*(1+x*.34);
  a.fx+=dx;b.fx-=dx;a.fz+=dz;b.fz-=dz
 }
 for(const a of list){a.x=L[id].x+(a.fx=cl(a.fx,.54-width,width-.54));a.z=L[id].z+(a.fz=cl(a.fz,.55-depth,depth-.55))}
}
// Only the visual rig is stateful: feet turn with momentum and hands arrive
// before the ball. Each new cast/seek starts at the exact sampled position.
const stride68=new WeakMap();let sportRig68=null;
function athlete68(f,s,a,ball,side,i,me){
 const id=s.f.id,ice=id==='icePark',court=id==='court',soccer=id==='pitch',base=id==='diamonds',grid=!ice&&!court&&!soccer&&!base;
 const yaw=a.yaw??angle(a,ball),now=s.elapsed,prev=stride68.get(f),dt=now-(prev?.time??now);
 const moving=dt>0&&dt<.59,reset=!prev||dt<0||dt>=.59;
 const r=reset?{yaw,walk:i*2.16+side*1.17,gait:a.gait,reach:0}:prev;
 const dx=a.x-r.x,dz=a.z-r.z,travel=moving?Math.sqrt(dx*dx+dz*dz):0,pace=moving?Math.min(8,travel/dt):0;
 const k=moving?1-Math.exp(-dt*11):reset?1:0;
 let direction=yaw;
 if(!base&&!grid){const look=angle(a,ball),near=dist(a,ball);if(near>1.12)direction+=ad(direction,look)*cl(1.38-pace*.24,.23,.84)}
 if(tempo68(pace,base,grid))direction+=ad(direction,Math.atan2(dx,-dz))*cl((pace-.59)*.47,0,.94);
 const turn=ad(r.yaw,direction);r.yaw+=reset?turn:cl(turn*k,-dt*7.3,dt*7.3);
 if(moving)r.walk+=dt*(ice?2.15:3.68)+Math.min(travel,dt*5.74)*(ice?1.05:1.71);
 const gait=moving?cl(pace*(ice?.18:.328),0,ice?.67:1):a.gait;
 r.gait=mix(r.gait,gait,k);r.time=now;r.x=a.x;r.z=a.z;
 r.reach=mix(r.reach,Math.max(a.pose==='reach'||a.pose==='giving'?1:0,a.catch68||0),k);
 r.tilt=(a.lean68||0)+cl(turn,-.84,.84)*r.gait*(ice?.19:.062);
 r.bend=(ice?.11:.053)*r.gait+(grid&&s.beat<.2?.13*(1-r.gait):0)+r.reach*(base?.18:.082);
 r.catch=a.catch68||0;r.pass=a.release68||0;r.shoot=a.raise68||0;r.dribble=court?(a.control68||0)*cl(1.35-ball.y,0,1):0;
 r.block=(court||soccer)&&s.play.side!==side&&dist(a,ball)<2.75?.67:0;r.kick=soccer?r.pass:0;r.ice=ice;r.court=court;
 stride68.set(f,r);sportRig68=r;
 if(a.lift68>.054){tr();disc(a.x,.094,a.z,.36,.29,'#474b55',10)}
 humanoid(f,a.x,a.z,r.yaw,r.walk,r.gait,a.y+(a.lift68||0),1,a.pose==='reach'||a.pose==='giving'?'':a.pose,!me);
 sportRig68=null;return r
}
function tempo68(v,base,grid){return v>.59&&(!grid||v>1.2)&&(!base||v>1.6)}
function runLeg68(side,knee,foot){
 const r=sportRig68;
 if(r.ice){foot[0]+=side*(.046+.136*r.gait*abs(sin(r.walk)));knee[2]-=.086*r.gait}
 if(r.kick&&side===1){foot[2]-=.46*r.kick;foot[1]+=.237*r.kick;knee[2]-=.222*r.kick}
}
function playArm68(side,e,h,b,w){
 const r=sportRig68,hand=side===1;
 const stretch=(power,x,y,z,X,Y,Z)=>{if(!power)return;const t=cl(power,0,1);
  e[0]=mix(e[0],x*w*side,t);e[1]=mix(e[1],y+b,t);e[2]=mix(e[2],z,t);
  h[0]=mix(h[0],X*w*side,t);h[1]=mix(h[1],Y+b,t);h[2]=mix(h[2],Z,t)
 };
 if(r.ice)stretch(.93,.316,1.061,-.152,.211,hand?.91:1.11,hand?-.295:-.443);
 stretch(r.block,.483,1.21,-.065,.707,1.36,-.105);
 stretch(r.reach,.303,1.185,-.193,.165,1.227,-.49);
 if(r.court&&hand)stretch(r.dribble,.295,1.113,-.17,.187,.798,-.387);
 if(!r.kick)stretch(r.pass,.231,1.215,-.213,.138,1.286,-.589);
 stretch(r.shoot,.232,1.491,-.19,.126,1.859,-.259)
}
// Analytic critically damped tracking, in actual match seconds. Cutting,
// scrubbing and toggling cameras cannot leave a lens attached to an old play.
function followPlay68(m,x,z,s,frequency){
 const t=s.elapsed,dt=t-(m.tick68??-1);m.tick68=t;
 if(dt<0||dt>.65||m.x==null||m.track!==m.tight68){Object.assign(m,{x,z,vx:0,vz:0,tight68:m.track});return m}
 const fade=Math.exp(-frequency*dt);
 for(const axis of ['x','z']){
  const v='v'+axis,target=axis==='x'?x:z,d=m[axis]-target,u=m[v]+frequency*d;
  m[axis]=target+(d+u*dt)*fade;m[v]=(m[v]-u*frequency*dt)*fade
 }
 return m
}
