const roadTrip=()=>driving?.assist&&p?.ride===driving.id&&!G.rideJob?driving.assist:null;
const offerRoadFocus=c=>!!c&&atWheel()&&!isOpenRide(c)&&!lessonFor(c)&&!washJob&&!playerStop()&&!parkAssist&&!G.heat&&!exchange&&!G.surrender&&!p.q.length;
const guideTint=g=>g.mode==='auto'?'#72cffa':'#78dfb8';
const roadName=g=>g.mode==='auto'?'Auto Drive':'Focus';
function driveRestriction(c,mode){
 if(!offerRoadFocus(c)||G.accident||c.flooded||c.hp<=0||c.fuel<=0||c.removed||inSalt(c))return 'Vehicle or road unavailable.';
 if(G.task?.time||G.task?.race||G.task?.type==='race')return 'Finish the timed drive yourself.';
 if(driving?.off)return 'Start the vehicle in Drive controls.';
 if(!beltOn(c))return 'Fasten your seat belt in Drive controls first.';
 if(!roadTrip()&&(c.s<-.45||driving?.gear==='neutral'||driving?.gear==='reverse'))return 'Stop and select Drive or Auto transmission.';
 if(mode==='auto'){
  if(!hasAutoDrive(c))return 'This vehicle does not have Auto Drive.';
  if(c.hp<62||c.service<20)return 'Service the car before using Auto Drive.';
  if(c.fuel<5)return 'Auto Drive needs at least 5% charge.';
  if(G.weather==='Rain'||G.weather==='Haze')return 'Poor visibility · switch to Focus or drive manually.';
  if(!qualified(driverClass(c)))return 'A licensed driver must supervise Auto Drive.'
 }
 return ''
}
function startRoadTrip(o){
 const c=car(),g=o.route,why=driveRestriction(c,o.mode);if(why)return toast(why);
 if(!g||g.kind==='gps'&&(!G.pin||dist(g.goal,G.pin)>.3)||dist(c,g.points[0])>.4)return toast('Route changed · choose the destination again.');
 const d=controlsFor(c);d.gear='auto';d.speed=0;d.limit=o.limit;d.assist=Object.assign(g,{mode:o.mode,limit:o.limit,reason:'',strain:0,signal:0});
 c.hazards=false;c.slip=0;setTurn(c,0);if(c.build?.lamps==='off'&&(G.h<6||G.h>=20||G.weather==='Rain'))c.build.lamps='auto';
 closeAll();resetKeys();hudTimer=0;camHold=0;Sound.play('action');
 toast(roadName(g)+' · '+(g.mode==='auto'?'Supervise the drive':'Your character is driving'))
}
function stopRoadTrip(note=''){
 const g=roadTrip();if(!g)return;
 const c=car();driving.assist=null;driving.speed=0;driving.reverse=0;
 if(c){c.steer=c.slip=0;setTurn(c,0)}
 if(note)toast(note);hudTimer=0
}
function finishRoadTrip(c,g){
 c.s=0;c.braking=true;const on=checkCurb(c),a=g.end;stopRoadTrip();driving.gear='auto';
 if(g.kind==='gps'&&G.pin&&dist(g.goal,G.pin)<.5){
  if(dist(c,G.pin)<7||a.lot?.id===G.pin.id){if(L[G.pin.id]&&!G.visited.includes(G.pin.id))G.visited.push(G.pin.id);G.pin=null}
 }
 const arrival=on.reason?'Check parking · '+on.reason:a.lot?`${a.title} · ${on.rate&&!permitOn()?money(on.rate)+'/h · '+(touchMode()?'Tap Park':printedKey(boundTo('y')))+' to pay':on.rate?'Permit active':'Free'}`:a.title;
 banner(g.walk>7?'Parked · '+Math.round(g.walk)+' m walk':'Parked',arrival,2850);Sound.play('move');saveTimer=37
}
function bumpRoadSpeed(inc){
 const g=roadTrip();if(!g)return;
 const step=speedUnit()==='mph'?1.609344:1;
 g.limit=driving.limit=cl(Math.round((g.limit+inc*step)/step)*step,8,56);hudTimer=0;
 toast(roadName(g)+' · '+speedText(g.limit)+' cap')
}
function guideLine(short=false){
 const g=roadTrip(),line=[];let prev=car();
 for(let i=g.idx;i<g.points.length;i++){
  const q=g.points[i];if(i<g.points.length-1&&dist(q,prev)<(short?5.1:2.7))continue;
  line.push(q);prev=q;if(short&&q.s>g.at+77)break
 }
 return line
}
function guidanceGoal(g){return {...g.goal,n:roadName(g),col:guideTint(g),label:g.goal.n}}
function focusLoad(g,at=g.at){
 if(g.mode==='auto'||g.kind!=='gps'||at<=250)return 0;
 return Math.min(44,(at-250)*.013*(1.14-Math.min(10,p.skills.drive)*.026)*(g.limit>48?1.13:1))
}
function chargeAttention(g,delta){
 if(g.kind!=='gps'||g.mode==='auto'||g.at<=250||delta<=0)return;
 const cost=Math.min(44-g.spent,focusLoad(g)-focusLoad(g,Math.max(250,g.at-delta)));if(cost<=0)return;
 g.spent+=cost;if(G.flags.motives)changeNeed({fun:-cost});if(G.flags.biology)stress(cost*.68);
 const n=1+Math.floor(g.spent/5);if(n>g.strain){g.strain=n;moodlet('tense','A long stretch of focused driving.',1.4+Math.min(2,n*.45),Math.min(82,24+10*n))}
}
function laneClearance(c,g,view){
 const others=[],agents=[];
 for(const list of [G.cars,police])for(const b of list)if(b!==c&&!b.removed&&abs(c.x-b.x)<view+9&&abs(c.z-b.z)<view+9)others.push(b);
 for(const list of [walkers,people(),G.officers||[]])for(const a of list){
  if(a!==p&&!a.ride&&!a.lot&&!a.gone&&!a.dead&&abs(c.x-a.x)<view+6&&abs(c.z-a.z)<view+6)agents.push(a)
 }
 for(let d=.2;d<=view+.7;d+=d<6?.53:1.42){
  const q=roadSample(g,g.at+d),hit=blockedAt(c,q.x,q.z,q.a,others);
  if(hit)return {gap:Math.max(0,d-(hit.other?1.95:.45)),what:hit.other?'Traffic':'Blocked road',other:hit.other};
  q.type=c.type;
  for(const a of agents)if(inCarBounds(q,a.x,a.z,.62))return {gap:Math.max(0,d-1.64),what:'Pedestrian',other:a};
  if(g.at+d>=g.length)break
 }
 return null
}
function signalWait(c,g,e,dt){
 if(!G.flags.traffic||e.passed||e.start+1<g.at)return '';
 const left=e.stop-g.at,k=e.i+':'+e.j,signal=signalColor(e.i,e.j,e.axis),stop=stopAt(e.i,e.j);
 if(left<1.1&&abs(c.s)<.25)e.halt=(e.halt||0)+dt;
 if(stop&&!(e.halt>=.96))return 'Stop sign';
 if(!stop&&signal>=0){
  if(signal===0)return 'Red light';
  // Account for the front bumper reaching the crossing before the next phase.
  if(signal===1||left<15&&7-mod(worldTime,7)<Math.min(3,(Math.max(0,left)+4.2)/Math.max(2.6,c.s)))return 'Light changing'
 }
 if(left>13)return '';
 const lock=crossingLocks.get(k);
 if(lock&&lock!==c&&!lock.removed&&abs(lock.x-road(e.i))<11.4&&abs(lock.z-road(e.j))<11.4)return 'Yield';
 if(left<1.1||left<Math.max(1,c.s*c.s/9)){
  crossingLocks.set(k,c);e.passed=true
 }
 return ''
}
function guidedDrive(c,dt,fw,lr){
 const g=roadTrip(),d=driving;if(!g)return false;
 if(key[' ']||abs(fw)+abs(lr)>.11){stopRoadTrip('You have the wheel.');return false}
 let reason=driveRestriction(c,g.mode);
 if(g.kind==='gps'&&(!G.pin||dist(G.pin,g.goal)>.3))reason='GPS changed';
 if(reason){stopRoadTrip('Take over · '+reason);return false}
 g.age+=dt;
 const current=roadSample(g,g.at+.001),old=abs(c.s),left=g.length-g.at,weather=G.weather==='Rain'?.73:G.weather==='Haze'?.85:1;
 let target=Math.min(g.limit,localLimit(c))/3.6*weather,stop=left,what='',object=null;
 const wait=(gap,n,b)=>{if(gap<stop){stop=Math.max(0,gap);what=n;object=b}};
 const nextTurn=g.turns.find(t=>t.end>g.at),e=g.events.find(v=>!v.passed&&v.start+1>=g.at),view=Math.max(9,old*old/7.4+old*.39+6);
 if(e&&e.stop-g.at<Math.max(36,view)){
  const hold=signalWait(c,g,e,dt);if(hold)wait(e.stop-g.at,hold)
 }
 const cross=crossingGap(c);if(!current.back&&cross<view)wait(cross,'Crosswalk');
 const pause=g.gearStops.find(v=>!v.done);
 if(pause){if(pause.at-g.at<.05&&old<.2){pause.t=(pause.t||0)+dt;if(pause.t>.52)pause.done=true}if(!pause.done)wait(pause.at-g.at,'Changing direction')}
 const obstacle=laneClearance(c,g,Math.min(view,left));if(obstacle)wait(obstacle.gap,obstacle.what,obstacle.other);
 const turn=nextTurn&&nextTurn.start-g.at<Math.max(14,old*1.94)?nextTurn.side:0;
 if(g.signal!==turn||turn&&blinking(c)!==turn){setTurn(c,turn);g.signal=turn}
 const brake=G.weather==='Rain'?3.2:4.2;
 for(let i=g.idx;i<g.points.length;i++){
  const b=g.points[i],a=g.points[i-1],di=Math.max(0,a.s-g.at);if(di>view+16)break;
  target=Math.min(target,Math.sqrt(b.cap*b.cap+2*brake*di))
 }
 // Look ahead for a change of posted limit, not just the current district.
 for(let at=4;at<view+8;at+=5){const k=localLimit(roadSample(g,g.at+at))/3.6;target=Math.min(target,Math.sqrt(k*k+2*brake*Math.max(0,at-5)))}
 target=Math.min(target,Math.sqrt(2*brake*stop),stop*2.1+.04,CAR[c.type].max*.88);
 let speed=old+cl(target-old,-dt*8,dt*(g.mode==='auto'?2.44:3.06)*weather);
 let step=Math.min(stop,Math.max(0,speed)*dt);if(stop<.024)step=stop;
 const pos=roadSample(g,g.at+step);
 if(step>.00001&&blockedAt(c,pos.x,pos.z,pos.a)){step=0;what='Path blocked'}
 c.s=dt>0?step/dt*(pos.back?-1:1):0;c.braking=old>abs(c.s)+.035||abs(c.s)<.05;
 const turnStep=ad(c.a,pos.a);c.steer=mix(c.steer||0,step>.01?cl(turnStep*2.67/step,-.6,.6):0,Math.min(1,dt*8));
 if(step>0){
  const hit=moveVehicle(c,pos.x-c.x,pos.z-c.z,turnStep);
  if(hit){stopRoadTrip('Take over · path blocked');Object.assign(p,drivingPoint(c));return true}
  g.at+=step;g.idx=pos.idx;chargeAttention(g,step)
 }
 d.gearNum=electric(c)?1:cl(1+Math.floor(abs(c.s)/6.55),1,6);
 saltStep(c,dt);observeDriving(c,dt,true);finishDriveFrame(c,dt,0,old);
 if(g.at+.002>=g.length){finishRoadTrip(c,g);return true}
 const stalled=what&&old<.18&&['Traffic','Pedestrian','Crosswalk','Yield','Path blocked','Blocked road'].includes(what);
 g.wait=stalled?g.wait+dt:0;
 if(g.wait>(g.mode==='auto'?12:18)){
  stopRoadTrip('Take over · '+(object?.f?'pedestrian ahead':'route obstructed'));c.s=0;return true
 }
 const distTurn=nextTurn?Math.round(nextTurn.start-g.at):0;
 g.notice=what&&stop<Math.max(7,old*1.5)?what:pos.back?'Reversing':g.at>=g.phase?'Parking':distTurn>0?nextTurn.text+' · '+distTurn+' m':nextTurn?.text||'Follow the road';
 return true
}
