// 627 · Officers follow the way the driver left. On foot they used to run to
// the last place you were seen and stand there, their car empty in the road,
// until the search ran out. If you were last seen driving they go back to the
// car and look for you with it, starting the way you were heading.
const wheels627=()=>!!G?.local.trail?.wheels627&&!G.surrender;
function parked627(a){
 const t=G.local.trail,c=t?.carId&&G.cars.find(c=>c.id===t.carId&&!c.removed&&!c.stored);
 if(!c||c===car()||abs(c.s)>.8||c.deck88||dist(a,c)>22||!clearLine(a,c,.4))return false;
 // The car is found empty: now it is a search on foot, from there.
 Object.assign(t,coords(c),{wheels627:false});return true
}
function remount627(o,c){
 if(o.lot||o.mount338||c.removed||c.stolen||c.hp<=0||c.fuel<=0||c===car())return;
 const v=freshContact()&&car();
 if(v?abs(v.s)>4&&dist(o,v)>6.5&&!exchange:wheels627()&&!freshContact()&&!parked627(o)){o.mount338=true;o.run338=0;o.order=o.check=0;o.path=null}
}
function sweep627(c,target){
 if(freshContact()||c.response||!wheels627()){delete c.sweep627;return target}
 if(parked627(c)){delete c.sweep627;return lastReported()}
 const s=c.sweep627;
 if(!s&&dist(c,target)>24)return target;
 if(s&&dist(c,s)>17&&s.until>worldTime)return s;
 const t=G.local.trail,n=(s?.n||0)+1,r=rng(mix69(c.id,n,627)),a=t.heading627??c.a;r();
 let best=target,score=-1e9;
 for(let k=0;k<14;k++){
  const i=cl(street(t.x)+Math.round(r(-3.4,3.4)),EDGE,8),j=cl(street(t.z)+Math.round(r(-3.4,3.4)),EDGE,8),l=roadLeg(i,j,k%2);if(!l)continue;
  const q=lanePoint(l,SPAN*.5,3.25);if(seaDistance(q)>0||q.deck88)continue;
  const v=dist(q,t)*.05*cos(ad(a,angle(t,q)))/(n*.5+.5)-dist(q,c)*.012+r(0,5)-(s&&dist(q,s)<60?9:0);if(v>score){score=v;best=q}
 }
 return c.sweep627={...coords(best),n,until:worldTime+24}
}
// Nose to nose with another car, both waiting for ever: the patrol backs off.
function untangle627(c,dt,d){
 if(c.back627>worldTime){
  const v=dt*2.4,x=c.x,z=c.z;c.s=0;c.braking=true;moveVehicle(c,-sin(c.a)*v,cos(c.a)*v,cl(c.turn627*dt*.5,-.03,.03));
  if(Math.hypot(c.x-x,c.z-z)<v*.2)c.back627=0;return true
 }
 // Same few metres for eight seconds: the short reverse is not working.
 const m=c.spot630;
 if(!m||dist(m,c)>7||c.duty!=='respond'||d<14)c.spot630={...coords(c),at:worldTime};
 else if(worldTime-m.at>8){
  c.spot630=null;c.wait627=null;c.back627=worldTime+3.2;c.turn627=(c.turn627||1)*-2.2;plans384.delete(c);c.after384=worldTime+3;c.nav=[];c.reconsider=0;c.blocked=0;
  for(const b of G.cars)if(b.ai&&!b.removed&&abs(b.s)<.5&&dist(b,c)<9)b.stall=Math.max(b.stall||0,9.5);
  return true
 }
 const w=c.wait627;
 if(!w||dist(w,c)>1.4||c.duty!=='respond'||d<14){c.wait627={...coords(c),at:worldTime};return false}
 if(worldTime-w.at<4.5)return false;
 c.wait627=null;c.back627=worldTime+1.5;c.turn627=(c.id%2?1:-1);plans384.delete(c);c.after384=worldTime+4;c.nav=[];c.reconsider=0;c.blocked=0;return true
}
// Back on the beat: join the lane you are facing, like any other driver.
function rejoin627(c){
 if(c.deck88||!c.fromBeat)return null;
 const r=roadFrame(c),d=r.d,l=legAt(c,d);if(!l||abs(ad(c.a,r.a))>.6||r.offset<-1.2||r.offset>8.2)return null;
 const at=alongLeg(l,c);if(at>SPAN-24||at<9)return null;
 Object.assign(c,{d,ix:l.I,iz:l.J,turnTo:null,plan:null,stall:0,cruise:c.cruise||11});
 // Already in the lane: drive on. Waiting for a gap here made the queue
 // behind, and that queue then kept the gap from ever opening.
 return {...lanePoint(l,Math.min(SPAN-13,at+9)),merge61:true,lane627:r.offset<4.7}
}
// 628 · Palmera's written pursuit policy, modelled on two public documents.
// California Vehicle Code 17004.7 asks agencies to say when a pursuit may
// start, who supervises it and when it ends. The 2023 PERF guide for the
// Justice Department advises chasing only for a violent crime with an
// imminent threat. So a traffic offence, or driving off, is followed only
// while the risk to everybody else stays low. Violent cases carry on.
const violent628=/assault|firearm|shoot|shot|robbery|carjack|homicide|murder|fatal|weapon|armed|emergency vehicle|patrol car|escape/i;
const serious628=()=>!!priority112()||G.local.bolos.some(b=>b.level>=4&&followsNotice(b)||followsNotice(b)&&violent628.test(b.kind));
function policy628(dt){
 const c=car(),t=G.local.trail;
 if(!c||!t||p.lot||exchange||G.surrender||held339()||c.hot342||serious628()){if(G.chase628)G.chase628.risk=0;return false}
 const v=G.chase628??={risk:0,age:0};
 if(!freshContact()||abs(c.s)<6){v.risk=Math.max(0,v.risk-dt*.4);return false}
 const over=Math.max(0,abs(c.s)*3.6-localLimit(c));v.age+=dt;
 const near=walkers.some(a=>!a.gone&&!a.lot&&!a.ride&&dist(a,c)<16);
 v.risk+=dt*(.35+over/40+(G.weather==='Rain'?.35:0)+(night>.4?.15:0)+(near?.3:0)+(zone297(c)?.5:0));
 if(v.risk<22)return false;
 stand628();return true
}
function stand628(){
 const close=policeNear<62,mine=G.local.bolos.filter(b=>followsNotice(b));
 for(const b of mine){b.hold628=now()+3;(G.follow628??=[]).push({id:b.id,day:G.day,owner:p.id,kind:b.kind,known:b.person===p.id,car:b.vehicle||'your vehicle'})}
 G.follow628=G.follow628?.slice(-6);G.chase628=null;recordCase('Pursuit','Ended by supervisor','Risk to the public');clearHeat();
 if(close)toast('The patrol cars turned off their lights and dropped back.')
}
// Not being chased is not being let off. The report is on file by morning.
function morning628(day){
 const list=G.follow628;if(!list?.length)return;
 for(const v of list){
  if(!G.local.bolos.some(b=>b.id===v.id))continue;
  if(!v.known){line421(v.owner,'Palmera Police',v.car+' was seen leaving officers. Investigators would like to know who was driving.');continue}
  G.local.bolos=G.local.bolos.filter(b=>b.id!==v.id);
  if(v.owner===p.id){trafficFine(320,'Evading a peace officer',2);compliance(-8)}
  line421(v.owner,'Palmera Traffic Court',v.kind+'. An officer had identified you, so the charge was filed without a chase. Open Fines & reports to respond.')
 }
 G.follow628=[];refreshBulletins();saveTimer=39
}
const read628=v=>arr(v).slice(-6).filter(e=>e&&Number.isInteger(e.id)&&typeof e.owner==='string').map(e=>({id:e.id,day:int(e.day,1),owner:text(e.owner,'me',28),kind:text(e.kind,'Reported offense',58),known:!!e.known,car:text(e.car,'your vehicle',50)}));
// Speeding: about 5 mph over is let go (3 in a school or work zone), an
// assumption about common practice. After that it is the officer's call. The
// odds are set so that roughly seven in ten stops end in a ticket, close to
// the 68.6% in the Bureau of Justice Statistics' 2008 survey.
const slack628=c=>zone297(c)?4.8:8;
function warned628(s,first,docs){
 const over=(s.speed-s.limit)/1.609;
 if(over>=25||zone297(s.driver)&&over>6)return false;
 let odds=over<10?.42:over<15?.3:over<20?.16:.05;
 odds+=first?.14:-.24;
 if(s.mine)odds+=(s.took628??0)<14?.08:-.14;
 if(docs)odds-=.12;
 const r=rng(mix69(G.seed,s.event.id,628));r();
 const ok=r()<cl(odds,0,.72);
 s.why628=!ok?'':first&&s.mine&&(s.took628??0)<14?' Clean record, and you pulled over right away.':first?' Clean record.':' Keep it under the limit.';
 return ok
}
