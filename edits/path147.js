// A job holds coordinates, never an actor, destination object or world.
// Active walkers share an expansion limit. Direct walks and player input
// stay synchronous. Movement still runs the live collision checks.
const paths147=new WeakMap(),neighbors147=[[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,-1],[-1,1],[1,-1]];
let pathQuota147=144,pathClock147=-1;
function footSegment(a,b,lot='',r=.335){
 const n=Math.ceil(dist(a,b)/.135);
 for(let j=1;j<=n;j++){
  const x=mix(a.x,b.x,j/n),z=mix(a.z,b.z,j/n);
  if(lot?indoorBlocked(x,z,r,lot):solid(x,z,r)||footCar(x,z,r))return false
 }
 return true
}
function push147(heap,q){
 let i=heap.length;
 while(i){const p=(i-1)>>1;if(heap[p].rank<=q.rank)break;heap[i]=heap[p];i=p}
 heap[i]=q
}
function pop147(heap){
 const q=heap[0],last=heap.pop();
 if(heap.length){
  let i=0;
  for(let j=1;j<heap.length;j=2*i+1){
   if(j+1<heap.length&&heap[j+1].rank<heap[j].rank)j++;
   if(last.rank<=heap[j].rank)break;heap[i]=heap[j];i=j
  }
  heap[i]=last
 }
 return q
}
function footPath(a,b,lot='',background=false){
 // Commuters also advance while the player is in a guided scene. Refill
 // on their simulation clock, not just when entering the main update loop.
 if(background&&pathClock147!==worldTime){pathQuota147=144;pathClock147=worldTime}
 const local=!lot&&!indexed139;
 try{
  if(local)index139(false);
  let job=background?paths147.get(a):null;
  if(!job||job.lot!==lot||dist(job.start,a)>.12||dist(job.goal,b)>.62||worldTime-job.began>4.2){
   if(background)paths147.delete(a);
   if(footSegment(a,b,lot))return [b];
   const start={x:a.x,z:a.z,u:0,v:0,cost:0,rank:0};
   job={lot,start,goal:coords(b),began:worldTime,heap:[start],seen:new Set([0]),best:start,near:dist(a,b),steps:0}
  }
  const {heap,seen,start,goal}=job,step=lot?.46:.59;
  let left=background?Math.min(54,pathQuota147):1200;
  while(heap.length&&job.steps<1200){
   if(!left--){paths147.set(a,job);return null}
   if(background)pathQuota147--;
   const q=pop147(heap),d=dist(q,goal);job.steps++;
   if(d<job.near){job.best=q;job.near=d}
   if(d<4&&footSegment(q,goal,lot)){job.best={...goal,prev:q};break}
   if(d<step*.94)break;
   for(const [dx,dz] of neighbors147){
    const u=q.u+dx,v=q.v+dz,key=u*8192+v;if(seen.has(key))continue;
    const h={x:start.x+u*step,z:start.z+v*step,u,v,prev:q,cost:q.cost+(dx*dz?1.415:1)*step};
    if(!canStand(h,.369,lot)){seen.add(key);continue}
    if(!footSegment(q,h,lot,.365))continue;
    seen.add(key);h.rank=h.cost+dist(h,goal)*1.19;push147(heap,h)
   }
  }
  if(background)paths147.delete(a);
  const out=[];for(let node=job.best;node.prev;node=node.prev)out.push(coords(node));return out.reverse()
 }finally{if(local)clear139()}
}
