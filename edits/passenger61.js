function tripDistance(){const j=G.rideJob,g=j&&ridePaths61.get(j);return g?Math.max(0,g.length-g.at):0}
function eta61(j){
 const g=ridePaths61.get(j);if(!g)return j.state==='waiting'?0:5;
 const speed=Math.max(3.5,Math.min(12.6,j.speed)*(busyHour()?.82:.89)*(G.weather==='Rain'?.73:G.weather==='Haze'?.85:1));
 const stops=g.events.filter(e=>e.start>g.at&&!e.passed);
 const delay=stops.reduce((n,e,i)=>n+(stopAt(e.i,e.j)?3.5:i?2.5:signalColor(e.i,e.j,e.axis)===0?4:1.1)+(e.turn?2.1:0),0);
 return Math.ceil(Math.max(1,(g.length-g.at)/speed+delay+Math.min(3,(g.length-g.at)/4)+(j.prep||0)))
}
function etaText61(j){const t=eta61(j);return '≈ '+(t>=60?Math.floor(t/60)+'m '+t%60+'s':t+' s')+' at 1×'}
function tripGoal(){
 const j=G.rideJob,c=tripCar(),riding=j.state==='riding',end=riding?j.early?j.dock:j.dest:j.pickup;
 return {...coords(end),n:rideNames[j.type]+' · '+j.driver.split(' ')[0],label:riding?j.early?'Next available curb':j.dest.n:j.state==='waiting'?'Get in the '+CAR[c?.type||0].n:'Pickup curb · '+etaText61(j),col:'#61e4c3',id:riding&&!j.early?j.dest.id:''}
}
function rideLine61(j){
 const g=ridePaths61.get(j),waiting=j.state==='waiting',riding=j.state==='riding';
 if(waiting)return 'Parked · '+usDistance44(Math.round(dist(p,j.pickup)))+' to your driver';
 const status=j.prep>0?'Getting the car':j.early?'Pulling over':g?.notice||'Finding a route';
 return (riding?j.hurry?'Priority · ':j.driver+' · ':'')+status+' · '+etaText61(j)
}
function rideHelp(){const j=G.rideJob;return j.state==='dispatch'?ridePaths61.get(j)?.notice==='Step out of the lane'?'Step out of the lane':'':j.state==='waiting'?'':esc(rideLine61(j))}
function mapFare61(j,g){
 j.route=[];let prev=tripCar();
 for(let i=g.idx;i<g.points.length;i++){
  const v=g.points[i];if(i<g.points.length-1&&dist(prev,v)<4.7)continue;
  j.route.push(coords(v));prev=v
 }
 g.mapIndex=g.idx
}
function setFareRoute61(j,c,g){
 g.mode='passenger';g.kind='gps';g.limit=j.speed*3.6;g.goal=j.state==='riding'?j.dest:j.origin;
 j[j.state==='riding'?'dock':'pickup']=coords(g.end.here);
 c.hazards=false;ridePaths61.set(j,g);mapFare61(j,g);hudTimer=0
}
function stoppingRoute61(c){
 let g=planRoad(c,'park');if(g&&g.end.arrival==='curb'&&g.length<157)return g;
 const e=legAt(c,roadFrame(c).d);if(!e)return null;
 return serviceRoute61(c,localPoint(c,curbLane-travelLane,cl(23+c.s,24,48)),false,true)
}
function planFare61(j,c){
 const riding=j.state==='riding',pin=riding?L[j.dest.id]?.entry||j.dest:j.origin;
 const g=j.early?stoppingRoute61(c):serviceRoute61(c,pin,!riding);
 if(g){setFareRoute61(j,c,g);return true}
 return false
}
function restoreFare61(){
 const j=G.rideJob,c=tripCar();if(!j||!c)return;
 j.speed=j.hurry?15.55:j.type==='taxi'?10.6:j.type==='lift'?11.4:12.5;
 if(j.state==='waiting'&&halt61(c)){j.pickup=coords(c);c.braking=c.hazards=true;return}
 if(j.state==='waiting')j.state='dispatch';
 planFare61(j,c)
}
function passengerTick61(j,dt){
 const c=tripCar(),riding=j.state==='riding';if(!c){if(riding)closeTrip();else cancelRide();return}
 if(!riding&&(G.heat||Math.min(dist(p,j.origin),dist(p,j.pickup))>90)){cancelRide();return}
 if(j.state==='waiting')return;
 j.elapsed=(j.elapsed||0)+dt;
 if(j.prep>0){j.prep=Math.max(0,j.prep-dt);return}
 const g=ridePaths61.get(j);
 if(!g){
  c.s=0;c.braking=true;
  if(!(j.retry>worldTime)){
   j.retry=worldTime+4;if(planFare61(j,c))return;
   if(!riding){cancelRide();return}
   if(!j.courtesy)toast('Traffic delay · finding another curb.');j.courtesy=true
  }
  return
 }
 g.limit=j.speed*3.6*(busyHour()&&!j.hurry?.89:1);
 runGuide61(c,dt,g);trackPassenger(c,j,dt);
 if(g.idx!==g.mapIndex)mapFare61(j,g);
 if(g.at+.002>=g.length){
  c.s=0;c.braking=true;setTurn(c,0);
  if(!halt61(c)){ridePaths61.delete(j);return}
  j.route=[];c.hazards=true;
  if(riding){startExchange(c,'drop',null,1);return}
  j.state='waiting';j.delays=0;ridePaths61.delete(j);Sound.play('horn');facePickup61(c);
  if(!touchMode())banner('Your driver is here','Press F or tap Get in · '+j.driver,2130);hudTimer=0;return
 }
 // Signal cycles are not obstructions. Never finish at a timeout or jump
 // the car to a free spot in view. Let the passenger choose a time skip.
 if(g.wait>7&&g.notice!=='Step out of the lane'){
  const next=j.early?stoppingRoute61(c):serviceRoute61(c,riding?L[j.dest.id]?.entry||j.dest:j.origin,!riding);
  if(next&&dist(next.end.here,g.end.here)>3&&g.length-g.at<46){setFareRoute61(j,c,next);return}
  g.wait=0;j.delays=(j.delays||0)+1;
  if(j.delays>=3){
   if(!riding){cancelRide();toast('The curb is blocked · pickup refunded.');return}
   if(!j.courtesy){j.courtesy=true;toast('Traffic delay · skip the rest of your ride for free.')}
  }
 }else if(abs(c.s)>2.4&&g.wait===0)j.delays=0
}
function release61(c,j){
 c.serviceRide=false;c.door=0;c.hazards=false;setTurn(c,0);
 const r=roadFrame(c),edge=legAt(c,r.d);
 if(!edge){c.s=0;c.stand=true;c.braking=true;return}
 c.stand=false;c.turnTo=null;c.plan=null;c.stall=0;c.cruise=j.speed;
 c.d=r.d;c.ix=edge.I;c.iz=edge.J;
 if(j.state==='dispatch'&&abs(r.offset)<4.6){c.ai=true;c.returnNav=null;return}
 c.ai=false;c.stand=true;c.braking=true;c.s=0;
 c.returnNav={...lanePoint(edge,Math.min(SPAN-13,alongLeg(edge,c)+9)),merge61:true};c.departAt=worldTime+2.4
}
function merge61(c){
 if(!G.flags.traffic){if(c.transient&&dist(c,p)>198)c.removed=true;return}
 if(G.cars.some(b=>b!==c&&!b.removed&&dist(c,b)<15&&abs(roadFrame(b).offset)<4.9&&abs(ad(c.a,b.a))<1.25))return;
 c.turnTo=coords(c.returnNav);c.returnNav=null;c.ai=true;c.stand=false;c.braking=false;setTurn(c,-1)
}