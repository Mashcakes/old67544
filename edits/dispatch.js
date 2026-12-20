// Bounded, local maneuver planning for pickup, passenger and return trips.
// Turning actions describe short arcs and can be driven in either direction.
// Besides validating endpoints we sweep the actual footprint along each arc.
function maneuverPlan(c,waypoint){
 const within=[...G.cars,...police].filter(v=>v!==c&&!v.removed&&dist(c,v)<34),limit=cl(dist(c,waypoint),.1,17),target=localPoint({...c,a:angle(c,waypoint)},0,limit);
 const begin={x:c.x,z:c.z,a:c.a,cost:0,priority:0,reverse:false},pool=[begin],costs=new Map();
 let best=begin,estimate=limit,checks=0;
 while(pool.length&&checks++<575){
  let qi=0;for(let i=1;i<pool.length;i++)if(pool[i].priority<pool[qi].priority)qi=i;
  const q=pool[qi];pool[qi]=pool.at(-1);pool.pop();
  if(dist(q,target)<1.26){best=q;break}
  for(let direction of [1,-1])for(let change of [0,-1,1]){
   const theta=change*PI/6,a=q.a+theta,m=q.a+theta*.5,travel=direction*1.51;
   const x=q.x+sin(m)*travel,z=q.z-cos(m)*travel;
   const reverse=direction===-1;
   const k=[Math.round((x-c.x)*1.52),Math.round((z-c.z)*1.52),mod(Math.round((a-c.a)*6/PI),12)].join(':');
   const cost=q.cost+abs(travel)+(change?.18:0)+(reverse?.7:0)+(reverse!==q.reverse?1.16:0);
   if(costs.has(k)&&costs.get(k)<=cost)continue;
   let occupied=false;
   for(let j=1;j<=5;j++){
    let t=j/5;if(blockedAt(c,mix(q.x,x,t),mix(q.z,z,t),q.a+theta*t,within)){occupied=true;break}
   }
   if(occupied)continue;
   let r={x,z,a,cost,reverse,prev:q},left=dist(r,target),turn=abs(ad(r.a,angle(r,target)));
   let heuristic=left+turn*.5;
   r.priority=cost+heuristic*1.39;
   costs.set(k,cost);pool.push(r);
   if(heuristic<estimate){estimate=heuristic;best=r}
  }
 }
 let steps=[];
 while(best.prev){steps.unshift({x:best.x,z:best.z,a:best.a,reverse:best.reverse});best=best.prev}
 return steps
}
function followPlan(c,j,dt){
 let q=j.plan?.[0];if(!q)return false;
 let d=dist(c,q),pace=q.reverse?-3:5.3,s=Math.min(1,abs(pace)*dt/Math.max(.001,d));
 c.s=pace;c.braking=q.reverse;
 let hit=moveVehicle(c,(q.x-c.x)*s,(q.z-c.z)*s,ad(c.a,q.a)*s);
 if(hit){j.plan=[];c.s=0;j.blocked=.38}
 else if(s>=1){j.plan.shift();if(!j.plan.length)c.s=Math.max(0,c.s)}
 return true
}
function planAround(c,j,goal){
 let k=j.route.findIndex(q=>dist(c,q)>12);if(k<0)k=j.route.length-1;
 if(k>0){j.route=j.route.slice(k)}
 j.plan=maneuverPlan(c,j.route[0]||goal);j.blocked=0;
 if(!j.plan.length){
  let d=detour(c,j.route[0]||goal);j.route=d.concat(j.route.slice(1));j.reverse=.73
 }else if(dist(j.plan.at(-1),j.route[0]||goal)<1.45&&j.route.length>1)j.route.shift()
}
function trackPassenger(c,j,dt){
 if(j.state==='riding'){
  Object.assign(p,coords(c));p.a=c.a;if(camHold<=0)camYaw+=ad(camYaw,c.a)*cl(dt*3.59,0,1);changeNeed({comfort:dt*.16})
 }
 if(j.person&&G.people[j.person])Object.assign(G.people[j.person],coords(c))
}
function rideDelay(c,j,dt,end){
 if(!j.anchor||dist(j.anchor,c)>6.5){j.anchor=coords(c);j.noProgress=0}
 j.noProgress=(j.noProgress||0)+dt;
 if(j.noProgress>6&&j.state==='dispatch'&&dist(p,c)<17){j.route=[];j.pickup=coords(c);j.plan=[];return}
 if(j.noProgress>10&&j.state==='dispatch'&&!j.reassigned){
  let fallback=streetAccess(p);j.reassigned=true;j.plan=[];j.pickup=findDock(c,localPoint({...fallback,a:angle(fallback,p)},0,6));j.route=streetRoute(c,j.pickup)
 }
 if(j.noProgress>18){
  if(j.state==='dispatch'){
   if(dist(p,c)<43){j.pickup=coords(c);j.route=[];j.plan=[];toast('Your driver found a safe place to pull over.')}
   else{cancelRide();toast('Your pickup was blocked. No charge.')}
  }else if(dist(c,end)<14){j.dock=coords(c);j.route=[];j.plan=[]}
  else if(!j.courtesy){j.courtesy=true;j.noProgress=0;toast('Traffic delay · Skip the rest of this ride free.','var(--gold)')}
 }
}