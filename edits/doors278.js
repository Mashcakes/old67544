function stopped278(b){
 if(!b||dist(p,b)>7.4||abs(b.s??b.speed)>.38)return false;
 const across=(p.x-b.x)*cos(b.a)+(p.z-b.z)*sin(b.a),forward=(p.x-b.x)*sin(b.a)-(p.z-b.z)*cos(b.a);
 // The stop sign, the driver's side and the curb door are all usable.
 // Exclude someone standing on the far sidewalk or at the rear wheels.
 return forward>-.56&&forward<6.46&&abs(across)<5.09&&dist(p,point136(b,Math.sign(across)*1.9,-3.59))<4.34
}
function boarding175(){
 if(p.lot||p.ride||p.q.length||exchange||G.rideJob||live134()||inFacility()||under126(p)||surf.rescue||G.surrender||G.task?.time||G.municipal.lesson)return null;
 let best=null;
 for(const b of near136)if(stopped278(b)&&(!best||dist(b,p)<dist(best,p)))best=b;
 return best
}
function curbAction278(i){
 const b=boarding175();return !b||dist(hub134(i),b)>10?'':`<h3>At the curb</h3>`+tile('car','Carjack '+b.key+' bus','Criminal offense · Passenger service will end',()=>askCoach175(b))
}
function approach278(c){
 // The player still needs a path to the real curb door. Round the nose
 // when starting on the operator side instead of walking through the cab.
 const side=(p.x-c.x)*cos(c.a)+(p.z-c.z)*sin(c.a);
 const via=side<1.36?[...(side<0?[localPoint(c,-1.89,5.51)]:[]),localPoint(c,1.89,5.51)]:[];
 if(![...via,sideSpot(c,1)].every(q=>canStand(q,.31)))return;
 return via
}
function startHandoff278(c,via){
 closeAll();startExchange(c,'jack',null,1);
 if(exchange?.c===c){exchange.approach278=via;exchange.duration=3.36;Sound.play('doors135')}
}
function askCoach175(b){
 const line=lines134[b.key],l=leg134(b),spot=b.age<0?place134(l.from):'toward '+place134(l.to);
 confirmBox('Carjack '+b.key+' bus '+unit252(b)+'?',`${line.name} · ${spot}. The driver and passengers will get off. Transit will withdraw this bus and report the incident. For a normal ride, cancel and use the stop.`,()=>{
  const unit=boarding175();
  if(!unit||token134(unit)!==token134(b)||unit.index!==b.index){back();return toast('The bus has moved.')}
  const c=makeCar(nextCarId(),18,unit.x,unit.z,unit.a,line.color);
  c.coach175=coachRecord175(unit);c.driver=operator253(unit);
  const via=approach278(c);
  if(blockedAt(c,c.x,c.z,c.a)||!via){back();return toast('Approach the front door on the curb side.')}
  G.cars.push(c);link134().out175[token134(unit)]=sec134()+line.loop-line.dwell;
  near136.splice(near136.indexOf(unit),1);last252.delete(token134(unit));startHandoff278(c,via)
 },'Take over bus')
}
function spare278(c){
 if(!stopped278(c))return toast('Wait for the bus to stop. Approach the front door.');
 confirmBox('Carjack the depot bus?',driverOf(c).name+' is at the wheel. This bus is out of service. The driver can report the incident.',()=>{
  const via=approach278(c);
  if(!via||!occupiedCar(c)||!stopped278(c)||c.removed||p.ride){back();return toast('Approach the front door of a stopped bus.')}
  c.coach175={key:'B1',index:0,unit:0,deadhead278:true};startHandoff278(c,via)
 },'Take over bus')
}
function restoreCoach175(c){
 if(c.coach175.deadhead278){delete c.coach175;c.ai=true;c.vacant=false;c.stand=false}
 else{
  const index=G.cars.indexOf(c);if(index!==-1)G.cars.splice(index,1);
  delete link134().out175[token134(c.coach175)]
 }
 toast('Could not reach the front door. The driver stayed on board.')
}