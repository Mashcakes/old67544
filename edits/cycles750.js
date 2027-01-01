const shapes750=new Map();
function cycleAxles750(c,motor,scoot){
 let g=shapes750.get(c.type);
 if(!g){
  const front=scoot?-.487:motor?(c.type===21?-.83:-.739):-.56,rear=scoot?.487:motor?.704:.538;
  g={base:rear-front,front,rear,r:scoot?.147:motor?.336:.36};shapes750.set(c.type,g)
 }
 const b=track750(c,g,2,0);
 return [g.front,g.rear].map((z,i)=>expose750(b,i,{z,x:0,yaw:i?0:cl(rack750(c),-.47,.47),r:g.r},7))
}
function bars750(w,y,z,col,turn){
 const x=w*cos(turn),d=w*sin(turn);link([-x,y,z-d],[x,y,z+d],.032,col,.031,6)
}
function rollingWheel(h,width,rim,simple){
 const {z,r,yaw,image750:t,blur750:blur}=h,x=cos(yaw),u=sin(yaw),steel='#838b95';
 const axle=w=>[w*x,r+.003,z+w*u];
 if(simple){link(axle(-width),axle(width),r,'#252732',r,9);return}
 // The contact radius includes the sidewall, not just the ring centreline.
 const wall=width*.79,bead=r-wall*1.88;
 const point=(i,b,a=i*TAU/14)=>[u*sin(a)*b,r+.003+cos(a)*b,z-x*sin(a)*b];
 for(let i=0;i<14;i++){
  link(point(i,r-wall),point(i+1,r-wall),wall,'#191f2a',wall,6);
  link(point(i,bead),point(i+1,bead),.017,rim,.017,5)
 }
 const col=blur?blend(steel,'#222735',blur*.59):steel;
 for(let i=0;i<7;i++)link(axle(0),point(i*2,bead,t+i*TAU/7),width>.06?.027:.009,col,width>.06?.019:.009,4);
 link(axle(-width-.04),axle(width+.04),.054,steel,.054,7)
}
