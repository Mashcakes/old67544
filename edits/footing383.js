// Half travel in model space and fraction of a full left/right cycle in stance.
// In stance, the heel slides backwards in local space by the distance the
// actor moves forward. The return arc (and only that arc) lifts the foot.
const contact383=m=>.5-.181*cl((m-.69)/.31,0,1);
const span383=(f,m)=>(.116+.315*m)*cl(walkProfile(f)[2]*(1+legBias48(f)*.81)*(1-heelGain(f)*.021),.72,1.13);
const cycle383=(f,m,d)=>Math.min(.85,d*PI*contact383(m)/(span383(f,m)*(f.height||1)));
function sole383(f,m,t){
 const c=contact383(m),s=span383(f,m);
 return t<c?s*(t*2/c-1):s*(1-2*easeBody((t-c)/(1-c)))
}
function stride383(a,d,dt){
 if(!(d>.00008)){a.motion=0;return}
 const pace=d/Math.max(dt,.0001);
 a.motion=cl(.204+.251*pace,.29,1);a.ph=(a.ph||0)+cycle383(a.f,a.motion,d)
}
function pivot383(a,yaw,dt){
 if(!Number.isFinite(yaw))return false;
 const delta=ad(a.a,yaw);if(abs(delta)<1.12)return false;
 a.a+=cl(delta,-11*dt,11*dt);a.motion=0;return true
}
// Do not cut an occupied tile corner. A waiting visitor will choose another
// destination if neither shoulder fits; never displace the other character.
const blocked383=new WeakMap();
function avoid383(a,dest,amount,dt){
 if(amount<=.0001||a.unit||isSceneActor(a)||residentSteps.has(a))return false;
 const angle0=angle(a,dest),near=[];
 const check=b=>{if(a!==b&&a.lot===b.lot&&!b.gone&&!b.ride&&!b.dead&&!b.ward&&abs(a.x-b.x)<1.45&&abs(a.z-b.z)<1.45)near.push(b)};
 for(const b of guests)check(b);for(const id in G.people)check(G.people[id]);
 if(!near.length)return false;
 const step=(angle,len)=>({x:a.x+sin(angle)*len,z:a.z-cos(angle)*len});
 const open=t=>near.every(v=>dist(v,t)>=.632||dist(v,t)>dist(v,a)+.001);
 if(open(step(angle0,amount))){blocked383.delete(a);return false}
 const wait=blocked383.get(a)||{time:0,side:1};wait.time+=dt;blocked383.set(a,wait);
 if(wait.time>.14){
  for(const side of [wait.side,-wait.side]){
   const angle=angle0+side*1.31,pt=step(angle,amount*.81),future=step(angle,.46);
   if(!open(pt)||!open(future)||!footSegment(a,future,a.lot,.33)||inside381(future,a.lot))continue;
   wait.side=side;const start=coords(a);moveActor(a,pt.x-a.x,pt.z-a.z,.31);
   a.a+=ad(a.a,angle)*Math.min(1,dt*7);stride383(a,dist(a,start),dt);a.pathTime=0;return true
  }
 }
 if(wait.time>1.55){a.pathTime=0;a.rest=0;a.nextMove=worldTime;blocked383.delete(a)}
 a.motion=0;return true
}