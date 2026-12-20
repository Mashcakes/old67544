// Stage every coach before deciding who yields. Scan the path around the
// bend, not an infinite straight line through a building or another lane.
const proposals174=[];
function caution174(q){const v=shell136(q);v.w+=.118;v.l+=.53;return v}
function wait174(b,t){
 if(!(t>1e-7))return;
 const r=lines134[b.key],id=token134(b),clock=sec134();
 link134().late[id]=delay134(b)+t;
 // A held vehicle might now be on the incoming rather than outgoing leg.
 const h=onLine134(r,b.unit,clock),q=pos134(h);
 Object.assign(b,q);b.shell=shell136(b);b.buffer174=caution174(b);b.speed=0
}
function headway174(b,c){
 const dx=c.x-b.x,dz=c.z-b.z,rr=dx*dx+dz*dz;
 if(rr>42*42||rr>(12+1.97*(b.speed+c.speed))**2)return;
 const ab=dx*b.shell.sn-dz*b.shell.cs,ba=-dx*c.shell.sn+dz*c.shell.cs;
 if(ab<0&&ba<0)return;
 const same=b.shell.cs*c.shell.cs+b.shell.sn*c.shell.sn>.58;
 // Already at the berth, or first into the intersection. No dependency on
 // the order in which route IDs happen to be listed in the planner.
 const trail=same?(ab>ba?b:c):b.speed<.13?c:c.speed<.13?b:ab>b.speed*.46&&ab>b.speed*ba/Math.max(c.speed,.2)?b:c;
 const lead=trail===b?c:b;
 if(trail.age<0||!trail.speed)return;
 if(same){
  const front=trail===b?ab:ba,side=Math.sqrt(Math.max(0,rr-front*front));
  if(front>=0&&side<2.64){
   const gap=Math.max(0,front-10.83),cap=Math.sqrt(lead.speed**2+3.99*gap);
   trail.fraction174=Math.min(trail.fraction174,cap/trail.speed);
   if(gap<.18&&lead.speed<.3)trail.fraction174=0
  }
 }
 for(const u of [.21,.58,1.08,1.67]){
  const x=trail.peek174[u]??=caution174(pos134(trail,sec134()+u));
  const y=lead.speed<.18?lead.buffer174:lead.peek174[u]??=caution174(pos134(lead,sec134()+u));
  if(abs(x.x-y.x)>11||abs(x.z-y.z)>11||!overlap(x,y))continue;
  trail.fraction174=Math.min(trail.fraction174,u<=.3?0:u*.46);break
 }
}
function streetTick136(dt){
 near136.length=proposals174.length=0;if(watching||!lines134.B1||p.lot)return;
 const s=live134(),line=s?.hops[s.i],onRail=line&&lines134[line.key].rail;
 for(const [id] of patterns134){
  const r=lines134[id];if(r.rail)continue;
  for(let j=0;j<r.count;j++){
   const h=onLine134(r,j,sec134());if(!h)continue;
   const b=pos134(h),range=dist(b,p);if(range>214)continue;
   const before=delay134(h);
   if(!onRail&&range<119)delayBus136(h,b,dt);
   b.step174=Math.max(0,dt-(delay134(h)-before));b.fraction174=1;
   b.shell=shell136(b);b.buffer174=caution174(b);b.peek174={};
   proposals174.push(b)
  }
 }
 for(let i=0;i<proposals174.length;i++)for(let j=0;j<i;j++)headway174(proposals174[i],proposals174[j]);
 for(const b of proposals174){
  const remain=b.step174*b.fraction174,v=b.speed*b.fraction174;
  if(b.fraction174<1){wait174(b,b.step174-remain);b.speed=v}
  b.step174=remain
 }
 // A time skip can land two schedules inside the same stop. Rebuild the
 // queue behind the occupied berth; the passenger's active trip wins ties.
 const priority=b=>line&&token134(b)===token134(line)?-2:b.age<0?-1:0;
 proposals174.sort((a,b)=>priority(a)-priority(b));
 for(const b of proposals174){
  for(let n=0;n<96;n++){
   let blocked=false;
   for(const x of near136)if(abs(x.x-b.x)<11&&abs(x.z-b.z)<11&&overlap(x.shell,b.shell)){blocked=true;break}
   if(!blocked)break;
   wait174(b,!n&&b.step174?b.step174:b.age<0?lines134[b.key].dwell+b.age+.18:.26)
  }
  if(dist(b,p)<184)near136.push(b)
 }
}
