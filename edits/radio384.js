// A dispatch takes a marked car out of its beat, not out of a spawn pool.
// The travel estimate never advances it. The same wheel, door and driver
// are used at the scene and on release. No reference to future player GPS.
const plans384=new WeakMap(),returning384=new Map();let nextCall384=0;
function patrol384(q){
 let best=null,eta=Infinity;
 const rain=G.weather==='Rain',pace=rain?10.5:14;
 for(const c of G.cars){
  if(!onBeat(c)||callerBusy(c)||c.deck88||c===exchange?.c||c.stopFor>worldTime||streetStops.some(s=>s.unit===c||s.driver===c))continue;
  const d=dist(c,q);if(d/pace>eta)continue;
  const turn=Math.abs(ad(c.a,angle(c,q))),direct=d<58&&clearLine(c,q,1.1);
  const metres=direct?d:Math.max(d,routeLen(c,q,gridRoute74(c,q)));
  const delay=turn*(abs(c.s)>5?1.25:.45)+(c.stall>6?8:0)+(!direct?Math.floor(metres/SPAN)*.7:0);
  const seconds=metres/pace+delay;
  if(seconds<eta){best=c;eta=seconds}
 }return best
}
function call384(target){
 if(worldTime<nextCall384)return;
 nextCall384=worldTime+1.25;
 const c=patrol384(target);if(!c||!joinPursuit(c))return;
 const travel=dist(c,target)/(G.weather==='Rain'?10:14);
 if(police.length===1)G.search=Math.max(G.search,Math.min(125,travel+18));
 nextCall384=worldTime+2.3
}
function arrival384(){
 const active=police.filter(c=>!c.removed&&c.hp>0&&c.fuel>0&&!c.post296);
 if(!active.length)return 'Dispatch · Waiting for a free patrol';
 if(G.officers.some(o=>!o.down&&o.lot===p.lot&&dist(o,p)<16))return 'Surrender · Stay still for the officer';
 const t=lastReported(),q=Math.min(...active.map(c=>{
  const g=plans384.get(c);return Math.max(dist(c,t),g?g.length-g.at:0)
 }));
 return q<32?'Surrender · Patrol arriving':'Surrender · Patrol en route · about '+Math.ceil((q/(G.weather==='Rain'?10:13)+5)/5)*5+'s'
}
// Follow the lane graph on longer runs, then use unitTick for local stops,
// sightings and foot pursuit. Never snap to the route after a collision.
function follow384(c,target,dt,d,transport=false){
 let g=plans384.get(c);
 if(g&&dist(target,g.aim384)>62&&!c.deck88){plans384.delete(c);g=null;c.after384=0}
 if(!g){
  if(d<(transport?44:64)||c.after384>worldTime||c.blocked>1.2||c.deck88||c.s<-.4)return false;
  c.after384=worldTime+4;
  g=serviceRoute61(c,transport?L.station.entry:target,false);
  if(!g||g.gearStops?.length||g.length>Math.max(d*2.25,d+245)||dist(c,g.points[0])>.32)return false;
  g.aim384=coords(target);g.mode='passenger';plans384.set(c,g);
  if(c.pursuit&&!c.response&&!c.pad384){c.pad384=true;G.search=Math.max(G.search,Math.min(155,g.length/(G.weather==='Rain'?9:12)+13))}
 }
 const gap=g.length-g.at;
 if(gap<.24||!transport&&d<13&&samePlane321(c,target)||dist(c,roadSample(g,g.at))>.46){
  plans384.delete(c);c.after384=worldTime+6;c.nav=null;
  if(transport){const t=tripsToStation.get(c.booking);if(t){t.drop384=gap<.24;t.route=streetRoute(c,target)}}
  else if(gap<.24&&d<48){c.duty='park';c.stopTime=0}
  return false
 }
 const wet=G.weather==='Rain',brake=wet?8:11;
 let cap=transport?15.3:c.response?17.3:G.surrender?16:19.4+Math.min(6,G.heat),stop=gap;
 if(wet)cap*=.77;
 for(let i=g.idx;i<g.points.length&&g.points[i-1].s<g.at+44;i++){
  const m=g.points[i];cap=Math.min(cap,Math.sqrt((m.cap*1.3)**2+brake*1.31*Math.max(0,g.points[i-1].s-g.at)))
 }
 const hit=laneClearance(c,g,Math.min(38,5+c.s*c.s/(brake*1.36)));
 if(hit){stop=Math.min(stop,hit.gap);if(!g.pass162&&hit.what==='Traffic'&&c.s>1.3)pass162(c,g,hit.other,cap,c.s)}
 const goal=Math.min(cap,Math.sqrt(brake*1.39*stop));
 c.braking=c.s>goal+.4;c.s=Math.max(0,c.s+cl(goal-c.s,-brake*dt,dt*4.9));
 const step=Math.min(stop,c.s*dt);let good=false;
 if(step>.00001){
  const q=roadSample(g,g.at+step),delta=dist(c,q);
  if(delta<=step*1.3+.08&&!moveVehicle(c,q.x-c.x,q.z-c.z,ad(c.a,q.a))){
   g.at+=step;g.idx=q.idx;c.km+=delta/1000;good=true
  }
 }
 if(good)g.wait=0;else{c.s=0;c.braking=true;g.wait+=dt}
 if(g.wait>3.2&&!c.deck88){plans384.delete(c);c.nav=null;c.after384=worldTime+5;if(transport){const t=tripsToStation.get(c.booking);if(t)t.route=streetRoute(c,target)}}
 return true
}
function holding384(){
 const q=outside();let best,range=Infinity;
 for(const c of police){
  const o=G.officers.find(t=>t.unit===c.id&&!t.down&&t.lot===p.lot);
  const d=o?dist(p,o):dist(c,q)+90;
  if(c.hp>0&&!c.removed&&d<range){range=d;best=c}
 }return best
}
function embark384(t,a,dt){
 if(!knownActor(a)){t.approach384=false;t.c.vacant=false;return false}
 const c=t.c,q=freeFoot(sideSpot(c,1)),o=t.staff384;
 if(o&&dist(o,c)>2.4)walkToward(o,freeFoot(sideSpot(c,-1)),dt,2.43,.4);
 if(dist(a,q)>.81&&dist(a,c)>1.85){
  const before=coords(a);walkToward(a,q,dt,1.97,.39);
  if(a===p){runAnim=dist(a,before)>.001?.71:0;walkPhase+=cycle383(a.f,.71,dist(a,before))}
  return true
 }
 if(o&&dist(o,c)>3.4)return true;
 a.ride=c.id;Object.assign(a,coords(c));c.vacant=false;t.staff384=null;t.approach384=false;t.driver=a.f;return false
}
function recall384(c){
 const o=G.officers?.find(o=>o.unit===c.id)||streetStops.find(s=>s.unit===c)?.o||(localUnit===c?responseWalker:inspection?.c===c?inspection.o:null);
 if(!o||!c.vacant||o.done||c.removed||c.stolen)return false;
 c.response=true;c.pursuit=false;c.s=0;c.duty='return';c.braking=true;c.stand=true;
 returning384.set(c,o);if(!G.cars.includes(c))G.cars.push(c);return true
}
function return384(dt){
 for(const [c,o] of returning384){
  if(c.removed||c.stolen||c===car()){returning384.delete(c);continue}
  if(o.down)continue;
  if(o.lot){
   if(dist(o,door)>.86){walkToward(o,door,dt,2,.46);continue}
   const exit=L[o.lot]?.entry;if(!exit)continue;
   o.lot='';Object.assign(o,freeFoot(exit));o.path=null;continue
  }
  const goal=freeFoot(sideSpot(c,o.side));
  if(dist(o,goal)>.53){walkToward(o,goal,dt,2.26,.4);continue}
  o.motion=0;o.board384=(o.board384||0)+dt;c.doorSide=o.side;c.door=sin(PI*cl(o.board384/.83,0,1));
  if(o.board384>.83){returning384.delete(c);c.vacant=false;departUnit(c)}
 }
}
function drawRadio384(){
 const draw=o=>{if(o&&o.lot===p.lot&&(p.lot||visible(o,2)))humanoid(o.f,o.x,o.z,o.a,o.ph,o.motion||0,0,1,o.down?'down':o.board384?'reach':'')};
 for(const o of returning384.values())draw(o);
 for(const t of tripsToStation.values())draw(t.staff384)
}
function saveRadio384(){
 const rows=[];
 function add(c,task,o){
  if(!c.fromBeat||c.booking)return;
  rows.push({id:c.id,task,event:task==='inspect'?inspection.e.id:undefined,officer:o&&!o.done?{...coords(o),a:o.a,lot:o.lot,side:o.side,down:!!o.down,hp:o.hp}:null})
 }
 for(const c of police)add(c,'search',G.officers.find(o=>o.unit===c.id));
 for(const [c,o] of returning384)add(c,'return',o);
 if(inspection)add(inspection.c,'inspect',inspection.o);
 if(localUnit)add(localUnit,'return',responseWalker);
 return rows
}
function restoreRadio384(){
 G.surrender=!!G.heat&&!!G.yield384&&!inFacility();delete G.yield384;
 for(const r of G.radio384||[]){
  const c=G.cars.find(t=>t.id===r?.id);if(!onBeat(c))continue;
  const x=r.officer,lot=x?.lot&&own(L,x.lot)&&L[x.lot].entry?x.lot:'';
  const o=x&&Number.isFinite(x.x)&&Number.isFinite(x.z)&&(!lot?dist(c,x)<450:Math.max(abs(x.x),abs(x.z))<12)?{...coords(x),lot,unit:c.id,a:num(x.a),f:driverOf(c),side:x.side===1?1:-1,motion:0,ph:0,hp:num(x.hp,100,0,100),down:!!x.down,order:0,emerging:0}:null;
  const e=r.task==='inspect'&&!inspection&&G.local.log.find(e=>e.id===r.event&&e.reported&&e.review==='assigned');
  if(e){
   prepareUnit(c);c.response=true;c.reviewId=e.id;c.vacant=!!o;if(o)c.duty='deployed';
   const aim=!e.carId&&e.place&&L[e.place]?.entry&&dist(e,L[e.place])<2?L[e.place].entry:e;
   inspection={e,c,aim,o,dwell:0,elapsed:0,limit384:Math.max(68,dist(c,aim)/7+22)};e.review='onsite'
  }else if(r.task==='search'&&G.heat&&joinPursuit(c)){
   c.pad384=true;
   if(o){G.officers.push(o);c.duty='deployed';c.vacant=true}
  }else if(o){prepareUnit(c);c.response=true;c.pursuit=false;c.vacant=true;c.s=0;c.stand=true;returning384.set(c,o)}
 }
 delete G.radio384
}