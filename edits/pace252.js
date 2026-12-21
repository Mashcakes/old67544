// Brake for the actual oriented bodies along the curved road ahead. This
// includes parked, player, service and emergency vehicles even with ambient
// traffic turned off. A stationary car on the overpass is not in this lane.
function delayBus136(h,b,dt){
 const l=leg134(h);if(b.age<=0||!dt||!b.speed)return;
 const prev=last252.get(token134(h)),reach=cl(8+b.speed*b.speed*.205,10,43),trace=track252(l);
 let start=Math.floor(b.metres/1.65),cap=b.speed;
 while(start<l.s.length-1&&l.s[start]<b.metres)start++;
 const slow=(v,why)=>{if(v<cap){cap=v;b.why252=why}};
 for(const e of l.path.events){
  const gap=e.stop-b.metres;if(gap<-.5||gap>reach)continue;
  if(e.turn&&gap<23)b.turn252=Math.sign(e.turn);
  const color=signalColor(e.i,e.j,e.axis);
  if(color===0||color===1&&gap>b.speed*b.speed*.171+1)slow(Math.sqrt(5.43*Math.max(0,gap-1.37)),'Red light')
 }
 const approach=(q,rolling,why)=>{
  for(let k=start;k<trace.length&&l.s[k]-b.metres<=reach;k++){
   const z=trace[k];if(abs(z.x-q.x)>10||abs(z.z-q.z)>10||!overlap(z,q))continue;
   const following=cl(rolling*(q.cs*z.cs+q.sn*z.sn),0,b.speed);
   const gap=l.s[k]-b.metres-2.51-following*.64;
   slow(Math.sqrt(Math.max(0,following*following+5.5*gap)),why);return
  }
 };
 const range=reach+10;
 for(const c of street252.around(b.x,b.z,range)){
  const dx=c.x-b.x,dz=c.z-b.z;if(abs(dx)>range||abs(dz)>range||dx*dx+dz*dz>range*range)continue;
  const q=boundsFor(c);q.w+=.046;q.l+=.21;approach(q,c.s||0,'Traffic')
 }
 const walker=a=>{if(abs(a.x-b.x)<range&&abs(a.z-b.z)<range)approach({x:a.x,z:a.z,cs:1,sn:0,w:.47,l:.47},0,'Crosswalk')};
 if(!p.ride&&!live134())walker(p);
 for(const a of crossers.keys())if(!a.down&&!a.gone&&!a.ride)walker(a);
 if(prev&&prev.age>=0&&prev.index===b.index&&prev.limited252)cap=Math.min(cap,prev.speed+2.22*dt);
 if(cap<b.speed){
  const lost=dt*(1-cap/b.speed);wait174(b,lost);b.speed=cap;b.limited252=true
 }
}
