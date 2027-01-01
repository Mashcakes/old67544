// Route samples are new objects each frame. Keep only one transform per
// scheduled unit, and use the original car for player and traffic coaches.
const units750=new Map(),coachLayout750={base:5.171,track:1.156};
function coachAxles750(b){
 const g=coachLayout750;
 let c=b.source750||b.spare252;
 if(!c){
  const id=token134(b);c=units750.get(id);
  if(!c){c={ai:true};units750.set(id,c)}
  c.x=b.x;c.z=b.z;c.a=b.a;c.s=b.speed;c.steer=b.steer||0
 }
 const snap=track750(c,g,4,0),hubs=[];b.steer=rack750(c);
 const t=Math.tan(b.steer);
 for(const z of [-2.312,2.859])for(const side of [-1,1]){
  const yaw=z<0?Math.atan(t*g.base/(g.base-side*g.track*t)):0;
  hubs.push(expose750(snap,hubs.length,{x:g.track*side,side,z,yaw,r:.45},6))
 }
 return hubs
}
function hub750(h,simple,close,edge){
 const cs=cos(h.yaw),sn=sin(h.yaw),s=h.side;
 const at=(x,y=0,z=0)=>[h.x+s*x*cs-z*sn,.45+y,h.z+s*x*sn+z*cs];
 link(at(-.107),at(.107),.45,'#191e29',.45,simple?8:15);
 link(at(.108),at(.133),.264,'#a5b2b9',.24,simple?7:12);
 if(!close)return;
 link(at(.134),at(.152),.135,edge,.128,9);
 const bolts=blend('#485463','#a5b2b9',h.blur750*.78);
 for(let i=0;i<6;i++){
  const a=h.image750+i*PI/3;
  box(...at(.14,.185*cos(a)-.015,-.185*sin(a)),.024,.036,.036,bolts)
 }
}
