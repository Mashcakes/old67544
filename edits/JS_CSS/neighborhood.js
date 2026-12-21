// These are optional, non-graphic encounters. Use the people and vehicles
// already on the street; never invent an offender or erase a player's vehicle.
function addVehicleThreat(a,c,area,goal,add){
 if(!c.own||isOpenRide(c)||G.task||p.q.length||G.heat||!atWheel()||playerStop()||parkAssist||washJob||G.cool['vehicleGrace'+p.id]>now()||abs(c.s)>.55)return;
 const r=recordOf(a),exposure=areaWeight(area);if(!r||exposure<1.06||r.temper<.57||r.restraint>.66||!familiarity(a,p))return;
 const risk=streetRisk(area,a),incline=.3+r.temper+Math.min(.35,.08*(r.convictions||0));
 const weight=exposure*risk.personal*incline*familiarity(a,p)*(risk.late?2.6:1.3)*(risk.friend||hasBuddy(a)?.47:1);
 add({target:p.id,driverCar:c,goal,style:'surrenderRide',kind:'Carjacking',loss:0},weight)
}
function vehicleThreat(s){
 const model=CAR[s.driverCar.type].n;
 return panel('Vehicle threat',esc(s.area)+' · '+clock(G.h),`<div class="incident-lead">${portrait(s.actor)}<div><b>${esc(shortName(s.actor))}</b><span>${model}</span></div></div><div class="speech">${incidentWords(s)[1]}</div><div class="stack">${choice('Step away from the car','Let them take the vehicle · keep your belongings',()=>respondTarget('give'))}${choice('Call for help','Report the threat to dispatch',()=>respondTarget('report'))}${choice('Speak calmly','They may leave or take the vehicle',()=>respondTarget('talk'))}${choice('End the encounter','Return to the road',()=>respondTarget('leave'))}</div><p>Time is paused while you decide. If your car is taken, the fleet screen tracks its return. Recovery is free.</p>`,btn('Back',back,'fill'),'narrow','shield')
}
function resolveThreat(s,reply){
 const c=s.driverCar,a=s.actor;
 if(!G.flags.streetLife||p.id!==s.target||!c.own||c!==car()||G.rideJob||playerStop()||washJob||parkAssist||G.accident||G.heat||p.lot||c.pilot){finishScene();return}
 const r=streetRisk(s.area,a),took=abs(c.s)<.79&&dist(a,c)<4.5&&(reply==='give'||reply==='talk'&&Math.random()>cl(.36+p.skills.social*.04+r.awareness*.002+citizen(a).restraint*.27+(r.friend?.15:0),.21,.91));
 const type=took?'Carjacking':'Attempted carjacking',result=took?'Vehicle taken':'No property lost';
 s.event=logDispatch(type,c,{level:2,local:true,witnessed:true,target:p.id,carId:c.id,vehicle:vehicleTag(c),registered:true,loss:0,lostItem:-1,suspect:a.wid??-1,statements:observeCrime(a,2,{npc:a})});
 attachOffender(s.event,a);personalFallout(a,p);s.age=0;s.stage='take';s.kind=type;a.motion=0;a.react='talk';a.reactUntil=worldTime+1;
 G.cool['vehicleGrace'+p.id]=now()+72;G.cool['street_'+p.id]=now()+9;
 const record=recordOf(p);record.victim=(record.victim||0)+1;record.grace=now()+7;
 if(took){
  const side=doorSide(c,1)||1,target=freeFoot(sideSpot(c,side,1.39));
  c.s=0;c.claim=s.event.id;c.plan=null;c.turnTo=null;c.hazards=false;c.doorSide=side;cruiseOff();setTurn(c,0);delete parkingBook().parked[c.id];
  p.ride=0;Object.assign(p,target);p.a=angle(p,c);resetKeys();walkTarget=null;camMode=0;camYaw=p.a;camPitch=.23;camZoom=1;
  takeVehicle(s,c);c.takenUntil=now()+2.5;
  exchange={kind:'cede',c,side,target,time:0,duration:1.48,walk:false};
  msg('Vehicle recovery',CAR[c.type].n+' taken in '+s.area+'. Your title and cargo are safe. Press G for the case, or use Safety to file a statement.');
 }else if(reply==='talk')skill('social',.19);
 markBiasEvent(s);stress(took?16:7);changeNeed({comfort:-8});moodlet('worried',type+' in '+s.area+'. '+result+'.',6,46,p,true);
 recordCase('Personal incident',type,result+' · '+s.area);streetReaction(c);queueReport(s.event);if(reply==='report')reportScene();
 $('incoming').hidden=true;lastHello='';hudTimer=0;banner(type,result+(reply==='report'?' · Reported':' · See Safety'));saveGame(AUTO,true)
}
function recoverPersonal(c){
 c.turnTo=null;c.plan=null;c.braking=true;c.stopFor=0;c.indicating=false;c.departAt=0;c.door=0;
 const item=G.local.log.find(e=>e.id===c.claim);if(item)item.returned=true;
 recordCase('Vehicle recovery',CAR[c.type].n,'Released to owner · '+district(c.x,c.z));
 msg('Vehicle recovery',CAR[c.type].n+' recovered in '+district(c.x,c.z)+'. Cargo intact. You can now request free delivery from Vehicles.');saveTimer=38
}
function vehicleCase(e){const ride=G.cars.find(c=>c.id===e.carId);return ride?CAR[ride.type].n+(ride.claim===e.id&&ride.pilot?' · unavailable':' · recovered'):''}
function claimSummary(c){
 if(!c.claim)return '';
 const e=G.local.log.find(v=>v.id===c.claim);
 return `<div class="note"><b>${c.pilot?'Vehicle taken':'Recovered'}</b> · Case #${c.claim}<br>${c.pilot?'Temporarily unavailable · recovery update by '+dayStamp(c.takenUntil):'Free delivery until you retrieve this vehicle.'}${e&&!e.reported&&!e.resolved&&now()<e.at+24?'<div class="actions">'+btn('File a statement',()=>priorIncident(e),'small',false,'phone')+'</div>':''}</div>`
}
function afterShock(s){
 const person=recordOf(p);person.lastConcern=now();streetReaction(p);
 if(p.bio.injury>0)msg('Community support','If you need care, check Health for an assessment. You can ask a friend to stay or contact a support circle.');
 if(knownActor(s.actor))relation(s.actor.id).giveSpace=Math.max(relation(s.actor.id).giveSpace||0,now()+120)
}
function neighborhoodPause(a){
 const t=worldTime;a.idleUntil=t+rnd(1.6,4.4);
 if(!G.flags.streetLife||a.prom||a.field||dist(p,a)>48||a.reactUntil>t||crossers.has(a))return;
 const bio=recordOf(a),rush=busyHour(),breakTime=G.h>11.45&&G.h<14.4;
 if(!bio)return;
 const neighbor=walkers.find(b=>b!==a&&b.idleUntil>t&&!b.prom&&!b.field&&availableForScene(b)&&!isSceneActor(b)&&!callerBusy(b)&&dist(a,b)>.85&&dist(a,b)<2.85&&clearLine(a,b,.18));
 if(neighbor&&!rush&&a.f.personality[1]>4){
  neighbor.a=angle(neighbor,a);a.a=angle(a,neighbor);neighbor.motion=0;neighbor.react='wave';a.react=pick(['talk','wave','laugh']);
  neighbor.reactUntil=neighbor.idleUntil=a.idleUntil;bio.stress=Math.max(0,bio.stress-1.7)
 }else{
  a.react=G.weather==='Rain'?'texting':rush?'dial':breakTime?'bite':bio.fatigue>57?'stretch':G.h<11?'sip':nightLife()?pick(['talk','texting','dial']):pick(['texting','sip','wave']);
  if(a.react==='dial')a.react='call';if(a.react==='wave')a.a=angle(a,p)
 }
 a.reactUntil=a.idleUntil
}