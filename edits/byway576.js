// A bucket holds just the nearby road segments. Project on the actual
// segment, not on a survey pin, so heading and side survive a switchback.
const segments576=new Map();
const cell576=(x,z)=>Math.floor((x-WEST553)/24)*64+Math.floor((z-NORTH553)/24);
function index576(a,b){
 const edge={a,b,dx:(b.x-a.x)/(b.s-a.s),dz:(b.z-a.z)/(b.s-a.s)};
 for(let x=Math.min(a.x,b.x)-10;x<Math.max(a.x,b.x)+34;x+=24)
  for(let z=Math.min(a.z,b.z)-10;z<Math.max(a.z,b.z)+34;z+=24){
   const key=cell576(x,z);if(!segments576.has(key))segments576.set(key,[]);
   segments576.get(key).push(edge)
  }
}
function court576(q){
 const x=q.x-COURT553.x,z=abs(q.z-COURT553.z);
 return abs(x)<=36.5&&z<=39.5||x>36.5&&x<=40.9&&z<=7.25
}
function frame576(q){
 const list=segments576.get(cell576(q.x,q.z)),yaw=q.a||0;
 let r2=9.5**2,s=0,cross=0,heading=yaw;
 if(list)for(const e of list){
  const {a,b,dx,dz}=e,x=q.x-a.x,z=q.z-a.z,len=b.s-a.s,t=cl(x*dx+z*dz,0,len);
  const d=(x-t*dx)**2+(z-t*dz)**2;
  if(d<r2){r2=d;s=a.s+t;cross=z*dx-x*dz;heading=a.a+ad(a.a,b.a)*t/len}
 }
 const on=s>0&&!court576(q),reverse=cos(yaw-heading)<0,a=heading+(reverse?PI:0);
 return {juniper576:true,curve:marks553[1],d:mod(Math.round(a/(PI/2)),4),a,
  offset:on?(reverse?-cross:cross):12,along:on?Math.min(s,spine553.at(-1).s-s):0}
}
function place576(q){
 if(court576(q))return COURT553.n;
 if(!frame576(q).along)return 'Juniper Valley';
 return dist(q,marks553[2])<43?'Coyote Bend · Juniper Cut':'Juniper Cut'
}
function curb576(c){
 if(lightRide(c))return {};
 const x=c.x-COURT553.x,z=c.z-COURT553.z;
 if(court576(c)){
  if(x>25&&abs(z)<7.4)return {reason:'Keep the lot entrance clear'};
  // The central show pad is not a street. The two rows of ten free bays
  // face the outer wheel stops. No new property IDs or paid meters.
  if(abs(x)<20&&abs(abs(z)-22)<3.2){
   const i=Math.floor((x+20)/4),b=boundsFor(c);
   if(abs(x+18-4*i)+abs(b.cs)*b.w+abs(b.sn)*b.l>2.03||abs(abs(z)-22)+abs(b.cs)*b.l+abs(b.sn)*b.w>3.23)return {reason:'Park inside one space'};
   return {bay576:(z<0?'N':'S')+(i+1)}
  }
  return {}
 }
 return abs(frame576(c).offset)<4.46+CAR[c.type].w/2?{reason:'Blocking the traffic lane'}:{}
}
// Only reached west of the old city. Sweep the actual vehicle corners
// against the sloping rim; use the support radius for a person.
function edge576(x,z,ex,ez,body){
 const v=z-NORTH553;
 if(v< -32-ez||v>560+ez)return {nx:1,nz:0,depth:WORLD_MIN+ex-x,environment:true};
 if(v< -32+ez||v>560-ez)return {nx:0,nz:v<0?1:-1,depth:v<0?ez-32-v:ez+v-560,environment:true};
 const line=westLimit553(z);
 if(x-ex>=line+1.11*ez)return null;
 const slope=k=>{const l=Math.max(NORTH553-32,k-.05),r=Math.min(NORTH553+560,k+.05);return (westLimit553(r)-westLimit553(l))/(r-l)};
 if(!body)return x-line<ex*Math.hypot(1,slope(z));
 let depth=0,at=z;
 for(const i of [-1,1])for(const j of [-1,1]){
  const X=x+i*body.cs*body.w+j*body.sn*body.l,Z=z+i*body.sn*body.w-j*body.cs*body.l;
  const d=westLimit553(Z)-X;if(d>depth){depth=d;at=Z}
 }
 if(!depth)return null;
 const slopeZ=cl(slope(at),-1.11,1.11),len=Math.hypot(1,slopeZ);
 return {nx:1/len,nz:-slopeZ/len,depth:depth/len,environment:true}
}
