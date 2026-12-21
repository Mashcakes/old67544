function through122(points,m){
 // Clip at the silvering before projection. The old first-vertex rejection
 // vanished an entire wall or floor when one corner crossed the mirror.
 const [x,y,z]=m.e,poly=[];let a=m.local(...points.at(-1)),inside=a[2]>.007;
 function add(q){const t=z/(z+q[2]);poly.push([mix(x,q[0],t),mix(y,q[1],t),t])}
 for(const pt of points){
  const b=m.local(...pt),inB=b[2]>.007;
  if(inB!==inside){const t=(.007-a[2])/(b[2]-a[2]);add([mix(a[0],b[0],t),mix(a[1],b[1],t),.007])}
  if(inB)add(b);a=b;inside=inB
 }
 let out=poly;
 for(const [axis,sign,lim] of m.cut){
  if(out.length<3)return null;
  let first=out.at(-1),ok=first[axis]*sign<=lim,next=[];
  for(const b of out){const pass=b[axis]*sign<=lim;
   if(pass!==ok){const t=(sign*lim-first[axis])/(b[axis]-first[axis]);next.push([mix(first[0],b[0],t),mix(first[1],b[1],t),mix(first[2],b[2],t)])}
   if(pass)next.push(b);first=b;ok=pass
  }out=next
 }
 if(out.length<3)return null;
 // Preserve the order of the virtual depths, keeping the result just above
 // the backing board and below the frame. The rays to the eye do not move.
 const reach=Math.min(.119,z*.24);
 return out.map(([u,h,t])=>{const d=reach*t*z/(z+reach*t),q=mix(u,x,d/z);return [m.x+m.c*q-m.s*d,mix(h,y,d/z),m.z+m.s*q+m.c*d]})
}
function visible197(m,q,r){
 const [u,,v]=m.local(q.x,0,q.z),[x,,z]=m.e;
 return v>-r&&abs(u*z+v*x)<=m.w*(z+v+r)+r*(abs(x)+z)
}
function reflectItem197(f){
 if(f===plane122.f)return false;
 const [x,y]=furnSize(f);return visible197(plane122,furnPos(f),Math.hypot(x,y)*TILE*.5+.39)
}
function roomGlass122(){
 const o=finder121(),portrait=o?.mode==='mirror';
 const list=portrait?[o.mirror]:roomFurniture().filter(isGlass122).sort((a,b)=>dist(furnPos(a),p)-dist(furnPos(b),p));
 let count=0;
 for(const f of list){
  if(f.condition<=0)continue;
  const m=pane122(f,CAM.eye);if(m.e[2]<.108||!visible(m,2.13))continue;
  if(!portrait&&m.e[2]>11.2)continue;
  const old=camMode,n=markers.length;
  m.cut=[[0,1,m.w],[0,-1,m.w],[1,-1,-m.lo],[1,1,m.hi]];
  plane122=m;
  try{
   // An orbit camera may have cut away the near walls. A mirror looks
   // back into a closed room, including its windows, door and lighting.
   camMode=1;room3();
   for(const a of people()){
    if(a===p||a===o?.other||a.lot!==p.lot||a.ride||a.ward||offStage102(a))continue;
    if(visible197(m,a,1.8)||residentSteps.has(a))person197(a)
   }
   if(f.k==='vanity'&&!f.prop){const x=furnPos(f);tr(x.x,x.z,f.r*PI/2);vanityTop122(FURN[f.k][2]*TILE-.16,f);tr()}
   if(portrait)humanoid(model121(p,o),p.x,p.z,o.heading+(o.pose==='Vogue'?.171:0),realTime*5.87,0,0,1,o.pose==='Sway'?'dance':'');
   else if(p.q[0]?.elapsed)drawStep(p,p.q[0]);
   else if(visible197(m,p,.86))humanoid(careLook(p),p.x,p.z,p.a,walkPhase,runAnim,jump,1,p.down?'down':p.seated?'seat':'')
  }finally{plane122=null;camMode=old;markers.length=n;tr()}
  if(++count===2)return
 }
}