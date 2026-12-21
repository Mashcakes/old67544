 // Start moving around the near shoulder before hitting a full wall.
 // A high boom cannot see through an awning. Try both sides underneath.
 let u=0;
 if(free<2.52||old?.u){
  const tight=cl((2.52-free)/1.88,0,1),sgn=Math.sign(old?.u)||1;
  if(space<1.92||old?.u&&free<2.52){
   const low=cl(pitch,.08,.42),turn=1.5*easeBody(tight);
   let best=0,amount=space;
   for(const side of [sgn,-sgn]){
    const a=side*turn,room=ray(yaw+a,low,reach);
    if(room>amount+.14||side===sgn&&old?.u&&room>=Math.min(1.61,space)){amount=room;best=a}
    if(room>=2.18)break
   }
   if(best){u=best;b=low;space=amount}
  }
  const slide=old?mix(old.u,u,relax):u,leave=ray(yaw+slide,b,reach);
  if(leave>=Math.min(1.41,space)){u=abs(slide)<.003?0:slide;space=leave}
  if(space<1.38){
   for(const side of [sgn,-sgn]){
    for(let j=Math.max(0,abs(u)-.06);j<=1.7;j+=.054){
     const room=ray(yaw+side*j,.28,reach);
     if(room>=1.41){space=room;u=side*j;b=.28;break}
    }
    if(space>=1.41)break
   }
  }
 }
 yaw+=u;
 const n=Math.max(.21,old?Math.min(space,Math.max(Math.min(space,1.38),mix(old.n,space,relax))):space);
 boom108={x:p.x,z:p.z,id:p.id,t:realTime,u,v:b,n};
