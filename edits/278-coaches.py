# One stopped bus, one driver and one handoff. Never turn a scheduled
# service into an extra parked copy, or treat a depot run as route B1.
section(2421,'function boarding175(){','function coachNotice175(',part('doors278.js'))
edit(2421,'return {key:r.key,index:v.index,unit:v.unit}',"return {key:r.key,index:v.index,unit:v.unit,...(v.deadhead278?{deadhead278:true}:{})}")
edit(2421,"publish111('Transit',b.key+' bus out of service'", "if(!b.deadhead278)publish111('Transit',b.key+' bus out of service'")
edit(3004,"'Take over '+coach.key+' bus'", "'Carjack '+coach.key+' bus'")
edit(2832,'let v=c.coach175?', 'let v=c.coach175||c.type===18&&c.ai?')
edit(2842,"c.coach175?3.59:.38", "c.coach175||c.type===18&&c.ai?3.59:.38")
edit(2842,"dist(c,p)>5.1&&(!c.coach175||", "dist(c,p)>5.1&&(!(c.coach175||c.type===18&&c.ai)||")
edit(2842,"if(occupiedCar(c)){\n  if([8,11]", "if(occupiedCar(c)){\n  if(c.type===18)return spare278(c);\n  if([8,11]")
edit(2842," if(e.walk){\n  e.delay+=dt;", """ if(e.walk){
  if(e.approach278?.length){
   const v=e.approach278[0];walkPhase+=dt*9;runAnim=.7;e.delay+=dt;
   if(dist(p,v)>.16&&e.delay<4&&walkToward(p,v,dt,3.78,.13))return;
   if(dist(p,v)>.52){endExchange();restoreCoach175(c);return}
   e.approach278.shift();e.delay=0;return
  }
  e.delay+=dt;""")
edit(2842,"if(kind==='jack'){endExchange();c.stolen=false;c.stand=true;if(c.coach175)restoreCoach175(c);return}","if(kind==='jack'){endExchange();if(c.coach175)restoreCoach175(c);return}")
edit(2842,"memory:'You took my car. Stay away from me.'", "memory:c.coach175?'I reported the bus. Stay away.':'You took my car. Stay away from me.'")
edit(2421,"b+=departList135(o,i);", "b+=departList135(o,i);if(near)b+=curbAction278(i);")
edit(2176," add('clock','Next departure',departInfo135(i),()=>busRide(i));", """ add('clock','Next departure',departInfo135(i),()=>busRide(i));
 const coach=boarding175();if(coach&&dist(coach,l)<10)add('car','Carjack '+coach.key+' bus','Stop service · Criminal offense',()=>askCoach175(coach));""")
edit(1549,'Changing platforms in a station does not cost anything.', 'Changing platforms in a station does not cost anything. At a stopped bus, E opens the transit menu. F at the front door is a separate carjacking action. It interrupts service and can bring the police.')