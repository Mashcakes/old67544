// Travel is measured in pitch coordinates. Step length is in character
// space, so a short guard takes more steps to cover the same distance.
function stride586(r,f,dx,dz,distance,dt,pivot,ice){
 const height=f.height||1,turn=abs(pivot)*.179,pace=(distance+turn)/dt;
 const running=cl((pace-1.91)/3.51,0,1),activity=cl(pace*1.8,0,1);
 const k=1-Math.exp(-dt*(pace>.23?17:23));
 r.gait=mix(r.gait,cl(pace*(ice?.17:.415),0,ice?.7:1),k);
 const d=r.step586??={vx:0,vz:0,step:0,stance:.51};
 if(distance>.0001){
  const blend=d.step>.012?k:1;
  d.vx=mix(d.vx,dx/distance,blend);d.vz=mix(d.vz,dz/distance,blend)
 }
 const lateral=abs(d.vx*cos(r.yaw)+d.vz*sin(r.yaw));
 const span=(.084+cl(pace,0,1.6)*.158+running*.096)*(1-.33*lateral)*(1+legBias48(f)*.67);
 d.stance=mix(d.stance,.51-running*.21,k);
 d.step=mix(d.step,span*activity,k);
 d.rest=pace<.072?Math.min(1,(d.rest||0)+dt*4.26):0;
 const advance=ice?distance*1.495:PI*d.stance*distance/(height*span);
 r.walk+=Math.min(18.5*dt,advance+turn*9.6)
}
function sole586(r,side,knee,foot){
 const d=r.step586,phase=(r.walk-side*PI*.5)/TAU,step=Math.floor(phase),t=phase-step;
 const support=r.ice?.57:d.stance,u=portion(t,support,1),wave=sin(PI*u);
 const x0=foot[0],air=r.air586>.005||r.wind75>.001||r.kick>.001||r.squat565>.035;
 const pin=side===1?(d.right??={}):(d.left??={});
 if(r.ice){
  // Push out on the supporting edge, bring that skate back under the hip.
  pin.step=null;
  foot[0]+=side*(.036+.281*r.gait*(t<support?easeBody(t/support):1-easeBody(u)));
  foot[2]=(.11-.51*sin(TAU*(t-.33)))*r.gait;
  foot[1]=.109+wave*wave*r.gait*.149
 }else if(d.rest&&!air&&pin.x0!=null){
  // Complete the last swing when the player brakes, rather than freezing
  // in mid-step or snapping the trailing foot to neutral in one frame.
  const k=easeBody(d.rest);pin.step=null;
  foot[0]=mix(pin.x0,x0,k);foot[1]=mix(pin.y0,.109,k);foot[2]=mix(pin.z0,0,k)
 }else{
  const at=d.step*(t<support?1-2*t/support:2*easeBody(u)-1);
  const dx=(d.vx*trC+d.vz*trS)/trScale,dz=(d.vz*trC-d.vx*trS)/trScale;
  foot[0]+=cl(at*dx,-.202,.202);
  foot[2]=at*dz;foot[1]=.109+wave*(.078+.22*r.gait)*cl(d.step*6,0,1);
  if(air||d.step<.012)pin.step=null;
  else if(foot[1]<.115){
   // Pin the centre of the sole, not the hip or ankle. Invert the yaw
   // each frame for sideways shuffles and changes of direction.
   const contact=u>.5?step+1:step;
   if(pin.step!==contact){
    pin.step=contact;pin.x=trX+foot[0]*trC-(foot[2]-.058)*trS;
    pin.z=trZ+foot[0]*trS+(foot[2]-.058)*trC
   }
   const x=pin.x-trX,z=pin.z-trZ,inv=1/(trScale*trScale);
   pin.sx=foot[0]=x0+cl((x*trC+z*trS)*inv-x0,-.254,.254);
   pin.sz=foot[2]=cl((z*trC-x*trS)*inv+.058,-.492,.492)
  }else if(pin.step===step){
   const release=easeBody(u);
   foot[0]=mix(pin.sx,foot[0],release);foot[2]=mix(pin.sz,foot[2],release)
  }
  pin.x0=foot[0];pin.y0=foot[1];pin.z0=foot[2]
 }
 knee[0]=mix(x0,foot[0],.54);leg527(knee,foot,.815+r.bob565)
}
function lineRun586(f,s,goal,half){
 const d=f.line586??={x:goal,v:0,at:s.elapsed},dt=s.elapsed-d.at;d.at=s.elapsed;
 if(dt<0||dt>=.59){d.x=goal;d.v=0}
 else if(dt>0){
  const cap=s.f.id==='icePark'?7.75:5.85;
  d.v+=cl(cl((goal-d.x)*2.46,-cap,cap)-d.v,-8*dt,8*dt);
  d.x=cl(d.x+dt*d.v,1-half,half-1)
 }
 return d.x
}
