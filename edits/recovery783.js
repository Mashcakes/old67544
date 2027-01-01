// Parking serializes only endpoints, vehicle IDs, phase and odometer. The
// street graph, lane curves and collision probes are shared with EMS and GPS.
const bases783=['station','publicWorks','parkingDept','service','forge','harbor','wheelBays','libertyLot','rowLot','hillsBays','courtPark','dealer'];
const runs783=new WeakMap(),idle783=new WeakMap();
function readEnd783(a){
 if(!Array.isArray(a)||a.length<4||!a.every(Number.isFinite))return null;
 const [i,j,d,t,r]=a;if(!Number.isInteger(i)||!Number.isInteger(j)||!Number.isInteger(d)||d<0||d>3||i<EDGE||j<EDGE||i>9||j>9)return null;
 return [i,j,d,cl(t,16,SPAN-16),cl(r??curbLane,2.6,6.4)]
}
function readRun783(s,g){
 if(!s)return null;
 const from=readEnd783(s.from),stop=readEnd783(s.stop),dock=readEnd783(s.dock);if(!from||!stop||!dock)return null;
 return {from,stop,dock,n:int(s.n,0,0,bases783.length-1),at:num(s.at,0,0,25000),phase:int(s.phase,0,0,4),age:num(s.age,0,0,120),speed:num(s.speed,0,0,21),stamp:g.link134.time,wait:num(s.wait,0,0,600),yard:!!s.yard,lot:own(L,s.lot)&&L[s.lot].parking?s.lot:'',bay:int(s.bay),paid:!!s.paid}
}
function end783(a){
 const t=endpoint201(a);if(!t)return;
 if(a.length>4&&a[4]!==curbLane){t.here=lanePoint(t.edge,a[3],a[4]);t.path=[t.path[0],...guideCurve(t.path[0],t.here,4.2)]}return t
}
function post783(q,rig,loading=false){
 const limit=x=>cl(x,road(EDGE)+.11,road(9)-.11),pin={x:limit(q.x),z:limit(q.z)};
 let best,rank=Infinity;
 for(let d=0;d<4;d++){
  const l=legAt(pin,d);if(!l||l.cut143||l.span88)continue;
  const side=acrossLeg(l,q),mid=cl(alongLeg(l,pin)+(loading?1.21:0),20,SPAN-22),offset=loading&&side>4.7?travelLane:curbLane;
  for(const delta of [0,-6.4,6.4,-12,12,-21,21]){
   const t=cl(mid+delta,20,SPAN-22),v=lanePoint(l,t,offset),gap=dist(v,q);
   if(gap>rank||apron557(v.x,v.z))continue;
   const price=gap+(side<0?9:0)+(frontage88.has(l.key)?31:0)+(!clearLine(v,q,.32)?23:0)+(blockedAt(rig,v.x,v.z,v.a)?80:0);
   if(price<rank){rank=price;best=[l.i,l.j,l.d,t,offset]}
  }
 }
 return best||curb201(rig,pin)?.value
}
function stand783(n){
 const book=parkingBook(),spots=book.posts783??=[],l=L[bases783[n]];
 if(!spots[n])spots[n]=post783(l.entry||l,rig783(n));return spots[n]
}
function rig783(n){return Object.assign(makeCar(980001+n,18,0,0,0,n%2?'#e69c32':'#20818a'),{response:true,truck783:true,vacant:false,hazards:true})}
function assignment783(c,t){
 const yard=t.kind==='lane'&&yard639(c),lot=!yard&&(t.kind==='report'||t.kind==='lane'&&c.type!==18),bay=lot?bay163(c):null;
 if(lot&&!bay)return null;
 return {yard,bay,drop:bay?bay.q:t.kind==='home'?homeLot().apron||homeLot():yard?L.publicWorks.entry:L.station.entry}
}
function connect783(rig,start,end){
 if(!start||!end)return null;
 if(dist(start.here,end.here)<8.9&&start.edge.key===end.edge.key){
  const l=Math.max(.02,dist(start.here,end.here));return {idx:1,points:[{...start.here,s:0,cap:2},{...end.here,s:l,cap:2}],at:0,length:l,events:[]}
 }
 return route201(rig,start,end)
}
function route783(t){
 if(runs783.has(t))return runs783.get(t);
 const s=t.run783;if(!s)return;
 const rig=rig783(s.n),from=end783(s.from),stop=end783(s.stop),dock=end783(s.dock);
 const inbound=connect783(rig,from,stop),outbound=connect783(rig,stop,dock);if(!inbound||!outbound)return;
 const r={rig,inbound,outbound,from,stop,dock};runs783.set(t,r);return r
}
function assign783(t,c){
 if(!c||t.hold||t.run783)return;
 const used=new Set(jobs163().filter(a=>!a.hold&&a.run783).map(a=>a.run783.n));
 const queue=bases783.map((_,n)=>n).filter(n=>!used.has(n)).map(n=>[n,stand783(n)]).filter(([,v])=>v&&end783(v)).sort((a,b)=>dist(end783(a[1]).here,c)-dist(end783(b[1]).here,c));
 if(!queue.length)return;
 const target=assignment783(c,t);if(!target)return;
 const {drop,bay,yard}=target,rig=rig783(0),stop=post783(c,rig,true),dock=post783(drop,rig);
 const time=sec134(),wait=cl(t.eta279?t.eta279-time:(t.due-now())/pickupRate279(),0,300);
 for(const [n,from] of queue){
  t.run783={from,n,stop,dock,phase:0,at:0,speed:0,stamp:time,age:0,wait,yard,lot:bay?.l.id||'',bay:bay?.bay||0};
  const r=route783(t);if(!r){delete t.run783;continue}
  Object.assign(r.rig,r.from.here);t.eta279=time+Math.max(wait,r.inbound.length/12+8);t.due=pickupTime279(t);return
 }
}
const phase783=t=>['En route','Hooking up','Loading','Transporting','Unloading'][t.run783.phase];
function status783(t){
 const s=t.run783,r=route783(t);if(!r)return '';
 const g=s.phase===0?r.inbound:r.outbound,meters=Math.max(0,g.length-s.at),inTransit=s.phase===3||s.phase===0;
 return timeFact('Carrier '+(s.n+11),phase783(t)+(inTransit?' · '+usDistance44(Math.round(meters)):'') )+timeFact(s.phase<2?'Dispatched from':'Destination',s.phase<2?district(r.from.here.x,r.from.here.z):s.lot?lotName(L[s.lot]):t.kind==='home'?'Home garage':s.yard?'City yard':'Impound')+meter(100*(s.phase+(inTransit?s.at/g.length:Math.min(1,s.age/6)))/5,'#f0aa36')
}
function check783(c,t,data){
 if(c.removed||dist(c,t)>1.5||c.stored||care639(c)||!unattended162(c))return false;
 if(t.shop783)return !blocked729(c);
 if(t.kind==='lane')return yard639(c)||eligible163(c,true)&&(towZone163(c)||corridor279(c));
 return eligible163(c)&&(t.kind==='home'||towZone163(c)&&(t.kind!=='enforce'||G.flags.traffic&&data.parked[c.id]?.ticket===t.ticket))
}
function bay783(s,c){
 const l=L[s.lot],b=l?.parking?.stalls.find(q=>q.bay===s.bay);
 if(b&&bayOpen(b,c)&&!blockedAt(c,b.x,b.z,b.a)&&!people().some(a=>!a.gone&&!a.ride&&!a.lot&&inCarBounds({...b,type:c.type},a.x,a.z,.62)))return {l,q:{x:b.x,z:b.z,a:b.a},bay:b.bay};
 return bay163(c)
}
function fasten783(c,t,r){
 const s=t.run783,q=r.rig;
 if(!c.freight783){c.freight783={x:c.x,z:c.z,a:c.a,deck88:c.deck88||0};c.removed=true;c.s=0;c.door=0;delete parkingBook().parked[c.id];delete c.apron729}
 const down=s.phase===4,span=down?1-easeBody(cl(s.age/5,0,1)):s.phase===2?easeBody(cl(s.age/7,0,1)):1;
 const v=c.freight783,goal=down?r.delivery?.q||r.dock.here:v;
 const center=localPoint(q,0,c.type===18?-9.1:-1.23);
 const ahead=abs(ad(goal.a,q.a))<PI*.5?q.a:q.a+PI;
 c.x=mix(goal.x,center.x,span);c.z=mix(goal.z,center.z,span);c.a=goal.a+ad(goal.a,ahead)*span;
 c.deck88=span>.5?q.deck88||0:goal.deck88||0;
 c.lift783=mix(goal.deck88?carLevel88(goal):lift126(goal.x,goal.z),(q.deck88?carLevel88(q):lift126(q.x,q.z))+(c.type===18?.13:.94),Math.min(1,span*1.85));
 r.winch=span;r.car=c
}
function drive783(r,s,g,dt,live){
 const q=r.rig,loaded=s.phase===3;
 const left=g.length-s.at;if(left<.01)return true;
 g.at=s.at;const pos=roadSample(g,s.at);g.idx=pos.idx;
 let pace=G.weather==='Rain'?10:loaded?12.2:15.5;
 if(live&&dist(q,p)<100){
  const gap=laneClearance(q,g,Math.min(left,Math.max(5,s.speed*s.speed/10+4)));
  if(gap&&gap.other!==r.target){
   if(gap.gap<.22)r.block=(r.block||0)+dt;
   if(!r.block||r.block<4.5||gap.what==='Pedestrian'||gap.other===car())pace=Math.min(pace,Math.max(0,gap.gap*1.3))
  }else r.block=0;
  const e=g.events.find(k=>k.stop>=g.at-.8&&k.stop-g.at<24);
  if(e&&G.flags.traffic&&e.axis!==2&&signalColor(e.i,e.j,e.axis)===0)pace=Math.min(pace,Math.max(0,e.stop-g.at));
  if(!p.ride&&!p.lot&&(q.deck88||0)===(p.deck88||0)&&dist(q,p)<22){
   const side=cos(q.a)*(p.x-q.x)+sin(q.a)*(p.z-q.z),front=sin(q.a)*(p.x-q.x)-cos(q.a)*(p.z-q.z);
   if(abs(side)<1.95&&front>0)pace=Math.min(pace,Math.sqrt(Math.max(0,front-5.7)*10))
  }
 }
 pace=Math.min(pace,Math.sqrt(7.8*left),Math.max(2.25,pos.cap||13));
 s.speed=cl(pace,Math.max(0,s.speed-dt*5.8),s.speed+dt*3.27);
 s.at=Math.min(g.length,s.at+dt*s.speed);
 const h=roadSample(g,s.at);Object.assign(q,drivingPoint(h),{s:s.speed,deck88:h.deck88||0,braking:pace<s.speed});g.at=s.at;g.idx=h.idx;
 return s.at>=g.length-.006
}
function run783(c,t,data){
 if(!(t.run783?.phase>=2)&&!check783(c,t,data))return {cancel:'Vehicle unavailable or moved. No charge.'};
 const time=sec134();
 if(!t.run783){if(t.retry783>time&&t.retry783-time<8)return;t.retry783=time+5;assign783(t,c)}
 const s=t.run783,r=route783(t);if(!s||!r)return;
 r.target=c;
 const far=p.lot||dist(p,r.rig)>120,skip=time-s.stamp>2.5;
 let left=cl(time-s.stamp,0,1800);s.stamp=time;
 if(!r.placed){const q=s.phase===0?roadSample(r.inbound,s.at):s.phase===3?roadSample(r.outbound,s.at):s.phase===4?r.dock.here:r.stop.here;
  Object.assign(r.rig,drivingPoint(q),{deck88:q.deck88||0});r.placed=true;
  if(s.phase>=2)fasten783(c,t,r)
 }
 const advance=()=>{s.phase++;s.age=s.at=s.speed=0;r.rig.s=0;saveTimer=Math.max(saveTimer,31)};
 while(left>.00001){
  const dt=Math.min(skip?.5:far?.25:.1,left);left-=dt;s.age+=dt;s.wait=Math.max(0,s.wait-dt);
  if(s.phase===0||s.phase===3){
   const g=s.phase===0?r.inbound:r.outbound,arrived=drive783(r,s,g,dt,!skip&&!far);
   if(s.phase===3)fasten783(c,t,r);
   if(arrived){Object.assign(r.rig,s.phase===0?r.stop.here:r.dock.here);advance()}
  }else if(s.phase===1){
   if(s.wait>0||s.age<4.5)continue;
   if(!check783(c,t,data))return {cancel:'Pickup canceled. No charge.'};
   if(t.kind==='home'&&!s.paid){if(purse607()<t.fee||!spend(t.fee,'Garage tow'))return {cancel:'Pickup canceled · insufficient cash. No charge.'};s.paid=true}
   advance();fasten783(c,t,r)
  }else if(s.phase===2){
   fasten783(c,t,r);if(s.age>=7)advance()
  }else{
   if(s.lot&&!r.delivery){r.delivery=bay783(s,c);if(!r.delivery){s.age=0;break}}
   if(!s.lot&&!r.delivery){const q=t.kind==='home'?homeLot().apron:null;r.delivery={q:q||{...localPoint(r.rig,0,-8.4),a:r.rig.a}}}
   fasten783(c,t,r);if(s.age<5)continue;
   const marker=end783(s.dock);if(marker)data.posts783[s.n]=s.dock;
   delete c.freight783;delete c.lift783;c.removed=false;c.deck88=0;
   const result={bay:s.lot?r.delivery:null,yard:s.yard};runs783.delete(t);delete t.run783;delete t.eta279;return result
  }
 }
 const eta=s.phase===0?Math.max(s.wait,(r.inbound.length-s.at)/12+4.5):s.phase===1?Math.max(s.wait,4.5-s.age):s.phase===4?5-s.age:(r.outbound.length-s.at)/10+5+(s.phase===2?7-s.age:0);
 t.eta279=time+Math.max(.1,eta);t.due=pickupTime279(t)
}
