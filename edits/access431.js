// Deployed officers and the person they are escorting aren't regular walkers.
function sceneFeet431(list,c,view){
 const add=a=>{if(a&&!a.in428&&dist(a,c)<view+6)list.push(a)};
 for(const s of G.responses416.values()){add(s.officer);add(s.driver);add(s.guard426?.o)}
 for(const v of runs201.values())if(v.q.phase<2)add(v.q);
 for(const o of returning384.values())add(o);
 for(const t of tripsToStation.values())if(t.walk427)for(const a of [t.walk427.passenger,t.walk427.officer])if(a.out)add(a)
}
// The side of the cab can be clear at rest but sweep the witness on the
// turn out. Check the departure curve as well as the parked footprint.
function room431(v,q){
 const rear=localPoint(v.stop.here,-.186,-4.16),patient=v.q;
 const dx=rear.x-patient.x,dz=rear.z-patient.z;
 const k=cl(((q.x-patient.x)*dx+(q.z-patient.z)*dz)/Math.max(.01,dx*dx+dz*dz),0,1);
 if(Math.hypot(q.x-patient.x-k*dx,q.z-patient.z-k*dz)<1.69)return false;
 for(let at=0;at<=10;at+=.62){
  const along=roadSample(v.trip,at);along.type=v.c.type;
  if(inCarBounds(along,q.x,q.z,.89))return false
 }
 return true
}
function yield431(v,a,dt){
 if(!a||a.wid==null||a.down||a.ride||a.gone||a.inCare||a.lot||callerBusy(a)||a.stay416>worldTime&&a.yield431!==v.c.id)return;
 const {c,q}=v,g=q.phase===3?v.trip:v.inbound,pos=roadSample(g,Math.min(g.length,g.at+dist(c,a)));
 const side=(a.x-pos.x)*cos(pos.a)+(a.z-pos.z)*sin(pos.a)>=0?1:-1;
 const step=[side,-side].map(k=>localPoint(pos,k*2.48,0)).find(p=>canStand(p,.38)&&footSegment(a,p));
 if(!step)return;
 a.yield431=c.id;a.stay416=worldTime+2.5;a.promAct='';
 walkToward(a,step,dt,2.33,.15)
}
// Look for a clear route on this side of the street around a stationary
// vehicle, not through it. Splice at the real pose, keeping the original
// crew, patient, destination and phase. Moving traffic is handled normally.
function bypass431(v,g,hit){
 const {c,q}=v,b=hit.other;
 if(hit.what!=='Traffic'||!b||abs(b.s)>.55||g.pass162||c.deck88||v.retry431>worldTime)return false;
 v.retry431=worldTime+.48;
 const edge=legAt(c,roadFrame(c).d);if(!edge||frontage88.has(edge.key)||roadRun94(edge))return false;
 const at=alongLeg(edge,c),ahead=alongLeg(edge,b)-at;
 if(at<8||ahead<9||abs(ad(c.a,edge.a))>.22||acrossLeg(edge,c)>4.6)return false;
 const end=q.phase===0?v.stop:v.dock,left=g.length-q.at;
 const pullIn=edge.key===end.edge.key&&left<56,join=pullIn?left:ahead+19;
 if(join>left||at+join>SPAN-9)return false;
 const finish=roadSample(g,q.at+join);
 if(abs(ad(finish.a,c.a))>.22||abs(alongLeg(edge,finish)-at-join)>2.4)return false;
 const offset=cl(ahead-5.4,9.5,16),side=lanePoint(edge,at+offset,curbLane);
 if(offset>=join-1)return false;
 const path=[drivingPoint(c),...guideCurve(c,side,6.25)];
 if(!pullIn)path.push({...lanePoint(edge,at+ahead+6,curbLane),cap:6.25});
 path.push(...guideCurve(path.at(-1),finish,pullIn?4.3:6.25));
 const cars=G.cars.filter(x=>x!==c&&!x.removed&&dist(c,x)<join+10);
 if(!clearDrivePath(c,path,cars))return false;
 const run=assembleGuide(c,{end:{path}});
 if(!run||laneClearance(c,run,run.length))return false;
 if(!pullIn)for(const pt of g.points)if(pt.s>q.at+join+.001)path.push(pt);
 const next=pullIn?run:assembleGuide(c,{end:{path}});
 if(q.phase===0)v.inbound=next;else v.trip=next;
 q.at=0;v.wait=0;q.chart319.divert=true;return true
}
// If the last stretch is blocked, stage here and walk. Require a reachable
// stretcher route behind the van. Never start a hospital handoff miles away.
function walkIn431(v){
 const {c,q}=v,first=q.phase===0,dest=first?q:L.clinic.entry;
 if(v.test431>worldTime||c.deck88||dist(c,dest)>34)return false;
 v.test431=worldTime+1.15;
 const rear=localPoint(c,-.186,-4.16);
 if(!canStand(rear,.4))return false;
 const path=footPath(rear,dest);
 if(!path?.length||dist(path.at(-1),dest)>.55||routeLen(rear,dest,path)>43)return false;
 const here=drivingPoint(c);
 if(first){
  const edge=legAt(c,roadFrame(c).d),t=edge&&alongLeg(edge,c);
  if(!edge||t<13||t>SPAN-13||abs(ad(here.a,edge.a))>.2)return false;
  const route=connectRoads(c,[{edge,t,path:[here],cost:0}],[v.dock]);
  const trip=route&&assembleGuide(c,route);if(!trip||dist(trip.points[0],c)>.01)return false;
  v.trip=trip;v.stop={...v.stop,here}
 }else v.dock={...v.dock,here};
 q.chart319.divert=true;return true
}