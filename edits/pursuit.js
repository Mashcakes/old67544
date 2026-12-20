function callUnit(i){
 let target=p.lot?L[p.lot].entry:p,curb=streetAccess(target),v=curb.vertical?1:0,s=i%2?-1:1;
 let point={x:cl(curb.x+(1-v)*s*(32+i*8),-615,434),z:cl(curb.z+v*s*(32+i*8),-615,434)};
 let unit=makeCar(100000+i,8,point.x,point.z,angle(point,curb),'#283d62');Object.assign(unit,{pursuit:true,duty:'respond',blocked:0});
 let spot=parkingSpot(unit);if(!spot)return;Object.assign(unit,spot);driverOf(unit);police.push(unit)
}
function sendOfficer(c){
 let s=doorSide(c,-1);if(!s)s=1;let goal=freeFoot(sideSpot(c,s)),f=driverOf(c);
 let o={unit:c.id,x:goal.x,z:goal.z,side:s,a:c.a+s*1.4,ph:0,motion:0,f,lot:'',order:0,emerging:.91,goal,hp:100};G.officers.push(o);c.duty='deployed';c.vacant=true;c.doorSide=s;c.s=0;c.door=1;
 if(!p.lot&&dist(c,p)<23)toast('A patrol officer steps out.','var(--gold)');
}
function parkUnit(c,dt){
 c.braking=true;c.s=Math.max(0,c.s-17*dt);if(c.s>.06){moveVehicle(c,sin(c.a)*c.s*dt,-cos(c.a)*c.s*dt);return}
 c.s=0;c.stopTime=(c.stopTime||0)+dt;if(c.stopTime>.45)sendOfficer(c)
}
function unitTick(c,dt,target){
 if(c.duty==='deployed')return;
 let d=dist(c,target),speed=abs(car()?.s||0),slow=speed<3.1;
 if(c.duty==='park'){
  if(d>20&&!slow){c.stopTime=0;c.duty='respond'}else{parkUnit(c,dt);return}
 }
 if((d<11&&slow&&clearLine(c,target,.48))||d<5.2||c.blocked>1.2&&d<28){c.duty='park';c.stopTime=0;parkUnit(c,dt);return}
 if(!c.nav?.length||!c.lastAim||dist(c.lastAim,target)>14||c.reconsider<worldTime){
  c.lastAim={x:target.x,z:target.z};c.reconsider=worldTime+2.6;c.nav=clearLine(c,target,1.26)?[c.lastAim]:streetRoute(c,target)
 }
 while(c.nav.length>1&&dist(c,c.nav[0])<4.5)c.nav.shift();
 let next=c.nav[0]||target,turn=ad(c.a,angle(c,next)),da=cl(turn,-dt*2.11,dt*2.11),v=cl((d-5)*.76+speed*.65,1.1,14+G.heat*3+(car()?7:0));
 if(abs(turn)>.54)v=Math.min(v,5);if(abs(turn)>1.38)v=Math.min(v,1.8);
 c.s+=cl(v-c.s,-dt*13,dt*6.6);let step=dt*c.s;
 let hit=moveVehicle(c,sin(c.a+da)*step,-cos(c.a+da)*step,da);
 if(hit)c.blocked+=dt;else c.blocked=Math.max(0,c.blocked-dt*.42);
 if(c.blocked>.75&&d>26){if(c.blocked>2.15){c.duty='park';return}c.nav=detour(c,next).concat(c.nav.slice(1));c.reconsider=worldTime+3.7}
}
function officerTick(o,c,dt,target){
 if(!c||o.down)return false;
 if(o.emerging>0){o.emerging-=dt;let t=cl(1-o.emerging/.91,0,1),q=localPoint(c,o.side*.49,.29);o.x=mix(q.x,o.goal.x,t);o.z=mix(q.z,o.goal.z,t);o.motion=t>.65?.5:0;c.door=cl((1-t)*3,0,1);if(t>=1){Object.assign(o,o.goal);o.path=null}return false}
 if(o.lot&&p.lot!==o.lot){let exit=L[o.lot].entry;if(dist(o,door)>1){walkToward(o,door,dt,3.1);return false}o.lot='';Object.assign(o,freeFoot(exit));o.path=null;return false}
 if(!o.lot&&p.lot){if(dist(o,target)>1.5){walkToward(o,target,dt,3.65);return false}o.lot=p.lot;Object.assign(o,door);o.path=null;return false}
 let vehicleNow=car(),speed=abs(vehicleNow?.s||0),d=dist(o,p);
 if(!o.lot&&(d>25||speed>5.5&&d>12)){
  o.order=0;let q=sideSpot(c,o.side);if(dist(o,q)>1.2){walkToward(o,freeFoot(q),dt,4);return false}
  o.done=true;c.vacant=false;c.duty='respond';c.nav=[];c.blocked=0;c.stopTime=0;return false
 }
 if(exchange){if(exchange.kind==='pull'&&o===exchange.officer)o.order=1;return false}
 if(vehicleNow){
  let s=doorSide(vehicleNow,-1)||1,q=freeFoot(sideSpot(vehicleNow,s));
  if(speed>1.24||dist(o,q)>.92){o.order=0;walkToward(o,q,dt,4.32,.32);return false}
  o.a=angle(o,p);o.motion=0;G.officerOrdered=true;
  if(!o.order){toast('Officer: “Step out of the vehicle.”','var(--red)');Sound.play('alert')}
  o.order+=dt;if(o.order>1.56&&speed<.8){vehicleNow.s=0;startExchange(vehicleNow,'pull',o,s)}return false
 }
 o.order=0;
 if(d>1.27||!footSegment(o,p,o.lot,.22)){walkToward(o,p,dt,o.lot?2.75:4.14,.55);return false}
 o.motion=0;o.a=angle(o,p);o.order=1;return true
}
function pursuit(dt){
 if(!G.heat){policeNear=999;return}
 let target=p.lot?L[p.lot].entry:p;policeNear=999;G.officerOrdered=false;
 let deployed=police.filter(c=>!G.officers.some(o=>o.unit===c.id&&o.down)).length;
 if(deployed<1+Math.floor((G.heat-1)*.62)&&police.length<7)callUnit(police.length);
 for(let c of police){unitTick(c,dt,target);policeNear=Math.min(policeNear,dist(c,target))}
 let contact=false;
 for(let o of G.officers){
  let c=police.find(v=>v.id===o.unit);contact=officerTick(o,c,dt,target)||contact;
  if(o.lot===p.lot&&!o.down)policeNear=Math.min(policeNear,dist(o,p))
 }
 G.officers=G.officers.filter(o=>!o.done);
 if(contact&&!car()&&!exchange){caught+=dt;if(caught>=1.55){recordCase('Arrest',p.f.name,G.warrant?.kinds.join(', ')||'In custody');respawn('busted');return}}
 else caught=0;
 if(policeNear<40||G.surrender)G.search=Math.min(22+G.heat*7,G.search+dt*.13);else G.search-=dt;
 if(G.search<=0){G.score+=G.heat*75;clearHeat();banner('Pursuit ended','Back in Palmera City');moodlet('calm','I can finally relax.',4,43)}
}