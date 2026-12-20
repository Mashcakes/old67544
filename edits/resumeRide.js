let trip=raw.rideJob,tripVehicle=g.cars.find(c=>c.id===trip?.carId&&!c.removed&&!c.own&&!c.loan);
if(tripVehicle&&trip.dest&&trip.pickup&&trip.origin&&['dispatch','waiting','riding'].includes(trip.state)&&!g.people[g.active].lot){
 let safe=q=>({x:num(q?.x,0,-622,444),z:num(q?.z,0,-622,444)}),typ=valid(trip.type,['share','taxi','lift'],'share');
 g.rideJob={carId:tripVehicle.id,type:typ,driver:text(trip.driver,'Driver',36),person:own(g.people,trip.person)&&trip.person!==g.active?trip.person:'',base:int(trip.base,0,0,5000),fare:int(trip.fare,0,0,5000),hurry:!!trip.hurry,state:trip.state,speed:num(trip.speed,11,4,21),origin:safe(trip.origin),dest:{...safe(trip.dest),id:own(L,trip.dest.id)?trip.dest.id:'',n:text(trip.dest.n,'Your destination')},pickup:safe(trip.pickup),dock:safe(trip.dock||trip.dest),route:arr(trip.route).slice(0,90).map(safe),stale:0,early:!!trip.early};
 g.people[g.active].ride=trip.state==='riding'?trip.carId:0;tripVehicle.ai=false;tripVehicle.vacant=false;tripVehicle.serviceRide=true;
}
for(let c of g.cars)if(c.serviceRide&&c.id!==g.rideJob?.carId){c.serviceRide=false;c.stand=true;c.s=0}