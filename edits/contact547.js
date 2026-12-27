// The officer can feel a rear impact without having seen the driver's face.
// The vehicle is known; identifying a driver still takes a witness or contact.
const taps547=new WeakMap();
function radio547(unit,line){unit.driverLine=line;unit.lineUntil=worldTime+3.8;hudTimer=0}
function stopReason547(s){
 if(s.event.kind==='Patrol car contact')return 'You clipped the patrol car. Tell me if you need medical help';
 if(s.event.kind==='Municipal vehicle damage')return 'We need to document the crash. Let me know if anyone is hurt';
 return ''
}
function contact547(c,u,atFault,v,hit){
 if(u.type!==8||!occupiedCar(u)||!u.patrol&&!u.pursuit||u.own||u.stolen||u.vacant||hit.environment||watching||G.rideJob||lessonFor(c)||!samePlane321(u,c))return false;
 if(v<.78)return true;
 const last=taps547.get(u);
 if(last&&last.c===c&&worldTime-last.at<1.55)return true;
 const repeat=last&&last.c===c&&worldTime-last.at<14;
 taps547.set(u,{c,at:worldTime});
 if(G.heat||playerStop()||!onBeat(u)||G.accident||exchange){
  radio547(u,G.heat?'Pull over. Stop the vehicle!':'Stop and keep the lane clear.');return true
 }
 if(atFault!==c&&v>3.7||v<=3.7&&abs(c.s)<Math.max(.9,abs(u.s)*.84)){
  u.stopFor=worldTime+4.6;u.braking=true;radio547(u,'Unit involved in a collision. Checking for injuries.');
  if(v>=4)recordCase('Collision',driverOf(u).name,'Patrol contact · no finding against driver');return true
 }
 if(v<2.55&&!repeat){u.stopFor=worldTime+2;u.braking=true;radio547(u,'Watch your distance, please.');return true}
 const name=driverOf(u).name,damage=atFault===c&&v>=5.1;
 const notes=observeCrime(c,1,{vehicle:c,driver:u}).filter(x=>x.radio!==u.id);
 const view=eyes321(u,c,12)?view510(u,c,c,false,false,''):{};
 notes.unshift({id:'driver'+u.id,name,radio:u.id,unit:true,call:true,filed:true,failed:false,person:!!view.person,vehicle:true,shape510:true});
 for(const n of notes){n.call=n.filed=!!n.unit;n.failed=false}
 const event=logDispatch(damage?'Municipal vehicle damage':'Patrol car contact',c,{player:p.id,reviewer:name,reported:true,witnessed:true,local:true,level:1,carId:c.id,vehicle:vehicleTag(c),color:c.col,registered:!!c.own,known:!!view.person,statements:notes,citation:true,charge:damage?Math.round(35+v*2.7*(1+Math.min(G.points,10)*.04)):0,points:damage?(v>16?2:1):0,status:'Signaled to pull over'});
 const s={unit:u,driver:c,event,mine:true,phase:'signal',assist:false,delay:0,age:0,elapsed:0,side:0,speed:Math.round(abs(c.s)*3.6),limit:localLimit(c)};
 attachStop(s);u.braking=true;G.lastCitation=worldTime+6.8;cruiseOff();forgetHello();recordCase('Traffic stop',event.kind,event.area);
 radio547(u,'Pull over safely and stay in the vehicle.');Sound.play('alert');stress(4);saveTimer=38;return true
}
function abandon547(c){
 const s=streetStops.find(t=>t.unit===c&&!t.mine&&!t.o);if(!s)return;
 s.driver.indicating=false;s.driver.stopFor=worldTime+1.2;
 s.event.status='Stop interrupted · officer called away';s.event.resolved=true;
 streetStops.splice(streetStops.indexOf(s),1);Object.assign(c,{response:false,pursuit:false,duty:'',stand:true,vacant:false,nav:null});
}
function door547(){
 if(p.ride||p.lot||G.surrender||exchange||held339())return [];
 const c=nearestCar();return c?.type===8&&c.vacant?[['f','Take patrol car',()=>enterCar(c)]]:[]
}
function patrolView547(o,{quick}){
 const units=[...G.cars,...police].filter(c=>c.type===8&&!c.removed&&!c.stored).sort((a,b)=>dist(a,p)-dist(b,p));
 const info=units.slice(0,8).map(c=>{
  const s=streetStops.find(v=>v.unit===c),label=s?'Stop · '+s.phase:police.includes(c)?'Responding':onBeat(c)?'On patrol':c.hot342?'Fleet alert':'Off patrol';
  return timeFact('#'+c.id+' · '+label,(occupiedCar(c)?driverOf(c).name:'Unoccupied')+' · '+(p.lot?'Outside':usDistance44(dist(c,p))))
 }).join('');
 const u=nearestCar(),s=playerStop();
 return group371('Door access',p.lot?'Go outside for street interactions.':s?'Traffic stop · '+esc(s.event.kind)+' · '+s.phase:u?'F · '+esc(vehicleTag(u))+(occupiedCar(u)?' · occupied':' · vacant'):'No stopped vehicle in reach.',action371(quick('Refresh',()=>{},'clock')))+group371('Nearby patrols','Closest eight vehicles, including parked units.',info||'<p>No units on the street.</p>')
}
