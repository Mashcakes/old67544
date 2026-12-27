// Anticipate a stop only on a straight, marked approach. Use the same line
// and signal phase as the road rules. Steering and collision avoidance are
// still the player's responsibility, not an automatic route or parking job.
function approach508(c,m,v,dt){
 m.line=Infinity;
 if(!G.flags.traffic||c.deck88||onPike143(c)||playerStop())return Infinity;
 const r=roadFrame(c);
 if(r.offset<-.4||r.offset>7.5||abs(ad(c.a,r.a))>.35)return Infinity;
 // Look towards the next cross street, not back to the one just passed.
 const i=street(c.x+32*sin(r.a)),j=street(c.z-32*cos(r.a));
 const ahead=(road(i)-c.x)*sin(r.a)-(road(j)-c.z)*cos(r.a);
 const gap=ahead-11.34-projection152(c,r.d%2===0)+.32;
 if(gap<0||gap>83)return Infinity;
 const signal=signalColor(i,j,r.d%2),sign=stopAt(i,j);
 if(sign){
  if(m.i!==i||m.j!==j||m.dir!==r.d||gap>8){m.i=i;m.j=j;m.dir=r.d;m.pause=0}
  if(v<.15&&gap<3.5)m.pause=(m.pause||0)+dt;
  if(m.pause>=.95)return Infinity
 }else if(signal!==0){
  // An amber with enough time to cross the line is safer than slamming
  // the brakes. Otherwise start braking now, not when it turns red.
  if(signal!==1||!m.stopping&&gap<v*Math.max(0,7-mod(phase152(i,j,worldTime),7)-dt-.035))return Infinity
 }
 m.line=Math.max(0,gap-1.9);
 return Math.sqrt(4.1*m.line)
}
function ease477(c,fw,dt,v,d,cruising){
 if(!easy505(c)||fw<=.02&&!cruising||c.s<-.1||G.rideJob||d.off||d.gear==='park'||d.gear==='neutral'||d.gear==='reverse'||key[' ']){
  assist477.delete(c);return fw
 }
 const m=assist477.get(c)||{};
 let target=ahead477(c);
 if(target>v+1.5&&!c.deck88&&!lessonFor(c))target=Math.max(far504(c,target),Math.min(v,target));
 target=Math.min(target,approach508(c,m,v,dt),cruising?d.speed/3.6:Infinity);
 m.target=target;assist477.set(c,m);
 const gap=target-v,hold=hold468(c,v);
 // Feed the same accelerator and brake as an unassisted driver. No choice of
 // gear, no speed write, no access to shift timing or the enforcement clock.
 // Match stopping distance continuously. Waiting for a speed error alone
 // leaves a rolling car at the line, particularly on wet roads.
 if(m.line<Infinity){
  const need=v*v/(2*Math.max(.08,m.line));
  if(m.line<=.1||need>=1.95||(m.stopping&&need>1.1)){
   m.stopping=true;
   d.brake508=cl((need+.04)/(G.weather==='Rain'?7.6:9.8),m.line<=.1?.19:.08,.78);
   return 0
  }
 }
 m.stopping=false;
 if(gap<-.45||target===0){
  if(gap<-.68||target===0)d.brake508=cl((1.6-gap*.35)/9.8,.16,.48);
  return 0
 }
 const want=gap<0?hold*Math.max(0,1+gap*1.94):Math.min(foot477(c,v),hold+.155*gap);
 return Math.min(fw,want)
}