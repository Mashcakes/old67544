# Route previews are read-only. A request claims the quoted driver only once
# the offer is accepted. No route arrays or UI state go into the fare book.
before(2188,part('timing105.js')+'\n'+part('supply105.js')+'\n'+part('meter105.js'))
edit(1475,'return {saved:ids(v?.saved,500),recent:ids(v?.recent,12)}', 'return {saved:ids(v?.saved,500),recent:ids(v?.recent,12),account105:!!v?.account105,log105:arr(v?.log105).filter(t=>t?.to&&t?.driver).slice(0,20).map(receipt105)}')
edit(1091,'if(trip.street77&&typ===', 'Object.assign(g.rideJob,readMeter105(trip));\n if(trip.street77&&typ===')
section(2188,"function quote(l,type='share'){",'function visitAt(l){', '''function quote(l,type='share',distance=routeLen(outside(),l)){
 return fare105(distance,type)
}
const hurryFee=j=>Math.max(1,Math.round(j.base*.32*remaining105(j)));
const skipFee=j=>j.type==='lift'||j.courtesy||j.early?0:Math.round(Math.max(5,j.base*.82)*remaining105(j));
function travelPrice(l){const base=quote(l);return base+skipFee({base})}''')
edit(1475,'fare=quote(l,o.type);', 'fare=quote(l,o.type,d);')
# Express uses the same offer as the physical ride, including time to pickup.
section(2188,'function travel(l){','function rideShare(l)',part('express105.js'))
edit(1576,"function arrivalHint(l,mode,d,hail=false){\n const minutes=fareMinutes61(mode,d,hail),when=now()+minutes/60;", "function arrivalHint(l,mode,d,hail=false,minutes=fareMinutes61(mode,d,hail)){\n const when=now()+minutes/60;")
edit(1576,"'Est. arrival ')+clock(when)","'Est. arrival ')+usClock44(when)")
edit(1576,"' · Closed then, opens '+clock(l.hours[0])", "' · Closed then, opens '+usClock44(l.hours[0])")
edit(1576,"' · Closes '+clock(l.hours[1])", "' · Closes '+usClock44(l.hours[1])")
edit(1576,"' at '+clock(plan.start)", "' at '+usClock44(plan.start)")
# Keep quoted, elapsed, and skipped city minutes on the same clock. The
# passenger can still wait at a parked car for as long as they choose.
edit(2179,'function cityRate63(){', '''function cityRate63(){
 if(G.rideJob&&(G.rideJob.state!=='waiting'||exchange?.kind==='board'))return cityMinutes105(1)/60;''')
edit(2425,"(G.weather==='Rain'?1.32:1)*opt.timeScale/2", "(G.weather==='Rain'?1.32:1)*cityMinutes105(1)")
edit(2425,'advance(eta61(j)*opt.timeScale/120);','advance(cityMinutes105(eta61(j))/60);')
# A curb-free block can use the cross street. Never park on a ramp or in a
# traffic lane simply because the requested door is there.
edit(2425,'const ends=curbArrivals(c,target,parked,false,true).filter(e=>{','const good=e=>{')
edit(2425,'return true\n });\n if(!ends.length)return null;\n const near=Math.min(...ends.map(e=>e.walk));', '''return true
 };
 const ends=curbArrivals(c,target,parked,false,true).filter(good);
 if(!ends.length&&!hail){
  for(const [dx,dz] of roadAxes){
   const q={x:clamp(target.x+dx*42),z:clamp(target.z+dz*42)};
   for(const e of curbArrivals(c,q,parked,false,true))if(good(e)&&e.walk<(pickup?71:91))ends.push(e)
  }
 }
 if(!ends.length)return null;
 const near=Math.min(...ends.map(e=>e.walk));''')
edit(2425,'if(c?.deck88||c?.taking88)return false;', 'if(c?.deck88||c?.taking88||c?.hire71)return false;')
edit(2425,'function dispatch61(type,source,start){', "function dispatch61(type,source,start){\n if(type==='share'&&!source.carId)return match105(start,null,'go',false);")
edit(2425,"state:waiting?'waiting':'dispatch'", "state:waiting===true?'waiting':'dispatch'")
edit(2425,"const fare=quote(l,type);if(G.cash<fare)return;const a=ridePerson(source);", """const offer=source.carId||type==='lift'?null:offer105(o);
 if(offer&&!ready105(offer))return toast(problem105(offer));
 const fare=offer?.fare??quote(l,type),account=!!offer&&bookOfTrips().account105;
 if(balance105(account)<fare)return toast('Not enough funds for this ride.');const a=ridePerson(source);""")
