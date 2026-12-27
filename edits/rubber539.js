// Only the local driver's loaded contact patches leave fresh rubber. Hold a
// short history in the world, not on the car, in a save or in static meshes.
const rubber539=[],vapor539=[];
function chase539(c){
 return camMode===0&&opt.autocam&&!calm95.matches&&!isOpenRide(c)&&!roadTrip()&&c.s>3?
  easeBody((abs(c.slip||0)-.047)/.26):0
}
function print539(c,dt){
 const d=driving;if(!d||d.id!==c.id||dt<=0||isOpenRide(c))return;
 const slip=Math.max(d.back538||0,d.front538||0),speed=c.s;
 if(speed<4||slip<.29||G.weather==='Rain'||c.deck88||support535(c)?.air>.002||pavement439(c)!=='asphalt'){
  d.trace539=null;return
 }
 const dry=cl(1-2.5*(G.air182?.street||0),0,1);
 if(!dry){d.trace539=null;return}
 const w=worldTime,g=layout434(c),sn=sin(c.a),cs=cos(c.a),track=onMotorLane(c);
 let s=d.trace539;
 if(!s||w-s.at>.2||w<s.at||dist(c,s)>speed*dt*2+.75){
  s=d.trace539={x:c.x,z:c.z,at:w,marks:[],burn:0,last:w};
 }
 const moved=dist(c,s);s.at=w;
 if(moved<.142)return;
 s.x=c.x;s.z=c.z;
 const energy=cl(((d.back538||0)-.39)*1.6,0,1)*cl((speed-6)/9,0,1)*dry;
 s.burn=mix(s.burn,energy,1-Math.exp(-moved*.48));
 const haze=s.burn>.18&&w-s.last>.043&&!calm95.matches&&glReady;
 if(haze)s.last=w;
 for(let i=0;i<4;i++){
  const rear=i>=2,k=scrub538(c,i),side=i%2?1:-1;
  const dark=dry*cl((k-.3)*1.55,0,1)*cl((speed-4)/5,0,1)*(rear?.94:.43);
  if(dark<.07){s.marks[i]=null;continue}
  const a=side*g.track,b=rear?g.rear:g.front;
  const x=c.x+a*cs-b*sn,z=c.z+a*sn+b*cs;
  const y=track?.058:-.033,old=s.marks[i];
  if(track?trialError({x,z})>5.56:abs(x-road(street(x)))>7.18&&abs(z-road(street(z)))>7.18||lift126(x,z)>.01){s.marks[i]=null;continue}
  const tread=g.half*(.86+.13*dark),dx=tread*cs,dz=tread*sn;
  const q=s.marks[i]={x,z,y,l:[x-dx,y,z-dz],r:[x+dx,y,z+dz]};
  if(!old||old.y!==y||dist(q,old)>4.9)continue;
  if(rubber539.length===300)rubber539.shift();
  rubber539.push({from:old,to:q,dark,at:w});
  if(haze&&rear){
   if(vapor539.length===54)vapor539.shift();
   const drift=sin(w*39+side*4.4);
   vapor539.push({x,z,at:w,dx:sn*speed*.122+cs*(.5*side+drift),dz:-cs*speed*.122+sn*(.5*side+drift),
    height:.62+.19*drift,density:s.burn*(.31+.09*drift),length:.92+.22*drift})
  }
 }
}
function drawRubber539(){
 while(rubber539.length&&worldTime-rubber539[0].at>33)rubber539.shift();
 for(const {from:a,to:b,at,dark} of rubber539){
  if(abs(b.x-CAM.eye[0])>69||abs(b.z-CAM.eye[2])>69)continue;
  const amount=dark*cl((33+at-worldTime)/9,0,1);
  quad(a.l,a.r,b.r,b.l,b.y>0?'#444957':'#414351',1-.53*amount)
 }
}
function mist539(data){
 while(vapor539.length&&worldTime-vapor539[0].at>vapor539[0].length)vapor539.shift();
 for(const v of vapor539){
  const t=(worldTime-v.at)/v.length;if(t<0||t>=1)continue;
  const x=v.x+v.dx*t,z=v.z+v.dz*t,y=.166+v.height*t;
  const p=project(x,y,z);if(!p||p.d<1.85||p.d>42)continue;
  const radius=Math.min(1.49,.22+t*(1.07+.18*v.height)),alpha=v.density*(1-t)**1.37*cl((p.d-1.85)*.52,0,1);
  for(const [u,b] of corners58)data.push(x,y,z,u,b,-alpha,-1.5-radius)
 }
}
