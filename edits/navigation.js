// Road travel follows successive intersections, not a line through buildings.
function streetAccess(q){
 let x=road(street(q.x)),z=road(street(q.z));
 let vertical=abs(x-q.x)<abs(z-q.z);
 let b=vertical?{x,z:q.z,vertical:true}:{x:q.x,z,vertical:false};
 if(!clearLine(q,b,.96)){
  let opts=[{x,z:q.z,vertical:true},{x:q.x,z,vertical:false}].filter(t=>clearLine(q,t,.85));if(opts.length)b=opts[0]
 }
 return b
}
function coords(q){return{x:q.x,z:q.z}}
function streetRoute(a,b){
 if(dist(a,b)<25&&clearLine(a,b,1.5)&&directDrive(a,b))return[coords(b)];
 let u=streetAccess(a),v=streetAccess(b),points=[u];
 if(u.vertical!==v.vertical)points.push(u.vertical?{x:u.x,z:v.z}:{x:v.x,z:u.z});
 else if(u.vertical&&u.x!==v.x){let z=road(street((u.z+v.z)*.5));points.push({x:u.x,z},{x:v.x,z})}
 else if(!u.vertical&&u.z!==v.z){let x=road(street((u.x+v.x)*.5));points.push({x,z:u.z},{x,z:v.z})}
 points.push(v,coords(b));let clean=[];
 for(let q of points)if(dist(q,clean.at(-1)||a)>1)clean.push(coords(q));
 if(!clean.length)clean.push(coords(b));
 // Ease turns into the road with cutbacks near intersections.
 let out=[];let last=a;
 for(let i=0;i<clean.length;i++){
  let q=clean[i],next=clean[i+1];
  if(next&&dist(q,last)>8&&dist(q,next)>8){
   let left=angle(q,last),right=angle(q,next);
   if(abs(ad(left,right))>1&&abs(ad(left,right))<2.9){out.push({x:q.x+sin(left)*3.15,z:q.z-cos(left)*3.15},{x:q.x+sin(right)*3.15,z:q.z-cos(right)*3.15});last=q;continue}
  }
  out.push(q);last=q
 }
 return out
}
function findDock(c,l){
 let base=freeSpot(l.x,l.z,.41),curb=streetAccess(base),d=dist(curb,base),ang=d>1?angle(base,curb):angle(base,c);
 let possibilities=[];
 for(let k=0;k<13;k++)for(let rad of [0,-1.6,1.6,-3.18,3.18,-5,5,-7,7]){
  let point=localPoint({...base,a:ang},rad,4+k*1.15);
  if(!solid(point.x,point.z,2.67)&&!footCar(point.x,point.z,2.75,c)&&clearLine(point,base,.37)&&clearLine(point,curb,1.15)){
   let access=streetAccess(point);
   possibilities.push({...point,d:dist(base,point)+dist(curb,point)*.23+(directDrive(c,point,access)?0:8)})
  }
  if(possibilities.length>8)break
 }
 return coords(possibilities.sort((a,b)=>a.d-b.d)[0]||parkingSpot(c,curb,curb.vertical?0:PI/2)||curb)
}
function spawnDriver(type,at){
 let curb=streetAccess(at),n=curb.vertical?'z':'x',q={...curb};q[n]+=curb[n]>373?-34:34;
 let v=makeCar(nextCarId(),type==='taxi'?9:pick([0,6,14]),q.x,q.z,angle(q,curb),type==='taxi'?'#f8ba33':pick(['#e3dcd4','#234362','#225f5b','#a6b5bf']));
 let spot=parkingSpot(v);if(!spot)return null;Object.assign(v,spot,{transient:true});G.cars.push(v);return v
}
function directDrive(c,b,a=c){
 let d=dist(a,b),around=[...G.cars,...police].filter(v=>v!==c&&!v.removed&&dist(v,a)<d+7),yaw=angle(a,b);
 for(let i=0;i<d;i+=.76){let x=mix(a.x,b.x,i/d),z=mix(a.z,b.z,i/d);if(blockedAt(c,x,z,yaw,around))return false}
 return true
}
function clearance(c,q,nearby){
 let radius=Math.hypot(CAR[c.type].w/2,CAR[c.type].l/2)+.19;
 if(solid(q.x,q.z,radius))return false;
 for(let b of nearby){let x=q.x-b.x,z=q.z-b.z,w=CAR[b.type];if(abs(x)+abs(z)>11)continue;
  let dx=Math.max(0,abs(x*cos(b.a)+z*sin(b.a))-w.w*.5),dz=Math.max(0,abs(x*sin(b.a)-z*cos(b.a))-w.l*.5);
  if(Math.hypot(dx,dz)<radius)return false
 }return true
}
// Short-range path search for an obstruction on a route. Evaluate the
// entire turning envelope including the tail, rather than moving the car
// back onto the road by teleporting it.
function detour(c,goal){
 let ang=angle(c,goal),n=Math.min(17,dist(c,goal)),dest=localPoint({...c,a:ang},0,n);
 let around=[...G.cars,...police].filter(b=>b!==c&&!b.removed&&dist(c,b)<32);
 let open=[{x:c.x,z:c.z,u:0,v:0,score:0,g:0,a:c.a}],seen=new Set(),best=null,checks=0;
 while(open.length&&checks++<310){
  open.sort((a,b)=>b.score-a.score);let q=open.pop();if(!best||dist(q,dest)<dist(best,dest))best=q;
  if(dist(q,dest)<1.65)break;
  for(let [dx,dz] of [[0,-1],[0,1],[1,0],[-1,0],[1,1],[-1,-1],[-1,1],[1,-1]]){
   let u=q.u+dx,v=q.v+dz,k=u+','+v;if(seen.has(k))continue;
   let r={u,v,x:c.x+u*1.43,z:c.z+v*1.43,a:Math.atan2(dx,-dz),prev:q};
   if(blockedAt(c,r.x,r.z,r.a,around)||blockedAt(c,(r.x+q.x)/2,(r.z+q.z)/2,q.a+ad(q.a,r.a)*.5,around))continue;
   r.g=q.g+dist(q,r)+abs(ad(q.a,r.a))*.86+(clearance(c,r,around)?0:3);r.score=r.g+dist(r,dest)*1.19;seen.add(k);open.push(r)
  }
 }
 let list=[];while(best?.prev){list.unshift(coords(best));best=best.prev}if(dist(list.at(-1)||c,goal)>1.65)list.push(coords(goal));return list
}