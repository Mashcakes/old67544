// Keep the waterfront fixed. Translate blocks, not building dimensions, and
// re-station a vehicle relative to its own road, not the block under its tires.
const former387=114.7,oldRoad387=i=>-608+i*former387;
function station387(t,old=former387,length=SPAN,end=12){
 return t+(length-old)*cl((t-end)/(old-2*end),0,1)
}
function axis387(t){
 if(!Number.isFinite(t)||t>=oldRoad387(9)-11)return t;
 const i=cl(Math.floor((t+608)/former387),EDGE,8),u=t-oldRoad387(i),half=former387/2;
 // Preserve local offsets around the two street curbs and the block center.
 return road(i)+u+(SPAN-former387)*.5*(cl((u-11)/12,0,1)+cl((u-former387+23)/12,0,1))
}
function exterior387(q,oldCurves=true){
 if(!q||!Number.isFinite(q.x)||!Number.isFinite(q.z))return;
 const {x,z}=q,deck=Number.isInteger(q.deck88)&&belt88[q.deck88];
 const spin=v=>{if(Number.isFinite(q.a))q.a+=v};
 const slope=(curve,t)=>Math.atan((curve(t+.5)-curve(t-.5)));
 if(deck){
  const e={...deck,x:oldRoad387(deck.i),z:oldRoad387(deck.j),span88:deck.span88*former387/SPAN};
  const t=at88(e,x,z),b=s=>oldCurves?bend88(e,s):.746*extra88(nearEnd88(e,s))*sin(s*.021+e.deck88*1.87),w=acrossLeg(e,q)-b(t);
  if(t>=8&&t<=e.span88-8&&abs(w)<9){
   const s=station387(t,e.span88,deck.span88,Math.min(149,e.span88*.32)),d=v=>bend88(deck,v),r=d(s)+w;
   q.x=deck.x+deck.dx*s-deck.dz*r;q.z=deck.z+deck.dz*s+deck.dx*r;spin(slope(d,s)-slope(b,t));return
  }
 }
 const i=Math.floor((x+608)/former387),j=Math.floor((z+608)/former387),u=x-oldRoad387(i),v=z-oldRoad387(j);
 const a=i+Number(u>former387/2),b=j+Number(v>former387/2);
 const cut=pikes143.get(i*32+j);
 if(cut&&cut.i===i&&cut.j===j){
  const old=former387*Math.SQRT2,mid=former387/2,t=old/2+(u-mid+cut.s*(v-mid))*unit143;
  const bow=s=>bow143(cut,s,old),d=(v-mid-cut.s*(u-mid))*unit143-bow(t);
  if(abs(d)<6.7&&t>12&&t<old-12){
   const s=station387(t,old,span143,17);Object.assign(q,point143(cut,s,d));spin(slope(y=>bow143(cut,y),s)-slope(bow,t));return
  }
 }
 // Use the actual bent curb when deciding which street the point was on.
 const cross=[{v:true,l:run94(a,j,1),s:v,h:x-oldRoad387(a),base:road(a),start:road(j)},
              {v:false,l:run94(i,b,0),s:u,h:z-oldRoad387(b),base:road(b),start:road(i)}];
 for(const r of cross)r.off=r.h-shift94(r.l,r.s,former387);
 cross.sort((a,b)=>abs(a.off)-abs(b.off));const r=cross[0];
 if(abs(r.off)<=11.6&&r.s>=11.6&&r.s<=former387-11.6){
  const s=station387(r.s),k=r.base+r.off+shift94(r.l,s),t=r.start+s;
  q.x=r.v?k:t;q.z=r.v?t:k;
  if(r.l)spin((r.v?-1:1)*(slope(y=>shift94(r.l,y),s)-slope(y=>shift94(r.l,y,former387),r.s)));return
 }
 q.x=axis387(x);q.z=axis387(z)
}
function migrate387(raw){
 if((raw.span387??former387)===SPAN)return raw;
 const r=typeof structuredClone==='function'?structuredClone(raw):JSON.parse(JSON.stringify(raw));
 r.span387=SPAN;
 const move=t=>exterior387(t,!!r.street94);
 const position=v=>{
  if(!v||v.lot||v.inside)return;
  const q=v.pos||v;
  if(Array.isArray(q)){const k=q.length===3?2:1,a={x:q[0],z:q[k]};move(a);q[0]=a.x;q[k]=a.z}
  else move(q)
 };
 // Only the listed fields are world-space coordinates. Keep room locations,
 // furniture, photos, printed cards and task IDs in their original spaces.
 for(const v of Object.values(r.people||{}))position(v);
 if(!r.people?.me&&!r.lot&&!r.inside)position(r.player||r);
 for(const c of arr(r.cars))position(c);
 if(!r.street94)for(const c of arr(r.cars))if(c?.deck88)c.deck387=true;
 const l=own(L,r.pin?.id)&&L[r.pin.id];
 if(l)Object.assign(r.pin,coords(l.private&&l.entry?l.entry:l));else move(r.pin);
 arr(r.tripBook?.pins354).forEach(move);
 const job=r.rideJob;
 if(job){for(const k of ['pickup','dock','origin','dest'])move(job[k]);arr(job.route).forEach(move);
  const site=own(L,job.dest?.id)&&L[job.dest.id];if(site)Object.assign(job.dest,coords(site))
 }
 arr(r.task?.steps).forEach(move);move(r.task?.partner351?.pick);move(r.task?.partner351?.drop);
 for(const v of arr(r.town?.orders))move(v?.route214?.field356);
 for(const v of Object.values(r.municipal?.parking?.parked||{}))move(v);
 arr(r.municipal?.parking?.jobs163).forEach(move);
 const service=v=>{if(!v)return;move(v);for(const dock of [v.bay,v.dock])if(Array.isArray(dock)&&dock.length===4&&Number.isFinite(dock[3]))dock[3]=station387(dock[3])};
 for(const v of Object.values(r.civic?.people||{})){
  if(!v)continue;service(v.rescue201);const f=v.foot;
  if(Array.isArray(f)&&f.length===8&&f.every(Number.isFinite)){
   const q={x:f[0],z:f[1]};move(q);f[0]=q.x;f[1]=q.z;for(const n of [2,3,4])f[n]=axis387(f[n])
  }
 }
 service(r.fire289?.call);move(r.road385);move(r.accident);move(r.local?.trail);
 for(const v of arr(r.radio384))position(v?.officer);
 for(const k of ['log','bolos'])arr(r.local?.[k]).forEach(move);
 return r
}