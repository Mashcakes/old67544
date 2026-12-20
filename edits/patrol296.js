// An observed moving defect, not remote access to tire-pressure sensors.
const faults296={'Unsafe tire':['Driving on a flat tire','Park safely and replace the damaged pair.'],'Headlamp failure':['Headlamp out in low visibility','Repair the front lights before driving at night.']};
function visibleFault296(c){
 if(!four295(c))return '';
 if(c.rubber295?.some(flat295))return 'Unsafe tire';
 if((G.h<6||G.h>=20||G.weather==='Rain')&&brokenLight290(c,false,-1))return 'Headlamp failure';
 return ''
}
const faultKey296=s=>'equipment296_'+s.driver.id+'_'+Number(s.event.kind==='Unsafe tire');
const firstFault296=s=>!G.cool[faultKey296(s)]||G.day-G.cool[faultKey296(s)]>=7;
function pullText296(s){
 if(s.yielding)return 'Yielding at the crossing. Keep your signal on.';
 if(s.target296)return 'Right signal on · clear curb '+meters286(Math.max(1,dist(s.driver,s.target296)))+' ahead.';
 return 'Right signal on · looking for a clear curb.'
}
// Pick a place for the whole vehicle and passenger door. Don't pull into
// a bus stop, driveway, bike lane or the first few metres of a crosswalk.
function shoulder296(s,r){
 const c=s.driver;
 if(c.deck88||r.curve||onPike143(c)||r.offset<-.5||r.offset>7.2||abs(ad(c.a,r.a))>.7){s.target296=null;return}
 const l=legAt(c,r.d);if(!l||roadRun94(l)||frontage88.has(l.key))return;
 const pos=alongLeg(l,c),wanted=Math.max(0,5.97-r.offset),need=Math.max(0,wanted*3.6-.8);
 let t=s.target296;
 if(t&&(t.key!==l.key||t.at<pos-.8||t.at-pos+1<need*.58)){s.target296=t=null}
 if(!t||worldTime>=s.scan296){
  s.scan296=worldTime+.65;t=null;
  const start=Math.max(19.65,pos+need);
  for(let at=start;at<Math.min(SPAN-19.6,pos+40);at+=2.1){
   const q=lanePoint(l,at,5.97),body={...q,type:c.type},slot=checkCurb(body);
   if(slot.reason||!slot.street||blockedAt(c,q.x,q.z,q.a)||hitsCoach136(c,q.x,q.z,q.a)||!canStand(sideSpot(body,1),.28))continue;
   if(walkers.some(a=>!a.ride&&!a.gone&&inCarBounds(body,a.x,a.z,.54)))continue;
   t={...q,key:l.key,at};break
  }
  s.target296=t
 }
 return {align:!!t&&t.at-pos<=Math.max(4,need+3.85)}
}
// One marked unit closes only the reported direction. Dispatch is based on
// sustained, recent visual contact. A quiet search never knows a new turn.
function dispatch296(dt){
 const c=car(),watch=G.watch296??={seen:0,next:0};
 if(!c||!G.flags.traffic||G.heat<3||!freshContact()||G.surrender||p.lot||c.deck88||G.rideJob||c.s<9||onPike143(c)){
  watch.seen=0;return
 }
 watch.seen+=dt;
 if(watch.seen<1.75||watch.next>worldTime||police.length>=6||police.some(u=>u.post296))return;
 watch.next=worldTime+1.35;
 const r=roadFrame(c);if(abs(ad(c.a,r.a))>.23||abs(r.offset)>6||r.curve)return;
 let l=legAt(c,r.d);if(!l)return;
 const unit=makeCar(-1,8,0,0,r.a,'#283d62');
 for(let j=0;j<2;j++){
  l=roadLeg(l.I,l.J,r.d);if(!l)break;
  if(frontage88.has(l.key)||roadRun94(l))continue;
  for(const at of [40,65,83]){
   const q=lanePoint(l,at,3.18),ahead=dist(c,q);if(ahead<Math.max(135,c.s*4.6)||ahead>233)continue;
   if(inSalt(q)||onPike143(q)||rampCurb88(q)||wood127(q)||onPier(q)||lotAround(q))continue;
   const spot={...q,a:q.a+1.29};
   if(blockedAt(unit,spot.x,spot.z,spot.a)||hitsCoach136(unit,spot.x,spot.z,spot.a))continue;
   if(G.cars.some(b=>!b.removed&&dist(b,q)<13)||near136.some(b=>dist(b,q)<33))continue;
   if([...walkers,...people()].some(a=>!a.lot&&!a.ride&&!a.gone&&dist(a,q)<6))continue;
   Object.assign(unit,spot,{id:nextCarId()});prepareUnit(unit);
   unit.duty='hold296';unit.s=0;unit.braking=true;unit.hazards=true;
   unit.post296={...q,age:0,lost:0,street:street286(q),notice:false};police.push(unit);
   watch.next=worldTime+35;watch.seen=0;hudTimer=0;
   recordCase('Traffic control','Lane closed',unit.post296.street+' · '+district(q.x,q.z));return
  }
 }
}
function release296(u){delete u.post296;u.hazards=false;u.duty='respond';u.nav=[];u.reconsider=0;u.blocked=0;hudTimer=0}
function hold296(u,dt,target){
 const q=u.post296,d=dist(target,q),cross=abs((target.x-q.x)*cos(q.a)+(target.z-q.z)*sin(q.a));
 q.age+=dt;q.lost=freshContact()?0:q.lost+dt;
 if(!G.flags.traffic||G.heat<3||q.age>29||q.lost>6||cross>38||d>280||u.hp<=0||dist(q,u)>1.5||freshContact()&&(d<12||G.surrender&&d<32||d<28&&abs(car()?.s||0)<1.1)){
  release296(u);return false
 }
 u.s=0;u.braking=true;return true
}
function advisory296(c){
 for(const u of police)if(u.post296){
  const q=u.post296,d=dist(q,c);if(d>165||cos(ad(c.a,angle(c,q)))<.74)continue;
  return 'Police roadblock · '+meters286(d)+' · Slow down and stop'
 }
 return ''
}
function yield296(c,goal){
 for(const u of police)if(u.post296&&dist(u,c)<43&&cos(c.a-u.post296.a)>.72){
  const dx=u.x-c.x,dz=u.z-c.z,along=dx*sin(c.a)-dz*cos(c.a);
  if(along>0&&abs(dx*cos(c.a)+dz*sin(c.a))<3.43){c.plan=null;c.stall=0;goal=Math.min(goal,Math.sqrt(9*Math.max(0,along-9-CAR[c.type].l/2)))}
 }return goal
}
function cone296(x,z){
 box(x,.065,z,.4,.07,.4,'#303033');tapered(x,.126,z,.29,.51,.29,.064,.064,'#ee6327');
 tapered(x,.36,z,.2,.099,.2,.154,.154,'#fff3d7',.66)
}
function drawPost296(u){
 const q=u.post296;tr(q.x,q.z,q.a);
 for(let j=0;j<4;j++)cone296(2-j*1.32,3+j*.91);
 for(const x of [-1.48,1.48]){
  box(x,.042,2,.48,.095,.74,'#1f2535');box(x,.135,2,.12,1.22,.12,'#c5d4d4');box(x,1.384,2,.133,.201,.14,'#ffbb46',Number(mod(worldTime*3,2)<1))
 }
 box(0,.7,2,3.45,.656,.095,'#243858');
 for(let k=-4;k<=4;k++)box(k*.38,.705,2.06,.189,.076,.04,'#ffa037',.68);
 facadeType(0,1.222,2.071,'POLICE   STOP',2.92,.342,'#f4fdff',.94);tr()
}
