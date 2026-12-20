// Oriented footprints use the same axes as the mesh: +forward = (sin a,-cos a).
const localPoint=(c,side,forward)=>({x:c.x+cos(c.a)*side+sin(c.a)*forward,z:c.z+sin(c.a)*side-cos(c.a)*forward});
function boundsFor(c,x=c.x,z=c.z,a=c.a){let d=CAR[c.type];return{x,z,cs:cos(a),sn:sin(a),w:d.w*.5+.038,l:d.l*.5+.052}}
function overlap(A,B){
 let dx=A.x-B.x,dz=A.z-B.z;
 let best=1e6,nx=0,nz=0;
 for(let [x,z] of [[A.cs,A.sn],[A.sn,-A.cs],[B.cs,B.sn],[B.sn,-B.cs]]){
  let center=dx*x+dz*z;
  let reach=A.w*abs(x*A.cs+z*A.sn)+A.l*abs(x*A.sn-z*A.cs)+B.w*abs(x*B.cs+z*B.sn)+B.l*abs(x*B.sn-z*B.cs);
  let depth=reach-abs(center);if(depth<=0)return null;if(depth<best){best=depth;nx=center>=0?x:-x;nz=center>=0?z:-z}
 }
 return{nx,nz,depth:best}
}
function inCarBounds(c,x,z,r=.32){let d=CAR[c.type],dx=x-c.x,dz=z-c.z;if(abs(dx)>d.l*.6+r||abs(dz)>d.l*.6+r)return false;let cs=cos(c.a),sn=sin(c.a);return abs(dx*cs+dz*sn)<d.w*.5+r+.035&&abs(dx*sn-dz*cs)<d.l*.5+r+.045}
function footCar(x,z,r=.31,except=null){
 for(let cars of [G.cars,police])for(let c of cars)if(!c.removed&&c!==except&&inCarBounds(c,x,z,r))return c;
 return null
}
const canStand=(q,r=.32,lot='')=>lot?!indoorBlocked(q.x,q.z,r,lot):!solid(q.x,q.z,r)&&!footCar(q.x,q.z,r);
function freeFoot(q,r=.34){
 if(canStand(q,r))return{x:q.x,z:q.z};
 for(let w=.45;w<14;w+=.46)for(let i=0;i<20;i++){let b={x:q.x+cos(i*TAU/20)*w,z:q.z+sin(i*TAU/20)*w};if(canStand(b,r))return b}
 return freeSpot(q.x,q.z,r)
}
function blockedAt(c,x,z,a,others=null,walls=true){
 let q=boundsFor(c,x,z,a),ex=q.w*abs(q.cs)+q.l*abs(q.sn),ez=q.l*abs(q.cs)+q.w*abs(q.sn);
 if(walls){
  if(x-ex< -622||x+ex>445||z-ez< -622||z+ez>445)return{nx:-sin(a),nz:cos(a),depth:.1};
  let rx=Math.max(0,ex-2.95),rz=Math.max(0,ez-2.95);
  for(let i=Math.floor((x-rx)/32);i<=Math.floor((x+rx)/32);i++)for(let j=Math.floor((z-rz)/32);j<=Math.floor((z+rz)/32);j++){
   let list=solidGrid[i+','+j];if(!list)continue;
   for(let o of list)if(abs(o.x-x)<ex+o.w/2&&abs(o.z-z)<ez+o.d/2){let v=overlap(q,{x:o.x,z:o.z,cs:1,sn:0,w:o.w/2,l:o.d/2});if(v)return v}
  }
 }
 for(let fleet of others?[others]:[G.cars,police])for(let b of fleet){
  if(b===c||b.removed||abs(b.x-x)>ex+5||abs(b.z-z)>ez+5)continue;
  let hit=overlap(q,boundsFor(b));if(hit)return{...hit,other:b}
 }
 return null
}
function parkingSpot(c,q=c,angle0=c.a,others=null){
 for(let r=0;r<38;r+=1.26){for(let i=0;i<(r?16:1);i++){
  let x=q.x+sin(i*PI/8)*r,z=q.z+cos(i*PI/8)*r;
  for(let a of r<5?[angle0]:[angle0,0,PI/2])if(!blockedAt(c,x,z,a,others)&&!(p&&!p.lot&&!p.ride&&inCarBounds({x,z,a,type:c.type},p.x,p.z,.59)))return{x,z,a}
 }}return null
}
function driverOf(c){
 if(c.driver)return c.driver;let rr=rng(G.seed*5+1337*c.id),g=rr()<.5?'man':'woman',off=c.type===8;
 c.driver=profile({name:(off?'Officer ':pickSeed(rr,firstNames[g])+' ')+pickSeed(rr,familyNames),gender:g,age:int(rr(21,58)),look:off?16:pickSeed(rr,outfitsFor(g)),shades:rr()<.25,hair:off?5:pickSeed(rr,g==='woman'?[2,3,6,7]:[0,1,4,5]),body:g==='woman'?1:0,personality:Array.from({length:5},()=>int(rr(1,10))),pal:{skin:pickSeed(rr,swatches.skin),shirt:off?'#263c68':pickSeed(rr,swatches.shirt),pants:off?'#293351':pickSeed(rr,swatches.pants),hair:pickSeed(rr,swatches.hair),accent:off?'#eab452':'#e8b072'}});return c.driver
}
const occupiedCar=c=>!c.vacant&&!c.loan&&!c.own&&!!(c.ai||c.stand||c.pursuit||c.serviceRide||c.id===G.rideJob?.carId);
function prepareFleet(){
 exchange=null;crossingLocks.clear();G.surrender=false;G.officers=[];G.officerOrdered=false;let placed=[];
 for(let c of G.cars){c.door=0;c.braking=false;if(c.removed)continue;let spot=parkingSpot(c,c,c.a,placed);if(spot)Object.assign(c,spot);placed.push(c);if(occupiedCar(c))driverOf(c)}
 if(!p.lot&&!car())Object.assign(p,freeFoot(p));
}
function moveActor(a,dx,dz,r=.31){
 let n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.23));
 for(let j=0;j<n;j++){
  const x=a.x+dx/n,z=a.z+dz/n;
  if(canStand({x,z},r,a.lot)){a.x=x;a.z=z;continue}
  if(canStand({x,z:a.z},r,a.lot))a.x=x;
  if(canStand({x:a.x,z},r,a.lot))a.z=z
 }
}
function sitIn(c){
 c.returnNav=null;c.plan=null;c.turnTo=null;
 p.ride=c.id;Object.assign(p,{x:c.x,z:c.z,a:c.a});camYaw=c.a;camHold=0;camPitch=.25;camZoom=1;jump=jumpV=0;p.q=[];walkTarget=null;c.ai=false;c.stand=false;c.vacant=true;
 if(!c.own&&!c.stolen&&!c.loan){c.stolen=true;if(G.task?.ride!==c.id)changeHeat(c.type===8?2:1,'Unowned vehicle')}
 Sound.play('action');toast(CAR[c.type].n+(c.own?' · Personal vehicle':c.loan?' · Work vehicle':' · Unowned'));G.help=Math.max(G.help,2);hudTimer=0
}
function enterCar(c){
 if(exchange||!c||p.lot||p.ride||c.removed||dist(c,p)>5.1||abs(c.s)>4)return;
 if(G.rideJob){toast('Finish or cancel your booking first.');return}
 if(occupiedCar(c)){
  if([8,11,18].includes(c.type)){toast('This vehicle is in public service.');return}
  confirmBox('Carjack '+CAR[c.type].n+'?',driverOf(c).name+' is still at the wheel. Forcing the driver out is a serious offense.',()=>{closeAll();startExchange(c,'jack')},'Carjack');return
 }
 c.s=0;sitIn(c)
}
function sideSpot(c,side=-1,extra=.64){return localPoint(c,side*(CAR[c.type].w*.5+extra),.38)}
function doorSide(c,preferred=-1){for(let s of [preferred,-preferred])if(canStand(sideSpot(c,s)))return s;return 0}
function leaveCar(){
 let c=car();if(!c||exchange)return;if(G.rideJob){stopTrip();return}
 if(abs(c.s)>2.4){toast('Stop the vehicle before getting out.');return}
 c.s=0;let s=doorSide(c,-1)||1,pt=sideSpot(c,s);Object.assign(p,freeFoot(pt));p.ride=0;p.a=c.a;camYaw=p.a;Sound.play('action');hudTimer=0;
}
function freeCarExit(){let c=car();if(c)c.s=0;leaveCar()}
let exchange=null;
function startExchange(c,kind,officer=null,side=0){
 if(exchange)return;
 side=side||doorSide(c,kind==='board'||kind==='drop'?1:-1)||1;
 let target=freeFoot(sideSpot(c,side)),isWalk=['jack','board'].includes(kind);
 exchange={kind,c,officer,side,target,start:{x:p.x,z:p.z},time:0,walk:isWalk&&dist(p,target)>.38,delay:0,driver:driverOf(c),duration:kind==='jack'?2.57:kind==='pull'?1.43:1.12};
 c.s=0;c.ai=false;c.returnNav=null;c.doorSide=side;walkTarget=null;resetKeys();runAnim=0;jump=jumpV=0;camMode=0;hudTimer=0;
 if(kind==='jack'){changeHeat(2,'Carjacking');c.stolen=true;Sound.play('alert');recordCase('Carjacking',exchange.driver.name,'Vehicle taken by force')}
}
function endExchange(){if(exchange)exchange.c.door=0;exchange=null;runAnim=0;hudTimer=0}
const exchangeText=()=>exchange.walk?'Walking to the door':({jack:'Driver being pulled out',pull:'Officer removing you from the car',board:'Getting in',drop:'Getting out'})[exchange.kind];
function stepExchange(dt){
 let e=exchange,{c,side,kind,target}=e;c.s=0;
 if(e.walk){
  e.delay+=dt;walkPhase+=dt*9;runAnim=.69;
  if(dist(p,target)>.22&&e.delay<Math.max(5,dist(e.start,target)*.66)&&walkToward(p,target,dt,3.18,.15))return;
  if(dist(p,target)>.55){if(kind==='board'){endExchange();toast('Walk closer to the passenger door.');return}if(kind==='jack'){endExchange();c.stolen=false;c.stand=true;return}}
  e.walk=false;Object.assign(p,target);p.a=angle(p,c);Sound.play('action');runAnim=0;
 }
 e.time+=dt;let t=cl(e.time/e.duration,0,1);
 c.door=cl(Math.min(t*5,(1-t)*5),0,1);if(kind==='jack'&&t>.21)c.vacant=true;
 if(kind==='pull'&&e.officer){let step=freeFoot(sideSpot(c,side,1.01+cl(t,.1,.82)));walkToward(e.officer,step,dt,1.65,.18);e.officer.a=angle(e.officer,p)}
 if(t<1)return;
 c.door=0;endExchange();
 if(kind==='jack'){
  let q=freeFoot(localPoint(c,side*(CAR[c.type].w*.5+1.84),-.52));
  walkers.push({...q,f:e.driver,dir:side,horizontal:true,base:q.z,lo:q.x-25,hi:q.x+25,s:1.8,ph:0,hp:96,a:c.a,stumble:worldTime+.66,flee:worldTime+9,memory:'You took my car. Stay away from me.'});c.driver=null;sitIn(c)
 }else if(kind==='pull'){
  p.ride=0;Object.assign(p,freeFoot(target));p.a=angle(p,e.officer||c);camYaw=c.a-side*.8;G.officerOrdered=false;toast('Officer: “Stay here.”');Sound.play('action');caught=0
 }else if(kind==='board')boardTrip(c);else if(kind==='drop')finishTrip(c)
}
function renderExchange(){
 let e=exchange;if(!e)return;
 let {c,side,target,kind}=e,t=cl(e.time/e.duration,0,1),ang=c.a+side*1.41;
 const betweenPt=(a,b,t)=>({x:mix(a.x,b.x,t),z:mix(a.z,b.z,t)}),seat=localPoint(c,side*.43,.29);
 if(e.walk){humanoid(p.f,p.x,p.z,p.a,walkPhase,runAnim);return}
 if(kind==='jack'){
  let away=freeFoot(localPoint(c,side*(CAR[c.type].w*.5+1.84),-.52)),back=freeFoot(localPoint(c,side*(CAR[c.type].w*.5+1.1),1.05));
  if(t>.21){let u=cl((t-.21)/.41,0,1),q=betweenPt(seat,away,u);humanoid(e.driver,q.x,q.z,ang+u,0,0,(1-u)*.21,1,u<.3?'seat':u<.93?'stumble':'hands')}
  let f=betweenPt(target,back,cl((t-.16)*4,0,1));let q=betweenPt(f,seat,cl((t-.61)*2.9,0,1));if(t<.94)humanoid(p.f,q.x,q.z,angle(q,c),t*12,.32,0,1,t<.79?'reach':'seat');
 }else{
  let nt=cl((t-.15)*1.35,0,1),u=kind==='board'?1-nt:nt,q=betweenPt(seat,target,u);if(u>.07)humanoid(p.f,q.x,q.z,ang+(1-u)*.7,0,0,(1-u)*.21,1,u<.37?'seat':kind==='pull'?(t>.83?'hands':'stumble'):u<.83?'reach':'')
 }
}