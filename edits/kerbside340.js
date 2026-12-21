// Light rides and coaches. A bicycle, board or scooter in a coach's swept
// path held the coach for good: nothing tows a light ride and a rider never
// gave way. A rider now pulls to the kerb after a moment, and an unattended
// one is lifted clear. The player's own ride under them is never moved.
function aside340(b,c,prev,dt){
 b.block279=c;b.still340=(prev?.block279===c?prev.still340||0:0)+dt;
 if(c===car()){if(b.still340>1.5&&!(c.warn340>worldTime)){c.warn340=worldTime+9;toast('A bus is waiting behind you. Move to the kerb.','var(--gold)')}return}
 if(b.still340<(c.ai?1.2:2.6))return;
 const l=leg134(b),trace=track252(l),cs=cos(b.a),sn=sin(b.a),first=Math.sign((c.x-b.x)*cs+(c.z-b.z)*sn)||1;
 const clear=(x,z)=>{
  const q=boundsFor(c,x,z,c.a);q.w+=.3;q.l+=.3;
  for(let k=0;k<trace.length;k++){const t=trace[k];if(l.s[k]<b.metres-7||l.s[k]>b.metres+46||abs(t.x-x)>11||abs(t.z-z)>11)continue;if(overlap(t,q))return false}
  return !blockedAt(c,x,z,c.a)
 };
 for(const side of [first,-first])for(let k=1;k<=16;k++){
  const x=c.x+cs*side*k*.3,z=c.z+sn*side*k*.3;if(!clear(x,z))continue;
  c.x=x;c.z=z;c.s=0;c.moved340=worldTime;
  if(c.ai){c.stopFor=worldTime+3.2;c.driverLine='Go ahead.';c.lineUntil=worldTime+2.4}
  else if(c.own&&!(c.told340===G.day)){c.told340=G.day;msg('Palmera Transit','Your '+CAR[c.type].n+' was in a bus lane and has been moved to the kerb. No charge.')}
  return
 }
}
