function travel(l,o={}){
 if(!canTravel()){toast('Stop first and finish any active ride, timed assignment or pursuit.');return}
 if(!publicStop(L[l.id]||l)||distanceToLot(outside(),l)<10)return;
 const linked=!!o.express,account=linked&&bookOfTrips().account105;
 if(!linked)o={l,type:'share',express:true,source:{}};
 const v=offer105(o);if(!ready105(v))return toast(problem105(v));
 const minutes=Math.max(1,Math.ceil(cityMinutes105(v.seconds))),fare=v.fare;
 const go=()=>{
  if(!canTravel()||!ready105(v)||!pay105(account,fare,'Vylo Express · '+l.n))return;
  const c=v.assignment.c,driver=driverOf(c),started105=now();
  closeAll();advance(minutes/60);if(G.over||inFacility())return;
  visitAt(l);rememberDestination(l);G.stat.fares++;changeNeed({comfort:8});logMemory('Express ride with '+driver.name+' to '+l.n+'.','calm');
  fileTrip105({dest:l,driver:driver.name,account105:account,product105:'express',base:v.base,fare,skip105:fare-v.base,started105,from105:v.from,done105:v.meters},c,true);
  banner(l.n,'Vylo Express · '+minutes+' min · −'+money(fare),2100);Sound.play('action')
 };
 guardTime(minutes/60,go,'',true)
}