function tripCar(){return G.cars.find(c=>c.id===G.rideJob?.carId&&!c.removed)}
function requestTrip(o){
 if(!canTravel())return;
 let {l,type,source}=o,fare=quote(l,type),a=ridePerson(source);if(type==='lift'&&!acceptsLift(o))return;
 let start=coords(outside());if(p.lot)exitLot();if(car())leaveCar();start=coords(p);
 let c=source.carId?G.cars.find(c=>c.id===source.carId&&!c.removed):spawnDriver(type,start);
 if(!c||!spend(fare,rideNames[type]+' · '+l.n)){toast('No driver available here right now.');return}
 closeAll();p.q=[];p.armed=false;walkTarget=null;camMode=0;
 c.ai=false;c.vacant=false;c.serviceRide=true;c.cruise=type==='taxi'?9.2:type==='lift'?10.8:12.55;
 if(a){c.driver=clone(a.f);if(a.id){a.ride=c.id;a.seated=false;a.lot=''}else if(!source.carId)a.gone=true}
 const driver=driverOf(c),pickup=dist(p,c)<7.35?coords(c):findDock(c,start);
 G.rideJob={carId:c.id,type,driver:driver.name,person:a?.id||'',walker:!source.indoor?source.walker:null,base:fare,fare,hurry:false,state:'dispatch',speed:c.cruise,origin:start,dest:{...coords(l),n:l.n,id:l.id||''},pickup,route:streetRoute(c,pickup),eta:0,stale:0};
 let j=G.rideJob;if(dist(c,pickup)<1.32){j.state='waiting';c.s=0;c.braking=true}
 camYaw=angle(p,c);camPitch=.197;camHold=1;hudTimer=0;
 banner(type==='lift'?'Lift accepted':type==='taxi'?'Taxi booked':'Driver assigned',driver.name+' · '+CAR[c.type].n+' · '+(fare?money(fare):'Free'),1650);Sound.play('action');
}
function tripDistance(){let j=G.rideJob,c=tripCar(),n=0;if(!j||!c)return 0;for(let t of j.route){n+=dist(c,t);c=t}return n}
function tripGoal(){
 let j=G.rideJob,c=tripCar(),riding=j.state==='riding';
 return{...coords(riding?j.dest:c||j.pickup),n:rideNames[j.type]+' · '+j.driver.split(' ')[0],label:riding?j.dest.n:j.state==='waiting'?'Get in the '+CAR[c?.type||0].n:'Driver arriving · '+Math.ceil(tripDistance()/Math.max(7,j.speed)+1)+' s',col:'#61e4c3',id:riding?j.dest.id:''}
}
function rideHelp(){let j=G.rideJob;return j.state==='riding'?`${esc(j.driver)} · ${j.hurry?'Priority pace':rideNames[j.type]} · ${money(j.fare)}`:j.state==='waiting'?'Driver waiting · <kbd>F</kbd> Get in':'Your driver is coming to the pickup point'}
function tripPrompts(){
 let j=G.rideJob,c=tripCar();if(!c)return[];
 if(j.state==='dispatch')return[['e','Track driver',()=>{camYaw=angle(p,c);camPitch=.15;camMode=0}],['x','Cancel ride',cancelRide]];
 if(j.state==='waiting')return[['f','Get in '+CAR[c.type].n,()=>startExchange(c,'board')],['x','Cancel ride',cancelRide]];
 let list=[];if(j.type!=='lift'&&!j.hurry)list.push(['n','Hurry +'+money(hurryFee(j)),hurryRide]);
 list.push(['b','Skip ahead'+(j.type==='lift'?'':j.courtesy?' · Free':' +'+money(skipFee(j))),skipRide],['f','Stop here',stopTrip]);return list
}
V.trip=()=>{
 let j=G.rideJob,c=tripCar();if(!j||!c)return panel('Trip complete','','<p>You have arrived.</p>',btn('Back',back));
 return panel(rideNames[j.type],esc(j.dest.n),`<div class="mindhero">${portrait({f:driverOf(c)})}<div><strong>${esc(j.driver)}</strong><p>${CAR[c.type].n} · ${money(j.fare)} paid</p></div></div><p>${esc(tripGoal().label)} · ${Math.round(tripDistance())} m</p><div class="stack">${tripPrompts().map(([k,n,fn])=>btn(n,()=>{closeAll();fn()},'fill',false,'car')).join('')}</div>`,btn('Back',back,'fill'),'phone','car')
};
function drawTripLabels(){
 let j=G.rideJob,c=tripCar();if(j&&c&&j.state!=='riding')screenLabel(c,CAR[c.type].h+1.17,j.driver,'#79efcd',j.state==='waiting'?'F · GET IN':rideNames[j.type]+' · '+Math.ceil(dist(p,c))+' m',()=>{if(!exchange&&j.state==='waiting')startExchange(c,'board');else show('trip',{})},126,true);
 if(!j&&!p.ride&&!G.heat&&opt.bubbles){let taxi=trafficNear(true);if(taxi)screenLabel(taxi,2.47,'Taxi','#ffc967','Y · HAIL',()=>hailTaxi(taxi),28)}
 for(let a of [...walkers,...Object.values(G.people)])if(a.down&&!a.gone&&dist(p,a)<15)screenLabel(a,1.35,a.f.name,'#ff9775',a.dead?'Deceased':'Injured',null,28)
}
function boardTrip(c){
 let j=G.rideJob;if(!j||j.carId!==c.id)return;
 p.ride=c.id;Object.assign(p,coords(c));p.a=c.a;camYaw=c.a;camPitch=.28;camZoom=1.08;camHold=0;walkTarget=null;
 j.state='riding';j.dock=findDock(c,j.dest);j.route=streetRoute(c,j.dock);j.stale=0;j.blocked=0;j.plan=[];j.anchor=null;j.reverse=0;
 Sound.play('action');banner(j.dest.n,rideNames[j.type]+' · '+j.driver,1620)
}
function closeTrip(){
 let j=G.rideJob;if(!j)return;let c=tripCar(),a=G.people[j.person];
 if(a){a.ride=0;a.where='';a.visit=0;if(G.house.includes(a.id)){a.lot='home';Object.assign(a,freeIndoor(1,1))}}
 if(Number.isInteger(j.walker)&&walkers[j.walker])walkers[j.walker].gone=false;
 if(c){c.s=0;c.serviceRide=false;c.door=0;c.braking=true;
  if(!c.stand||c.transient||j.state==='riding'){let goal=streetAccess(c);c.stand=true;c.turnTo=null;c.returnNav=coords(goal);c.departAt=worldTime+2.1;c.ai=false}
 }
 G.rideJob=null;p.ride=0;syncNPCs(true);hudTimer=0;
}
function cancelRide(){
 let j=G.rideJob;if(!j||j.state==='riding')return;let amount=j.fare;closeTrip();if(amount)transact(amount,'Canceled pickup');toast(amount?'Pickup canceled · refunded '+money(amount):'Lift canceled.');
}
function stopTrip(){
 let j=G.rideJob,c=tripCar();if(!c||j.state!=='riding')return;
 confirmBox('Get out here?','Your driver will stop. The booked fare is not refundable.',()=>{closeAll();j.early=true;j.route=[];j.dock=coords(c);c.s=0;startExchange(c,'drop')},'Stop here')
}
function finishTrip(c,skip=false){
 let j=G.rideJob;if(!j)return;
 let q=freeFoot(sideSpot(c,doorSide(c,1)||1)),early=!!j.early;
 closeTrip();if(early){Object.assign(p,q);camYaw=c.a;toast('You ended the ride early.');return}
 const l=j.dest,near=dist(q,l)<6.4&&!skip;
 if(near){Object.assign(p,q);p.a=angle(q,l);camYaw=p.a;camPitch=.24;camZoom=1;G.pin=null;if(l.id&&!G.visited.includes(l.id))G.visited.push(l.id)}else visitAt(l);
 G.stat.fares++;if(j.person&&G.people[j.person])changeRel(G.people[j.person],3);
 moodlet('calm','Arrived in '+district(p.x,p.z)+' with '+j.driver+'.',3,27,p,true);banner(l.n,(skip?'Fast-forwarded · ':'Dropped off · ')+rideNames[j.type]+' · '+money(j.fare),1950);Sound.play('action')
}
function hurryRide(){let j=G.rideJob;if(!j||j.hurry||j.state!=='riding'||j.type==='lift')return;
 let fee=hurryFee(j);if(!spend(fee,'Priority pace'))return;j.hurry=true;j.speed*=1.41;j.fare+=fee;toast('Your driver picks up the pace.','var(--green)')
}
function skipRide(){let j=G.rideJob,c=tripCar();if(!j||j.state!=='riding'||exchange||!c)return;
 let fee=j.type==='lift'||j.courtesy?0:skipFee(j);if(fee&&!spend(fee,'Skip ride'))return;
 j.fare+=fee;let remaining=tripDistance();advance((2+remaining/j.speed)/60);c.km+=remaining*.001;Object.assign(c,parkingSpot(c,j.dock,c.a)||{});finishTrip(c,true)
}
function rideTick(dt){
 for(let b of G.cars){
  if(!b.returnNav||b.removed||b.serviceRide||b===exchange?.c)continue;
  if(b.departAt>worldTime)continue;
  if(dist(p,b)>50&&b.transient){b.removed=true;continue}
  let q=b.returnNav,da=cl(ad(b.a,angle(b,q)),-dt*2,dt*2);
  b.s=mix(b.s,6,dt*1.1);let hit=moveVehicle(b,sin(b.a+da)*b.s*dt,-cos(b.a+da)*b.s*dt,da);
  if(dist(b,q)<3||hit&&worldTime-b.departAt>3){
   b.returnNav=null;b.stand=false;b.braking=false;b.s=0;let u=streetAccess(b);b.d=u.vertical?(b.z>0?0:2):(b.x>0?3:1);b.ix=cl(street(b.x)+Math.round(sin(b.d*PI/2)),0,9);b.iz=cl(street(b.z)-Math.round(cos(b.d*PI/2)),0,9);b.ai=true;
  }
 }
 let j=G.rideJob;if(!j||exchange)return;let c=tripCar();if(!c){closeTrip();return}
 let riding=j.state==='riding';
 if(!riding&&(G.heat||dist(p,j.origin)>80)){cancelRide();return}
 if(j.state==='waiting')return;
 let end=riding?j.dock:j.pickup;
 rideDelay(c,j,dt,end);if(!G.rideJob)return;
 if(followPlan(c,j,dt)){trackPassenger(c,j,dt);return}
 while(j.route.length>1&&dist(c,j.route[0])<1.21)j.route.shift();
 const target=j.route[0]||end,remaining=dist(c,end),atEnd=j.route.length<=1&&remaining<1.06;
 if(atEnd||remaining<1||!riding&&dist(p,c)<5.5||j.stale>3.8&&remaining<12){
  c.s=0;c.braking=true;j.stale=0;
  if(riding){startExchange(c,'drop');return}
  j.state='waiting';j.route=[];Sound.play('horn');camYaw=angle(p,c);banner('Your driver is here','Press F or tap Get in · '+j.driver,2130);hudTimer=0;return
 }
 if(j.reverse>0){
  j.reverse-=dt;c.s=-2.8;
  let hit=moveVehicle(c,sin(c.a)*c.s*dt,-cos(c.a)*c.s*dt,0);
  if(hit||j.reverse<=0){
   j.reverse=0;c.s=0;
   let det=j.route.findIndex(q=>dist(c,q)>8);if(det<0)det=j.route.length-1;
   j.route=detour(c,j.route[det]||end).concat(j.route.slice(det+1));
  }
  trackPassenger(c,j,dt);return
 }
 let d=dist(c,target),changeAngle=ad(c.a,angle(c,target)),turn=cl(changeAngle,-dt*2.27,dt*2.27);
 let maximum=j.speed*(G.weather==='Rain'?.84:1)*(busyHour()&&!j.hurry?.91:1);
 let desired=Math.min(maximum,Math.sqrt(Math.max(.7,d-1)*13.5+(!j.route[1]?0:15)));
 if(abs(changeAngle)>.36)desired=Math.min(desired,abs(changeAngle)>1.1?.6:4.3);
 if(abs(changeAngle)>1.58)desired=0;
 if(d>5&&abs(changeAngle)<.29&&j.stale<.1){
  let look=localPoint(c,0,cl(c.s*.53,3,8));let obstacle=blockedAt(c,look.x,look.z,c.a);
  if(obstacle&&(!obstacle.other||abs(obstacle.other.s)<1.4))desired=Math.min(desired,3.9)
 }
 c.braking=desired<c.s-1;c.s+=cl(desired-c.s,-dt*12.4,dt*(j.hurry?6.9:5.5));
 let step=Math.min(Math.max(0,c.s)*dt,d);let was=c.a,hit=moveVehicle(c,sin(c.a+turn)*step,-cos(c.a+turn)*step,turn);
 if(hit||step<dt*.45&&abs(c.a-was)<.001){j.stale+=dt;j.blocked=(j.blocked||0)+dt}
 else{c.km+=step*.001;j.stale=Math.max(0,j.stale-dt);j.blocked=0}
 if(j.blocked>.47)planAround(c,j,end);
 if(j.stale>7.4){if(riding){c.s=0;toast('The street is blocked. Your driver is rerouting.','var(--gold)');j.route=streetRoute(c,end);j.stale=0}else{j.pickup=coords(c);j.route=[]}}
 trackPassenger(c,j,dt);
}