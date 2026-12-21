function impact(c,v){
 if(v<2.8||c.lastImpact>worldTime)return;c.lastImpact=worldTime+.51;
 let damage=cl((v-1.3)*.49+v*v*.018,1,54)*(1-(c.mods?.armor||0)*.14);
 c.hp=cl(c.hp-damage,0,100);c.service=cl((c.service??100)-damage*.18,0,100);
 if(dist(c,outside())<36){Sound.play('crash');puff(c.x,c.z,'#e0ae7e',6)}
 if(c!==car())return;shake=opt.shake?cl(v*.037,.12,.88):0;
 let injury=Math.max(0,v-12)*.72;p.hp=cl(p.hp-injury,0,100);if(injury>3)p.bio.injury=Math.max(p.bio.injury||0,injury*.54);stress(v*.2);
 if(!c.hp){c.s=0;toast('Vehicle disabled. Use a repair kit or call roadside help.','var(--red)')}
}
function resolveHit(c,hit,old){
 let b=hit.other,player=car(),sn=sin(c.a),cs=cos(c.a),nv=sn*hit.nx-cs*hit.nz,otherV=b?b.s*(sin(b.a)*hit.nx-cos(b.a)*hit.nz):0;
 let speed=cl(Math.max(0,otherV-nv*old),0,53);
 if(c===player||b===player){
  if(speed>2.7){impact(c,speed);if(b)impact(b,speed*CAR[c.type].w/CAR[b.type].w*.87)}
  if(c===player&&!G.rideJob&&speed>3.7&&Math.abs(old)>3.2&&worldTime>(G.lastCitation??-1)){
   G.lastCitation=worldTime+6.8;
   if(speed<7.3||(!b&&speed<12))toast('Minor scrape · inspect the car before driving on.');
   else{let kind=b?(b.type===8?'Municipal vehicle damage':'Collision damage'):'Property damage';let share=G.cover&&c.own?.4:1;trafficFine(share*((b?35:18)+speed*2.7*(1+Math.min(G.points,10)*.04)),kind+(share<1?' · insured':''),speed>16?2:1)}
  }
 }
 if(b){b.braking=true;if(b.ai)b.stopFor=worldTime+1.5;if(speed>2.7&&(b.ai||b===player||b.pursuit))b.s*=.3}
 c.braking=true;c.s=c===player?-Math.sign(old)*Math.min(2.8,Math.max(0,speed-1.8)*.12):0;
}
// Travel and rotation are swept in short substeps. Patrol and civilian
// cars use the same footprints as the player's, not a center-point radius.
function moveVehicle(c,dx,dz,da=0){
 let n=Math.max(1,Math.ceil((Math.hypot(dx,dz)+abs(da)*CAR[c.type].l*.56)/.31));
 let nearbyCars=[],agents=null;
 for(let fleet of [G.cars,police])for(let b of fleet)if(!b.removed&&c!==b&&abs(b.x-c.x)<14&&abs(b.z-c.z)<14)nearbyCars.push(b);
 if(abs(c.s)>.01){agents=[];for(let group of [G.officers||[],walkers,Object.values(G.people)])for(let a of group)if(!a.lot&&!a.ride&&abs(a.x-c.x)<11&&abs(a.z-c.z)<11)agents.push(a)}
 for(let j=0;j<n;j++){
  let X=c.x+dx/n,Z=c.z+dz/n,A=c.a+da/n,hit=blockedAt(c,X,Z,A,nearbyCars);
  if(hit&&abs(da)>.00001&&!blockedAt(c,X,Z,c.a,nearbyCars)){A=c.a;hit=null}
  if(hit){resolveHit(c,hit,c.s);c.stuckAt??=worldTime;return hit}
  c.x=X;c.z=Z;c.a=A;
  if(agents?.length)contactPeople(c,agents,c.s);
 }
 c.stuckAt=null;return null
}
function drive(c,dt,fw,lr){
 const d=CAR[c.type],old=abs(c.s),brake=!!key[' '],grip=(G.weather==='Rain'?.74:1)*(1+(c.mods?.tires||0)*.063),tune=1+c.tune*.082+(c.mods?.engine||0)*.064-(c.service<25?.18:0);
 let force=d.acc*.365*tune*(.65+.35*c.hp/100),limit=d.max*tune*(.65+.35*c.hp/100),reverse=c.s<0;
 if(c.hp<=0||c.fuel<=0)fw=0;
 const opposite=fw&&old>.12&&Math.sign(fw)!==Math.sign(c.s);
 c.braking=brake||!!opposite;
 if(c.braking||!fw){let drag=brake?12.3*grip:opposite?9.8*grip:c.hp<=0?4:1.07+old*.042;c.s=Math.sign(c.s)*Math.max(0,old-dt*drag)}
 else c.s+=fw*force*dt*(fw<0?.68:1)*cl(1-old/(limit*1.28),.21,1)*Math.min(1.08,grip);
 c.s=cl(c.s,-Math.min(10,limit*.32),limit);if(abs(c.s)<.034)c.s=0;
 let lock=.65/(1+(old*.066)**2);c.steer=mix(c.steer||0,lr*lock,cl(dt*8,0,1));
 let steer=Math.tan(c.steer)*c.s/(d.l*.58)*grip*(trait('wheelman')?1.1:1)*(1+p.skills.drive*.009)*(brake?1.28:1);
 let da=cl(steer,-1.89,1.89)*dt;
 let targetSlip=(1-grip)*.19*lr+(brake&&old>8?lr*.235:0);c.slip=mix(c.slip||0,targetSlip,cl(dt*4.3,0,1));
 let ang=c.a+da*.55-c.slip*(reverse?-1:1);
 moveVehicle(c,sin(ang)*c.s*dt,-cos(ang)*c.s*dt,da);
 const speeding=abs(c.s)>22.25;
 c.fast=cl((c.fast||0)+dt*(speeding?1:-2),0,12);
 if(c.fast>5&&worldTime>(G.nextSpeedFine||0)){trafficFine(45+Math.max(0,abs(c.s)-20)*3,'Excess speed',1);G.nextSpeedFine=worldTime+60;c.fast=0}