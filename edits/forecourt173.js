// Use the two walks flanking Civic Square. Mercy and County face the
// cross street. A displaced passer-by keeps the same name, clock and job.
const exits173=['benchHall','station','clinic','county'];
function oldDoor173(route){
 const [,,base,lo,hi,,h]=route;if(!h||abs(hi-lo-82)>.025)return '';
 // Legacy Mercy loops need the original relocation migration, not another
 // landing at the crowded emergency door.
 return exits173.find(k=>{const q=L[k]?.entry;return k!=='clinic'&&q&&abs(base-q.z)<2&&abs((lo+hi)*.5-q.x)<2})
}
function landing173(a,l){
 const t=l.entry||l,wing=l===L.benchHall||l===L.station,side=l===L.station?-1:1;
 const nearby=[...people(),...walkers].filter(b=>b!==a&&!b.gone&&!b.dead&&!b.lot&&!b.ride&&!b.ward&&dist(t,b)<31);
 // Fill the outside of the landing first. Keep the center of the door free.
 for(let row=0;row<7;row++)for(let col=0;col<7;col++){
  const x=t.x+(wing?side*(.31+col*1.02):(col%2?1:-1)*(1+Math.floor(col/2))*1.09);
  const q={x,z:t.z+1.17+row*1.08};
  if(canStand(q,.37)&&nearby.every(b=>dist(q,b)>.91))return q
 }
 return freeFoot(t)
}
function depart173(a,where){
 const l=L[where];if(!exits173.includes(where)||!l?.entry||a.prom||a.field)return false;
 if(where==='clinic'&&(!recordOf(a)?.care?.ambulance201||walkers.filter(w=>w!==a&&!w.gone&&w.walkout173&&dist(w,l.entry)<29).length>=5))return false;
 const v=where==='station'||where==='benchHall',t=l.entry,q=landing173(a,l),x=v?t.x:t.z,z=v?t.z:t.x;
 const n=a.wid??(Number(a.pilot?.slice(1))||0),dir=n%2?1:-1;
 const base=road(street(x))-Math.sign(road(street(x))-x)*(9.65+.36*dir),lo=road(idx(z))+10;
 Object.assign(a,q,{horizontal:!v,base,lo,hi:lo+SPAN-20,dir,idleUntil:0,pause:0,motion:0,beat:'',a:v?(base>x?PI/2:-PI/2):PI});
 crossers.delete(a);paths147.delete(a);a.walkout173=true;return true
}
function restoreWalk173(a){
 const k=a.horizontal?'x':'z',other=a.horizontal?'z':'x';
 if(abs(a.hi-a.lo-(SPAN-20))>.035||abs(a.base-a[other])<.12)return;
 for(const id of exits173){const t=L[id]?.entry;if(!t||abs(t[k]-a[k])>9)continue;
  const x=t[other],roadside=road(street(x));if(abs(abs(a.base-roadside)-9.65)<.41&&(x-a[other])*(a.base-a[other])<=0){a.walkout173=true;break}
 }
}
function outward173(a,dt,speed){
 const along=a.horizontal?'x':'z',axis=a.horizontal?'z':'x',left=a.base-a[axis],sign=Math.sign(left);
 if(abs(left)<.03||a.flee>worldTime){delete a.walkout173;return false}
 const d=Math.min(abs(left),dt*cl(speed,needsCrutches(a)?.55:1.12,1.7)),sx=axis==='x'?sign:0,sz=axis==='z'?sign:0;
 const q=coords(a);q[axis]+=sign*d;
 if(!canStand(q,.299)){delete a.walkout173;return false}
 for(const b of crowd139.around(a.x,a.z,1.4)){
  if(b===a||b.gone||b.down||b.ride||b.lot||b.dead||b.atRest||!b.walkout173)continue;
  const lead=(b[axis]-a[axis])*sign;if(lead<=0||lead>1.04||abs(a[along]-b[along])>.61)continue;
  if(b.motion&&lead>.85)continue;
  const side=b[along]>a[along]?-1:b[along]<a[along]?1:a.dir;
  q[along]+=side*dt*.72;if(lead<.81)q[axis]=a[axis];break
 }
 if(canStand(q,.3))Object.assign(a,q);
 a.ph+=dt*5.3;a.motion=.55;a.a+=ad(a.a,Math.atan2(sx,-sz))*Math.min(1,dt*6);return true
}
// Right-hand passing and a short sidestep around signs & benches. Never
// move into the carriageway to jump an obstacle. Crosswalks own their motion.
function nextStep173(a,k,other,speed,dt){
 if(!(a.hi>a.lo)||!Number.isFinite(a.base)){a.motion=0;return null}
 let sp=speed,curb=footTrack94(a,a[k]+a.dir*sp*dt),side=a.horizontal?a.dir:-a.dir;
 const sidewalk=abs(abs(a.base-road(street(a.base)))-9.62)<1.31&&!a.field&&!a.prom;
 if(sidewalk&&abs(a.x-p.x)<72&&abs(a.z-p.z)<72&&!p.lot){
  for(const b of crowd139.around(a.x,a.z,2.4)){
   if(b===a||b.ride||b.lot||b.down||b.gone||b.atRest||b.dead)continue;
   const dx=(b[k]-a[k])*a.dir,dz=b[other]-curb;if(dx<-.09||dx>2.4||abs(dz)>.84)continue;
   if(b.horizontal===a.horizontal&&b.dir===a.dir&&b.motion>.1&&dx<1.63&&dx>.3&&abs(dz)<.51)sp=Math.min(sp,Math.max(.18,(dx-.64)*1.6));
   else if(abs(dz)<.69){curb+=(dz*side>.23?-side:side)*.53;break}
  }
 }
 const q=coords(a);q[k]=cl(a[k]+a.dir*sp*dt,a.lo,a.hi);
 if(abs(q[k]-a[k])<dt*.06){a.dir*=-1;a.motion=0;return null}
 if(a.sidestep173?.until>worldTime)curb=footTrack94(a,q[k])+a.sidestep173.by;
 q[other]+=cl(curb-a[other],-dt*1.62,dt*1.62);
 if(canStand(q,.285))return q;
 if(sidewalk&&!(a.sidestep173?.until>worldTime)){
  const ahead=a[k]+a.dir*.77,base=footTrack94(a,ahead);
  for(const d of [side*.76,-side*.76,side*1.22,-side*1.22]){
   const lane=abs(a.base-road(street(a.base))+d);if(lane<8.3||lane>11.35)continue;
   const s=coords(a),t={[k]:ahead,[other]:base+d};s[other]+=cl(t[other]-s[other],-dt*1.5,dt*1.5);
   if(!canStand(t,.35)||!canStand(s,.3))continue;
   a.sidestep173={until:worldTime+1.86,by:d};s.bearing173=angle(a,s);return s
  }
 }
 const off=a.sidestep173;
 if(off?.until>worldTime&&abs(curb-a[other])>.14){q[k]=a[k];if(canStand(q,.285)){q.bearing173=angle(a,q);return q}}
 delete a.sidestep173;a.motion=0;a.dir=-a.dir;a.idleUntil=worldTime+.24;return null
}
