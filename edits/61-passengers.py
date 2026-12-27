# A trip reuses the street guide, including its curved turns, lane checks,
# public crossings, speed zones and approach to a legal passenger-side curb.
edit(2423,"g.age+=dt;\n const current=roadSample(g,g.at+.001)","""return runGuide61(c,dt,g,d)
}
function runGuide61(c,dt,g,d=null){
 const service=g.mode==='passenger';g.age+=dt;
 const current=roadSample(g,g.at+.001)""")
edit(2423,"if(a!==p&&!a.ride&&!a.lot&&!a.gone&&!a.dead&&abs(c.x-a.x)<view+6", "if((a!==p||g.mode==='passenger')&&!a.ride&&!a.lot&&!a.gone&&!a.dead&&abs(c.x-a.x)<view+6")
edit(2423,"if(hit){stopRoadTrip('Take over · path blocked');", "if(hit){if(service){g.wait+=dt;g.notice='Path blocked';c.s=0;return false}stopRoadTrip('Take over · path blocked');")
edit(2423,"g.at+=step;g.idx=pos.idx;chargeAttention(g,step)","g.at+=step;g.idx=pos.idx;if(service)c.km+=step*.001;else chargeAttention(g,step)")
edit(2423,'d.gearNum=electric(c)?1:cl(1+Math.floor(abs(c.s)/6.55),1,6);\n saltStep(c,dt);observeDriving(c,dt,true);', 'if(!service){d.gearNum=electric(c)?1:cl(1+Math.floor(abs(c.s)/6.55),1,6);\n saltStep(c,dt);observeDriving(c,dt,true);')
edit(2423,'if(g.at+.002>=g.length){finishRoadTrip(c,g);return true}', 'if(g.at+.002>=g.length){finishRoadTrip(c,g);return true}}')
edit(2423,"if(g.wait>(g.mode==='auto'?12:18))", "if(!service&&g.wait>(g.mode==='auto'?12:18))")
edit(2423,"const distTurn=nextTurn?Math.round(nextTurn.start-g.at):0;", "if(service&&object===p&&what==='Pedestrian')what='Step out of the lane';\n const distTurn=nextTurn?Math.round(nextTurn.start-g.at):0;")
edit(2423,'if(left<1.1||left<Math.max(1,c.s*c.s/9)){', 'if(left<1.1||g.mode!==\'passenger\'&&left<Math.max(1,c.s*c.s/9)){')
edit(2423,"nextTurn.text+' · '+distTurn+' m'", "nextTurn.text+' · '+usDistance44(distTurn)")
# Marked loading-only curbs are NOT general parking. Keep the distinction.
edit(2423,'function curbArrivals(c,pin,parked,local=false){','function curbArrivals(c,pin,parked,local=false,passenger=false){')
edit(2423,'if(v.reason||v.short||!v.street||blockedAt(c,here.x,here.z,here.a))continue;', "if((passenger?!curbOK61(v):v.reason||v.short||!v.street)||blockedAt(c,here.x,here.z,here.a))continue;")
section(2419,'function spawnDriver(type,at){','function directDrive(c,b,a=c){','')
section(2419,'function rideDelay(c,j,dt,end){','// Road travel follows successive intersections','')
section(2425,'function requestTrip(o){','function tripPrompts(){',part('dispatch61.js')+'\n'+part('passenger61.js'))
edit(2425,"${Math.round(tripDistance())} m", "${usDistance44(Math.round(j.state==='waiting'?dist(c,p):tripDistance()))}</p><p>${esc(rideLine61(j))}")
edit(2425,"Math.ceil(dist(p,c))+' m'", "usDistance44(Math.ceil(dist(p,c)))")
edit(2425,"camYaw=angle(p,c);camPitch=.15;camMode=0", "facePickup61(c);camMode=0")
edit(2425,"j.state='riding';j.dock=findDock(c,j.dest);j.route=streetRoute(c,j.dock);j.stale=0;j.blocked=0;j.plan=[];j.anchor=null;j.reverse=0;", "j.state='riding';c.hazards=false;j.prep=0;ridePaths61.delete(j);planFare61(j,c);")
section(2425,'if(c){c.s=0;c.serviceRide=false;c.door=0;c.braking=true;', 'G.rideJob=null;p.ride=0;syncNPCs', 'if(c)release61(c,j);ridePaths61.delete(j);')
section(2425,"confirmBox('Get out here?'",'\n}\nfunction finishTrip',"""confirmBox('End the ride early?','Your driver will use the next available curb. The booked fare is not refundable.',()=>{
  closeAll();if(j!==G.rideJob)return;if(halt61(c)){j.early=true;startExchange(c,'drop',null,1);return}const g=stoppingRoute61(c);
  if(!g)return toast('No open curb ahead yet. Try after the next turn.');
  j.early=true;setFareRoute61(j,c,g);toast('Pulling over at the next open curb.')
 },'Pull over')""")