edit(2425,'const start=coords(p),assignment=dispatch61(type,source,start);', 'const start=coords(p),assignment=offer?.assignment||dispatch61(type,source,start);')
edit(2425,"if(!spend(fare,rideNames[type]+' · '+l.n))return;", "if(!pay105(account,fare,(offer?service105(offer.product):rideNames[type])+' · '+l.n))return;")
edit(2425,'if(g)setFareRoute61(j,c,g);if(j.prep)c.s=0;', '''if(offer){
  j.product105=offer.product;j.speed=offer.speed;j.account105=account;j.from105=offer.from;j.started105=now();
  j.first105=offer.pickup;j.time105=offer.ride;j.quoted105=offer.meters;j.stageStart105=0;
  j.charge105=0;j.done105=0;j.left105=1;saveTimer=38
 }
 if(g)setFareRoute61(j,c,g);if(j.prep)c.s=0;''')
section(2425,'function eta61(j){','function tripGoal(){', '''function eta61(j){
 if(j.state==='waiting')return 0;
 const g=ridePaths61.get(j);if(!g)return Math.max(3,Math.round((j.missing105||0)/8));
 return seconds105(g,tripCar(),j.speed,j.hurry)+(j.prep?Math.ceil(j.prep):0)
}
function etaText61(j){
 if(!ridePaths61.has(j))return 'Recalculating';
 const left=eta61(j);return cityClock105(left)+' · '+duration105(left)
}''')
edit(2425,"g.kind='gps';g.limit=j.speed*3.6;g.goal=", "g.kind='gps';g.limit=j.speed*3.6;startLeg105(j,g);g.goal=")
edit(2425,"j.speed=j.hurry?15.55:j.type==='taxi'?10.6:j.type==='lift'?11.4:12.5;", "j.speed=j.hurry?15.55:j.type==='lift'?11.4:cruise105(j.product105||(j.type==='taxi'?'taxi':'go'),c);")
edit(2425,'runGuide61(c,dt,g);trackPassenger(c,j,dt);', '''const last=g.at;runGuide61(c,dt,g);trackPassenger(c,j,dt);
 if(riding){
  j.done105=(j.done105||0)+Math.max(0,g.at-last);j.left105=remaining105(j);j.missing105=g.length-g.at;
  if(j.product105==='comfort')changeNeed({comfort:dt*.16})
 }''')
edit(2425,"j.state='riding';c.hazards=false;j.prep=0;", "j.state='riding';j.stageStart105=j.elapsed||0;c.hazards=false;j.prep=0;")
edit(2425,"closeTrip();if(amount)transact(amount,'Canceled pickup');", "closeTrip();if(amount)refund105(j,amount);")
edit(2425,"closeTrip();if(early){Object.assign(p,q);", "if(j.type!=='lift')fileTrip105(j,c,skip);closeTrip();if(early){Object.assign(p,q);")
edit(2425,"if(!spend(fee,'Priority pace'))return;j.hurry=true;", "if(j.early||tripDistance()<40||!pay105(j.account105,fee,'Priority pace'))return;j.charge105=fee;j.hurry=true;")
edit(2425,"const guide=ridePaths61.get(j),spot=guide?.end.here;", "if(j.early)return toast('Already pulling over.');\n const guide=ridePaths61.get(j),spot=guide?.end.here;")
edit(2425,"advance(fareMinutes61(j.type,routeLen(c,pin))/60);if(G.rideJob!==j)return;Object.assign(c,drivingPoint(place.here));", "const meters=routeLen(c,pin);advance(cityMinutes105(meters/8)/60);if(G.rideJob!==j)return;j.done105=(j.done105||0)+meters;c.km+=meters*.001;delete c.deck88;Object.assign(c,drivingPoint(place.here));")
edit(2425,"if(fee&&!spend(fee,'Skip ride'))return;", "if(fee&&!pay105(j.account105,fee,'Skip ride'))return;j.skip105=fee;")
edit(2425,'c.km+=remaining*.001;Object.assign(c,drivingPoint(target));', 'c.km+=remaining*.001;j.done105=(j.done105||0)+remaining;delete c.deck88;Object.assign(c,drivingPoint(target));')
edit(2425,"j.courtesy?' · Free':' +'+money(skipFee(j))", "!skipFee(j)?' · Free':' +'+money(skipFee(j))")
edit(2425,"let list=[];if(j.type!=='lift'&&!j.hurry)", "let list=[];if(j.early)return [['e','Ride details',()=>show('trip')]];if(j.type!=='lift'&&!j.hurry&&tripDistance()>40)")
# A highway pickup cancellation returns the car to the correct deck.
edit(2425, 'const r=roadFrame(c),edge=legAt(c,r.d);', '''if(c.deck88){const road=directed88(c);if(road){Object.assign(c,{stand:false,ai:true,d:road.d,ix:road.I,iz:road.J,cruise:Math.max(12,j.speed),turnTo:null,stall:0});return}}
 const r=roadFrame(c),edge=legAt(c,r.d);''')
# Requests at the window of a street taxi stay distinct from app bookings.
edit(2188,"c.stand=false;c.hazards=false;\n setFareRoute61(j,c,g)","c.stand=false;c.hazards=false;j.started105=now();j.from105=district(c.x,c.z);j.product105='taxi';\n setFareRoute61(j,c,g)")