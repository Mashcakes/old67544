 const factor=(run?1.75:1)*aid,hall=1.4*factor;
 const flight=seg=>(seg==='down'?downPace493:upPace493)*factor;
 const face=x=>x>0?PI/2:-PI/2;
 if(v.seg==='in'){
  const want=-dx*side,route=want>.35&&up?'up':want<-.35&&down?'down':'';
  const ok=route&&(route==='down'||hasAccess(l)),sign=route==='up'?-side:side;
  const left=(1-v.t)*hall484;
  if(ok&&dz>=0&&left>.36)v.arc574=sign;
  // Reach stair speed before planting on the first tread. When no
  // branch is selected, wait at the fork, not on the way into it.
  const heading=ok&&dz>=0,turn=heading?easeBody(1-left/.52):0;
  const target=heading?mix(hall,flight(route),turn):hall;
  const step=dz*target;
  v.vel+=cl(step-v.vel,-dt*7.6,dt*7.6);
  const delta=v.vel*dt;
  const travel=cl(delta,-v.t*hall484,left);
  v.t=cl(v.t+travel/hall484,0,1);
  stride493(v,abs(travel),false);
  if(v.vel>.05)v.aim=PI+(heading?ad(PI,face(sign))*.78*turn:0);
  else if(v.vel<-.05)v.aim=0;
  if(v.t<=0&&dz<-.05){leave484(q);return false}
  if(v.t>=1-1e-7){
   v.t=1;
   if(ok&&dz>=0){
    const pace=flight(route),remaining=left<1e-7?dt:Math.max(0,dt-left/Math.max(.001,v.vel));
    v.seg=route;v.cross527=false;v.exit527=false;
    v.vel=Math.min(pace,Math.max(v.vel,Math.min(pace,dt*5.2)));
    v.t=v.vel*remaining/run484;v.aim=face(sign);
    stride493(v,v.vel*remaining,true)
   }else{
    if(route&&!v.told){v.told=true;toast('The stairs aren’t available right now.')}
    v.vel=Math.min(0,v.vel)
   }
  }
 }else{
  const sign=v.seg==='up'?-side:side,adv=dx*sign;
  const next=v.auto&&L[v.auto.id],through=next&&next.level246!==l.level246;
  if(v.t*run484>.36)v.arc574=through?0:sign;
  v.vel=ease493(v.vel,adv*flight(v.seg),dt);
  const delta=v.vel*dt,room=v.t*run484;
  v.t+=delta/run484;
  if(v.vel>.05)v.aim=face(sign);
  else if(v.vel<-.05)v.aim=face(-sign)*(through?1:1-.78*easeBody(1-room/.49));
  if(v.t>=1){
   const dest=v.seg==='up'?up:down;
   if(dest&&(v.seg==='down'||hasAccess(l))){
    // Mirror the overshoot into the same physical landing on the new floor.
    swap484(dest);v.t=2-v.t;v.seg=v.seg==='up'?'down':'up';
    q.where=p.lot;v.cross527=!v.cross527;v.vel=-abs(v.vel)
   }else {v.t=1;v.vel=0}
   stride493(v,abs(delta),true)
  }else if(v.t<=0&&adv<=0){
   const extra=Math.max(0,-v.t*run484);
   if(through&&(next.level246<l.level246?down:up&&hasAccess(l))){
    // Cross an intermediate landing without stopping at the unused door.
    v.seg=next.level246>l.level246?'up':'down';v.t=extra/run484;v.arc574=0;
    v.cross527=false;v.vel=abs(v.vel);stride493(v,abs(delta),true)
   }else{
    stride493(v,room,true);stride493(v,extra,false);
    v.seg='in';v.t=1-extra/hall484;v.exit527=true;v.aim=0
   }
  }else stride493(v,abs(delta),true)
 }
 const delta=ad(v.face,v.aim??v.face);
 v.face+=cl(delta*(1-Math.exp(-13*dt)),-5.7*dt,5.7*dt);
 if(v.shown493!==v.seg+p.lot){v.shown493=v.seg+p.lot;hudTimer=0}
 v.moving=cl(abs(v.vel)/(v.seg==='in'?hall:flight(v.seg)),0,1)*(run?1:.83);
 if(v.moving){
  strikePhase458(p,before493,v.clock*9,v.moving);
  if(run&&G.flags.biology)p.bio.stamina=cl(p.bio.stamina-dt*(v.seg==='up'?2.2:.9),0,100)
 }
 return true
}
