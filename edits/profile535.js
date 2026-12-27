// Mid-block, straight residential streets clear of scheduled bus routes.
const tables535=new Set([[-7,-6],[-5,-6],[-4,-4],[-3,-3],[4,1],[6,1]].map(([i,j])=>i*32+j));
const crest535=d=>abs(d)<2.16?.043*(1+cos(PI*d/2.16)):0;
function mark535(){
 for(let i=-12;i<12;i++){
  const a=i*.18,b=a+.18,pt5=(x,d)=>pt(x,crest535(d)-.024,d);
  quad(pt5(-5.05,a),pt5(5.05,a),pt5(5.05,b),pt5(-5.05,b),'#373a43');
  for(const side of [-1,1])if(a*side>=0&&abs(a)<2.13){
   const tip=(d,v)=>pt(side*2.57+v*abs(d)*.46,crest535(d)-.017,d);
   quad(tip(a,-1),tip(a,1),tip(b,1),tip(b,-1),'#f3ede1')
  }
 }
}
function pace535(c,v){
 if(c.d%2!==1||c.turnTo||c.deck88)return v;
 const i=idx(c.x),j=street(c.z);if(!tables535.has(i*32+j)||abs(c.z-road(j))>6)return v;
 const d=(center(i)-c.x)*(c.d===1?1:-1);
 return d< -4?v:Math.min(v,Math.sqrt(5.8**2+4.6*Math.max(0,d-4)))
}
const contact535=new WeakMap();
function support535(c){
 const t=contact535.get(c);return t&&t.x===c.x&&t.z===c.z&&t.a===c.a?t:null
}
function settle535(c,dt,localOnly=false){
 if(dt<=0||isOpenRide(c))return;
 let t=contact535.get(c);
 const i=idx(c.x),j=street(c.z),hump=!c.deck88&&tables535.has(i*32+j)&&abs(c.x-center(i))<8&&abs(c.z-road(j))<6;
 const bridge=!localOnly&&!c.deck88&&abs(c.z-center(0))<44&&span126(c.x,c.z);
 if(!hump&&!bridge&&!c.deck88){if(t)contact535.delete(c);return}
 const g=layout434(c),front=-g.axles[0].z,rear=g.axles[1].z,base=front+rear;
 const sn=sin(c.a),cs=cos(c.a),deck=belt88[c.deck88];
 const level=(x,z)=>deck?rise88(nearEnd88(deck,at88(deck,x,z))):bridge?level126(bridge,z):abs(z-road(j))<=5.05?crest535(x-center(i)):0;
 const pair=(x,z)=>{
  const f=level(x+front*sn,z-front*cs),b=level(x-rear*sn,z+rear*cs);
  return {height:(f*rear+b*front)/base,grade:(f-b)/base}
 };
 const distance=t?dist(t,c):0;
 if(!t||distance>Math.max(.7,abs(c.s)*dt*1.6)||t.deck!==deck||t.bridge!==bridge||abs(ad(t.a,c.a))>.32){
  const q=pair(c.x,c.z);
  t={...q,x:c.x,z:c.z,load:1,air:0,velocity:q.grade*c.s,compression:0,deck,bridge};contact535.set(c,t)
 }
 const steps=cl(Math.ceil(distance/.42),1,14),h=dt/steps;
 for(let n=1;n<=steps;n++){
  const q=pair(mix(t.x,c.x,n/steps),mix(t.z,c.z,n/steps));
  // Compare free vertical motion to the road under the two axles. Speed
  // squared times curvature can unload the tires, even without steering.
  const speed=(q.height-t.height)/h,acc=(speed-t.velocity)/h;
  const gap=t.air+(t.velocity-speed)*h-9.81*h*h;
  t.compression*=Math.exp(-h*12);
  if(gap>0){
   t.air=Math.min(gap,hump?.085:.46);t.velocity-=9.81*h;
   t.load=cl(1-13*t.air,.03,1);
  }else{
   if(t.air>.004)t.compression=cl((speed-t.velocity)*.012,0,.036);
   t.air=0;t.velocity=hump?cl(speed,-1,1):speed;
   t.load=cl(1+acc/9.81,.12,1.14)
  }
  t.height=q.height;t.grade=q.grade
 }
 const slope=t.grade*cl(1-t.air*4,0,1);
 t.rise=t.height+t.air-t.compression-(hump?0:level(c.x,c.z));
 t.x=c.x;t.z=c.z;t.a=c.a;t.dx=sn*slope;t.dz=-cs*slope
}
