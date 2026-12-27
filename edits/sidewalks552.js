// The pavement bends with the road. Choose a walking line per pedestrian,
// fading towards the surveyed crosswalks instead of steering in the gutter.
function bias552(a,t){
 if(!Number.isInteger(a.wid)||a.field||a.prom||a.walkout173||!Number.isFinite(a.base))return 0;
 const d=a.base-road(street(a.base)),margin=abs(d);if(margin<8.75||margin>10.38)return 0;
 const span=mod(t-ORIGIN,SPAN),edge=easeBody(portion(Math.min(span,SPAN-span),11,22));
 return edge*(cl(d+(a.horizontal?1:-1)*a.dir*.285+line552(a,t),d>0?8.43:-10.74,d>0?10.74:-8.43)-d)
}
function line552(a,t){
 const i=a.wid??a.f?.name?.length??0;
 return (mod(19*i+G.seed,37)-18)*.023+.128*sin(t*.113+i*3.74)+.079*cos(t*.046+i)
}
function lanes552(a,path){
 if(!a.f||!G?.flags.streetLife||path.length<2)return path;
 const out=[path[0]];
 for(let i=1;i<path.length;i++){
  const start=path[i-1],end=path[i],horizontal=abs(start.z-end.z)<.16;
  const k=horizontal?'x':'z',other=horizontal?'z':'x',len=abs(end[k]-start[k]);
  const base=end[other],offset=base-road(street(base));
  if(!end.cross&&abs(start[other]-base)<.16&&len>21&&abs(abs(offset)-9.6)<.45){
   const dir=Math.sign(end[k]-start[k]),right=dir*(horizontal?1:-1);
   // Leave arcs to the original curved-street sampler. Splitting those
   // runs into short straights would lose the surveyed footway offset.
   const run=horizontal?run94(idx((end.x+start.x)/2),street(base),0):run94(street(base),idx((end.z+start.z)/2),1);
   if(!run)for(let j=0,n=Math.ceil(len/23);j<=n;j++){
    const t=start[k]+dir*mix(7,len-7,j/n),q={[k]:t,[other]:base+right*.315+line552(a,t)};
    if(!solid(q.x,q.z,.405))out.push(q)
   }
  }
  out.push(end)
 }
 return out
}
let survey552=false;
const anchors552=new Map(),blocks552=new Map();
const cell552=(x,z)=>Math.floor(x/16)*1024+Math.floor(z/16);
function register552(x,z,w,d,side){
 if(abs(trY)>.19||abs(trScale-1)>.01)return;
 const n=cl(Math.floor((w-.1)/.93),1,7);
 for(let i=0;i<n;i++){
  const u=x+(i-(n-1)*.5)*(w-.11)/n;
  const [X,,Z]=pt(u,0,z-side*.09),[fx,,fz]=pt(u,0,z-side*(d*.5+.72));
  const at={x:X,z:Z},front={x:fx,z:fz},key='bench:'+Math.round(X*100)+'_'+Math.round(Z*100)+':0:1';
  anchors552.set(key,{at,front,a:angle(at,front),key,i,n})
 }
}
function finishSurvey552(){
 survey552=false;blocks552.clear();
 for(const [key,s] of anchors552){
  const q=s.front;
  if(solid(q.x,q.z,.374)||!solid(s.at.x,s.at.z,.16)){anchors552.delete(key);continue}
  const k=cell552(q.x,q.z);if(!blocks552.has(k))blocks552.set(k,[]);blocks552.get(k).push(s)
 }
}
function nearby552(a,r){
 const found=[];
 for(let x=Math.floor((a.x-r)/16);x<=Math.floor((a.x+r)/16);x++)for(let z=Math.floor((a.z-r)/16);z<=Math.floor((a.z+r)/16);z++){
  const rows=blocks552.get(x*1024+z);if(rows)for(const b of rows)if(dist(a,b.front)<=r)found.push(b)
 }
 return found.sort((u,v)=>dist(a,u.front)-dist(a,v.front))
}
function reset552(){for(const s of anchors552.values())s.claim=null}
// Start a handful of existing day visitors on a park walk rather than
// lining everyone up on the nearest arterial. A saved foot position or
// appointment is restored by initCommunity/prepare250 afterwards.
function startPark552(a){
 if(!G.flags.streetLife||a.wid<232||a.wid>=244||a.dead||a.down||G.h<7||G.h>20||G.weather==='Rain')return false;
 const slot=a.wid-232,l=plazaParks[slot%plazaParks.length],centerPoint={x:center(l.i),z:center(l.j)};
 const seats=nearby552(centerPoint,18).filter(s=>s.i===1);
 if(!seats.length)return false;
 const s=seats[mod((slot>>2)+G.day+G.seed,seats.length)];
 const q=localPoint({...s.front,a:s.a},0,1.05+(a.wid%5)*.15);
 if(!canStand(q,.36)||!footSegment(q,s.front,'',.331))return false;
 Object.assign(a,q,{a:s.a+PI,horizontal:true,base:q.z,lo:q.x-14,hi:q.x+14,beat:l.id,outing552:true});return true
}
const player552=()=>p?.q?.[0]?.park552;
const deposit552=s=>G.places550?.spots.find(t=>t.fixed===s.key);
function occupied552(s){
 if(s.claim&&s.claim!==p&&s.claim.rest552?.seat!==s)s.claim=null;
 if(s.claim===p&&player552()?.seat!==s)s.claim=null;
 return !!s.claim||!!deposit552(s)
}
function surface552(list){
 for(const s of nearby552(p,1.74)){
  const spot=deposit552(s);if(!spot&&occupied552(s)||!footSegment(p,s.front,'',.18))continue;
  list.push({id:s.key,name:'Bench · Seat '+(s.i+1)+' · '+dist(s.at,p).toFixed(1)+' m',cap:8,icon:'box',bin:spot?.bag||{},spot,f:s,store(bin){if(!spot)addSpot550(s.at,'',bin,'',false,s.key)}})
 }
}
function clear552(s,a){
 if(occupied552(s)||!canStand(s.front,.336)||!footSegment(a,s.front,'',.314))return false;
 const list=indexed139?crowd139.around(s.front.x,s.front.z,2.6):[p,...walkers,...people()];
 for(const b of list)if(b!==a&&!b.lot&&!b.gone&&!b.ride&&!b.atRest&&dist(b,s.front)<.79)return false;
 return true
}
// Lunch, an off-shift outing and fatigue can all prompt a break. A person
// rushing to a class, job, crossing or vehicle keeps that commitment.
function pause552(a){
 a.benchAt552=worldTime+2.25+mod((a.wid||0)*13,17)*.14;
 if(a.field||a.prom||a.seated||a.down||a.flee>worldTime||a.reactUntil>worldTime||a.walkout173||!Number.isInteger(a.wid)||a.pilot||crossers.has(a)||G.heat||G.weather==='Rain'||G.h<6||G.h>=22)return false;
 const v=a.local250,r=v?.r||recordOf(a);if(!r||v?.r.trip253||v?.onboard)return false;
 const aim=v&&schedules250()?v.aim||agenda250(a).aim:'';if(aim==='study'||aim==='work'||v?.path?.[0]?.cross)return false;
 const lunch=aim==='lunch'||G.h>11.8&&G.h<14.25,rest=r.fatigue>55,leisure=aim==='leisure';
 const outing=a.outing552&&worldTime<9,score=mod(a.wid*17+G.seed+Math.floor(worldTime/63)*41,100);
 if(!outing&&!rest&&score>(lunch?61:leisure?51:19))return false;
 for(const s of nearby552(a,rest?11.6:8.4)){
  if(!clear552(s,a))continue;
  const q=s.front;if(idx(q.x)!==idx(a.x)||idx(q.z)!==idx(a.z))continue;
  const act=lunch&&r.bite250===G.day?'bite':rest?'listen':a.wid%3===0?'sip':'texting';
  s.claim=a;a.rest552={seat:s,at:worldTime,u:0,act,limit:6+a.wid%9+(rest?12:lunch?5:0)+(outing?17:0)};a.outing552=false;
  a.path=null;a.motion=0;paths147.delete(a);return true
 }
 return false
}
function leave552(a){
 const m=a.rest552;if(!m)return;
 if(m.seat.claim===a)m.seat.claim=null;
 if(m.started)a.seated=false;
 a.rest552=null;a.path=null;paths147.delete(a);a.benchAt552=worldTime+68;
 if(a.local250){a.local250.next=0;a.local250.retry=0;a.local250.stuck=0}
}
function follow552(a,dt){
 const m=a.rest552,s=m.seat;
 if(a.down||a.inCare||a.dead||a.inCustody||a.ride||a.atRest||a.gone||a.lot||a.flee>worldTime||isSceneActor(a)||!G.flags.streetLife||dist(a,s.front)>13||s.claim!==a){leave552(a);return false}
 if(callerBusy(a)||speakingWith(a)||incoming?.a===a){a.motion=0;return true}
 if(!m.started){
  if(worldTime-m.at>15||G.heat||G.weather==='Rain'||footCar(s.front.x,s.front.z,.4)){leave552(a);return false}
  if(dist(a,s.front)>.105){
   if(!pass355(a,m,s.front,dt,a.s)&&!yield113(a,m,s.front,dt,a.s))walkToward(a,s.front,dt,cl(a.s,.82,1.56),.095);
   return true
  }
  a.motion=0;a.seated=true;m.started=worldTime
 }
 a.a+=ad(a.a,s.a)*cl(dt*8,0,1);a.motion=0;
 const up=worldTime>m.started+m.limit||G.heat||G.weather==='Rain'||a.local250?.r.trip253||a.reactUntil>worldTime;
 m.u=cl(m.u+dt*(up?-2.24:1.69),0,1);
 if(m.u>.75){const r=a.local250?.r||recordOf(a);if(r){r.fatigue=Math.max(0,(r.fatigue||0)-dt*.44);r.stress=Math.max(0,(r.stress||0)-dt*.22)}}
 if(up&&!m.u)leave552(a);return true
}
function pose552(a,m,act){
 if(!m.u||a.down||a.gone)return false;
 const t=easeBody(m.u),s=m.seat,f=careLook(a),x=mix(a.x,s.at.x,t),z=mix(a.z,s.at.z,t);
 const pose={u:.6,t:worldTime,ease:t,action:'sit',drop:(.561/f.height-.805)*t,bend:t,roll:0,sit:t,tilt:(.061+.018*sin(worldTime*1.42))*t};
 const action=speakingWith(a)||a===p&&dialogue?'talk':act||m.act||'listen';
 humanoid(f,x,z,a.a+ad(a.a,s.a)*t,worldTime,0,0,1,action,a!==p&&simple58(a,21),pose);return true
}
function sit552(s){
 if(p.q.length||p.ride||p.lot||G.heat||p.armed||dist(p,s.front)>1.59||!clear552(s,p))return;
 const m={seat:s,u:0};s.claim=p;
 startStep({kind:'notes',label:'Taking a break',where:'',index:-1,fee:0,duration:0,total:1,elapsed:1,park552:m});
 if(!player552()){s.claim=null;return}
 stride113=null;resetKeys();p.a=s.a;runAnim=0;camHold=1.5;hudTimer=0
}
function stand552(){
 const m=player552();if(!m)return;
 if(m.seat.claim===p)m.seat.claim=null;
 p.q.shift();hudTimer=0;stride113=null;walkTarget=null
}
function relax552(dt){
 const m=player552(),s=m.seat;
 if(p.q.length!==1||p.lot||p.ride||G.heat||G.accident||p.ward||p.armed||s.claim!==p||dist(p,s.front)>1.68){stand552();return true}
 if(dist(p,s.front)>.125){walkToward(p,s.front,dt,1.72,.11);if((m.wait=(m.wait||0)+dt)>3.4)stand552()}
 else{p.a=s.a;m.u=cl(m.u+dt*1.62,0,1);if(m.u>.8)p.bio.stamina=Math.min(100,p.bio.stamina+dt*4)}
 if(!cheats.clock)advance(cityStep408(dt));return true
}
function prompt552(rows){
 if(!G||!p||dialogue||p.lot||p.ride||G.heat||p.armed||G.accident||deciding()||live134()||inFacility()||watching)return;
 if(player552()){
  rows.splice(0,rows.length,['e','Stand up',stand552]);
  const a=walkers.find(a=>a.rest552?.u>.78&&dist(a,p)<2.8&&!unavailable544(a));
  if(a)rows.push(['v','Talk to '+shortName(a),()=>show('ambient',{i:walkers.indexOf(a)})]);return
 }
 if(p.q.length||jump>0||G.rideJob||onShift159())return;
 const k=['e','r'].find(k=>!rows.some(t=>t[0]===k));if(!k)return;
 const s=nearby552(p,1.58).find(s=>clear552(s,p));if(s)rows.push([k,'Sit on bench',()=>sit552(s)])
}
function debug552(o,{quick}){
 const rows=nearby552(p,52),near=walkers.filter(a=>!p.lot&&!a.atRest&&!a.gone&&!a.ride&&dist(a,p)<50).sort((a,b)=>dist(a,p)-dist(b,p));
 return group371('Street life','Walking routes and actual seats within 50 m.',toggle('Street life',G.flags.streetLife,v=>{G.flags.streetLife=v;saveTimer=38})+timeFact('Pedestrians',near.length)+timeFact('Nearby bench seats',rows.length)+timeFact('In use',rows.filter(occupied552).length)+timeFact('Surveyed seats',anchors552.size)+action371(quick('Refresh',()=>{},'clock')))+group371('Closest pedestrians','The next stop can change with the clock, weather or a conversation.',near.slice(0,10).map(a=>timeFact(esc(a.f.name),a.rest552?a.rest552.started?'On a break':'Walking to a bench':a.prom?'Visiting':esc(L[a.local250?.to]?.n||'Walking'))).join('')||'<p>No one nearby.</p>')
}
