// The four road loops use the same ground-level lanes in every save. Keep
// a compact, immutable swept envelope along each one, not a second fleet.
const street252=indexSet139(),last252=new Map();let stamp252=-1,curbs252;
function forget252(){last252.clear();street252.clear();stamp252=-1}
function track252(l){
 if(!l.track252)l.track252=l.s.map(s=>shell136(roadSample(l.path,s)));
 return l.track252
}
function curbSeed252(c,placed){
 if(!curbs252){
  curbs252=indexSet139();
  for(const r of Object.values(lines134))if(!r.rail)for(const l of r.links)for(const q of track252(l))curbs252.add(q)
 }
 const clear=(x,z)=>{
  const parked=boundsFor(c,x,z);parked.w+=.19;parked.l+=.54;
  for(const q of curbs252.around(x,z,10))if(abs(q.x-x)<10&&abs(q.z-z)<10&&overlap(q,parked))return false;
  return true
 };
 if(clear(c.x,c.z))return;
 for(let n=1;n<=24;n++)for(const sign of [-1,1]){
  const x=c.x+sign*n*6.6,z=c.z;
  if(abs(road(street(x))-x)<17||!clear(x,z)||blockedAt(c,x,z,c.a,placed)||wheels126({x,z})>.09)continue;
  if(placed.some(b=>abs(b.x-x)<6.3&&abs(b.z-z)<2.6))continue;
  c.x=x;return
 }
}
function trafficBody252(b){
 const q=last252.get(token134(b));return q&&abs(stamp252-sec134())<.002?q:null
}
function running252(h){
 const b=trafficBody252(h);return b&&b.index===h.index&&abs(b.dep-h.dep)<.01?b:pos134(h)
}
function bodyClear252(q){
 for(const c of street252.around(q.x,q.z,10))if(abs(q.x-c.x)<10&&abs(q.z-c.z)<10&&overlap(q,boundsFor(c)))return false;
 for(const b of near136)if(abs(q.x-b.x)<11&&abs(q.z-b.z)<11&&overlap(q,b.shell))return false;
 // An uncommitted bus still occupies its last footprint. No two vehicles
 // can exchange places in one simulation step, even on a sharp bend.
 for(const other of last252.values())if(abs(q.x-other.x)<11&&abs(q.z-other.z)<11&&overlap(q,other.shell))return false;
 return true
}
function reserve252(b){
 const id=token134(b),prev=last252.get(id);last252.delete(id);
 let ok=bodyClear252(b.shell);
 if(ok&&prev){
  const da=ad(prev.a,b.a),n=Math.ceil((dist(prev,b)+4.8*abs(da))/.32);
  for(let k=1;k<n&&ok;k++){
   const f=k/n;ok=bodyClear252(shell136({x:mix(prev.x,b.x,f),z:mix(prev.z,b.z,f),a:prev.a+da*f}))
  }
 }
 if(!ok){
  if(b.step174>0)wait174(b,b.step174);
  b.speed=0;b.why252='Traffic';
  // A time skip / legacy load can materialize two units at the same bay.
  // Restore the queue on the incoming leg, never beyond the obstruction.
  for(let k=0;k<84&&!bodyClear252(b.shell);k++)wait174(b,b.age<0?lines134[b.key].dwell+b.age+.11:.23)
 }
 b.brake252=!!prev&&b.speed<prev.speed-.022;
 const remaining=leg134(b).length-b.metres;
 b.turn252=b.age<0?b.age>-2?-1:1:remaining<28?1:b.metres<16?-1:b.turn252||0;
 near136.push(b)
}
