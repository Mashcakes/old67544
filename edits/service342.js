// Service vehicles. A patrol car or an ambulance could be driven away like any
// parked car, and was logged as an ordinary "Unowned vehicle" that needed an
// eyewitness. An officer's car could not be touched at all, and getting into a
// pursuit unit left on the street put the player in a car the game could no
// longer find. Emergency vehicles now report themselves.
const fleetNote342=c=>[{id:'fleet'+c.id,name:'Fleet tracker',call:true,person:false,unit:true,vehicle:true}];
function taken342(c){
 if(c.type!==8&&c.type!==11)return changeHeat(1,'Unowned vehicle');
 c.hot342=true;
 // An officer who watched it leave from the roadside names the driver; the tracker alone names only the vehicle.
 const seen=c.seen342?[{id:'unit'+c.id,name:c.seen342,call:true,person:true,unit:true,vehicle:true,radio:c.id}]:[];delete c.seen342;
 queueReport(logDispatch('Theft of an emergency vehicle',c,{level:3,player:p.id,carId:c.id,vehicle:vehicleTag(c),statements:[...seen,...fleetNote342(c)]}));
 toast('This vehicle reports its position to dispatch.','var(--red)')
}
// A unit that is part of the pursuit becomes an ordinary car in the player's hands.
// A patrol car working someone else's traffic stop. With its officer at the other driver's window it can be
// taken; with the officer still inside, the door stays shut like any other occupied patrol car.
const atStop342=c=>c?.type===8&&streetStops.some(s=>s.unit===c&&!s.mine);
// Driving it away ends that stop. The other driver goes free; the officer is left on foot, calls it in and gives chase.
function stopTaken342(c){
 const s=streetStops.find(v=>v.unit===c&&!v.mine);if(!s)return;
 streetStops.splice(streetStops.indexOf(s),1);s.driver.indicating=false;s.driver.braking=false;
 if(!s.event.resolved){s.event.resolved=true;s.event.status='Stop abandoned · patrol car taken'}
 Object.assign(c,{response:false,reviewId:0,duty:'',nav:null,door:0});
 if(s.o&&!s.o.down){s.o.order=0;s.o.react='talk';G.officers.push(s.o);c.seen342=driverOf(c).name;toast('Officer: “Hey! Get out of that car!”','var(--red)')}
 hudTimer=0
}
function seize342(c){
 stopTaken342(c);
 if(!police.includes(c))return;
 if(c.post296)release296(c);
 police=police.filter(v=>v!==c);if(!G.cars.includes(c))G.cars.push(c);
 Object.assign(c,{pursuit:false,response:false,duty:'',nav:null,blocked:0,stopTime:0,door:0})
}
// While a stolen emergency vehicle is driven, dispatch knows where it is.
function tracker342(){
 // An officer whose car was taken rides on with the nearest other unit.
 for(const o of G.officers)if(!o.down&&!police.some(v=>v.id===o.unit)){
  const u=police.filter(v=>!v.removed).sort((a,b)=>dist(a,o)-dist(b,o))[0];if(u)o.unit=u.id
 }
 const c=car();
 // However the player came to be driving it (door, carjacking), a taken emergency vehicle reports itself once.
 if(c&&(c.type===8||c.type===11)&&c.stolen&&!c.hot342&&!c.own&&!c.loan&&G.task?.ride!==c.id)taken342(c);
 if(!c?.hot342)return;
 if(!G.heat){
  if(abs(c.s)>2&&!(c.again342>worldTime)){c.again342=worldTime+40;queueReport(logDispatch('Stolen emergency vehicle located',c,{level:3,player:p.id,carId:c.id,vehicle:vehicleTag(c),statements:fleetNote342(c)}))}
  return
 }
 const t=G.local.trail;if(t)Object.assign(t,coords(c),{lot:'',lost:0,deck88:body321(c).deck88||0});
 G.search=Math.max(G.search,22)
}
// An officer is in the car. The door does not open; trying is its own offence.
function resist342(c){
 if(c.type===11)return confirmBox('Carjack the ambulance?',driverOf(c).name+' and a paramedic are inside. Forcing an ambulance crew out is a serious felony, and the vehicle reports its own position.',()=>{closeAll();startExchange(c,'jack')},'Carjack');
 confirmBox('Try to take a patrol car?',driverOf(c).name+' is inside and armed. You will not get the door open, and trying is a felony.',()=>{
  closeAll();
  queueReport(logDispatch('Attempted carjacking of a patrol car',c,{level:3,player:p.id,statements:[{id:'unit'+c.id,name:driverOf(c).name,call:true,person:true,unit:true,vehicle:false,radio:c.id}]}));
  stress(8);toast('Officer: “Step back! Get on the ground!”','var(--red)');Sound.play('alert')
 },'Try the door')
}
