function wheelDoor284(c,enter){
 if(exchange||G.rideJob||c.removed||c.stored)return;
 for(const side of [-1,1]){
  if(!canStand(sideSpot(c,side)))continue;
  const dest=boardingSpot71(c,side);
  if(!canStand(dest,.32)||dist(dest,sideSpot(c,side))>1.42)continue;
  if(enter&&dist(p,dest)>.38){
   const path=footPath(p,dest);
   if(!path?.length||dist(path.at(-1),dest)>.48)continue;
   p.path=path;p.pathTime=worldTime+1.17;p.endPath=dest
  }
  startExchange(c,enter?'board':'drop',null,side,true);return
 }
 toast(enter?'No clear path to the front doors.':'Both doors are blocked. Move the vehicle first.')
}
// Both sides of the latch use the full resident rig, including face, hair,
// body proportions and outfit. Only pose and available roof space change.
function cab284(c,f,at,eye,cz,scale,phone,seat,sill=null){
 const t=sill?.sink??1,down=vehicleDrop(c),glass=glass62(c),a=sill?.yaw??c.a;
 const heel=heelGain(f)*.01*(1-t),height=1.59-.39*t;
 const pose={cab275:c,bend:t,roll:0,tilt:0,drop:-.39*t,t:realTime,ease:1,scale,phone,seat,sill,
  floor:height+(.433-eye)/scale,depth:cl((cz-.36-hinge71(c,cz,glass.cd).start)/scale,.42,.644),
  room:mix(.95,Math.max(.211,(CAR[c.type].h-.114-eye)/scale),sill?.travel??1),photo:f.photo121};
 const y=eye-height*scale-heel-down*(sill?.travel??1)+(1-(sill?.travel??1))*walkHeight126(at.x,at.z);
 humanoid(f,at.x,at.z,a,0,0,y,scale/f.height,t>.02?'seat':'',false,pose);
 tr(c.x,c.z,c.a,-down)
}
function step284(m,knee,foot,hip,s){
 const v=m.sill;if(!v)return pedals275(m,knee,foot,hip);
 const delay=s===v.side?.139:0,t=easeBody(portion(v.t,.206+delay,.625+delay)),lift=sin(PI*t);
 const y=(1.59-.39*v.sink)+(.115-v.eye)/m.scale;
 pedals275(m,knee,foot,hip);
 knee[0]+=s*.058*lift;knee[1]=mix(y+.344,knee[1],t)+.15*lift;knee[2]=mix(-.044,knee[2],t)-.14*lift;
 foot[0]+=s*.058*lift;foot[1]=mix(y,foot[1],t)+.168*lift;foot[2]=mix(0,foot[2],t)
}
function hands284(m,s,e,h,bob,w){
 const y=1.59+bob,v=m.sill;
 if(m.seat===-1)grip275(m,s,e,h,bob,w);
 else{
  e.splice(0,3,s*.257*w,y-.48,-.071);
  if(m.photo&&s===-1)h.splice(0,3,-.17,y-.153,-.551);
  else if(m.phone&&s===1){h.splice(0,3,.19,y-.075,-.076);box(.197,y-.116,-.061,.032,.168,.081,handUnit().data.shell||'#304760')}
  else h.splice(0,3,s*.121*w,y-.603,-.234)
 }
 if(v){
  const grip=easeBody(portion(v.t,.43,.854)),reach=s===v.side?sin(PI*portion(v.t,.013,.367))+.66*sin(PI*portion(v.t,.617,.985)):0;
  h[0]=mix(s*.27*w,h[0],grip)+s*.087*reach;h[1]=mix(y-.779,h[1],grip)+.121*reach;h[2]=mix(-.05,h[2],grip)-.347*reach;
  e[1]=mix(y-.51,e[1],grip)+.062*reach;e[2]=mix(-.046,e[2],grip)-.127*reach
 }
}
