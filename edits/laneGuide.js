// A directed street is identified by the intersection it leaves and its
// compass direction. Both endpoints are measured along the right-hand lane.
const travelLane=3.25,curbLane=6.04;
const roadAxes=[[0,-1],[1,0],[0,1],[-1,0]];
function roadLeg(i,j,d){
 const [dx,dz]=roadAxes[d],I=i+dx,J=j+dz;
 if(Math.min(i,j,I,J)<EDGE||Math.max(i,j,I,J)>9)return null;
 return {i,j,d,dx,dz,I,J,a:d*PI/2,x:road(i),z:road(j),key:i+':'+j+':'+d}
}
function legAt(q,d){
 const i=d%2?idx(q.x)+Number(d===3):street(q.x),j=d%2?street(q.z):idx(q.z)+Number(d===0);
 return roadLeg(i,j,d)
}
const alongLeg=(l,q)=>(q.x-l.x)*l.dx+(q.z-l.z)*l.dz;
const acrossLeg=(l,q)=>(q.z-l.z)*l.dx-(q.x-l.x)*l.dz;
const lanePoint=(l,t,r=travelLane)=>({x:l.x+t*l.dx-r*l.dz,z:l.z+t*l.dz+r*l.dx,a:l.a});
const drivingPoint=c=>({x:c.x,z:c.z,a:c.a});
const routeTurn=(a,b)=>mod(b.d-a.d+2,4)-2;
function guideCurve(from,to,cap,back=false,strength=.39){
 const v=(back?-1:1)*dist(from,to)*strength,b=localPoint(from,0,v),c=localPoint(to,0,-v),path=[];
 const steps=Math.max(10,Math.ceil(abs(v/strength)*1.6));let last=from;
 for(let i=1;i<=steps;i++){
  const u=i/steps,w=1-u,pt=k=>from[k]*w*w*w+3*b[k]*u*w*w+3*c[k]*u*u*w+to[k]*u*u*u;
  const q={x:pt('x'),z:pt('z'),back,cap};q.a=i===steps?to.a:angle(last,q)+(back?PI:0);
  path.push(q);last=q
 }
 return path
}
const pathMeters=path=>path.reduce((n,v,i)=>i?n+dist(path[i-1],v):0,0);
// Some sites have just one curb cut. A route is not a license to drive
// through landscaping, or to cut through the houses on Chapter Row.
function lotAccess(l){
 if(l.id==='alumniLot')return [1];
 if(l.i===8)return [-1];
 const offset=l.x-center(l.i);
 return abs(offset)>18?[Math.sign(offset)]:[-1,1]
}
function chapterLane(l){
 const edge=roadLeg(l.i,l.j,1),x=l.x+12.73,z=l.z,join=alongLeg(edge,{x,z});
 return {edge,x,z,join,corner:{x,z:z-4.45,a:PI},aisle:{x:x-4.45,z,a:-PI/2}}
}
function clearDrivePath(c,path,parked){
 for(let i=1;i<path.length;i++){
  const a=path[i-1],b=path[i],d=dist(a,b),turn=ad(a.a,b.a);if(d<.001)continue;
  if(abs(turn)>.51||abs(turn)>.13+d*.46)return false;
  const steps=Math.ceil(d/1.05);
  for(let j=1;j<=steps;j++)if(blockedAt(c,mix(a.x,b.x,j/steps),mix(a.z,b.z,j/steps),a.a+turn*j/steps,parked))return false
 }
 return true
}
function roadDepartures(c,parked){
 const from=drivingPoint(c),list=[],lot=lotAround(c,1.4),bay=bayFor(c),moving=abs(c.s)>1.1;
 const add=(edge,t,path,extra=0)=>{
  if(t<0||t>SPAN||!clearDrivePath(c,path,parked))return;
  list.push({edge,t,path,cost:pathMeters(path)+extra})
 };
 // An aisle is bidirectional. Back out of a nose-in stall before driving
 // forward down a clear aisle; never turn a car in place.
 if(lot){
  for(const side of lotAccess(lot)){
   const d=side>0?2:0,a=side*PI/2,edge=roadLeg(lot.i+Number(side>0),lot.j+Number(d===0),d);
   const path=[from],z=lot.z,roadX=edge.x-side*travelLane;
   if(abs(c.z-z)>3){
    const back=(z-c.z)*cos(c.a)>0;if(moving&&back)continue;
    const start={x:c.x,z:z+Math.sign(c.z-z)*4.72,a:c.a,cap:2.1,back};
    if(abs(c.z-z)>4.75)path.push(start);
    path.push(...guideCurve(path.at(-1),{x:c.x+side*(back?-4.55:4.55),z,a},2.28,back));
   }else if(abs(ad(c.a,a))>1.47)continue;
   if(lot.id==='alumniLot'){
    const u=chapterLane(lot),bend={...u.aisle,a},corner={...u.corner,a:0},exit={x:u.x,z:u.edge.z+travelLane+5.9,a:0,cap:3.4};
    if(bend.x<path.at(-1).x)continue;
    path.push(bend,...guideCurve(bend,corner,2.8),exit,...guideCurve(exit,lanePoint(u.edge,u.join+5.9),3.15));
    add(u.edge,u.join+5.9,path);continue
   }
   const t=alongLeg(edge,{x:roadX,z}),to=lanePoint(edge,t+6.2),bend={x:roadX-side*6.2,z,a,cap:4};
   if((bend.x-path.at(-1).x)*side<.4)continue;
   path.push(...guideCurve(path.at(-1),bend,4),...guideCurve(bend,to,3.25));add(edge,t+6.2,path)
  }
  return list
 }
 // A departure from a driveway or a store apron first yields across the
 // sidewalk. Reverse only the distance required to clear a garage door.
 for(let d=0;d<4;d++){
  const edge=legAt(c,d);if(!edge)continue;
  const r=acrossLeg(edge,c),s=alongLeg(edge,c),da=abs(ad(c.a,edge.a));
  if(abs(r)<=8.9&&da<1.1&&!bay){
   const lead=Math.max(0,Math.min(SPAN-s-8,cl(6+abs(r-travelLane)*1.6,6,16)));
   if(lead>2.1)add(edge,s+lead,[from,...guideCurve(from,lanePoint(edge,s+lead),abs(r-travelLane)>1.45?5.1:15)],da*14+Math.max(0,-r)*9);
   else if(da<.52&&r>0&&r<6.7)add(edge,s,[from]);
   continue
  }
  if(r<8||r>49||s<8||s>SPAN-18||moving&&da>2.42)continue;
  const out=edge.a-PI/2,diff=abs(ad(c.a,out)),back=diff>2.24;
  if(back&&moving)continue;
  for(const slide of [0,6,-6,11,-11,17,-17]){
   if((bay||r<14)&&slide)break;
   const turnAt=s+slide,join=turnAt+(back?-5.75:5.75);if(join>=SPAN-12.5||join<10.1||turnAt<8.5)continue;
   const path=[from],exit={...lanePoint(edge,turnAt,travelLane+5.75),a:out+(back?PI:0)};
   if(r>10)path.push(...guideCurve(from,exit,back?2.45:4.2,back));
   path.push(...guideCurve(path.at(-1),lanePoint(edge,join),3.15,back));
   const before=list.length;add(edge,join,path,diff*7+(back?15:0)+abs(slide));
   if(list.length>before)break
  }
 }
 return list.sort((a,b)=>a.cost-b.cost).slice(0,4)
}
function curbArrivals(c,pin,parked,local=false){
 const options=[];
 for(let d=0;d<4;d++){
  const edge=legAt(pin,d);if(!edge)continue;
  const start=alongLeg(edge,pin),side=acrossLeg(edge,pin);
  if(abs(side)>59)continue;
  const center=cl(start,22,SPAN-18),used=new Set();let found=0;
  for(let shift of [0,-3.3,3.3,-6.6,6.6,-10,10,-13,13,-17,17,-22,22,-28,28,-35,35,-42,42]){
   const t=cl(center+shift,22,SPAN-18);if(used.has(t))continue;used.add(t);
   const here=lanePoint(edge,t,curbLane),v=checkCurb({...here,type:c.type});
   if(v.reason||v.short||!v.street||blockedAt(c,here.x,here.z,here.a))continue;
   const entry=lanePoint(edge,t-11),path=[entry,...guideCurve(entry,here,3.75)];if(!clearDrivePath(c,path,parked))continue;
   const walk=dist(here,pin);
   options.push({edge,t:t-11,path,here,walk,arrival:'curb',title:'Legal curb',cost:walk*(local?2:5)+(side<0&&!local?62:0)});
   if(++found>=(local?6:3))break
  }
 }
 return options
}
function endAtLot(c,l,b,side,parked){
 const special=l.id==='alumniLot'?chapterLane(l):null;
 const d=side>0?0:2,edge=special?.edge||roadLeg(l.i+Number(side<0),l.j+Number(d===0),d),t=(special?special.join:alongLeg(edge,l))-6.15;
 const entry=lanePoint(edge,t),join={...lanePoint(edge,t+6.15,travelLane+6.15),a:edge.a+PI/2};
 const path=[entry,...guideCurve(entry,join,3.4)];
 if(special){path.push({...special.corner,cap:3.15},...guideCurve(special.corner,special.aisle,2.75));side=-1}
 const bend={x:b.x-side*4.55,z:l.z,a:side*PI/2,cap:3.85},mid={...b,z:l.z+Math.sign(b.z-l.z)*4.72};
 if((bend.x-path.at(-1).x)*side<-.1||t<10)return null;
 path.push(bend,...guideCurve(bend,mid,2.28),{...b,cap:1.7});
 if(!clearDrivePath(c,path,parked))return null;
 return {edge,t,path,here:b,arrival:'lot',lot:l,bay:b,title:lotName(l)+' · Bay '+b.bay,cost:pathMeters(path)}
}
function drivewayArrival(c,b,parked){
 const d=b.a===0?3:1,edge=legAt(b,d),t=alongLeg(edge,b)-5.9,entry=lanePoint(edge,t);
 const join={...lanePoint(edge,t+5.9,travelLane+5.9),a:b.a};
 const path=[entry,...guideCurve(entry,join,3.2),{...b,cap:2.25}];
 if(t<10||dist(join,b)<1||blockedAt(c,b.x,b.z,b.a)||!clearDrivePath(c,path,parked))return null;
 return {edge,t,path,here:b,arrival:'driveway',title:'Home driveway',cost:pathMeters(path)}
}
function lotArrivals(c,l,pin,parked){
 const ends=[];
 if(!l)return ends;
 for(const b of l.parking.stalls){
  if(b.zone==='short'||b.zone==='access'||b.zone==='ev'&&!electric(c)||!bayOpen(b,c)||checkCurb({...b,type:c.type}).reason)continue;
  const walk=dist(b,pin),extra=(b.zone==='ev'?-12:0)+(l.id==='screenLot'&&b.a!==0?45:0);
  if(lotAround(c,1.6)===l&&abs(c.z-l.z)<3.75&&abs(c.s)<3){
   const path=[drivingPoint(c),...guideCurve(c,b,2.33,false,.46)];
   if(clearDrivePath(c,path,parked))ends.push({direct:true,path,walk,here:b,arrival:'lot',lot:l,bay:b,title:lotName(l)+' · Bay '+b.bay,cost:pathMeters(path)+extra})
  }
  for(const side of lotAccess(l)){
   const e=endAtLot(c,l,b,-side,parked);if(!e)continue;
   e.walk=walk;e.cost+=extra;ends.push(e)
  }
 }
 return ends
}
// Directed shortest path. The terminating lane matters: dropping someone
// on the wrong side of a divided street isn't the same destination.
function connectRoads(c,starts,ends){
 const groups=new Map(),best=new Map(),queue=[];let found=null,score=Infinity;
 const accept=(n,end,total)=>{if(total<score){found={n,end};score=total}};
 for(const e of ends){
  if(e.direct){accept(null,e,e.cost);continue}
  const k=e.edge.key;if(!groups.has(k))groups.set(k,[]);groups.get(k).push(e)
 }
 if(!groups.size)return found;
 for(const s of starts)queue.push({...s,origin:s,prev:null});
 while(queue.length){
  queue.sort((a,b)=>b.cost-a.cost);const n=queue.pop(),l=n.edge;
  if(n.cost>score+32)break;
  if(n.prev&&best.get(l.key)<n.cost)continue;
  for(const e of groups.get(l.key)||[]){
   if(e.t<n.t-.05)continue;
   accept(n,e,n.cost+e.t-n.t+e.cost)
  }
  for(const turn of [0,1,-1]){
   const d=mod(l.d+turn,4),edge=roadLeg(l.I,l.J,d);if(!edge)continue;
   const cost=n.cost+SPAN-n.t+(turn===0?0:turn>0?5:14)+(stopAt(l.I,l.J)?6:0);
   if((best.get(edge.key)??Infinity)<=cost)continue;
   best.set(edge.key,cost);queue.push({edge,t:0,cost,origin:n.origin,prev:n})
  }
 }
 return found
}
function assembleGuide(c,found){
 const {n,end}=found,legs=[];for(let a=n;a;a=a.prev)legs.unshift(a.edge);
 const points=[],events=[],turns=[];let length=0;
 const add=(q,cap=q.cap||30)=>{
  const prev=points.at(-1),delta=prev?dist(prev,q):0;if(prev&&delta<.001)return;
  length+=delta;points.push({...drivingPoint(q),s:length,cap,back:!!q.back})
 };
 const append=path=>{for(const v of path)add(v)};
 if(n)append(n.origin.path);
 for(let i=0;i<legs.length-1;i++){
  const l=legs[i],next=legs[i+1],turn=routeTurn(l,next),to=SPAN-alongLeg(l,points.at(-1));
  const line=length+to-11.86-CAR[c.type].l*.5,entry=lanePoint(l,SPAN-Math.max(0,Math.min(9.25,to))),exit=lanePoint(next,9.25);
  if(to>9.25)add(entry);
  const start=length;
  if(!turn)add(exit,12.5);
  else{
   const a=points.at(-1),pivot=lanePoint(l,SPAN-turn*travelLane),cap=turn>0?4.6:6.12;
   for(let step=1;step<=24;step++){
    const u=step/24,w=1-u,coord=k=>w*w*a[k]+2*w*u*pivot[k]+u*u*exit[k];
    add({x:coord('x'),z:coord('z'),a:Math.atan2(w*l.dx+u*next.dx,-w*l.dz-u*next.dz)},cap)
   }
   turns.push({start,end:length,side:turn,text:turn>0?'Right turn':'Left turn'})
  }
  if(to>10.18)events.push({i:l.I,j:l.J,axis:l.d%2,stop:Math.max(0,line),start,end:length,turn})
 }
 if(n){add(end.path[0]);turns.push({start:length,end:Infinity,side:1,text:end.arrival==='curb'?'Pull over':'Enter '+(end.lot?'lot':'driveway')})}
 const phase=length;append(end.path);
 if(points.length<2||!length)return null;
 const gearStops=[];for(let i=2;i<points.length;i++)if(points[i].back!==points[i-1].back)gearStops.push({at:points[i-1].s});
 return {points,events,turns,gearStops,length,end,phase,at:0,idx:1,wait:0,spent:0,notice:'Starting',age:0}
}
function planRoad(c,kind,pin,arrival){
 const parked=G.cars.filter(b=>b!==c&&!b.removed&&!b.ai&&!b.response&&!b.pilot&&!b.serviceRide&&!b.returnNav),runs=roadDepartures(c,parked),local=kind!=='gps';
 let ends=[],goal=pin,site=L[pin?.id],lot=lotAround(c,2);
 if(local&&kind==='park'&&lot){ends=lotArrivals(c,lot,c,parked);if(!ends.length)return null}
 if(local&&!ends.length){
  for(const run of runs){
   const d=run.edge.d,forward=kind==='block'?SPAN:16;
   const q=lanePoint(run.edge,run.t+forward,curbLane);
   ends.push(...curbArrivals(c,q,parked,true).filter(e=>e.edge.d===d));
   if(kind==='park'&&run.t>SPAN-40){const after=lanePoint(run.edge,SPAN+29,curbLane);ends.push(...curbArrivals(c,after,parked,true).filter(e=>e.edge.d===d))}
  }
 }else if(!local&&pin){
  if(arrival==='lot'){
   const lots=site?.parking?[site]:site?.lotId?[L[site.lotId]]:[...publicLots].sort((a,b)=>dist(pin,a)-dist(pin,b)).slice(0,3);
   for(const l of lots){ends=lotArrivals(c,l,pin,parked);if(ends.length)break}
  }else if(arrival==='driveway'){
   const b=homeLot().apron,e=b&&drivewayArrival(c,b,parked);if(e)ends.push({...e,walk:dist(pin,b)})
  }else{
   // A beach, park or hand-placed pin can be beyond the final street.
   const edge=n=>cl(n,road(EDGE)+.25,road(9)-.25),near={x:edge(pin.x),z:edge(pin.z)};
   ends=curbArrivals(c,near,parked);if(dist(near,pin)>.01)for(const e of ends)e.walk=dist(e.here,pin)
  }
 }
 if(!ends.length)return null;
 const route=connectRoads(c,runs,ends);if(!route)return null;
 const g=assembleGuide(c,route);if(!g||local&&g.length>250)return null;
 if(local)goal={...coords(g.end.here),n:kind==='block'?'One block ahead':'Nearby parking',id:''};
 return Object.assign(g,{kind,goal:{x:goal.x,z:goal.z,n:goal.n||'Waypoint',id:goal.id||''},walk:local?0:g.end.walk||0})
}
function roadSample(g,at){
 let i=g.idx;const points=g.points;while(i<points.length-1&&points[i].s<at)i++;
 while(i>1&&points[i-1].s>at)i--;
 const a=points[i-1],b=points[i],u=cl((at-a.s)/(b.s-a.s),0,1);
 return {x:mix(a.x,b.x,u),z:mix(a.z,b.z,u),a:a.a+ad(a.a,b.a)*u,back:b.back,cap:b.cap,idx:i}
}
