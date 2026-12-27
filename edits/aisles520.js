// The shortest path on the furniture grid can run straight through a person.
// Yield first. If they stay put, test a continuous corridor to the original
// destination, not just an unoccupied next footstep. No actor is displaced.
const blocked383=new WeakMap();
function clear520(a,b,bodies,r=.632){
 const dx=b.x-a.x,dz=b.z-a.z,size=dx*dx+dz*dz;
 for(const v of bodies){
  const x=v.x-a.x,z=v.z-a.z,u=x*dx+z*dz;
  if(u<=0&&size>0)continue; // someone moving in on us mustn't pin us here
  const t=size>0?Math.min(1,u/size):0;
  if((x-dx*t)**2+(z-dz*t)**2<r*r)return false
 }
 return true
}
function bypass520(a,goal,stop,bodies){
 const lot=a.lot,end=a.path.at(-1)||goal,reach=goal===p&&a.unit?1.05:Math.min(stop,.94);
 if(reach<.646&&!clear520(end,end,bodies,.646-reach))return null;
 // Preserve the same walls, closed doors and cells as ordinary walking.
 // Do not use a washroom as a shortcut just because its door is open.
 const privateRoom=roomFurniture(lot).some(f=>f.wc381)&&!inside381(a,lot);
 const passage=(q,v)=>{
  if(!clear520(q,v,bodies,.646))return false;
  const n=Math.ceil(dist(q,v)/.126);
  for(let i=1;i<=n;i++){
   const x=mix(q.x,v.x,i/n),z=mix(q.z,v.z,i/n);
   if(indoorBlocked(x,z,.324,lot)||crossing333(a,x,z)||privateRoom&&inside381({x,z},lot))return false
  }
  return true
 };
 // A small temporary lattice, needed only while an aisle is occupied.
 const step=TILE/3,heap=[{x:a.x,z:a.z,i:0,j:0,cost:0}],seen=new Set([0]);
 for(let tries=0;heap.length&&tries<350;tries++){
  let q=pop147(heap);const d=dist(q,end);
  if(q.prev&&(d<reach||d<3.6&&passage(q,end))){
   const path=d<reach?[]:[coords(end)];
   while(q.prev){
    path.push(coords(q));let v=q.prev;
    while(v.prev&&passage(v.prev,q))v=v.prev;
    q=v
   }
   return path.reverse()
  }
  for(const [x,z] of neighbors147){
   const i=q.i+x,j=q.j+z,k=i*128+j;
   if(seen.has(k))continue;
   const v={x:a.x+i*step,z:a.z+j*step,i,j,prev:q,cost:q.cost+(x*z?1.414:1)*step};
   if(!passage(q,v))continue;
   seen.add(k);v.rank=v.cost+dist(v,end)*1.09;push147(heap,v)
  }
 }
 return null
}
function avoid383(a,dest,amount,dt,goal,stop){
 if(amount<=.0001||isSceneActor(a)||residentSteps.has(a))return false;
 const near=[],t=amount/(dist(a,dest)||1),pt={x:mix(a.x,dest.x,t),z:mix(a.z,dest.z,t)};
 const blocks=b=>b!==a&&b.lot===a.lot&&!b.gone&&!b.dead&&!b.ride&&!b.ward&&!b.done;
 const add=b=>{if(blocks(b)&&abs(a.x-b.x)<amount+.65&&abs(a.z-b.z)<amount+.65)near.push(b)};
 for(const v of guests)add(v);for(const id in G.people)add(G.people[id]);for(const o of G.officers)add(o);
 if(!near.length||clear520(a,pt,near)){blocked383.delete(a);return false}
 const wait=blocked383.get(a)||{age:0,next:.16};wait.age+=dt;blocked383.set(a,wait);a.motion=0;
 if(wait.age>=wait.next){
  const bodies=[...guests,...people(),...G.officers].filter(blocks),path=bypass520(a,goal,stop,bodies);
  if(path){
   a.path=path;a.pathTime=worldTime+5.4;blocked383.delete(a);return true
  }
  wait.next=wait.age+.78;
  if(wait.age>1.5&&!a.unit){a.rest=0;a.nextMove=worldTime}
 }
 return true
}
