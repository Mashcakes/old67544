// Local coordinates in the same 92 m reserves as reserve87. Each route
// stays within a convex, obstacle-free patch, including room for a fawn.
const ranges258=[
 [[4.44,10.1,6],[5.38,13.8,2],[5.04,18.24,4],[3.97,19.87,6],[3.88,15.2,2],[4.18,11.8,4]],
 [[-4.31,-10.6,6],[-6.75,-13.2,4],[-6.41,-17.9,2],[-5.7,-19.8,5],[-3.99,-17.3,1],[-4.2,-13.5,4]],
 [[3.59,-10.5,3],[6.71,-12.9,1],[7.39,-16.22,3],[5.05,-18.37,2],[3.61,-15.8,1]]
];
function readWoods258(raw){
 const list=[];
 for(let i=0;i<5;i++){
  const a=raw?.[i];if(!a)continue;
  const path=ranges258[i%3],xs=path.map(t=>t[0]),zs=path.map(t=>t[1]);
  const inside=(v,arr)=>Number.isFinite(v)&&v>=Math.min(...arr)-.001&&v<=Math.max(...arr)+.001;
  if(!inside(a.x,xs)||!inside(a.z,zs))continue;
  list[i]={x:a.x,z:a.z,a:num(a.a,0,-PI,PI),to:int(a.to,0,0,path.length-1),rest:num(a.rest,0,0,14),hold:num(a.hold,0,0,8),bolt:num(a.bolt,0,0,7),pace:num(a.pace,0,0,1),step:num(a.step,0,0,TAU),head:num(a.head,1,0,1),at:num(a.at),young:i%3===0&&!!a.young}
 }return list
}
function start258(i,g){
 const path=ranges258[i%3],seed=hash86(i,G.day*17+Math.floor(G.h/4));
 const to=Math.floor(seed*path.length),[x,z,rest]=path[to],next=path[(to+1)%path.length];
 return {x,z,a:Math.atan2(next[0]-x,z-next[1]),to,rest:rest*.73,hold:0,bolt:0,pace:0,head:.16,step:TAU*seed,at:now(),young:i%3===0&&g.canopy>.56&&g.moisture>.16}
}
function wild258(i){
 const g=green87(),v=g.woods258[i]||start258(i,g),d=drives127[Number(i>=3)];
 return {...v,k:0,x:v.x+d.x,z:v.z+d.z,side:i%3?1:-1,alert:v.hold>0,range258:i}
}
function woodsTick258(dt){
 const near=abs(p.z-drives127[0].z)<67?0:abs(p.z-drives127[1].z)<67?1:-1;
 if(near<0||abs(p.x-drives127[near].x)>67)return;
 const d=drives127[near],g=green87(),x=p.x-d.x,z=p.z-d.z,c=car(),noise=c?cl(abs(c.s)*.16,0,1):runAnim>.84?.68:0;
 const day=solar85().height;
 for(let i=near*3;i<(near?5:3);i++){
  const path=ranges258[i%3],fox=i===2;
  let v=g.woods258[i];if(!v||abs(now()-v.at)>3)v=g.woods258[i]=start258(i,g);
  v.at=now();const distance=Math.hypot(x-v.x,z-v.z);
  v.hold=Math.max(0,v.hold-dt);v.bolt=Math.max(0,v.bolt-dt);
  if(distance<(fox?8.1:6.6)+noise*17)v.hold=fox?3.6:2.45;
  if(distance<(fox?5.24:3.68)+noise*15&&v.bolt<=0){
   let far=distance+1;
   for(let n=0;n<path.length;n++){
    const r=Math.hypot(path[n][0]-x,path[n][1]-z);
    if(r>far){far=r;v.to=n;v.bolt=fox?3.28:4.3;v.hold=6;v.rest=0}
   }
  }
  const [u,w,rest]=path[v.to],remaining=Math.hypot(u-v.x,w-v.z);
  if(remaining<.025){
   if(v.rest<=0){v.rest=rest*(day<.05?1.63:g.moisture<.21?.67:1.15);v.bolt=0}
   if(!v.hold)v.rest=Math.max(0,v.rest-dt);
   if(!v.rest){
    const skip=hash86(i+v.to*21,Math.floor(v.at*12))<.26?2:1;
    v.to=(v.to+skip)%path.length
   }
  }
  const go=remaining>=.025&&(!v.hold||v.bolt>0),aim=go?Math.atan2(u-v.x,v.z-w):v.hold?Math.atan2(x-v.x,v.z-z):v.a;
  const turn=ad(v.a,aim),swing=dt*(v.bolt?6.3:2.46);
  v.a=mod(v.a+cl(turn,-swing,swing)+PI,TAU)-PI;
  let speed=0;
  if(go&&abs(turn)<.56){
   speed=Math.min(remaining/dt,v.bolt?(fox?4.27:3.23):fox?1.51:day<.05?.72:1.07);
   const delta=speed*dt/remaining;v.x=mix(v.x,u,delta);v.z=mix(v.z,w,delta);
   v.step=mod(v.step+dt*speed*(fox?7:5.6),TAU)
  }
  v.pace=mix(v.pace,cl(speed/1.5,0,1),Math.min(1,dt*9));
  v.head=mix(v.head,v.hold?1:go?.77:.12+.09*sin((g.epoch258+worldTime)*1.93+i),Math.min(1,dt*(v.hold?6:2.4)))
 }
}
function family258(t,child){
 const x=t.x+child*1.05*t.side,z=t.z+child*.56,scale=child?.67:1;
 if(dist(p,{x,z})<.43)return;
 const a=t.a+.088*child,h=t.head,u=.129*sin(t.step+child)*t.pace,fur=child?'#b77442':'#ae6b3c';
 tr(x,z,a,.038,scale);disc(0,.004,.06,.312,.64,'#475833',9);
 oval(0,.852,0,.213,.261,.567,fur,7);oval(0,.754,-.137,.195,.169,.358,'#e0b27c',6);
 for(const i of [-1,1])for(const j of [-1,1]){
  const at=[i*.13,.439,j*.336-u*i*j];link([i*.112,.741,j*.33],at,.077,fur,.055,5);link(at,[i*.131,.02,j*.322+u*i*j],.056,'#653e26',.034,5);
  if(child)for(const r of [-1,1])box(i*.201,.887+r*.038,j*.14+r*.041,.018,.038,.055,'#fbe5bd')
 }
 const y=.435+1.013*h,b=-.793+.188*h;
 link([0,.91,-.347],[0,y-.012,b],.174,fur,.096,6);oval(0,y,b,.142,.157,.222,fur,6);
 oval(0,y-.121+.084*h,b-.177,.096,.081,.123,'#f1cd98',6);oval(0,y-.16+.125*h,b-.267,.073,.056,.061,'#45312a',5);
 for(const s of [-1,1]){link([s*.08,y+.09,b+.05],[s*(.254-.048*h),y+.206+.092*h,b+.073],.068,'#c79062',.026,6);oval(s*.119,y+.025,b-.052,.024,.033,.027,'#291f21',5)}
 const lift=t.alert?.212:-.095;
 link([0,.904,.405],[0,.912+lift,.572],.084,'#f0dfb9',.057,6);
 oval(0,.912+lift,.572,.072,.083,.056,'#fff1d4',6)
}
function subject258(i,l,a){
 if(!i)return wild258(2);
 if(i===2){const x=l.x+17*sin(a*.41);return {x,z:riverZ87(x)+cos(a*.76)*2.13}}
 const x=l.x+(i===1?3.64:17)*sin(a*.42);
 return {x,z:i===1?l.z+4.68+11.2*cos(a*.42):riverZ87(x)+2.28*cos(a*.42)}
}
function watch258(i,l,a,time,light){
 const point=subject258(i,l,a);
 if(i===0){
  const f=point;if(!visible(f,1.6)||dist(p,f)<.52)return;
  const trot=sin(f.step)*f.pace,h=.074+.116*f.head;
  tr(f.x,f.z,f.a,.036);disc(0,.003,.05,.236,.594,'#435331',8);
  tr(f.x,f.z,f.a,.366+.024*trot);oval(0,0,0,.17,.167,.412,'#bd5e2b',7);oval(0,h,-.37,.157,.153,.163,'#cc6733',6);oval(0,h-.071,-.47,.105,.086,.135,'#f7debf',6);box(0,h-.053,-.593,.092,.07,.07,'#2b2123');
  for(const j of [-1,1]){box(j*.09,h+.025,-.503,.025,.03,.035,'#1f2732');tapered(j*.089,h+.108,-.32,.127,.188,.11,.019,.014,'#55372d');for(const s of [-1,1])link([j*.088,0,s*.236],[j*.125,-.319,s*.228+s*j*.137*trot],.052,'#48302c',.034,5)}
  const tail=.124*sin(time*1.82);link([0,0,.289],[tail,.102,.794],.091,'#b76235',.138,6);link([tail,.102,.794],[tail*1.16,.204,.988],.131,'#fee4bc',.025,6);return
 }
 if(i===2){
  const {x,z}=point;if(!visible(point,1.45))return;
  const yaw=Math.atan2(6.97*cos(a*.41),1.62*sin(a*.76));
  tr(x,z,yaw,.115-.115*easeBody(1-abs(x-l.x)/4));oval(0,0,0,.17,.167,.412,'#684738',6);oval(0,.138,-.37,.157,.153,.163,'#74523f',6);box(0,.081,-.523,.13,.079,.109,'#302725');
  for(const j of [-1,1])box(j*.08,.157,-.505,.025,.027,.028,'#1f2732');link([0,0,.289],[.157*sin(time*2),.086,.89],.099,'#684738',.049,6);return
 }
 if(light<=-.12)return;
 // Birds bank along a tangent, rather than rotating on the spot. Cross the
 // pedestrian span high and skim the surface only away from the handrail.
 const marsh=i===4,forest=i===1,u=a*.42,span=forest?3.64:17,{x,z}=point;
 if(!visible(point,2.43))return;
 const y=forest?5.2+1.42*sin(a*.81):1.57+1.14*(1+cos(a*.94))+3.48*easeBody(1-abs(x-l.x)/8.4);
 const dir=Math.atan2(span*cos(u),(forest?11.2:2.28)*sin(u)),feather=forest?'#572f34':marsh?'#8397a1':'#257aae';
 const flap=sin(time*(marsh?4.2:11))*cl(1.35*cos(a*.55)+.39,0,1);
 tr(x,z,dir,y,marsh?1.7:forest?.72:.76);oval(0,0,0,.11,.101,.281,feather,6);
 const n=marsh?.394:.241;if(marsh)link([0,0,-.142],[0,.146,-n],.067,'#e4d6bb',.043,5);
 oval(0,.09,-n,.097,.089,.122,forest?'#da4c41':feather,5);link([0,.071,-n-.028],[0,.052,-n-.27],.044,'#f5ae4f',.008,4);
 for(const s of [-1,1]){
  const tip=pt(s*.697,.078+flap*.304,.11),w=pt(s*.346,.115+flap*.134,-.081);
  quad(pt(0,.025,-.17),w,tip,pt(0,.035,.173),feather,1.19);
  polygon([tip,pt(s*.57,.013+flap*.26,.222),pt(0,.035,.173)],forest?'#fff1cc':'#395171');
  if(marsh)link([0,-.048,.126],[s*.041,-.099,.54],.02,'#644f35',.013,4)
 }
}
// The understory is static geometry in each park's existing chunk. Never
// grow woody cover over a crossing, a bay, the foot loop or a sightline.
function floor258(x,z,points,pine){
 const r=rng(pine?28527:18643);tr();
 for(const [a,b] of points){
  if(abs(a)<7.4||abs(b)<10||abs(Math.hypot(a,b)-27)<5.65||r(0,1)<.21)continue;
  const u=x+a,v=z+b;
  for(let n=0;n<3;n++){
   const t=r(0,TAU),s=r(.64,1.16),cx=u+cos(t)*.92,cz=v+sin(t)*.92;
   tapered(cx,.047,cz,1.04*s,.36*s,1.34*s,.73*s,.78*s,pine?'#305746':'#456039');
   tapered(cx,.396*s,cz,.81*s,.33*s,.84*s,.34,.28,pine?n?'#54835d':'#598966':n?'#819a49':'#79904b');
   for(let j=0;j<5;j++){
    const k=t+1.23*j,xf=cx+cos(k)*.91,zf=cz+sin(k)*.88;
    polygon([[xf-.117,.042,zf],[xf+.126,.041,zf+.09],[xf+cos(k)*.132,.21+r(.04,.26),zf+sin(k)*.121]],j%2?'#9ba94c':'#75964a')
   }
  }
 }
}
