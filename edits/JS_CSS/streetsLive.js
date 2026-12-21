// Select a situation only from people already in this save and physically
// present. There is deliberately no fallback spawner when a street is empty.
const nightLife=(h=G.h)=>h>=21||h<5;
const streetContext=()=>car()?abs(car().s)>1?'In transit. Road conditions and speed matter.':'Stopped in traffic. People nearby can approach your car.':nightLife()?'Late hours. Nightlife, isolation and impairment can change the mix of incidents.':busyHour()?'Rush hour. Commuters and busy entrances change street activity.':G.h<10?'Morning. Commuters and opening businesses bring foot traffic.':'Local schedules, nearby people and your condition affect who approaches.';
function weightedPick(rows){
 let total=rows.reduce((t,r)=>t+Math.max(0,r[1]),0);if(!total)return null;
 let roll=Math.random()*total;for(let [x,w] of rows)if(w>0&&(roll-=w)<0)return x;return null
}
function availableForScene(a){return !!a&&!a.gone&&!a.dead&&!a.ward&&!a.down&&!a.ride&&!detained(a)&&!a.inCare&&!a.inCustody}
function candidate(a){
 // Sleep and work advance the calendar without advancing the animation clock.
 const established=worldTime>=(a.arrivedAt||0)+3.6||now()-(a.arrivedGame??now())>=.12;
 return established&&availableCivilian(a)&&availableForScene(a)&&!a.atRest&&!silenced(a)&&!isSceneActor(a)&&!a.unit&&a!==p
}
function inclination(a,area,late=nightLife()){
 const k=personKey(a),r=citizen(a);if(!r||r.next>now()||householdKey(k)||a.role==='Staff'||a.role==='Resident'||a.id==='vance'||a.unit||a.ride||a.ward||detained(a)||r.care||a.seated||knownActor(a)&&isOnDuty(a))return 0;
 const b=a.bio,stress=b?.stress??r.stress,energy=a.need?.energy??100-r.fatigue,relationRisk=knownActor(a)&&relation(a.id).tension>35?.04:0;
 const habit=Math.min(.18,(r.convictions||0)*.04+(r.influence||0)*.013);
 const pressure=Math.min(.13,Math.max(0,stress-46)*.0018+(cashOn(k)<20?.02:0)),impulse=.47*r.temper+.4*(1-r.restraint)+pressure+habit+relationRisk;
 if(impulse<.32||energy<9||r.grace>now()||r.sense>.78&&impulse<.68)return 0;
 const occupied=G.flags.lifeSimSchedules&&a.wid!=null&&mod(G.h-r.shift,24)<8;
 return cl((impulse-.28)**2*1.8*(.8+areaWeight(area)*.25)*(late?1.15:.85)*(occupied?.56:1),.004,.88)
}
function familiarity(a,b){
 if(!knownActor(a)||!knownActor(b))return 1;
 const rel=G.rels[[a.id,b.id].sort().join(':')];
 return rel?.met?cl(1-rel.trust*.012+rel.tension*.003,.07,1.12):1
}
function vulnerability(a,actor,others){
 const r=recordOf(a),f=a.f,c=a.bio?streetCondition(a):{presence:cl(27+(trainingLevels[f.training]?.[2]??19)+f.personality[2]*2+(f.height-1)*106-(r?.fatigue||0)*.19,6,98),awareness:cl(86-(r?.fatigue||0)*.45-(r?.stress||0)*.18,7,99)};
 let crowd=0,protectedByFriend=false;
 for(let b of others){if(b===actor||b===a||dist(a,b)>8)continue;crowd++;if(knownActor(a)&&knownActor(b)&&G.rels[[a.id,b.id].sort().join(':')]?.trust>32)protectedByFriend=true}
 const w=(1.44-c.presence*.009-c.awareness*.0035)*(protectedByFriend?.53:1)*cl(1.2-crowd*.065,.62,1.2);
 return cl(w,.15,1.8)*familiarity(a,actor)
}
function incidentCandidates(a,near,area,interior=false,remote=false){
 const late=nightLife(),peak=busyHour(),weekend=mod(G.day-1,7)>=4,rows=[],l=interior?L[p.lot]:null,limit=remote?3.7:interior?6.7:14.5;
 const rr=recordOf(a),u=rr?.temper||0,publicOpen=G.h>=8&&G.h<20;
 const add=(spec,w)=>{if(w>0)rows.push([{...spec,indoor:interior?p.lot:'',area},w])};
 const canReach=q=>dist(a,q)<limit&&aware(a,q,interior?p.lot:'',limit);
 const nightlife=late&&(l?.template==='club'||area==='Little Sol'||area==='Market Row');
 const physical=(nightlife&&weekend?1.68:late?1.35:peak?.74:.82)*(.59+u*.6);
 if(!remote&&worldTime>24&&!presentPlan()&&!p.q.length&&!p.armed&&!p.ride&&!inSurf()&&!inFacility()&&!(G.cool['street_'+p.id]>now())&&canReach(p)&&!G.local.log.some(x=>x.player&&x.pending)){
  const r=streetRisk(area),risk=familiarity(p,a)*(r.friend?.59:1)*(hasBuddy()?.7:1),last=G.cool['last_'+p.id];
  function direct(style,w){
   const exposure=['short','scam','hustle'].includes(style)?1.25-r.awareness*.006:r.personal;
   if(Object.keys(personalTypes).indexOf(style)!==last)add({style,target:p.id,goal:coords(p),kind:personalTypes[style][0],loss:int(rnd(11,42))},risk*exposure*w)
  }
  direct('grab',physical*(peak?1.7:1));if(late&&!interior)direct('bill',physical*1.42);
  if(u>.71&&(late||rr.stress>64))direct('shove',physical*(nightlife?1.18:.41));
  if(publicOpen||l?.template==='club'){direct('short',(1.28-r.awareness*.007)*.74);direct('scam',weekend?1.01:.52)}
  if(!interior&&G.h>=11&&G.h<21)direct('hustle',.53);
  if(r.rival)direct('rival',1.45);if(stockTotal(memberFile()))direct('cargo',.63)
 }
 for(let b of near){
  if(b===a||!candidate(b)||!canReach(b))continue;
  const v=vulnerability(b,a,near),d=1.21-dist(a,b)/(limit*1.4),recent=recordOf(b)?.grace>now();if(recent)continue;
  const kind=weightedPick([['Pickpocketing',peak?3:.43],['Wallet theft',publicOpen?1.3:.62],['Bag theft',physical],['Distraction theft',peak?2.2:publicOpen?1:.05],['Cash demand',late?1.5:.06],['Assault',physical*u*(late?1.2:.18)],['Attack',u>.84&&late?.24:0]]);
  if(kind)add({victim:b,kind,goal:coords(b)},v*d*(peak?2.4:1.6));
  if(!b.role&&inclination(b,area,late)>.052)add({partner:b,kind:pick(['Illicit sale','Stolen goods sale','Unlicensed trade','Counterfeit sale']),goal:coords(b)},.63*d*(late?2:1))
 }
 if(interior){
  if(canHaveTheft(l)){
   let goods=roomFurniture().filter(f=>['produce','grocery','drinks','rack','tools','till','mail','seat','washer'].includes(f.prop)),item=goods.length?furnPos(pick(goods)):{x:3,z:-3};
   add({store:l,kind:late&&u>.73?'Store robbery':ambientKind(l),goal:freeIndoor(item.x,item.z+1.28,p.lot)},1.7)
  }return rows
 }
 for(let b of G.cars){
  if(b.removed||b.loan||b.pilot||b.booking||b.stored||b.serviceRide||b.returnKey||b.returnNav||b.stolen||b.flooded||b.type===8||b.type===11||abs(b.s)>1.2||b.hp<5||b===exchange?.c||dist(a,b)>limit||!canReach(b))continue;
  if(remote&&(b.own||b.id===p.ride))continue;
  let goal=sideSpot(b,doorSide(b,-1)||-1);if(!canStand(goal,.29))continue;
  if(b.id===p.ride){
   if(worldTime<28||G.cool['street_'+p.id]>now()||G.rideJob||G.accident||abs(b.s)>.7)continue;
   const style=late?'driver':'parking';add({target:p.id,driverCar:b,goal,style,kind:personalTypes[style][0],loss:int(rnd(13,36))},(hasBuddy()?.63:1)*(late?2.54:1.5)*streetRisk().personal);continue
  }
  if(occupiedCar(b)){
   if(callerBusy(b)||b.type>16||b.ai&&b.s>.7)continue;
   const r=citizen(b);if(!r||r.grace>now())continue;
   const kind=late&&u>.64?'Carjacking':peak?'Driver scam':'Driver intimidation';
   add({driverCar:b,kind,goal},(late?1.38:peak?.93:.45)*(1+r.fatigue*.004));continue
  }
  if(!b.ai){let kind=late&&u>.58&&!b.own?'Unowned vehicle':ambientKind(null,true);
   add({property:b,owner:b.own?p.id:'',goal,kind},late?1.45:.45)}
 }
 for(const b of entrances){
  if(abs(a.x-b.entry.x)>limit||abs(a.z-b.entry.z)>limit||b.id==='home'||justiceSites.includes(b.id)||!canReach(b.entry)||G.cool['storeEvent'+b.id]===G.day)continue;
  const open=serviceOpen(b),business=['bodega','club','market','outfit','pawn','cafe','diner','harbor','warehouse','export','bank','depot','walt'].includes(b.template);
  if(!business&&!b.private)continue;
  let kind=!open||b.private?weightedPick([['Trespass',1],['Forced entry',late?2:.65],['Burglary',late?3:.47]]):b.id==='export'?'Questionable export':b.id==='walt'?'Contract attracted attention':u>.74&&Math.random()<.41?'Store robbery':ambientKind(b);
  add({store:b,kind,goal:coords(b.entry)},open&&business?1.2:late?1.28:.21)
 }
 return rows
}
function backgroundIncident(t){
 if(!G.flags.streetLife)return;
 // A distant encounter still needs an actual resident and nearby property or people.
 const base=outside(),pool=walkers.filter(a=>candidate(a)&&dist(a,base)>96);
 for(let i=0;i<Math.min(20,pool.length);i++){
  let a=pick(pool),area=district(a.x,a.z);if(Math.random()>inclination(a,area)*1.7)continue;
  let near=pool.filter(v=>dist(a,v)<4),option=weightedPick(incidentCandidates(a,near,area,false,true));
  if(!option)continue;
  let s={...option,age:0,actor:a,remote:true};commitLocal(s);return
 }
}