section(2425,'const l=j.dest,near=dist(q,l)<6.4&&!skip;', 'rememberDestination(l);G.stat.fares++', '''const l=j.dest;Object.assign(p,q);p.a=angle(q,l);camYaw=p.a;camPitch=.24;camZoom=1;
 const last=dist(q,l);G.pin=last>7?{...l}:null;
 if(last<=7&&l.id&&!G.visited.includes(l.id))G.visited.push(l.id);
 ''')
edit(2425,"rideNames[j.type]+' · '+money(j.fare),1950)","rideNames[j.type]+' · '+money(j.fare)+(last>7?' · '+usDistance44(Math.round(last))+' walk':''),2500)")
edit(2425,"j.speed*=1.41;j.fare+=fee;toast('Your driver picks up the pace.'", "j.speed=15.55;j.fare+=fee;toast('Priority pace · traffic rules still apply.'")
section(2425,"let fee=j.type==='lift'||j.courtesy?0:skipFee(j);", 'function rideTick(dt){', '''const guide=ridePaths61.get(j),spot=guide?.end.here;
 if(!spot||blockedAt(c,spot.x,spot.z,spot.a)||!curbOK61(checkCurb({...spot,type:c.type}))||!canStand(sideSpot({...spot,type:c.type},1))){
  if(!planFare61(j,c)){
   if(!j.courtesy)return toast('Waiting for a safe drop-off. No charge.');
   const pin=L[j.dest.id]?.entry||j.dest,place=curbArrivals(c,pin,G.cars.filter(v=>v!==c&&!v.removed),false,true).sort((a,b)=>a.cost-b.cost).find(v=>canStand(sideSpot({...v.here,type:c.type},1)));
   if(!place)return toast('No free space yet. Try another curb.');
   advance(fareMinutes61(j.type,routeLen(c,pin))/60);if(G.rideJob!==j)return;Object.assign(c,drivingPoint(place.here));c.s=0;return finishTrip(c,true)
  }
 }
 const target=ridePaths61.get(j).end.here,fee=j.type==='lift'||j.courtesy?0:skipFee(j);if(fee&&!spend(fee,'Skip ride'))return;
 j.fare+=fee;const remaining=tripDistance();advance(eta61(j)*opt.timeScale/120);
 if(G.rideJob!==j)return;c.km+=remaining*.001;Object.assign(c,drivingPoint(target));c.s=0;finishTrip(c,true)
}''')
edit(2425,'if(dist(p,b)>50&&b.transient)', 'if(b.returnNav.merge61){merge61(b);continue}\n  if(dist(p,b)>197&&b.transient)')
# Drop the old point-to-point steering and its timer that forced mid-lane pickups.
line(2425,src[2424].split(' let j=G.rideJob;if(!j||exchange)return;let c=tripCar();')[0]+''' if(G.rideJob&&!exchange)passengerTick61(G.rideJob,dt)
}''')
edit(2899,'c.stall>13&&dist(c,p)>145', 'c.stall>13&&dist(c,p)>205')
edit(2899,'dist(t,p)<165','dist(t,p)<201')
# Moving traffic off used to leave a frozen line of occupied cars on every
# street. Take only ambient drivers off shift. Keep their IDs for reactivation.
edit(1071,'if(v.driver)c.driver=', 'if(c.ai&&c.removed&&v.offShift61&&!c.own&&!c.stolen&&!c.loan)c.offShift61=true;\nif(v.driver)c.driver=')
edit(2899,'if(c.booking||c.pilot||dist(c,p)<145', 'if(c.booking||c.pilot||!c.offShift61&&dist(c,p)<145')
edit(2899,'function trafficTick(dt){\n if(!G.flags.traffic)return;', '''function trafficTick(dt){
 if(!G.flags.traffic){
  for(const c of G.cars)if(c.ai&&!c.removed&&!c.own&&!c.response&&!c.stolen&&!c.pilot&&!c.loan&&!c.booking&&!c.serviceRide&&!c.pursuit&&c.id!==G.task?.ride&&c.id!==p.ride&&c!==exchange?.c&&!police.includes(c)&&!streetStops.some(x=>x.driver===c||x.unit===c)&&!callerBusy(c)){
   c.removed=true;c.offShift61=!c.transient
  }
  return
 }
 for(const c of G.cars)if(c.offShift61){
  if(dist(c,p)<190||blockedAt(c,c.x,c.z,c.a))streamTraffic(c);
  if(dist(c,p)>189&&!blockedAt(c,c.x,c.z,c.a)){c.removed=false;delete c.offShift61}
 }''')
