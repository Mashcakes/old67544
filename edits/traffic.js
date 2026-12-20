// An intersection is reserved while a car is actually crossing it. Lanes
// meet at an exit point instead of aiming across the entire next block.
const crossingLocks=new Map();
function junctionBusy(c){
 let id=c.ix+':'+c.iz,lock=crossingLocks.get(id),x=road(c.ix),z=road(c.iz);
 if(lock&&lock!==c&&!lock.removed&&abs(lock.x-x)<10.7&&abs(lock.z-z)<10.7)return true;
 let ride=G.rideJob&&tripCar();if(ride&&abs(ride.x-x)<12&&abs(ride.z-z)<12)return true;
 if(c.hp>0)crossingLocks.set(id,c);return false
}
function trafficExit(c){
 let d=c.d,choices=[d,d,d,mod(d+1,4),mod(d-1,4)].filter(v=>{
  let X=c.ix+Math.round(sin(v*PI/2)),Z=c.iz-Math.round(cos(v*PI/2));return X>=0&&Z>=0&&X<=9&&Z<=9
 });
 if(!choices.length)choices=[mod(d+2,4)];
 c.d=pick(choices);let a=c.d*PI/2;
 c.turnTo={x:road(c.ix)+cos(a)*3.25+sin(a)*11,z:road(c.iz)+sin(a)*3.25-cos(a)*11};
 c.ix+=Math.round(sin(a));c.iz-=Math.round(cos(a));
}
// Recycle distant background traffic, never a visible or owned vehicle.
function streamTraffic(c){
 if(dist(c,p)<145||c.own||G.task?.ride===c.id||c.loan||c.stolen||c.serviceRide||c.id===p.ride||c.type===8&&police.includes(c))return;
 if(c.transient){c.removed=true;return}
 for(let i=0;i<8;i++){
  let d=Math.floor(rnd(0,4)),ix=Math.floor(rnd(1,9)),iz=Math.floor(rnd(1,9)),a=d*PI/2;
  let t=localPoint({x:road(ix),z:road(iz),a},3.25,-rnd(18,94));
  if(dist(t,p)<165||blockedAt(c,t.x,t.z,a))continue;
  if(G.cars.some(v=>v!==c&&!v.removed&&dist(t,v)<13))continue;
  Object.assign(c,t,{d,ix,iz,a,turnTo:null,s:8,stall:0,stuckAt:null,stopFor:0,braking:false});break
 }
}
function trafficTick(dt){
 if(!G.flags.traffic)return;
 let rush=busyHour();
 for(let c of G.cars){
  if(!c.ai||c.removed||c===exchange?.c||c.id===p.ride)continue;
  c.stall=c.s<.75?(c.stall||0)+dt:0;
  if(c.stall>13&&dist(c,p)>145){streamTraffic(c);continue}
  if(c.turnTo&&dist(c,c.turnTo)<2.15)c.turnTo=null;
  let d=c.d,a=d*PI/2,tx=c.turnTo?.x??road(c.ix)+cos(a)*3.25,tz=c.turnTo?.z??road(c.iz)+sin(a)*3.25,D=Math.hypot(tx-c.x,tz-c.z);
  if(!c.turnTo&&D<3.95){trafficExit(c);continue}
  let red=!c.turnTo&&D<24&&D>10.1&&(mod(Math.floor(worldTime/7)+c.ix+c.iz,2)!==d%2||junctionBusy(c));
  let goal=red?Math.max(0,Math.min(c.cruise,(D-11.3)*1.42)):c.cruise*(rush?.83:1)*(G.weather==='Rain'?.79:1);
  if(!c.turnTo&&D<18||c.turnTo)goal=Math.min(goal,7.6);
  let aim=Math.atan2(tx-c.x,c.z-tz),heading=ad(c.a,aim);
  if(abs(heading)>.36)goal=Math.min(goal,5.5);
  if(c.avoid>now()||c.stopFor>worldTime||c.type===18&&mod(worldTime+c.id*13,22)<3||c.hp<=0)goal=0;
  let cs=cos(c.a),sn=sin(c.a),half=CAR[c.type].l/2;
  for(let grp of [G.cars,police])for(let b of grp){if(b===c||b.removed)continue;let dx=b.x-c.x,dz=b.z-c.z;if(abs(dx)>24||abs(dz)>24)continue;
   let ft=dx*sn-dz*cs,sd=dx*cs+dz*sn;if(ft<0||abs(sd)>2.175)continue;
   goal=Math.min(goal,Math.max(0,(ft-half-CAR[b.type].l/2-1)*1.58));
  }
  if(!p.ride&&!p.lot){let dx=p.x-c.x,dz=p.z-c.z,ft=dx*sn-dz*cs;if(ft>0&&ft<22&&abs(dx*cs+dz*sn)<1.6)goal=Math.min(goal,Math.max(0,(ft-half-1.4)*1.42))}
  c.braking=goal+1<c.s;c.s+=cl(goal-c.s,-11*dt,3.6*dt);
  let turn=cl(heading,-dt*2.35,dt*2.35),v=c.s*dt;
  if(c.stall>9.4&&dist(c,p)<145&&c.hp>20&&!red&&(c.stopFor||0)<worldTime){
   c.plan=maneuverPlan(c,{x:tx,z:tz});c.stall=0
  }
  if(!followPlan(c,c,dt)&&(v>.001||abs(turn)>.001))moveVehicle(c,sin(c.a+turn)*v,-cos(c.a+turn)*v,turn);
  c.km+=abs(c.s*dt)*.001;
 }
}
function busyHour(){return (G.day-1)%7<5&&(G.h>=7&&G.h<9||G.h>=16.5&&G.h<19)}