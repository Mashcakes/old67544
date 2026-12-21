function walkerTick(dt){
 for(let a of walkers){
  if(a.down){
   if(a.dead){if(!a.gone&&a.groundUntil<worldTime)a.gone=true;continue}
   if(now()<a.recover){if(worldTime>a.groundUntil)a.gone=true;continue}
   a.down=false;a.gone=false;a.hp=72;a.flee=0;a.dir=1;Object.assign(a,freeFoot(a));
  }
  let k=a.horizontal?'x':'z',other=a.horizontal?'z':'x',sp=a.s;
  if(a.pause>worldTime){a.a+=ad(a.a,angle(a,p))*Math.min(1,dt*5);a.motion=0;continue}
  if(a.flee>worldTime){sp*=2.36;a.dir=a[k]>=p[k]?1:-1}
  else if(G.heat&&dist(a,p)<14){sp*=1.87;a.dir=a[k]<p[k]?-1:1}
  else if(a.idleUntil>worldTime){a.motion=0;continue}
  else if(Math.random()<dt*.041){a.idleUntil=worldTime+rnd(1.6,4.4);a.motion=0;continue}
  let q={...a};q[k]=cl(a[k]+a.dir*sp*dt,a.lo,a.hi);q[other]+=cl(a.base-a[other],-dt*.47,dt*.47);
  if(abs(q[k]-a[k])<dt*.06||!canStand(q,.285))a.dir*=-1;
  else{a.x=q.x;a.z=q.z}
  let target=a.horizontal?a.dir*PI/2:a.dir>0?PI:0;a.a+=ad(a.a,target)*Math.min(1,dt*7);a.ph+=dt*cl(sp*4,4.6,11);a.motion=cl(sp*.39,.4,1)
 }
}
// Short obstacle-aware foot paths for passengers, residents and officers.
function footSegment(a,b,lot='',r=.335){let n=Math.ceil(dist(a,b)/.135);for(let i=1;i<=n;i++){let q={x:mix(a.x,b.x,i/n),z:mix(a.z,b.z,i/n)};if(!canStand(q,r,lot))return false}return true}
function footPath(a,b,lot=''){
 if(footSegment(a,b,lot))return[b];
 let queue=[{x:a.x,z:a.z,u:0,v:0,cost:0}],seen=new Set(['0,0']),best=queue[0],step=lot?.46:.59,checks=0;
 while(queue.length&&checks++<1200){
  queue.sort((x,y)=>y.rank-x.rank);let q=queue.pop();
  if(dist(q,b)<dist(best,b))best=q;
  if(dist(q,b)<step*.94||dist(q,b)<4&&footSegment(q,b,lot)){best={...b,prev:q};break}
  for(let [dx,dz] of [[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,-1],[-1,1],[1,-1]]){
   let u=q.u+dx,v=q.v+dz,k=u+','+v;if(seen.has(k))continue;
   let h={x:a.x+u*step,z:a.z+v*step,u,v,prev:q,cost:q.cost+(dx*dz?1.415:1)*step};
   if(!canStand(h,.369,lot)||!footSegment(q,h,lot,.365))continue;
   seen.add(k);h.rank=h.cost+dist(h,b)*1.19;queue.push(h)
  }
 }
 let out=[];while(best.prev){out.unshift({x:best.x,z:best.z});best=best.prev}return out
}
function walkToward(a,goal,dt,speed,stop=.18){
 if(dist(a,goal)<stop){a.motion=0;return false}
 if(!a.path?.length||!a.endPath||dist(a.endPath,goal)>1.14||worldTime>a.pathTime){a.path=footPath(a,goal,a.lot);a.endPath={x:goal.x,z:goal.z};a.pathTime=worldTime+1.17}
 let target=a.path[0]||goal,d=dist(a,target),ang=angle(a,target),step=Math.min(d,speed*dt),x=a.x,z=a.z;
 a.a+=ad(a.a,ang)*Math.min(1,dt*13);moveActor(a,sin(ang)*step,-cos(ang)*step,.303);
 if(dist(a,target)<.12)a.path.shift();else if(Math.hypot(x-a.x,z-a.z)<dt*.06)a.pathTime=0;
 a.motion=cl(speed*.27,.43,1);a.ph=(a.ph||0)+dt*cl(speed*3.1,5.2,12);return true
}