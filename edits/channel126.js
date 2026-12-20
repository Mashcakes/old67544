// The deck is a different layer from the riverwalk. A road approach is
// dry even if the channel directly below it is deep enough to swim in.
const spans126=new Map();
function span126(x,z,margin=0){
 if(abs(z-center(0))>45||x<road(-8)||x>road(9)+16)return null;
 const b=spans126.get(Math.round(2*(x-ORIGIN)/SPAN));
 return b&&x>=b.lo-margin&&x<=b.hi+margin&&abs(z-b.z)<b.run?b:null
}
function below126(x,z){const b=span126(x,z,.76);return !!b&&abs(z-b.z)<=b.bore-.22}
const under126=a=>!!a?.under126&&!a.lot&&!a.ride&&below126(a.x,a.z);
function level126(b,z){
 const u=cl((abs(z-b.z)-b.bore)/(b.run-b.bore),0,1);
 return b.h*(1-u*u*(3-2*u))
}
// Four short side paths descend from the raised promenade to the sand
// and the park. Use the same cut in the parapet for rendering and walking.
function spur126(b,x,z){
 const d=Math.max(b.lo-x,x-b.hi),u=abs(z-b.z)/b.run;
 if(d<0||d>5.66||u<.79||u>.86)return 0;
 const mixZ=cl(Math.min(u-.79,.86-u)*100,0,1);
 return mixZ*mix(level126(b,z)+.144,.035,d/5.66)
}
function lift126(x,z){
 const b=span126(x,z);if(b)return level126(b,z);
 if(abs(x-road(9))>20||abs(z-center(0))>43)return 0;
 const coast=spans126.get(18);return coast?spur126(coast,x,z):0
}
function walkHeight126(x,z,under=false){
 if(abs(z-center(0))>45)return 0;
 const b=span126(x,z);
 if(under||!b)return !under&&lift126(x,z)||((x>head126&&x<438.23&&abs(z-riverZ87(x))<width126(x)+3.4)?.086:0);
 const walk=x<b.x-7.48||x>b.x+(b.coast?10.5:7.48);
 return level126(b,z)+(b.foot?.095:walk?.144:.04)
}
const head126=road(-8)+10.83;
function width126(x){
 if(x<head126)return riverWidth87(head126)*Math.sqrt(Math.max(0,1-((x-head126)/6.4)**2));
 const fan=easeBody(portion(x,road(9)+12,459));
 return riverWidth87(x)+fan*(5.7+.68*sin(.63*x))
}
function water126(a){
 if(!a||a.lot||a.ride||a.deck88||abs(a.z-center(0))>21||a.x<head126-6.4||a.x>461)return -40;
 const x=a.x,z=a.z;if(!under126(a)&&span126(x,z))return -40;
 const d=width126(x)-abs(z-riverZ87(x));if(d<=0)return -40;
 // The channel stays deep through the surf, while the two sand bars taper
 // into the beach. Join the bay depth without a strip of standing animation.
 const shelf=cl(d/(1.02+.18*width126(x)),0,1),sea=x>438?x-shoreAt(z):-10;
 return mix(shelf*6.68,sea,easeBody(portion(sea,4.7,6.3)))
}
function wheels126(c){return Math.max(seaDistance(c),water126(c))}
function moveBank126(a,dx,dz,r){
 const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.21));
 function test(x,z){
  if(poolBarrier(a,x,z))return false;
  const b=span126(x,z,.76),was=under126(a);
  // The undersides are entered laterally only, never by walking down a
  // ramp. Cars, lamps and railings on the upper level cannot snag swimmers.
  if(b&&a===p&&(was||a.x<=b.lo+.09||a.x>=b.hi-.09)){
   if(abs(z-b.z)<b.bore-Math.max(.265,r)){
    if(!was&&!below126(a.x,a.z)&&span126(a.x,a.z))return false;
    a.x=x;a.z=z;a.under126=true;return true
   }
   if(was&&x>b.lo-.39&&x<b.hi+.39)return false
  }
  if(!canStand({x,z},r)||a!==p&&water126({x,z})>.18)return false;
  a.x=x;a.z=z;if(a.under126)delete a.under126;return true
 }
 for(let j=0;j<n;j++){
  const x=a.x+dx/n,z=a.z+dz/n;
  if(test(x,z))continue;
  if(dx)test(x,a.z);if(dz)test(a.x,z)
 }
}
function current126(x=p.x){
 const mouth=easeBody(portion(x,road(8)-38,452)),flow=.228+.417*green87().moisture+(G.weather==='Rain'?.145:0);
 return cl(flow+.14*mouth-.235*mouth*tide85().level,.12,.94)
}
function riverStep126(dt,d,b){
 if(!surf.river126){
  if(surf.ride86)land86(true);
  surf.position=null;surf.wet=surf.river126=true;surf.tripAt??=now();surf.fin=null;surf.depth=surf.aim=0;surf.warning=false;hudTimer=0;
  if(d>1.2)toast('Río Palma · current flows toward the bay.')
 }
 const deep=d>5.9,motion=surf.position?dist(surf.position,p):0,effort=deep?(motion>.006?key.shift?1.84:1.06:.23):0;
 if(surf.deep!==deep){surf.deep=deep;hudTimer=0}
 jump=jumpV=0;b.wet=cl(b.wet+dt*cl(d*10,3,56),0,100);
 if(deep){
  b.stamina=cl(b.stamina-effort*dt*(1.04-.0029*b.swim)*(wetClothes(p.f)?.92:1.07),0,100);
  if(G.flags.biology)b.load=cl(b.load+dt*.16*effort,0,100);
  if(motion>.006){surf.laps+=dt;b.swim=cl(b.swim+dt*.063,0,100);skill('body',dt*.0036);if(G.flags.motives){p.need.fun=cl(p.need.fun+.43*dt,0,100);p.need.energy=cl(p.need.energy-.061*dt*effort,0,100)}}
  if(b.stamina<.12){surf.returning=false;surf.bank126=null;surf.rescue={river126:true,responder:'River patrol',elapsed:0};walkTarget=null;hudTimer=0;toast('Out of stamina · river patrol responding.');return}
 }
 if(!surf.returning){
  const dx=dt*current126()*easeBody(portion(d,2.46,6.6));
  moveActor(p,dx,riverZ87(p.x+dx)-riverZ87(p.x))
 }
 surf.position=coords(p)
}
function bankPoint126(){
 const b=under126(p)&&span126(p.x,p.z,.76),x=p.x,side=Math.sign(p.z-riverZ87(x))||1;
 for(const s of [side,-side])for(const off of [0,-1.15,1.15,-2.7,2.7,-4,4]){
  const X=Math.min(x+off,447.3),Z=riverZ87(X)+s*(width126(X)+1.13);
  if(b&&abs(Z-b.z)<b.bore-.38)return {x:X,z:Z};
  if(!span126(X,Z,.73)&&canStand({x:X,z:Z},.48))return {x:X,z:Z}
 }
 return {x,z:riverZ87(x)+side*(width126(x)+.98)}
}
function shoreAssist126(){
 if(!surf.bank126||dist(p,surf.bank126)<.4)surf.bank126=bankPoint126();
 walkTarget=surf.bank126;camYaw+=ad(camYaw,angle(p,walkTarget))*.091;camPitch=.191
}
function bankRescue126(e,dt){
 e.elapsed+=dt;if(p.ride||p.lot){resetSurf();return}
 if(!e.q)e.q=bankPoint126();
 const a=angle(p,e.q),v=Math.min(dist(p,e.q),dt*3.44);p.a=a;
 moveActor(p,v*sin(a),-v*cos(a));
 if(water126(p)>0&&e.elapsed<8)return;
 if(water126(p)>0)Object.assign(p,bankPoint126());
 p.bio.stamina=Math.max(22,p.bio.stamina);resetSurf();advance(.13);recordCase('Water rescue','River patrol','Returned to the bank');hudTimer=0;toast('Back on the bank · rest before swimming again.')
}
function help126(){return (under126(p)?'Under the bridge':swimming()?'Río Palma':'Wading')+' · '+current126().toFixed(1)+' m/s toward the bay'}
function riverKeys126(){return [['e',surf.returning?'Stop assist':'Swim to bank',()=>{surf.returning=!surf.returning;surf.bank126=walkTarget=null;hudTimer=0}]]}
function riverGauge126(g){
 const x=W/2,y=H<480?34:W<740?H*.248:83,w=Math.min(198,W*.53),v=p.bio.stamina;
 g.save();g.fillStyle='#092c36de';g.beginPath();g.roundRect(x-w*.5-10,y-15,w+20,38,9);g.fill();g.font='700 11px Inter, sans-serif';g.fillStyle='#dcfcf1';g.textAlign='left';g.fillText(surf.returning?'TO BANK':swimming()?'SWIM':'WADE',x-w*.5,y+2);
 g.textAlign='right';g.fillText('EAST   '+current126().toFixed(1)+' m/s  →',x+w*.5,y+2);g.fillStyle='#49747d';g.fillRect(x-w*.5,y+10,w,4);g.fillStyle=v<21?'#ffc37c':'#77e2c1';g.fillRect(x-w*.5,y+10,w*v*.01,4);g.restore()
}
function lowerLens126(){
 if(abs(p.z-center(0))>24)return false;
 const b=span126(p.x,p.z,8);if(!b||!under126(p)&&span126(p.x,p.z)||abs(p.z-b.z)>b.bore+1.6)return false;
 const d=swimmingDepth(p),w=Math.min(abs(p.x-b.lo),abs(p.x-b.hi));
 if(d<=0&&!under126(p)&&w>5.74)return false;
 const y=Math.max(.49,1.24-waterDrop(d,p.f)*.61);
 if(camMode===2){camera({x:p.x,z:p.z,y},camYaw,1.19,18*camZoom,1.6);return true}
 if(camMode===1){eyes108({x:p.x,z:p.z,y:Math.max(.38,1.59*p.f.height-waterDrop(d,p.f))},camYaw,camPitch-.21,1.5);return true}
 const t=under126(p)?1:1-easeBody(portion(w,.25,6.7));
 let len=mix(5.2*camZoom,Math.min(3.86,camZoom*4.55),t),yaw=camYaw;
 // In the opening, stop the view short of the far concrete wall rather
 // than clipping it when the player turns to face the water.
 if(under126(p)&&abs(cos(camYaw))>.05){
  const edge=b.z+Math.sign(cos(camYaw))*(b.bore-.15),near=(edge-p.z)/cos(camYaw);
  if(near<len&&abs(p.x-sin(camYaw)*near-(b.lo+b.hi)/2)<(b.hi-b.lo)*.5+.21){
   len=Math.max(1.53,near);
   if(near<len){const side=sin(camYaw)<0?-1:1;yaw=side*Math.acos(cl((edge-p.z)/len,-1,1))}
  }
 }
 const pitch=cl(camPitch,.037,.89),cap=Math.atan2(Math.max(.23,b.h-y-(b.foot?.36:.49)),len);
 camera({x:p.x,z:p.z,y},yaw,mix(pitch,Math.min(pitch,cap),t),len,1.68-.12*t-.35*cl(2.2-len,0,1));return true
}
function cutSpan126(f){return !!f.span126&&!watching&&camMode===2&&under126(p)&&abs(f.x-p.x)<18}
let drift126=0,lastFlow126=-1;
function currentMesh126(time){
 // Integrate speed, rather than multiplying the whole clock by today's
 // rain or tide. A change of weather must not move every foam streak.
 const flow=current126();if(time<lastFlow126)drift126=0;
 drift126+=cl(time-lastFlow126,0,.58)*flow*1.72;lastFlow126=time;
 const mid=Math.floor((p.x-drift126)/3);tr();
 for(let k=mid-36;k<=mid+36;k++){
  const x=k*3+drift126+hash86(k,782)*2.57;if(x<head126-4.3||x>459)continue;
  const w=width126(x);
  for(let j=0;j<2;j++){
   const off=hash86(k+j*53,627)*1.68-.84,z=riverZ87(x)+w*off+.127*sin(time*1.75+k);
   if(!visible({x,z},2.6))continue;
   const under=span126(x,z),size=.45+.85*hash86(k+j,91)+.302*sin(time*2+k+j*6),a=riverZ87(x+size)-riverZ87(x)+off*(width126(x+size)-w);
   tr(x,z,Math.atan2(a,size));flat(0,.09,0,size,.043,under?'#568f92':j?'#92d4c2':'#a5dfcd',.26);
   if(k%3===0)flat(-.145,.092,.119,size*.48,.028,'#77afac',.19)
  }
 }
 if(surf.river126&&water126(p)>.3){
  // A little bow wave and two broken trails behind the swimmer.
  const pace=cl(runAnim*1.32,0,1),deep=swimming();
  tr(p.x,p.z,p.a,.098);
  for(const side of [-1,1])for(let j=0;j<6;j++){
   const phase=mod(time*.95+j/6+.13*side,1),swell=sin(PI*phase),dx=.23+.31*phase+.051*sin(j*4.39+time*2.7);
   const z=(deep?-.225:-.12)+phase*(.44+1.18*pace);
   const col=under126(p)?'#559ca2':j%2?'#9bdccf':'#72c7be';
   flat(side*dx,0,z,.119*swell,.052*swell,col,.31);
   if(j%2&&pace>.18)flat(side*(dx+.054),.001,z+.063,.057*swell,.041*swell,col,.26)
  }
 }
 tr()
}