# A taxi still observes the street furniture when ambient traffic is off.
edit(2423,'if(!G.flags.traffic||e.passed||e.start+1<g.at)', "if(!G.flags.traffic&&g.mode!=='passenger'||e.passed||e.start+1<g.at)")
edit(1091,"stale:0,early:!!trip.early", "stale:0,early:!!trip.early,courtesy:!!trip.courtesy,prep:num(trip.prep,0,0,14),elapsed:num(trip.elapsed,0,0,5000),service:true")
after(1499,'if(G.rideJob)restoreFare61();')
edit(1475,"(k==='taxi'?'Metered cab':'Priority pickup')+' · ~'+mins+' min'", "(hail?'Curbside hail':k==='taxi'?'City dispatch':'Nearby drivers')+' · ~'+fareMinutes61(k,d,hail)+' game min'")
edit(1475,'arrivalHint(l,chosen,d)','arrivalHint(l,chosen,d,hail)')
edit(1576,'function arrivalHint(l,mode,d){','function arrivalHint(l,mode,d,hail=false){')
edit(1576,"const minutes=mode==='express'?Math.max(6,Math.round(4+d/12.5)):Math.ceil(d/(mode==='taxi'?9.4:12.4)+3)", 'const minutes=fareMinutes61(mode,d,hail)')
edit(3023, "\\u00b7 ${roadTrip()?esc(roadTrip().notice):G.rideJob?'':esc(gpsHint(outside(),g))}", "${G.rideJob?'':'· '+esc(roadTrip()?roadTrip().notice:gpsHint(outside(),g))}")
edit(1475,'Meet the driver outside. Press F or tap Get in when they arrive. Cancel before boarding for a refund.', 'Meet at the marked curb. Arrival depends on traffic. Press F or tap Get in when parked. Cancel before boarding for a refund.')
edit(1549,'Your driver meets you outside. Stay near the pickup point', 'Drivers use city lanes and signals. Follow the pin to your pickup curb. The countdown is an estimate at normal speed, including traffic delays. Stay nearby')
edit(1549,'End a ride early with <kbd>F</kbd>.','Ask to stop at the next available curb with <kbd>F</kbd>. After drop-off, follow the pin on foot. Only Express skips pickup.')