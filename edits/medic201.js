// Mercy EMS: dispatch and admission are distinct. Only admission creates
// the medical bill and starts the treatment clock. One run per citizen.
const runs201=new Map();
const myCall201=()=>p&&runs201.get(personalId());
const stages201=['Ambulance responding','Paramedic assessment','Loading stretcher','En route to Mercy','Hospital handoff'];
function readCall201(x){
 if(!x||!Number.isFinite(x.x)||!Number.isFinite(x.z))return null;
 const point=a=>Array.isArray(a)&&a.length===4&&a.every(Number.isFinite)&&Number.isInteger(a[2])&&a[2]>=0&&a[2]<4&&Number.isInteger(a[0])&&Number.isInteger(a[1])&&a[3]>=19&&a[3]<=SPAN-14?a.slice():null;
 return {x:cl(x.x,WORLD_MIN,OUTER_LIMIT),z:cl(x.z,WORLD_MIN,OUTER_LIMIT),phase:int(x.phase,0,0,4),age:num(x.age,0,0,600),at:num(x.at,0,0,12000),speed:num(x.speed,0,0,25),reason:valid(x.reason,['injury','illness'],''),bay:point(x.bay),dock:point(x.dock),radio:!!x.radio,contact:!!x.contact}
}
function endpoint201(v){
 if(!v)return;const [i,j,d,t]=v,edge=roadLeg(i,j,d);if(!edge)return;
 const here=lanePoint(edge,t,curbLane),entry=lanePoint(edge,t-11),path=[entry,...guideCurve(entry,here,4.2)];
 return {edge,t:t-11,path,here,cost:0,arrival:'curb',value:[i,j,d,t]}
}
function curb201(c,pin,exclude){
 const clamp=x=>cl(x,road(EDGE)+.11,road(9)-.11),near={x:clamp(pin.x),z:clamp(pin.z)};
 const choices=[];
 for(let d=0;d<4;d++){
  const l=legAt(near,d);if(!l)continue;
  for(const shift of [0,4,-4,8,-8,13,-13,19,-19,28,-28,41,-41]){
   const t=cl(alongLeg(l,near)+shift,23,SPAN-21),end=endpoint201([l.i,l.j,d,t]),q=end.here;
   if(exclude&&dist(exclude,q)<7.2)continue;
   const side=localPoint(q,2.03,-1.18),gap=dist(side,pin);
   const occupied=[...runs201.values()].some(v=>dist(v.stop.here,q)<7.1||dist(v.dock.here,q)<7.1);
   const score=gap+(acrossLeg(l,pin)<0?12:0)+(clearLine(side,pin,.25)?0:45)+(frontage88.has(l.key)?80:0)+(occupied?200:0)+(blockedAt(c,q.x,q.z,q.a)?137:0)+(inCarBounds({...q,type:11},pin.x,pin.z,.81)?55:0)+(canStand(side)?0:31);
   choices.push({score,end})
  }
 }
 return choices.sort((a,b)=>a.score-b.score)[0]?.end
}
function route201(c,a,b){
 const edge=a.edge,t=a.t+21,leave=lanePoint(edge,t),path=[a.here,...guideCurve(a.here,leave,5.5)];
 const route=connectRoads(c,[{edge,t,path,cost:0}],[b]);
 return route&&assembleGuide(c,route)
}
function approach201(c,a){
 const l=a.edge,before=roadLeg(l.i-l.dx,l.j-l.dz,l.d),prior=before&&a.t<55&&!circle89(l.i,l.j);
 const edge=prior?before:l,t=prior?SPAN-42:Math.max(5,a.t-58),path=[lanePoint(edge,t)];
 const n={edge:l,origin:{path},prev:prior?{edge}:null};return assembleGuide(c,{n,end:a})
}
function dispatch201(a,reason='',resume=null){
 const key=personKey(a),r=citizen(a);if(!key||!r||a.dead||detained(key)||runs201.has(key)||r.care?.stay)return;
 const here=a===p,from=resume||(L[a.lot]?.entry||L[a.lot]||a),q=resume||readCall201({...coords(from),reason});
 const c=Object.assign(makeCar(nextCarId(),11,0,0,0,'#f1eee6'),{response:true,transient:true,ems201:true,cityBus134:true,duty:'medical'});
 const stop=endpoint201(q.bay)||curb201(c,q),dock=endpoint201(q.dock)||curb201(c,L.clinic.entry,stop?.here);
 if(!stop||!dock)return;
 const inbound=approach201(c,stop),trip=route201(c,stop,dock);if(!inbound||!trip)return;
 q.bay=stop.value;q.dock=dock.value;
 if(here){
  const v=car();if(v)v.s=0;
  if(!resume){closeActivity();clearHeat();G.civic.excused=G.day;banner('Mercy EMS','Help is on the way',2500);rate=1}
  shot95=null;walkTarget=null;hudTimer=0
 }
 if(a.type===undefined){
  if(!resume){const pin=freeFoot(q);q.x=pin.x;q.z=pin.z}
  if(knownActor(a)&&journeys65.has(a))finishJourney65(a);
  pauseCitizen(a,'care');Object.assign(a,{...coords(q),down:true,lot:'',where:'clinic',ward:knownActor(a),flavor:'Waiting for paramedics',hp:Math.max(1,a.hp||1)});
  if(a.wid!=null)delete G.casualties[a.wid]
 }else pauseCitizen(a,'care');
 r.rescue201=q;r.careDue=0;const v={key,r,a,q,c,trip,inbound,stop,dock,wait:0,remote:!here};
 runs201.set(key,v);G.cars.push(c);if(!resume)saveTimer=38;
 if(!here&&!resume&&!p.lot&&dist(q,p)<45)toast('Mercy EMS dispatched · '+r.name);
 place201(v);return q
}
function restoreCalls201(){
 for(const [k,r] of Object.entries(G.civic.people))if(r.rescue201){
  let a=actorFor(k);const q=r.rescue201;
  if(!a&&k[0]==='g'&&r.face){a={source:k.slice(1),f:r.face,hp:r.well||20,...coords(q)};residentsByKey.set(k,a)}
  if(!a||!dispatch201(a,q.reason,q)){
   delete r.rescue201;
   if(a&&!detained(a)&&!a.dead&&!r.care?.stay){a.inCare=true;beginCare(a,true,q.reason,false,true)}
  }
 }
}
function place201(v){
 const {c,q,a}=v,g=q.phase===0?v.inbound:v.trip;
 q.at=cl(q.at,0,g.length);const spot=q.phase===1||q.phase===2?v.stop.here:q.phase===4?v.dock.here:roadSample(g,q.at);
 if(spot.idx)g.idx=spot.idx;g.at=q.at;
 Object.assign(c,drivingPoint(spot),{s:q.speed,deck88:spot.deck88||0,braking:q.speed<.38,doorSide:1,door:q.phase===1||q.phase===2||q.phase===4?1:0});
 if(a.type===undefined){
  a.flavor=stages201[q.phase];const where=patient201(v);Object.assign(a,{x:where.x,z:where.z});
  if(a===p&&q.phase===3&&camHold<=0&&!freeLook)camYaw+=ad(camYaw,c.a)*.103
 }
}
function step201(v){
 const {q,c,r,a,key}=v;q.age=0;q.at=0;q.speed=0;v.wait=0;q.phase++;
 if(q.phase<5&&!a.dead){
  if(a===p){shot95=null;hudTimer=0;saveTimer=38;camYaw=q.phase===3?c.a:angle(q,c);camPitch=.32;
   if(q.phase===1)toast('Paramedics are checking your condition.');
   if(q.phase===3)toast('On board · Mercy General');
   if(q.phase===4)toast('Mercy General · handoff to the emergency team')
  }
  place201(v);return
 }
 runs201.delete(key);delete r.rescue201;c.removed=true;
 const index=G.cars.indexOf(c);if(index!==-1)G.cars.splice(index,1);
 if(a.dead)return;
 if(a.type===undefined){a.inCare=true;a.gone=a.wid!=null||!!a.source||!!a.witnessKey}
 if(!detained(key))beginCare(a,true,q.reason,false,true);
 if(a===p){shot95=null;hudTimer=0;saveTimer=39}
}
function rescueTick201(dt,skip){
 for(const v of runs201.values()){
  const {q,c,a}=v;if(skip&&a===p)continue;
  if(a.dead){step201(v);continue}
  let left=dt;
  while(left>.00001&&q.phase<5){
   const d=Math.min(left,skip?.34:.081);left-=d;q.age+=d;
   if(q.phase===0||q.phase===3){
    const g=q.phase===0?v.inbound:v.trip,gap=g.length-q.at,near=!skip&&!p.lot&&dist(c,p)<116;
    let speed=q.phase===0?12.3:G.weather==='Rain'?16.2:19.7;
    for(let i=g.idx;i<g.points.length&&g.points[i-1].s<q.at+43;i++){
     const t=g.points[i];speed=Math.min(speed,Math.sqrt((t.cap*1.24)**2+10.8*Math.max(0,g.points[i-1].s-q.at)))
    }
    let clear=gap;
    if(near){
     const hit=laneClearance(c,g,Math.min(38,4+q.speed*q.speed/10));
     if(hit&&hit.other!==a){
      if(hit.what==='Traffic'&&v.wait>.8&&!g.pass162)pass162(c,g,hit.other,12,q.speed);
      if(v.wait<5||hit.what==='Pedestrian'||hit.what==='Bus')clear=Math.min(clear,hit.gap);
      if(clear<.12)v.wait+=d
     }else v.wait=0;
    }
    if(g.pass162&&q.at>g.pass162.end)g.pass162=null;
    const desired=Math.min(speed,Math.sqrt(10.9*clear),2*clear+.11);
    q.speed=Math.max(0,q.speed+cl(desired-q.speed,-9*d,5.6*d));q.at+=Math.min(clear,q.speed*d);
    if(g.length-q.at<.055){step201(v);continue}
   }else if(q.age>=(q.phase===1?6.1:q.phase===2?5.6:4.45)){step201(v);continue}
   place201(v)
  }
 }
}
function request201(){
 const quote=makeCarePlan(p,true),estimate=rate120(recordOf(p)?.body120,quote.gross120+72);
 confirmBox('Call Mercy EMS?',`A crew will collect you for emergency assessment and observation. Your estimated share is ${money(estimate.cost)}, including transport ($72 before coverage). Billing starts at hospital handoff. Care is available even if you cannot pay.`,()=>dispatch201(p,p.bio.ill>25?'illness':'injury'),'Call ambulance')
}
function assist201(){
 const bystander=[...people(),...walkers,...guests].find(a=>a!==p&&a.down&&!a.dead&&!a.gone&&!a.inCare&&!a.ward&&!a.unit&&!detained(a)&&(a.lot||'')===p.lot&&dist(a,p)<22);
 const danger=p.hp<48||p.bio.injury>=9||p.bio.ill>25;
 let b='';
 if(bystander)b+=tile('care','Call an ambulance',bystander.f.name+' · nearby',()=>{if(!bystander.dead&&bystander.down&&!bystander.inCare){closeAll();dispatch201(bystander,'injury')}});
 if(danger&&p.lot!=='clinic'&&!makeCarePlan(p).stay)b+=tile('care','Request ambulance','Mercy EMS · emergency transport',request201);
 return b
}