// The head of the ball and release point are in world space. Field X is world Z
// on both football fields. Nothing here writes a score or consumes outcome RNG.
const yard368=id=>id==='stadium'?.094:.058;
const spot368=(id,v)=>worldField(id,(v.at-(id==='stadium'?50:40))*(id==='stadium'?.7:.834)*v.dir,0,yard368(id)+.112);
const front368=(a,dir,y,away=.335)=>({x:a.x,y:a.y+y,z:a.z+away*dir});
function grid368(id,v,t,frame,raw,ux,uz){
 const {teams}=frame,side=v.offense??v.side,off=teams[side],center=off[2],qb=off[1],target=v.pick?1-side:side,runner=teams[target][0];
 const dir=v.dir,ground=yard368(id)+.112,start=spot368(id,v),catchAt=v.kick?.846:v.style?.69:.458,release=.329;
 const point=(a,sign)=>front368(a,sign,1.123),at=u=>raw(v,u,ux,uz).teams;
 const completed=!v.kick&&!v.loss&&(v.pick||v.complete),handoff=completed&&!v.style;
 center.snap368=1-easeBody(portion(t,.15,.263));
 const meet=(row,u)=>{
  const a=row[target][0],b=row[side][1];if(!handoff)return;
  const k=sin(PI*portion(u,.196,.607))**2;
  a.x=mix(a.x,b.x-v.wide*.546,k);a.z=mix(a.z,b.z+.37*dir,k);
  a.fx=a.z-L[id].z;a.fz=L[id].x-a.x
 };
 meet(teams,t);let ball;
 if(t<.245){
  const u=portion(t,.15,.245),end=point(at(.245)[side][1],dir);
  ball=pass63(start,end,u,.11);qb.grip368=portion(u,.5,1);qb.face368=dir>0?PI:0
 }else if(t<=release||v.loss){
  ball=point(qb,dir);qb.grip368=1;qb.face368=dir>0?PI:0;
  if(v.kick)ball.y=mix(ball.y,ground+.08,easeBody(portion(t,.284,release)))
 }else if(t<catchAt){
  const u=portion(t,release,catchAt),launch=point(at(release)[side][1],dir);
  if(v.kick)launch.y=ground+.08;
  const receivers=at(catchAt);meet(receivers,catchAt);
  let end;
  if(completed)end=point(receivers[target][0],handoff?dir:-dir);
  else{end=raw(v,catchAt,ux,uz).ball;if(v.kick!=='field')end.y=ground}
  ball=pass63(launch,end,u,v.kick?8.46:handoff?.05:cl(dist(launch,end)*.155,.5,3.55));
  ball.spin368=angle(launch,end);qb.grip368=1-portion(u,0,.14);
  if(completed){runner.grip368=portion(u,.77,1);if(!handoff&&u>.54)runner.face368=dir>0?0:PI}
 }else if(completed){
  const turn=handoff?1:easeBody(portion(t,catchAt,catchAt+.068)),end=v.pick?-dir:dir;
  const yaw=mix(dir>0?0:PI,end>0?PI:0,turn);
  ball=point(runner,end);ball.z=runner.z-.335*cos(yaw);ball.x+=.335*sin(yaw);runner.grip368=1;runner.face368=yaw
 }else{
  // No magnetized incompletions: one short bounce, then a dead ball.
  const u=portion(t,catchAt,1),land=raw(v,catchAt,ux,uz).ball;
  const y=v.kick==='field'?mix(land.y,ground,portion(u,0,.69)**2):ground+.285*Math.sin(PI*portion(u,0,.41));
  ball={...land,z:land.z+dir*.85*(2*u-u*u),y}
 }
 if(t>.916&&(completed||v.loss)){
  const k=portion(t,.916,.992);ball.y=mix(ball.y,ground,k*k);ball.z+=dir*k*.255;
  (v.loss?qb:runner).grip368=1-k
 }
 frame.ball=ball;return frame
}
function bind368(frame,s){
 const {teams,ball}=frame,{play:v,beat:t,f:{id}}=s;
 if(id==='flagField'||id==='stadium')return;
 if(id==='diamonds'){
  const def=teams[1-v.side];let best=null,d=.7;
  for(const a of def){const n=dist(a,ball);if(n<d){best=a;d=n}}
  if(best&&ball.y<1.82){best.grip368=cl((.72-d)*4,0,1);if(best===def[0])best.face368=PI;else if(d>.18)best.face368=angle(best,ball)}
  return
 }
 const q=s.touch75,hoop=id==='court';
 const ownBall=(a,dir,k=1)=>{
  if(k<=0)return;
  const facing=dir*PI*.5;
  a.face368=facing;
  if(hoop){a.grip368=k;if(ball.y<.76)a.control68=k}
 };
 if(q){
  const part=portion(t,q.release,q.end),a=teams[v.side][q.from],b=teams[q.stolen?1-v.side:v.side][q.to];
  ownBall(a,v.dir,1-portion(part,0,.12));ownBall(b,q.stolen?-v.dir:v.dir,portion(part,.8,1));
  if(part>.15&&part<.8&&dist(b,ball)>.85)b.face368=angle(b,ball)
 }else if(v.lost)ownBall(teams[1-v.side][0],-v.dir);
 else if(t<.83)ownBall(teams[v.side][0],v.dir,1-portion(t,.818,.83));
 else if(t>.92)ownBall(teams[1-v.side][hoop?2:s.d.count-1],-v.dir,portion(t,.92,1));
 if(!hoop){
  for(const row of teams){const goalie=row.at(-1);if(dist(goalie,ball)>1.2)goalie.face368=angle(goalie,ball)}
  if(id==='icePark')ball.y=Math.max(.12,ball.y);
 }
}
function hand368(a,b,yaw,scale){
 const x=(b.x-a.x)/scale,z=(b.z-a.z)/scale;
 return [x*cos(yaw)+z*sin(yaw),(b.y-a.y-(a.lift68||0))/scale,z*cos(yaw)-x*sin(yaw)]
}
function guide368(r,side,e,h,bob){
 const [x,y,z]=r.target368,dribble=r.court&&y<.97;
 if(dribble&&side<0)return;
 // A hand pushes at the top of a bounce, never follows the ball to the floor.
 const k=r.grip368*cl((1.02-Math.hypot(x,z))*3.34,0,1),down=dribble?.14:0;
 const tx=cl(x+side*(r.court?.146:.108),-.54,.54),ty=cl(y+down,.696,1.808),tz=cl(z+.045,-.602,.24);
 h[0]=mix(h[0],tx,k);h[1]=mix(h[1],ty,k);h[2]=mix(h[2],tz,k);
 e[0]=mix(e[0],side*.286+tx*.27,k);e[1]=mix(e[1],1.12+bob+(ty-1.13)*.64,k);e[2]=mix(e[2],tz*.48,k)
}
// Free courts use one loose ball per address instead of respawning it on the
// first pedestrian every frame. If the carrier leaves, another player must close.
const parkBalls368=new WeakMap();
function parkBall368(l,origin){
 let bySite=parkBalls368.get(G);if(!bySite){bySite={};parkBalls368.set(G,bySite)}
 return bySite[l.id]??={...origin,at:worldTime}
}
function moveLoose368(ball,end,pace){
 const dt=cl(worldTime-ball.at,0,.1);ball.at=worldTime;
 const d=Math.hypot(ball.x-end.x,ball.z-end.z,ball.y-end.y),u=d>0?Math.min(1,pace*dt/d):0;
 for(const k of ['x','y','z'])ball[k]=mix(ball[k],end[k],u);return ball
}
function casual368(l,players,hoop){
 const ball=parkBall368(l,{x:l.x+4.8,z:l.z+1.1,y:.217});
 let a=ball.owner;
 if(!players.includes(a)||a&&dist(a,ball)>1.37)a=null;
 if(!a&&players.length){
  const near=players.reduce((x,y)=>dist(x,ball)<dist(y,ball)?x:y);
  if(dist(near,ball)<.84)a=near;
  else if(dist(near,p)>2.7&&incoming?.a!==near&&!(near.pause>worldTime))near.target=coords(ball)
 }
 ball.owner=a||null;
 if(!a)return moveLoose368(ball,{...ball,y:.217},5.2);
 const end=localPoint(a,hoop?.266:.097,hoop?.364:.49);
 end.y=hoop?(a.motion>.2?.217+.834*abs(sin(worldTime*5.21)):.82):.217;
 return moveLoose368(ball,end,6.3)
}
function passPark368(l,a,b,u,h,base){
 const pos=x=>({...localPoint(x,.072,.315),y:h-.17});
 const start=pos(a),end=pos(b),ball=parkBall368(l,start);
 if(a!==b&&u<1){
  for(const [x,y] of [[a,b],[b,a]])if(x.field){x.look368=angle(x,y);x.receive368=worldTime+.16}
 }
 const to=pass63(start,end,u,Math.min(dist(start,end)*.155,base?2.12:3.37));
 return moveLoose368(ball,to,base?26:21)
}