// Do not orbit the camera through a side wall as the offset unwinds.
// In both shots the viewing ray starts on the same side of the wall as
// the lens. A first-person dashboard is not part of the exterior shot.
function entryLens725(s){
 const a=s.c,carSize=CAR[a.type],aspect=W/H;
 const aim=(eye,focus,focal)=>{
  const x=focus.x-eye.x,z=eye.z-focus.z,y=eye.y-focus.y,r=Math.hypot(x,z);
  camera(focus,Math.atan2(x,z),Math.atan2(y,r),Math.hypot(r,y),focal)
 };
 if(s.phase==='open'){
  const d=s.door,b=L[s.id].bay701,side=s.lane===1?-1:1,advance=easeBody(portion(s.t,0,2.8));
  const focus={x:mix(a.x,d.x,.29),y:cl(carSize.h*.6+.62,1.3,2.02),z:mix(a.z,d.z,.22)};
  // Test an entire sight line, not just the endpoint. Use the opposite
  // shoulder or an elevated rear shot on a cluttered apron.
  const pull=cl(carSize.l*.66+5.9,8,10.4),spread=(2.87+.8*advance)*side*b.face;
  const shot=(k,lift)=>({x:a.x+spread*k,y:3.54+lift+.23*advance,z:a.z+b.face*(pull-.72*advance)});
  const free=eye=>{
   for(let i=0;i<=20;i++){
    const u=i/20;if(solid(mix(eye.x,a.x,u),mix(eye.z,a.z,u),.27,mix(eye.y,carSize.h+.31,u)-.18))return false
   }return true
  };
  const choices=[[1,0],[0,.71],[-1,.57],[0,2.68]];
  if(!s.angle725||!free(shot(...s.angle725)))s.angle725=choices.find(pair=>free(shot(...pair)))||choices[3];
  const eye=shot(...s.angle725);
  // A far off-center approach should still show both vehicle and roller.
  return aim(eye,focus,cl(1.96*aspect,.62,1.66))
 }
 const offset=rollOffset710(s),side=Math.sign(a.x),u=cl(offset/5.38,0,1),z=a.z+offset;
 // Track from the clear centre aisle. The side walls are at +/-7.15,
 // rear at -5.2. Even for the largest vehicles the eye stays in the room.
 const eye={x:-side*(.58-.68*u),y:2.16+.43*u+.18*(carSize.h-1.4),z:-3.78+1.07*u};
 const focus={x:a.x,y:carSize.h*.53+.12,z:z-.34*u};
 const width=cl(1.89*aspect,.54,1.59)*cl(5.32/carSize.l,.84,1.04);
 aim(eye,focus,width)
}