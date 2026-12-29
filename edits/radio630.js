// 630 · One radio. Police used to send two or three cars whatever happened,
// never the closer one that came free later, and those cars sat in traffic:
// drivers made way for the player's siren and for ambulances, not for police.
let turn630=0,spot630=0,ask630=0;const calls630=[];
// Assumption: most pursuit policies limit a chase to a primary, a second car
// and a supervisor. A violent case may be given more.
const want630=()=>serious628()?cl(G.heat,1,5):G.heat>=3?3:G.heat>=2?2:1;
const working630=c=>c.hp>0&&!c.removed&&c.fuel>0&&!c.post296&&!G.officers.some(o=>o.unit===c.id&&o.down);
const siren630=c=>c.pursuit&&!c.response&&!c.vacant&&!c.post296&&c.duty==='respond'&&c.hp>0&&!c.removed&&(c.s>1||plans384.has(c)||c.nav?.length);
// The nearest free patrol takes over from one that has been left far behind.
function relieve630(target){
 if(G.surrender||worldTime<turn630)return;turn630=worldTime+3;
 let last=null;for(const c of police)if(c.duty==='respond'&&!c.vacant&&!c.post296&&!G.officers.some(o=>o.unit===c.id)&&dist(c,target)>190&&worldTime-(c.joined630??0)>9&&(!last||dist(c,target)>dist(last,target)))last=c;
 if(!last)return;
 const near=patrol384(target);if(!near||dist(near,target)>dist(last,target)*.5-25)return;
 police=police.filter(c=>c!==last);departUnit(last);joinPursuit(near)
}
// Any patrol that actually sees the described car or person joins in.
function notice630(){
 if(worldTime<spot630||p.lot||G.surrender)return;spot630=worldTime+.3;
 const t=G.local.trail;if(!t||!followsNotice(t)||police.length>=Math.min(6,want630()+1))return;
 for(const u of G.cars)if(u.type===8&&abs(u.x-p.x)<44&&abs(u.z-p.z)<44&&availableBeat425(u)&&match510(u,t)&&joinPursuit(u)){recordCase('Patrol joined',CAR[u.type].n,district(u.x,u.z));return}
}
// Out of sight, the only news is what people phone in. It arrives late and
// says where you were, never where you are.
function phone630(){
 for(let i=calls630.length;i--;){
  const q=calls630[i];if(q.city!==G||!G.heat||q.id!==G.local.trail?.id){calls630.splice(i,1);continue}
  if(q.due>worldTime)continue;calls630.splice(i,1);
  if(freshContact()||q.at<(G.local.trail.sighted630??0))continue;
  Object.assign(G.local.trail,{x:q.x,z:q.z,lot:'',floor521:null,deck88:q.deck88,when:now(),lost:0,wheels627:q.wheels,heading627:q.a,sighted630:q.at});
  for(const c of police)delete c.sweep627;G.search=Math.max(G.search,14+G.heat*3)
 }
 if(worldTime<ask630||calls630.length||p.lot||freshContact()||G.surrender||!G.local.trail||!followsNotice(G.local.trail))return;
 ask630=worldTime+1.5;
 const c=car(),fast=c&&abs(c.s)*3.6>localLimit(c)+16;if(!fast&&!serious628())return;
 const reach=c?26:13,odds=fast?.17:.055;let seen=0;
 for(const a of walkers)if(!a.gone&&!a.lot&&!a.ride&&!a.down&&!a.inCare&&!callerBusy(a)&&dist(a,p)<reach&&clearLine(a,p,.12))seen++;
 for(const b of G.cars)if(b.ai&&!b.removed&&b.type!==8&&dist(b,p)<reach&&cos(ad(b.a,angle(b,p)))>.2)seen++;
 if(!seen||Math.random()>1-(1-odds)**Math.min(seen,5))return;
 calls630.push({...coords(p),a:c?.a??p.a,wheels:!!c,deck88:c?.deck88||0,at:worldTime,due:worldTime+rnd(4.5,8),id:G.local.trail.id,city:G});ask630=worldTime+9
}
// Everybody but the closest car drives to where the chase is going.
function lead630(c,target){
 const v=car();if(!v||p.lot||abs(v.s)<7||!freshContact()||G.surrender||v.deck88||police.length<2)return target;
 const d=dist(c,target);if(d<75||!police.some(u=>u!==c&&dist(u,target)<d))return target;
 const n=Math.min(150,d*.5),q=streetAccess({x:target.x+sin(v.a)*n,z:target.z-cos(v.a)*n});
 return seaDistance(q)>0||q.x<road(EDGE)||q.z<road(EDGE)||q.x>road(9)||q.z>road(9)?target:coords(q)
}
// A queue that cannot clear itself: round it with the lights on, as the
// ambulances do, instead of waiting for the signal to change.
function round630(c,g,hit){
 const v={c,a:null,dock:{},q:{at:g.at,phase:0,speed:0},wait:0,swing616:c.swing630};
 const ok=swing616(v,g,hit);c.swing630=v.swing616;if(!ok||!v.inbound)return false;
 plans384.set(c,Object.assign(v.inbound,{aim384:g.aim384,mode:g.mode}));c.s=0;return true
}
