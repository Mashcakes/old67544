// Contact interval on the common tangent of two oriented footprints. The
// finite compression band distinguishes a corner strike from a full-width
// rear-end hit. Walls and posts use the same calculation as parked cars.
function patch435(c,hit,b){
 const A=hit.sweep435||boundsFor(c),B=b?boundsFor(b):hit.face435;
 const nx=hit.nx,nz=hit.nz,tx=nz,tz=-nx;
 if(!Number.isFinite(nx+nz))return;
 function support(r,dir){
  let x=r.x,z=r.z,width=0;
  for(const [u,v,rad] of [[r.cs,r.sn,r.w],[-r.sn,r.cs,r.l]]){
   const dot=(u*nx+v*nz)*dir,skin=.064+cl(hit.depth||0,0,.16)*.43;
   const span=Math.min(rad,skin/Math.max(.00001,abs(dot)));
   const at=(rad-span)*Math.sign(dot);
   x+=at*u;z+=at*v;width+=span*abs(u*tx+v*tz)
  }
  return {n:x*nx+z*nz,t:x*tx+z*tz,width}
 }
 const a=support(A,-1),v=B?support(B,1):a;
 const lo=Math.max(a.t-a.width,v.t-v.width),hi=Math.min(a.t+a.width,v.t+v.width);
 const mid=cl((lo+hi)*.5,a.t-a.width,a.t+a.width),n=(a.n+v.n)*.5;
 hit.point435={x:tx*mid+nx*n,z:tz*mid+nz*n,width:Math.max(.046,(hi-lo)*.5)};
 hit.first435=c.id
}
function zone435(c,hit,other){
 const k=other?1:-1,sn=sin(c.a),cs=cos(c.a),q=hit?.point435,d=CAR[c.type];
 const front=hit?k*(hit.nx*sn-hit.nz*cs):c.s<0?-1:1,side=hit?k*(hit.nx*cs+hit.nz*sn):0;
 const part=abs(front)>=abs(side)?front>=0?0:1:side<0?2:3;
 const lateral=part<2,half=(lateral?d.w:d.l)*.5;
 const along=q?(q.x-c.x)*(lateral?cs:-sn)+(q.z-c.z)*(lateral?sn:cs):half*(lateral?side:-front);
 return {part,u:cl(along/half,-1,1),wide:cl((q?.width??half*.64)/half,.025,1),skew:abs(lateral?side:front)}
}
// A second car can hit the opposite end inside the anti-chatter window.
const contacts435=new WeakMap(),soft435=new WeakMap();
function repeat435(c,hit,other){
 const {part,u}=zone435(c,hit,other),against=other?hit?.first435:hit?.other?.id;
 let marks=contacts435.get(c);
 if(!marks||!(c.lastImpact>worldTime)){marks=[];contacts435.set(c,marks)}
 if(marks.some(m=>m.until>worldTime&&m.part===part&&(m.against===against||abs(m.u-u)<.24)))return true;
 marks.push({part,u,against,until:worldTime+.51});return false
}
function reset435(c){
 delete c.panels290;delete c.skin435;delete c.bag385;delete c.lastImpact;
 soft435.delete(c);contacts435.delete(c)
}
// Five samples across each end and nine along each flank. Only permanent
// strain and wheel mount damage are serialized, never the running solver.
function read435(v,d){
 function row(a,n,base=0){
  return Array.from({length:n},(_,i)=>Array.isArray(a)&&a.length===n&&Number.isFinite(a[i])?cl(a[i],0,1):base)
 }
 return {strips:d.map((k,i)=>k>0?row(v?.strips?.[i],i>=2?9:5,1-Math.exp(-k/32)):row(null,i>=2?9:5)),links:row(v?.links,4)}
}
function value435(a,u){
 const p=cl(.5+u*.5,0,1)*(a.length-1),i=Math.min(a.length-2,Math.floor(p));
 return mix(a[i],a[i+1],p-i)
}
const alignment435=c=>c?.hp<100&&c.skin435?Math.max(...c.skin435.links):0;
function press435(c,prior,speed,hit,other){
 if(prior>=100||!c.panels290){c.panels290=[0,0,0,0];delete c.skin435;soft435.delete(c)}
 const skin=c.skin435??=read435(null,c.panels290),g=layout434(c),loss=prior-c.hp;
 const {part,u,wide,skew}=zone435(c,hit,other),end=part<2;
 const edge=cl((abs(u)+wide*.31-.45)/.55,0,1),spill=edge*(.13+.4*skew);
 const next=end?u<0?2:3:u<0?0:1;
 const springs=pulse435(c,skin);
 function yieldPanel(k,where,share,breadth){
  if(!share)return;
  const row=skin.strips[k],impact=loss*share;
  c.panels290[k]+=impact;
  const sigma=(k<2?.29:.158)+Math.min(.094,speed*.0036);
  for(let i=0;i<row.length;i++){
   const offset=abs(2*i/(row.length-1)-1-where),gap=Math.max(0,offset-breadth*.69);
   const weight=Math.exp(-.5*(gap/sigma)**2),load=weight*impact*(1.2-.39*breadth);
   const delta=(1-row[i])*(1-Math.exp(-load/(k<2?21:15)));
   row[i]+=delta;
   if(springs){const node=springs.rows[k][i];node.x-=delta;node.v+=delta*18+Math.min(1.5,load*.12)}
  }
 }
 yieldPanel(part,u,1-spill,wide);
 yieldPanel(next,part%2?.91:-.91,spill,wide*.4);
 // A door strike between the axles is not a front-tire puncture. Preserve
 // the tire service and accident settings, including during supervised lessons.
 if(hit&&four295(c)&&G.flags.accidents&&!cheats.condition&&(c.own||c===car())&&!lessonFor(c)){
  const side=end?Number(u>0):part-2,ax=end?part:Number(u>0),z=ax?g.rear:g.front;
  const off=end?1:Math.max(0,abs(u*g.l/2-z)-wide*g.l*.31);
  const focus=end?cl((abs(u)-.44)*2.21,0,1)*.79:cl((g.r+.218-off)/.329,0,1);
  const force=focus*speed*(1-(c.mods?.armor||0)*.08),i=ax*2+side;
  if(force>7)strike295(c,side+2,ax?-1:1,force);
  if(force>10){const v=cl((force-10)/21,0,1);skin.links[i]+=v*(1-skin.links[i])}
 }
}
function pulse435(c,skin){
 if(calm95.matches)return null;
 let b=relax435(c);
 if(!b){
  b={rows:skin.strips.map(row=>row.map(()=>({x:0,v:0}))),time:worldTime};soft435.set(c,b)
 }
 b.until=worldTime+1.18;return b
}
function relax435(c){
 const b=soft435.get(c);if(!b)return null;
 if(calm95.matches||worldTime>=b.until||b.time>worldTime){soft435.delete(c);return null}
 // Semi-implicit Euler on the simulation clock. Spring links share load
 // with neighbors; damping leaves the new plastic rest length, not a reset.
 const n=Math.ceil((worldTime-b.time)*120),h=n?(worldTime-b.time)/n:0;
 const k=315+cl(2000/mass385(c),.53,1.63)*69;
 for(let step=0;step<n;step++)for(const row of b.rows){
  for(let i=0;i<row.length;i++){
   const p=row[i],a=row[i-1]||p,d=row[i+1]||p;
   p.v+=h*(125*(a.x+d.x-2*p.x)-k*p.x-17.5*p.v)
  }
  for(const p of row)p.x+=h*p.v
 }
 b.time=worldTime;return b
}
function field435(c){
 if(!c.panels290||c.hp>=100)return;
 const skin=c.skin435||read435(null,c.panels290),r=relax435(c);
 return !r?skin.strips:skin.strips.map((row,j)=>row.map((v,i)=>cl(v+r.rows[j][i].x,0,1.12)))
}