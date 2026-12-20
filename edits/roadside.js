// Observed moving violations are resolved at the roadside. The existing
// collision inspector and the criminal-case dispatcher remain independent.
const streetStops=[],lastJunction=new WeakMap();
const playerStop=()=>streetStops.find(s=>s.mine&&s.phase!=='leave');
// A single phase drives the street lamps, drivers, dashboard and crossing event.
function signalColor(i,j,axis){
 if(!trafficHeads.some(q=>q.i===i&&q.j===j))return -1;
 return mod(Math.floor(worldTime/7)+i+j,2)!==axis?0:mod(worldTime,7)>6.2?1:2
}
function lightAhead(c){
 if(!atWheel()||c.s<-.1||!G.flags.traffic||playerStop())return '';
 const r=roadFrame(c),i=street(c.x),j=street(c.z),to=(road(i)-c.x)*sin(r.a)-(road(j)-c.z)*cos(r.a),d=Math.max(0,to-11.34-CAR[c.type].l/2);
 if(to<9.75||d>45||r.offset<-.4||r.offset>7.5||abs(ad(c.a,r.a))>.35)return '';
 const k=signalColor(i,j,r.d%2);if(k<0)return '';
 return `<div class="light-ahead" style="color:${['#ff9787','#ffcc6d','#74dfae'][k]}">${['Red','Amber','Green'][k]} · ${Math.max(0,Math.round(d))} m</div>`
}
function roadFrame(c){
 const d=mod(Math.round(c.a/(PI/2)),4),a=d*PI/2,h=d%2===1,x=road(street(c.x)),z=road(street(c.z));
 return {d,a,offset:h?(c.z-z)*sin(a):(c.x-x)*cos(a),along:h?abs(c.x-x):abs(c.z-z)}
}
function crossedSignal(c){
 const r=roadFrame(c),i=street(c.x),j=street(c.z),axis=r.d%2,dx=road(i)-c.x,dz=road(j)-c.z,to=dx*sin(r.a)-dz*cos(r.a),key=i+':'+j+':'+r.d;
 const prev=lastJunction.get(c),same=prev?.key===key,halt=to>=10&&to<=16&&(abs(c.s)<.38||same&&prev.halt);
 lastJunction.set(c,{key,to,halt});
 // A stopped driver can turn right after yielding; continuing straight still needs a green light.
 if(same&&prev.turn){if(to>5.5){lastJunction.get(c).turn=true;return false}return c.s>0&&ad(r.a,c.a)<.24}
 if(!same||prev.to<=10||to>10||c.s<=0||r.offset<-.4||r.offset>7.5||abs(ad(c.a,r.a))>.35)return false;
 if(signalColor(i,j,axis)!==0)return false;
 if(prev.halt){lastJunction.get(c).turn=true;return false}
 return mod(worldTime,7)>.16
}
function observeDriving(c,dt,mine,sand=false){
 if(!G.flags.traffic||p.lot||c.booking||c.response||c.pilot||c.type===11&&!mine||!mine&&(!G.flags.streetLife||c.type===8||c.serviceRide||!occupiedCar(c)||dist(c,p)>76))return;
 const red=!sand&&crossedSignal(c),limit=localLimit(c),fast=!sand&&abs(c.s)*3.6>limit+2;
 c.fast=cl((c.fast||0)+dt*(fast?1:-2),0,10);
 if(!red&&(!fast||c.fast<1.4)||c.noTicket>worldTime||streetStops.some(s=>s.mine===mine)||G.heat||exchange||G.rideJob||G.accident||inFacility())return;
 const unit=patrolObserver(c);if(!unit||unit===c)return;
 speedNotice(c,unit,red?'Red light':'Excess speed')
}
function speedNotice(c,unit,reason='Excess speed'){
 const mine=c===car();if(!unit||!onBeat(unit)||c===unit||streetStops.some(s=>s.mine===mine||s.driver===c))return;
 const notes=observeCrime(c,1,{npc:mine?null:c,vehicle:c,officialOnly:true}).filter(s=>s.unit&&s.radio===unit.id);if(!notes.length)return;
 const speed=Math.round(abs(c.s)*3.6),limit=localLimit(c),charge=reason==='Red light'?84:Math.round(40+Math.max(0,speed-limit)*1.25);
 if(!mine)bindCitizen(c);
 const event=logDispatch(reason,c,{level:1,player:mine?p.id:'',actorKey:mine?'':personKey(c),charge,points:1,citation:true,registered:!!c.own||!mine,vehicle:vehicleTag(c),carId:c.id,local:true,witnessed:true,statements:notes,reported:true});
 for(const s of notes){s.call=s.filed=true;s.failed=false}event.reviewer=driverOf(unit).name;event.status='Signaled to pull over';
 const stop={event,driver:c,unit,mine,speed,limit,phase:'signal',elapsed:0,age:0,assist:!mine,side:0,delay:0};attachStop(stop);
 if(mine){rate=1;recordCase('Traffic stop',event.kind,event.area);Sound.play('alert');stress(5);forgetHello();hudTimer=0}else{c.driverLine='Let me pull over.';c.lineUntil=worldTime+3}
 return event
}
function attachStop(s){
 const c=s.unit;prepareUnit(c);c.response=true;c.duty='traffic';s.driver.fast=0;s.driver.hurried=false;s.driver.indicating=s.assist;streetStops.push(s)
}
function stopSnapshot(){return streetStops.filter(s=>s.phase!=='leave').map(s=>({event:s.event.id,driver:s.driver.id,unit:s.unit.id,speed:s.speed,limit:s.limit,phase:s.phase,mine:s.mine,assist:s.assist,delay:s.delay,signal:!!s.driver.indicating,elapsed:s.elapsed,side:s.side}))}
function restoreStops(){
 for(const v of G.restoredStops||[]){
  const event=G.local.log.find(e=>e.id===v?.event),driver=G.cars.find(c=>c.id===v?.driver&&!c.removed),unit=G.cars.find(c=>c.id===v?.unit&&c.type===8&&!c.removed);
  if(!event||event.resolved||!event.reported||!driver||!unit||driver===unit||v.mine&&driver!==car()||streetStops.some(s=>s.unit===unit||s.driver===driver))continue;
  const s={event,driver,unit,speed:int(v.speed),limit:int(v.limit,50),mine:driver===car(),phase:'signal',assist:!!v.assist,delay:num(v.delay),age:0,elapsed:0,side:0};
  attachStop(s);driver.indicating=s.assist||!!v.signal;
  if(['wait','approach','papers','check','receipt'].includes(v.phase)){
   driver.indicating=false;driver.braking=true;driver.s=0;stopPhase(s,'wait');
   if(['papers','check','receipt'].includes(v.phase)&&dist(driver,unit)<40){
    unit.s=0;sendOfficer(unit);s.goal=s.o.goal;s.side=v.side===1?1:-1;
    Object.assign(s.o,freeFoot(sideSpot(driver,s.side)),{emerging:0});s.o.a=angle(s.o,driver);unit.door=0;
    requestPapers(s);if(v.phase!=='papers')showDriverPapers(s);if(v.phase==='receipt')reviewStop(s);
    s.elapsed=num(v.elapsed,0,0,45)
   }
  }
 }delete G.restoredStops
}
function stopPhase(s,phase){s.phase=phase;s.elapsed=0;hudTimer=0}
function yieldDrive(c,dt,fw,lr){
 const s=playerStop();if(!s||s.driver!==c)return false;
 if(s.phase==='signal'&&!s.assist)return false;
 if(s.phase==='signal'&&(abs(lr)>.18||abs(fw)>.1||key[' '])){s.assist=false;c.indicating=false;return false}
 if(s.phase==='signal'){
  const old=abs(c.s);steerAside(s,dt);energyTick(c,dt,old);saltStep(c,dt);
  if(camHold<=0&&opt.autocam&&camMode!==2)camYaw+=ad(camYaw,c.a)*cl(dt*4.2,0,1)
 }else{c.braking=true;c.s=0}
 Object.assign(p,{x:c.x,z:c.z,a:c.a});return true
}
function steerAside(s,dt){
 const c=s.driver,r=roadFrame(c),clear=r.along>18.6,shift=cl(5.97-r.offset,-5,7),ready=clear&&abs(shift)<.29&&!checkCurb(c).reason;
 const heading=r.a+(clear?cl(shift*.29,-.35,.35):0),turn=cl(ad(c.a,heading),-dt*1.42,dt*1.42);
 const i=street(c.x),j=street(c.z),to=(road(i)-c.x)*sin(r.a)-(road(j)-c.z)*cos(r.a),gap=crossingGap(c);
 let goal=ready?0:clear?Math.min(5.2,2.75+abs(shift)):5.8;
 s.yielding=false;
 if(!ready&&to>10&&to<23){
  if(abs(c.s)<.38&&to<13.4+CAR[c.type].l/2)s.halt=(s.halt||0)+dt;
  if(signalColor(i,j,r.d%2)===0||stopAt(i,j)&&!(s.halt>.83)){
   goal=Math.min(goal,Math.max(0,(to-11.8-CAR[c.type].l/2)*1.55));s.yielding=true
  }
 }else s.halt=0;
 if(gap<11&&!ready){goal=Math.min(goal,Math.max(0,gap*1.3));s.yielding=true}
 c.braking=c.s>goal;c.s+=cl(goal-c.s,-dt*9,dt*2.8);if(c.fuel<=0||c.hp<=0)c.s=0;
 const d=c.s*dt,x=sin(c.a+turn)*d,z=-cos(c.a+turn)*d;
 if(c.s>.001&&blockedAt(c,c.x+x,c.z+z,c.a+turn)){c.s=0;s.wait=(s.wait||0)+dt}
 else if(c.s>.001)moveVehicle(c,x,z,turn);
 c.indicating=true;const km=abs(c.s)*dt*.001;c.km=(c.km||0)+km;
 if(s.mine){G.stat.km+=km;c.service=cl((c.service??100)-km*4,0,100)}
}
function followDriver(s,dt){
 const u=s.unit,c=s.driver,space=CAR[c.type].l*.5+4.8,d=dist(c,u),behind=localPoint(c,0,-space),gap=dist(behind,u),waiting=s.phase!=='signal';
 if(waiting&&(gap<2||d<9.2||s.elapsed>3.8&&d<27||s.elapsed>9&&d<49)){
  u.s=Math.max(0,u.s-14*dt);u.braking=true;
  if(u.s<.08){u.s=0;sendOfficer(u);stopPhase(s,'approach')}return
 }
 const aim=clearLine(u,behind,.65)?behind:(streetRoute(u,behind).find(q=>dist(q,u)>4)||behind);
 const angleTo=ad(u.a,angle(u,aim)),da=cl(angleTo,-dt*2.22,dt*2.22);
 const goal=d<space?0:abs(angleTo)>1.44?2.2:abs(angleTo)>.63?5:cl((gap-1.12)*.94+abs(c.s)*.91,0,28);
 u.braking=u.s>goal+1;u.s+=cl(goal-u.s,-dt*13,dt*8.8);
 const n=Math.min(u.s*dt,Math.max(0,d-5.45)),dx=sin(u.a+da)*n,dz=-cos(u.a+da)*n;
 if(n&&blockedAt(u,u.x+dx,u.z+dz,u.a+da)){u.s=0;return}
 moveVehicle(u,dx,dz,da)
}
function roadCamera(){
 const s=playerStop();if(!s||!opt.autocam||camMode!==0||camHold>.4||s.phase==='signal'||s.phase==='wait'||!s.o)return false;
 const c=s.driver,side=s.side||-1;camera({x:c.x,y:.83,z:c.z},c.a-side*1.22,.335,Math.max(6.46,4.15*H/W),1.92);return true
}
function stopLabels(){if(p.lot||!opt.bubbles)return;for(const s of streetStops){if(s.phase==='leave'||s.mine&&s.o&&s.phase!=='approach')continue;const a=s.o||s.unit;
 screenLabel(a,s.o?2.12:2.41,s.o?s.event.reviewer:'Traffic patrol',s.mine?'#a7d7ff':'#d6d7f9',s.mine&&s.phase==='signal'?'Pull over safely':s.event.kind,null,41)
}}
function drawStopOfficers(){if(p.lot)return;for(const s of streetStops){const o=s.o;if(!o||!visible(o,1))continue;humanoid(o.f,o.x,o.z,o.a,o.ph,o.motion,0,1,o.react||'')}}
function requestPapers(s){s.o.react='talk';s.event.reviewer=s.o.f.name;s.event.known=true;s.event.status='Driver identified · documents requested';stopPhase(s,'papers')}
function showDriverPapers(s){s.event.status='Reviewing documents';s.o.react='texting';stopPhase(s,'check')}
function reviewStop(s){
 const v=s.mine?residentCard():recordOf(s.event.actorKey),first=!v?.warnings&&!v?.lastTicket&&(!s.mine||!G.points)&&!G.local.log.some(e=>e!==s.event&&(s.mine?e.player===p.id:e.actorKey===s.event.actorKey)&&e.citation&&e.resolved);
 s.corrections=[];
 if(s.mine&&v.license<G.day)s.corrections.push('license');
 if(s.mine&&s.driver.own&&vehicleTerm(s.driver)<G.day)s.corrections.push('registration');
 const docs=s.corrections.join(' and ');
 s.warning=!!(first&&s.event.kind==='Excess speed'&&s.speed<=s.limit+8);s.fix=docs;
 s.notice=(s.warning?'Written warning · no speeding fine.':'Citation · '+money(s.event.charge)+' due day '+(G.day+3)+'.')+(docs?' Renew your '+docs+' within 3 days.':'');
 s.event.status='Decision ready · awaiting receipt';s.o.react='paper';stopPhase(s,'receipt')
}
function recordStop(s){
 const e=s.event;if(e.resolved)return;
 if(s.warning){e.status='Written warning · no charge';if(s.mine){const d=residentCard();d.warnings++;d.lastWarning=G.day;recordCase('Warning',e.kind,e.area)}else{const r=recordOf(e.actorKey);if(r)r.lastTicket=now()}}
 else{e.status='Citation issued · '+money(e.charge);if(s.mine)addRoadTicket(s);else issueNPCTicket(e,e.charge,1)}
 if(s.mine){for(const k of s.corrections)addRoadTicket(s,k);msg('Palmera Traffic Court',e.kind+' · '+e.area+'. '+s.notice+' '+(s.warning&&!s.fix?'Drive safely.':'Open Fines & reports to respond.'));toast('Stop complete. You may go.','var(--green)');saveTimer=39}
 e.resolved=true;finishStop(s)
}
function finishStop(s){
 s.driver.indicating=false;s.driver.noTicket=worldTime+24;s.driver.fast=0;
 if(!s.mine)s.driver.stopFor=worldTime+1.7;
 if(s.o){s.o.motion=0;s.o.react='';s.o.path=[]}stopPhase(s,'leave')
}
function releasePatrol(s){s.driver.indicating=false;s.unit.door=0;departUnit(s.unit);streetStops.splice(streetStops.indexOf(s),1);hudTimer=0;if(s.mine&&s.event.status.endsWith('no citation')&&!s.warning)toast(s.event.status)}
function stopActions(s){
 if(s.phase==='signal'&&!s.assist)return [['e','Assisted pull-over',()=>{s.assist=true;resetKeys();s.driver.indicating=true;hudTimer=0}],['r',s.driver.indicating?'Right signal on':'Signal manually',()=>{s.driver.indicating=!s.driver.indicating;hudTimer=0}]];
 if(s.phase==='papers')return [['e','Present documents',()=>showDriverPapers(s)]];
 if(s.phase==='receipt')return [['e',s.warning&&!s.fix?'Accept warning':'Receive citation',()=>recordStop(s)]];
 return []
}
function stopCaption(s){
 const reason=s.event.kind==='Red light'?'Crossed on red':s.speed+' km/h in a '+s.limit+' zone',text={signal:s.assist?'Right signal on · pulling over when clear.':s.delay>12?'Pull over now. Continuing may lead to a pursuit.':'Clear the intersection. Pull to the right and stop safely.',wait:'Stay in the vehicle. The patrol is stopping.',approach:'Stay seated while the officer approaches.',papers:'“'+reason+'. Please show your license, registration and proof of insurance.”',check:'Checking your documents and driving record…',receipt:(s.notice||'')+(s.warning&&!s.fix?'':' Receipt is not an admission.')};
 return [s.o?s.event.reviewer:'Traffic stop · '+reason,text[s.phase],stopActions(s)]
}
function roadsideTick(dt){
 for(const s of [...streetStops]){
  const c=s.driver,u=s.unit,o=s.o;s.age+=dt;s.elapsed+=dt;
  if(u.removed||c.removed||u.hp<=0||s.mine&&(car()!==c||G.heat||G.accident||exchange)||!s.mine&&dist(p,c)>164){
   if(!s.event.resolved){s.event.resolved=true;s.event.status='Stop ended · no citation'}releasePatrol(s);continue
  }
  if(s.phase==='leave'){
   if(!o||s.elapsed>10||dist(o,s.goal||o.goal)<.44){releasePatrol(s);continue}
   walkToward(o,s.goal||o.goal,dt,2.19,.36);continue
  }
  if(s.phase==='signal'){
   if(!s.mine)steerAside(s,dt);
   const r=roadFrame(c),still=abs(c.s)<.35;s.quiet=still?(s.quiet||0)+dt:0;
   if(!s.assist&&abs(c.s)>6)s.delay+=dt;
   if(s.mine&&s.delay>20&&!s.assist){
    const e=s.event;e.status='Failed to yield · referred';e.resolved=true;
    const entry=logDispatch('Failure to yield',c,{level:1,player:p.id,carId:c.id,vehicle:vehicleTag(c),statements:e.statements.map(v=>({...v}))});queueReport(entry);releasePatrol(s);continue
   }
   if(s.quiet>.57&&(c.hp<=0||c.fuel<=0||!(s.assist&&s.yielding)&&(r.along>11&&r.offset>4.43||s.wait>.53||s.quiet>4.3))){c.s=0;c.braking=true;c.indicating=false;s.event.status='Vehicle stopped';stopPhase(s,'wait')}
   else if(s.mine&&s.assist&&s.age>19&&r.along>12){s.assist=false;c.indicating=false;s.age=0;toast('Choose a safe stopping place or retry assisted parking.')}
   else if(!s.mine&&s.age>19){c.s=0;stopPhase(s,'wait')}
  }
  if(!o){followDriver(s,dt);if(s.phase==='wait'&&s.elapsed>14){s.event.status='Stop interrupted · no citation';s.event.resolved=true;releasePatrol(s)}continue}
  if(o.emerging>0){officerTick(o,u,dt,c);s.goal=o.goal;continue}
  if(s.phase==='approach'){
   if(!s.side)s.side=doorSide(c,-1)||1;
   const at=freeFoot(sideSpot(c,s.side));
   if(dist(o,at)>.52&&s.elapsed<11){walkToward(o,at,dt,2.32,.34);continue}
   if(dist(o,c)>4){s.event.status='Stop interrupted · no citation';s.event.resolved=true;finishStop(s);continue}
   o.motion=0;o.a=angle(o,c);requestPapers(s)
  }else if(s.phase==='papers'&&!s.mine&&s.elapsed>1.6)showDriverPapers(s);
  else if(s.phase==='check'&&s.elapsed>3.4)reviewStop(s);
  else if(s.phase==='receipt'&&!s.mine&&s.elapsed>2)recordStop(s)
 }
}
function readTicket(t){if(!t||!t.id)return null;return {id:int(t.id),speed:int(t.speed),limit:int(t.limit),car:int(t.car),kind:valid(t.kind,['license','registration','moving'],'moving'),marks:int(t.marks,0,0,3),answered:!!t.answered,reviewed:!!t.reviewed,area:text(t.area,'Palmera',48),officer:text(t.officer,'Patrol',48)}}
function addRoadTicket(s,fix=''){
 const e=s.event;trafficFine(fix?30:e.charge,fix?'Correct expired '+fix:e.kind,0);
 G.fines.at(-1).ticket={id:e.id,speed:s.speed,limit:s.limit,kind:fix||'moving',car:s.driver.id,marks:fix?0:1,area:e.area,officer:e.reviewer}
}
function recordPoints(f){const t=f.ticket;if(!t||t.answered)return;t.answered=true;if(t.marks){G.points=cl(G.points+t.marks,0,120);G.local.lastPoint=G.day}}
function correctTicket(kind,id=0){for(const f of G.fines){const t=f.ticket;if(!t||t.kind!==kind||id&&id!==t.car||t.answered||f.late||f.paid)continue;f.paid=true;f.amount=0;t.answered=true;recordCase('Correction',f.name,'Corrected · no charge');msg('Traffic Court','Correction accepted. '+f.name+' · dismissed.')}}
const ticketButton=f=>btn('Review',()=>show('trafficHearing',{f}),'small',false,'scales');
V.trafficHearing=o=>{
 const f=o.f,t=f.ticket,fix=t.kind!=='moving',here=p.lot==='benchHall'&&counterOpen(L.benchHall),e=G.local.log.find(a=>a.id===t.id);
 let h=`<div class="bureau-head"><small>PALMERA TRAFFIC COURT · #${t.id}</small><strong>${esc(f.name)}</strong><p>${esc(t.area)} · ${esc(t.officer)}</p></div>${timeFact('Balance',money(f.amount))}${timeFact('Respond by','Day '+f.due)}`;
 if(!fix&&f.name==='Excess speed')h+=timeFact('Recorded / posted',t.speed+' / '+t.limit+' km/h');
 if(fix)h+='<p>Renew at Motor Vehicles before payment or the due date to have this correction dismissed.</p>'+btn('Motor Vehicles',()=>openMap('motorOffice'),'fill',false,'pin');
 else if(!t.answered)h+='<p>Payment accepts the citation and applies the driving point. To dispute it, visit the courthouse before the deadline. A judge will review the recorded evidence. Missing the deadline adds a late fee.</p>'+(here?btn('Attend hearing · 30 min',()=>{
  if(!counterOpen(L.benchHall)||t.answered||f.paid)return;
  const data={category:'hearing',title:'Traffic hearing',speaker:'Traffic court',lines:['Calling citation '+t.id+'.','Reviewing the officer’s statement.','The court is ready to rule.'],motions:['notes','speaking','notes'],seconds:8};
  livedStep('notes','Traffic hearing',.5,0,closestFixture(['case','counter']),data,()=>{
   if(f.paid||t.answered)return;const confirmed=e?.statements.some(s=>s.unit&&s.filed&&!s.failed)&&e.known&&e.carId===t.car&&(f.name!=='Excess speed'||t.speed>t.limit);
   if(!confirmed){t.answered=true;f.paid=true;f.amount=0}else recordPoints(f);
   t.reviewed=true;const ruling=confirmed?'Upheld · '+money(f.amount)+' due day '+f.due:'Dismissed · insufficient record';recordCase('Traffic hearing',f.name,ruling);msg('Traffic Court',ruling);banner('Traffic ruling',ruling)
  })
 },'primary fill',!!p.q.length):btn('Find courthouse',()=>openMap('benchHall'),'fill',false,'pin'));
 else h+=`<p>${t.reviewed?'Upheld in court.':'Citation accepted.'} ${t.marks?'Driving point recorded.':''} Pay the remaining balance in Fines &amp; reports.</p>`;
 return panel('Citation review','Traffic division',h+lawLink(),btn('Back',back,'fill'),'narrow','scales')
};
