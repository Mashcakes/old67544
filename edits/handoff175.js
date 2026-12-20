// Passenger service remains on E. Taking a vehicle is an explicit, separate
// in-game choice and never credits employment, ownership or a paid ride.
function coachRecord175(v){
 const r=lines134[v?.key];if(!r||r.rail||!Number.isInteger(v.index)||!r.links[v.index]||!Number.isInteger(v.unit)||v.unit<0||v.unit>=r.count)return null;
 return {key:r.key,index:v.index,unit:v.unit}
}
function boarding175(){
 if(p.lot||p.ride||p.q.length||exchange||G.rideJob||live134()||inFacility()||under126(p)||surf.rescue||G.surrender||G.task?.time||G.municipal.lesson)return null;
 for(const b of near136){
  if(b.age>=0||b.speed>.08||b.door<.36||dist(p,b)>7.3)continue;
  const q=point136(b,1.91,-3.59),side=(p.x-b.x)*cos(b.a)+(p.z-b.z)*sin(b.a);
  if(side>1.21&&dist(p,q)<3.87)return b
 }return null
}
function askCoach175(b){
 const line=lines134[b.key],l=leg134(b);
 confirmBox('Take over the '+b.key+' bus?',`${line.name} · ${place134(l.from)}. This will end passenger service on this bus and be recorded as a hijacking. To travel normally, cancel and use the stop.`,()=>{
  const unit=boarding175();
  if(!unit||token134(unit)!==token134(b)||unit.index!==b.index){back();return toast('The bus has left the stop.')}
  const c=makeCar(nextCarId(),18,unit.x,unit.z,unit.a,line.color);
  c.coach175=coachRecord175(unit);c.driver=profile({...extra136(0),name:driverOf(c).name});
  if(blockedAt(c,c.x,c.z,c.a)||!canStand(sideSpot(c,1),.31)){back();return toast('The doorway is blocked.')}
  closeAll();G.cars.push(c);
  (link134().out175??={})[token134(unit)]=departed134(unit)+line.loop-line.dwell;
  near136.splice(near136.indexOf(unit),1);startExchange(c,'jack',null,1);Sound.play('doors135')
 },'Take over bus')
}
function restoreCoach175(c){
 const index=G.cars.indexOf(c);if(index!==-1)G.cars.splice(index,1);
 delete link134().out175[token134(c.coach175)];toast('Could not reach the door. Service continues.')
}
function coachNotice175(c){
 const b=c.coach175,stop=place134(leg134(b).from);
 publish111('Transit',b.key+' bus out of service','Disruption near '+stop+'. The next scheduled bus will take passengers.','Transit','bus'+leg134(b).from);
 camYaw=c.a;camPitch=.292;camZoom=1;camHold=1.4;shot95=null;saveTimer=38;hudTimer=0;Sound.play('doors135')
}
function disruption175(i){
 const list=service134(i).filter(r=>!r.rail&&Object.entries(link134().out175||{}).some(([key,time])=>time>sec134()&&key.startsWith(r.key+':')));
 if(!list.length)return '';
 return '<div class="note">'+list.map(r=>r.id+' · Reduced service. Next bus in '+away134(departed134(next134(r,i))-sec134())+'.').join('<br>')+'</div>'
}
function manualCoach175(c,simple){
 const e=exchange?.c===c&&exchange.kind==='jack'?exchange:null;
 const door=e?1-easeBody(portion(e.time/e.duration,.83,1)):c.open175>worldTime?easeBody(portion(c.open175-worldTime,0,.63)):0;
 coach136({...c,...c.coach175,door,speed:abs(c.s),age:0,metres:c.km*1000,steer:c.steer||0},simple)
}
function renderHandoff175(e,t){
 const c=e.c,b=c.coach175,y=-vehicleDrop(c);
 // The passengers and driver leave through the actual right-side doors.
 const person=(f,x,z,yaw,speed=1)=>{const q=point136(c,x,z);humanoid(f,q.x,q.z,yaw,t*35,speed*.51,y+.31*(1-easeBody(portion(x,.98,1.67))),1,'',f!==p.f)};
 const out=easeBody(portion(t,0,.38));person(e.driver,mix(-.64,3.08,out),-3.44+.56*out,c.a+PI*.5,out<1?1:0);
 const count=Math.min(5,(G.h>6&&G.h<19?3:2)+Number(busyHour())*2+(b.unit%2));
 for(let i=0;i<count;i++){
  const start=.01+.105*i;if(t<start||t>start+.44)continue;
  const h=(t-start)/.44,x=.24+h*4.23;
  person(extra136(1+mod(i*3+b.unit*4+b.key.charCodeAt(0),36)),x,1.57+(i%2?1:-1)*Math.max(0,h-.32)*1.9,c.a+PI*.5)
 }
 if(camMode!==1){const go=easeBody(portion(t,.39,.91));person(p.f,mix(1.86,-.648,go),-3.59+.19*go,c.a-PI*.5*(1-go),go>0&&go<1?1:0)}
}
