// Coordinates are metres in the fully assembled car (front is -Z). For a
// steering knuckle the swept longitudinal radius is hypot(tread,half width),
// not the radius of an unsteered tire. Include the sidewall and flare lip.
const rigs434=new Map(),roll434=new WeakMap();
let shell434=null;
function layout434(c){
 const i=c.type,engine=!!c.engine289,van=i===11&&!engine&&!!active316(c),key=engine?51:van?52:i;
 let g=rigs434.get(key);if(g)return g;
 const d=CAR[i],truck=engine||van||[3,4,5,7,11,12,17,18,28,29,31,33,36,40,41,43,47,49].includes(i);
 const w=d.w,l=d.l,r=i===18?.395:truck?.358:sport44(c)?.324:.318;
 const half=i===18?.146:cl(w*(sport44(c)?.064:truck?.061:.055),.094,.137);
 const track=w*.5-half+.029,hub=r+.007;
 const radius=Math.hypot(half,r)+.041;
 const wheelbase=roadFeel130(c,d,0).base,shift=[4,29,40,43].includes(i)?-.113:truck?.008:-.028;
 const front=engine?-1.63:van?-1.826:-wheelbase*.5+shift,rear=engine?1.787:van?1.773:wheelbase*.5+shift;
 const axles=[front,rear].map((z,j)=>{
  // The inner wall is behind the turned tire even at full inside lock.
  const inner=track-(j?half+.061:.704*r+.726*half+.05);
  const R=radius-(j?.009:0),arc=[],slopes=[];
  for(let n=0;n<=10;n++){
   const a=PI*n/10;arc.push([z-R*cos(a),hub+R*sin(a)]);
   if(n){const u=PI*(n-.5)/10;slopes.push([cos(u),-sin(u),R*cos(PI/20)])}
  }
  return {z,inner,R,arc,slopes}
 });
 g={w,l,r,half,track,hub,front,rear,base:rear-front,top:hub+radius,axles,truck,van,engine,cache:new Map()};
 rigs434.set(key,g);return g
}
function begin434(c,simple){
 const g=layout434(c),scale=c.showroom?c.displaySize||.53:1,deck=c.showroom?.12:-vehicleDrop(c);
 const near=!simple&&(c.showroom||c.id===p.ride||exchange?.c===c||dist(p,c)<16);
 return {c,g,simple,near,deck,scale,dx:0,dz:0,flip:false,on:false}
}
function frame434(f){tr(f.c.x,f.c.z,f.c.a,f.deck,f.scale)}
// Ackermann pair: the inside wheel travels the shorter arc. The four
// phases are signed distances, never a wall-clock wheel animation.
function pose434(c,g,i,phase){
 const side=i%2?1:-1,j=i>>1,ax=g.axles[j],tire=c.rubber295?.[i];
 const soft=tire?cl((.88-tire.air)*1.29,0,1):0,r=g.r-.078*soft;
 const turn=j?0:Math.tan(cl(c.steer||0,-.652,.652));
 const yaw=cl(Math.atan(turn*g.base/(g.base-side*g.track*turn)),-.774,.774);
 return {x:side*g.track,z:ax.z,side,r,yaw,y:r+.007,soft,tire,theta:phase?.[i]||0}
}
function poses434(f){
 const {c,g}=f;let b=roll434.get(c);
 if(!b||b.g!==g){
  const at=mod((c.km||0)*1000/g.r,TAU);
  b={g,x:c.x,z:c.z,a:c.a,phase:[at,at,at,at]};roll434.set(c,b)
 }
 const da=ad(b.a,c.a),a=b.a+da*.5,ds=(c.x-b.x)*sin(a)-(c.z-b.z)*cos(a),out=[];
 for(let i=0;i<4;i++){
  const h=pose434(c,g,i,b.phase);
  if(!c.showroom&&abs(ds)<12&&abs(da)<1.2&&abs(ds)>.000001){
   const path=(ds-h.x*da)/cos(h.yaw);
   h.theta=b.phase[i]=mod(h.theta+path/h.r,TAU)
  }
  out.push(h)
 }
 b.a=c.a;b.x=c.x;b.z=c.z;return out
}
function runningGear434(f){
 const {c,g,scale,deck,near,simple}=f,poses=poses434(f);
 frame434(f);
 for(let i=0;i<4;i++)liner434(f,poses[i].side,g.axles[i>>1]);
 const metal=rimColor(c),n=simple?8:near?16:12;
 for(const h of poses){
  const anchor=localPoint(c,h.x*scale,-h.z*scale);
  tr(anchor.x,anchor.z,c.a+h.yaw,deck,scale);
  const side=h.side,w=g.half,tire=h.tire?.life<=20?'#222630':'#141823',y=h.y;
  // Same local frame for tread, shoulders, barrel, brake, cap, lug circle
  // and every spoke. The hub stays round when the contact patch flattens.
  const band=(x,r,road=false)=>{
   const ps=[];for(let i=0;i<n;i++){
    const u=TAU*i/n,Y=y+r*cos(u),flat=road&&Y<.069;
    ps.push(pt(side*(x+(flat?Math.sign(x)*h.soft*.012:0)),flat?Math.max(.006,Y):Y,-r*sin(u)))
   }return ps
  };
  const bridge=(a,b,color,light)=>{
   for(let i=0;i<n;i++){const j=(i+1)%n;quad(a[i],a[j],b[j],b[i],color,light*(.91+.13*cos((i+.5)*TAU/n)))}
  };
  const inner=band(-w,g.r,1),outer=band(w-.012,g.r,1),rim=g.r*(g.truck?.578:sport44(c)?.689:.626);
  bridge(inner,outer,tire,1.12);polygon(inner,tire,.7);
  if(simple){
   polygon(outer,tire);polygon(band(w,rim),metal,.83);continue
  }
  const shoulder=band(w,g.r-.027,1),bead=band(w+.002,rim+.008,1),lip=band(w+.008,rim-.012);
  bridge(outer,shoulder,'#262a34',.96);bridge(shoulder,bead,tire,1.19);bridge(bead,lip,metal,1.1);
  const inside=band(w-.018,rim-.019);bridge(lip,inside,metal,.58);polygon(inside,'#242938');
  if(near){
   polygon(band(w-.015,rim*.675),'#565d68',.92);
   if(c.type===46)polygon(band(w+.009,rim*.729),'#bac0c5');
   if(!h.tire||h.tire.life>17){
    for(let j=0;j<12;j++){
     const u=h.theta+TAU*j/12;
     if(y+g.r*cos(u)<.075)continue;
     const t=(x,t)=>pt(side*x,y+(g.r+.0018)*cos(t),-(g.r+.0018)*sin(t));
     quad(t(-w*.87,u),t(w*.79,u+.078),t(w*.79,u+.112),t(-w*.87,u+.042),'#0d111b',.83)
    }
   }
  }
  const holes=CAR[c.type].used?6:5;
  for(let j=0;j<holes;j++){
   const a=h.theta+j*TAU/holes;
   const vertex=(r,t,depth)=>pt(side*(w+depth),y+r*rim*cos(a+t),-r*rim*sin(a+t));
   quad(vertex(.19,-.29,.01),vertex(.19,.27,.01),vertex(.969,.193,.006),vertex(.969,.013,.006),metal,1.12);
   if(near)quad(vertex(.19,-.29,.01),vertex(.969,.013,.006),vertex(.969,.013,-.01),vertex(.19,-.29,-.009),metal,.67)
  }
  polygon(band(w+.012,rim*.33),metal,.91);polygon(band(w+.014,rim*.17),'#232c39');
  if(near&&h.soft>.19)box(0,.005,0,w*2+.018,.044,.12+h.soft*.202,tire)
 }
 tr()
}