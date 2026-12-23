// The throw, not the receiver, owns its endpoint. The coordinates of a
// departing player are never read again by the path of an airborne ball.
function work414(b,a){
 if(b.owner===a)return b.plant;
 if(b.flight?.to===a)return b.flight.wait;
 if(b.fetch===a)return b;
 return null
}
function playBall414(b,team,kind,floor){
 const dt=cl(worldTime-b.at,0,.128);b.at=worldTime;
 if(!dt)return b;
 const foot=kind==='pitch',rim=kind==='court',street=foot||rim;
 const face=(a,q)=>{a.receive368=worldTime+.16;a.look368=angle(a,q)};
 const take=a=>{b.owner=a;b.fetch=null;b.since=worldTime;b.plant=coords(a);b.turn=(b.turn||0)+1;b.vx=b.vy=b.vz=0};
 const ok=a=>a&&team.includes(a)&&!a.down&&!a.gone&&!a.dead&&!a.ride&&!a.ward&&!a.inCare;
 if(b.flight){
  const f=b.flight;f.age+=dt;
  const u=cl(f.age/f.duration,0,1);
  Object.assign(b,pass63(f.start,f.end,u,foot?.035:1.22625*f.duration**2));
  if(ok(f.to)&&!foot)face(f.to,f.start);
  if(u<1)return b;
  b.flight=null;
  if(ok(f.to)&&dist(f.to,b)<(foot?.79:.62)){take(f.to);return b}
  // Missed catch. Preserve momentum into the first bounce, then lose it on turf.
  const drag=(foot?.57:.31)/f.duration;
  b.vx=(f.end.x-f.start.x)*drag;b.vz=(f.end.z-f.start.z)*drag;
  b.vy=foot?0:(f.end.y-f.start.y)/f.duration-4.905*f.duration;
  b.until=worldTime+.25;return b
 }
 if(b.owner&&(!ok(b.owner)||dist(b.owner,b)>1.36)){b.owner=null;b.vy=0;b.until=worldTime+.25;b.dropped=true}
 if(b.owner){
  const a=b.owner,held=worldTime-b.since;
  const options=team.filter(v=>v!==a&&ok(v)&&dist(v,a)>1.6&&dist(v,a)<38);
  const other=options.find(v=>v.runner414)||options[(b.turn+team.indexOf(a))%options.length];
  const aim=other?angle(a,other):a.a,pos=localPoint({...coords(a),a:aim},rim?.21:.068,foot?.45:.351);
  const phase=mod(held*1.85,1);
  pos.y=foot?floor:rim&&a.motion>.2?floor+.84*4*phase*(1-phase):1.124;
  if(other&&!street)face(a,other);
  const span=Math.hypot(pos.x-b.x,pos.z-b.z,pos.y-b.y),k=span?Math.min(1,(street?6.3:7.8)*dt/span):1;
  for(const key of ['x','y','z'])b[key]=mix(b[key],pos[key],k);
  if(!other||held<(street?2.24:1.05)||span>.37||!foot&&b.y<.79)return b;
  const start={...coords(b),y:b.y},end=localPoint({...coords(other),a:angle(other,a)},0,.272);
  end.y=foot?floor:1.107;
  const duration=cl(dist(b,end)/(foot?9:rim?10.6:kind==='diamonds'?19:14),.37,2.1);
  b.flight={to:other,start,end,duration,wait:coords(other),age:0};b.owner=null;return b
 }
 b.vx??=0;b.vy??=0;b.vz??=0;
 for(let left=dt;left>1e-7;){
  const h=Math.min(left,1/120);left-=h;
  b.vy-=9.81*h;b.y+=h*b.vy;b.x+=b.vx*h;b.z+=b.vz*h;
  if(b.y<=floor){
   b.y=floor;b.vy=b.vy<-.77?-b.vy*(b.dropped?.28:rim?.57:.31):0;b.dropped=false;
   const grip=b.vy?.54:Math.exp(-h*(foot?1.84:2.87));b.vx*=grip;b.vz*=grip;
   if(Math.hypot(b.vx,b.vz)<.05)b.vx=b.vz=0
  }
 }
 if(b.until>worldTime||b.y>floor+.28)return b;
 if(!ok(b.fetch)||b.fetch.runner414||b.fetch.pause>worldTime||b.fetch===incoming?.a||b.review<worldTime){
  b.fetch=null;b.review=worldTime+.97;
  for(const a of team)if(ok(a)&&!a.runner414&&!(a.pause>worldTime)&&incoming?.a!==a&&(!b.fetch||dist(a,b)<dist(b.fetch,b)))b.fetch=a
 }
 if(b.fetch){
  if(dist(b,b.fetch)<1.3&&!foot)face(b.fetch,b);
  if(dist(b,b.fetch)<.61)take(b.fetch)
 }
 return b
}
function casual368(l,players,hoop){
 const b=parkBall368(l,{x:l.x+4.8,z:l.z+1.1,y:.217});
 return playBall414(b,players,hoop?'court':'pitch',.217)
}
function session414(l){
 const id=l.id,prior=parkBalls368.get(G)?.[id];if(prior?.at===worldTime)return prior;
 if(id==='court'||id==='pitch'){
  const players=people().filter(a=>a!==p&&a.where===id&&!unavailable(a)&&!a.lot&&a.visit<=now()&&dist(a,l)<16);
  const b=casual368(l,players,id==='court');
  for(const [i,a] of players.entries())if(dist(a,p)>2.6&&incoming?.a!==a&&!(a.pause>worldTime)){
   const u=worldTime*.4212+TAU*i/players.length;
   a.target=coords(b.owner!==a&&work414(b,a)||{x:l.x+7.1*sin(u),z:l.z+3.8*cos(u)});a.nextMove=worldTime+1.7
  }
  return b
 }
 const team=walkers.filter(a=>a.field?.id===id&&!a.gone&&!a.ride&&!a.down&&!a.dead&&!a.ward&&!a.inCare&&!isSceneActor(a));
 const q=fieldStep(),floor=id==='diamonds'?.194:.201;
 if(q?.live.field===id){
  const r=playerRoute(q);if(r.u>.31&&r.u<.91){const a=q.live.runner414??={runner414:true};Object.assign(a,r);team.push(a)}
 }
 return playBall414(parkBall368(l,{...pitchCenter(l),y:floor}),team,id,floor)
}
function parkClock414(){
 if(watching||!G.league||liveMatch())return;
 for(const id of ['diamonds','flagField','court','pitch']){
  const l=L[id],street=id==='court'||id==='pitch';
  if(dist(l,p)>(street?56:95)||leagueInTown(id)||(street?G.h<6||G.h>21.5:!serviceOpen(l)||G.weather==='Rain'))continue;
  session414(l)
 }
}