// d is distance out from the charted line, not a depth. At Lantern Point
// the last 28 m of both profiles fan out to meet on a diagonal.
function station324(q,d){
 const v=alongCoast(q);return v<=422?v:422+(v-422)*28/(28+Math.max(0,d))
}
const wash324=(x,time,level)=>.32-.55*level+sin(time*1.15+x*.32)*.59+.21*sin(time*1.74-x*.18);
function wet324(q){
 const d=seaDistance(q);if(d< -1.8||d>=6)return d;
 return d-wash324(alongCoast(q),worldTime,tide85().level)*(1-easeBody(portion(d,0,6)))
}
function seabed324(x,z,level){
 // Use the underlying sand under the pier too. The walkable timber deck is
 // excluded by seaDistance; it is not an infinitely deep underwater wall.
 const e=x>=z,t=e?z:x,d=(e?x:z)-shoreAt(t,e);
 if(d<=5.9)return Math.max(-.4,d*.204);
 const off=d-5.9,bar=easeBody(portion(off,0,14));
 const shelf=1.21+.329*off-.101*Math.max(0,off-23);
 const fold=.402*sin(x*.216+z*.103)+.28*cos(z*.271-x*.052)+.24*sin(d*.36+t*.072);
 return Math.min(14.8,shelf+bar*(fold+level*.41))
}
const depth324=(q=p)=>seabed324(q.x,q.z,tide85().level);
const clearance324=(q=p)=>Math.max(.22,depth324(q)-1.22);
const length324=n=>G.modern.miles===false?n.toFixed(1)+' m':Math.round(n*3.28084)+' ft';
function lower324(){
 if(surf.aim>5){surf.aim=3.2;return}
 if(surf.air<10)return toast('Low air · return to the surface.');
 if(clearance324()<7)return toast('Shallow shelf · move over deeper water first.');
 surf.aim=7;hudTimer=0
}
function current324(q,tide){
 const e=eastSide(q),d=seaDistance(q),t=station324(q,d);
 const k=(shoreAt(t+1.9,e)-shoreAt(t-1.9,e))/3.8;
 const along=tide.drift+.079*sin(t*.054+worldTime*.29);
 // Wind, ebb tide and gaps between bars produce local return channels.
 const gap=Math.pow(Math.max(0,cos(t*.074+(e?1:4)+tide.level*.48)),10);
 const pull=gap*easeBody(portion(d,5,13))*(1-easeBody(portion(d,34,48)))*(.14+tide.swell*.27+Math.max(0,-tide.drift));
 const wave=.083*tide.swell*cos(crest86(t,d)*TAU/15.4);
 const off=pull+wave+cl((d-41)/10,0,1)*(.17+.11*tide.swell);
 return {...toSea(e,along-off*k,along*k+off),pull,k}
}
function drift324(dt,tide){
 const v=current324(p,tide),w=dt/(1+.093*surf.depth);
 surf.pull324=v.pull;
 if(!surf.ride86)moveActor(p,v.x*w,v.z*w);
 if(v.pull>.32&&!surf.rip324&&!surf.returning&&!sub86()){
  surf.rip324=true;toast('Rip current · swim parallel to the beach, then in.','var(--gold)')
 }
}
// Follow a short dry route, not the old constant 445 m line. End on the
// correct side of the pier or estuary; prefer the edge of a rip channel.
function sand324(q,rescue=false){
 const east=eastSide(q),d=seaDistance(q),at=station324(q,d),tide=tide85();
 let best,score=Infinity;
 for(let i=0;i<=28;i++){
  const t=cl(at+(i%2?1:-1)*Math.ceil(i/2)*2.1,WORLD_MIN+5,443);
  if(east&&(abs(t-riverZ87(450))<15||abs(t-L.pier.z)<4.3))continue;
  if(east&&q.x<478&&(q.z-L.pier.z)*(t-L.pier.z)<0)continue;
  const a=toSea(east,t,shoreAt(t,east)-(rescue?2.83:2.32)),l=dist(a,q);
  if(l>=score||water126(a)>0||!canStand(a,.43)||!footSegment(q,a,'',.357))continue;
  const half={x:(q.x+a.x)*.5,z:(q.z+a.z)*.5};
  const cost=l+current324(half,tide).pull*(rescue?0:32);
  if(cost<score){best=a;score=cost}
 }
 if(best)return best;
 // An obstruction at the waterline (e.g. a flooded vehicle) is not a
 // reason to send someone back into the water, or across the pier.
 for(let i=1;i<=33;i++)for(const s of [-1,1]){
  const t=cl(at+s*i*1.66,WORLD_MIN+6,443),b=toSea(east,t,shoreAt(t,east)-3.16);
  if(!onPier(b)&&water126(b)<0&&canStand(b,.37)&&footSegment(q,b,'',.312))return b
 }
 return freeFoot(toSea(east,cl(at,WORLD_MIN+6,437),sandLine-1.56))
}
function direct324(){
 if(!surf.land324||!walkTarget||abs(alongCoast(p)-alongCoast(surf.land324))>35)surf.land324=sand324(p);
 walkTarget=surf.land324;camYaw+=ad(camYaw,angle(p,walkTarget))*.094;camPitch=.235
}
function bottom324(t,d,level){
 // Adjacent cells share vertices exactly. Group sandstone, grass and reef
 // by bathymetry rather than painting a flat floor under the entire city.
 const step=2.8,ci=Math.floor(p.x/step),cj=Math.floor(p.z/step),half=glReady?12:8;
 const point=(i,j)=>[i*step,-seabed324(i*step,j*step,level),j*step];
 let prev=[];tr();
 for(let j=cj-half;j<=cj+half;j++){
  const row=[];
  for(let i=ci-half;i<=ci+half;i++){
   const k=row.length,D=point(i,j);row.push(D);
   if(!prev.length||!k)continue;
   const A=prev[k-1],B=prev[k],C=row[k-1],x=(i-.5)*step,z=(j-.5)*step;
   if(!visible({x,z},4))continue;
   const h=-(A[1]+B[1]+C[1]+D[1])*.25,seed=i*673+j,r=hash86(seed,13),n=hash86(seed,21);
   const patch=sin(.31*x+.294*z)+cos(.277*z-.089*x)+.48*cos(z*.825+x*.317);
   const bank=cl((h+patch*.65-1.9)/8.6,0,1),color=blend('#e0be84',patch>.1?'#538775':'#6599a0',bank);
   const shade=.93+.049*sin(.52*x+.32*z)+.024*cos(.8*z-.64*x+t*.74)+.05*r;
   polygon([A,B,D],color,shade);polygon([A,D,C],color,shade+.019);
   if(h<.31||Math.hypot(x-p.x,z-p.z)>25)continue;
   const X=x+(n-.5)*1.8,Z=z+(hash86(seed,15)-.5)*1.8,depth=seabed324(X,Z,level);
   const shoal=bank>.48&&patch>.37,stone=shoal&&r<.47||h>2&&r<.081;
   tr(X,Z,n*TAU,-depth);
   if(stone){
    const w=shoal?.74+1.45*n:.48+.45*r,y=shoal?.33+.31*n:.16;
    tapered(0,-.62,0,w,y+.62,w*.92,w*.55,.41,blend('#46676f','#669582',r*2));
    if(shoal&&r<.23)for(let b=-1;b<=1;b++){
     const color=r<.122?'#ef8162':'#c579ad',s=.18+.13*cos(b+X),base=b*.14;
     link([base,y-.12,0],[base+.05,y+s,.04],.064,color,.049,5);
     for(const side of [-1,1])link([base+.03,y+s*.23,0],[base+side*.14,y+s+.061,side*.083],.044,color,.025,4)
    }
   }else if(depth>1.32&&patch<-.25&&n<bay86().grass*.98){
    for(let m=0;m<9;m++){
     const off=m*.152-.666,base=cos(m*2.15)*.26,sway=.19*sin(t*1.17+z+m*.36),size=.34+.4*r+.16*sin(m*7.7);
     polygon([pt(off,-.29,base),pt(off+.146,-.29,base+.088),pt(off+.15+sway,size,base+.21)],m%2?'#60bb83':'#42937b',1,.13)
    }
   }else if(bank<.66&&r>.71){
    for(let k=-1;k<=1;k++)oval(.126*k,.015,k*.11,.106,.064,.069,k?'#b19372':'#f2c79a',5)
   }
   if(d<4.9&&n>.43){const wobble=sin((x+z)*2.1+t*1.69);flat(.6,depth+.012+.058*wobble,0,1.47+.82*wobble,.069,'#bcf0f0',.45)}
   tr()
  }
  prev=row
 }
 if(eastSide(p)&&abs(p.z-L.pier.z)<32&&p.x<502)for(let j=0;j<6;j++)for(let s of [-1,1]){
  const x=454.5+j*3.26,z=L.pier.z+s*2.29,y=seabed324(x,z,level);
  tr(x,z);cylinder(0,-y-.53,0,.172,y+.68,'#57413a',7,.133);cylinder(0,-.8,0,.184,.53,'#497367',7,.176);
  if(j)link([0,-.49,0],[-3.26,-1.95,0],.083,'#705348')
 }
 tr()
}
function camera324(d){
 const pitch=cl(camPitch-.099,-.2,.66),tide=tide85().level;
 let radius=camMode===1?.08:3.42*camZoom;
 for(let j=1;j<=10;j++){
  const h=radius*j/10,drop=d-.02-h*sin(pitch),x=p.x-sin(camYaw)*h*cos(pitch),z=p.z+cos(camYaw)*h*cos(pitch);
  if(drop<.075||drop>seabed324(x,z,tide)-.22||onPier({x,z})){radius=Math.max(.08,h-radius*.1);break}
 }
 camera({x:p.x,y:-d+.02,z:p.z},camYaw,pitch,radius,1.59)
}
