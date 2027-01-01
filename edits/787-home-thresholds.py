# Coral Keys: the desk and sofa enclosed the last two squares behind the
# lamp. Move only that lamp, including the mirrored pattern in older homes.
unique690('vista82@8,3 rug@8,4 sofa@8,6,2 lamp@10,6 speakers@8,0', 'vista82@8,3 rug@8,4 sofa@8,6,2 lamp@9,7 speakers@8,0')
unique690('g.room.fs=furnitureFrom(rm.fs||rm.furniture||raw.furniture);', '''g.room.fs=furnitureFrom(rm.fs||rm.furniture||raw.furniture);
for(const flip of [false,true]){
 const fs=g.room.fs,at=(i,j)=>fs[occupied(fs,flip?10-i:i,j)],lamp=at(10,6);
 if(lamp?.k==='lamp'&&at(8,3)?.k==='vista82'&&at(8,7)?.k==='desk'&&at(9,6)?.k==='sofa'&&!at(9,7)&&!at(10,7)){
  lamp.i=flip?1:9;lamp.j=7
 }
}''')
# Position arrivals on the front-walk side, even on reversed driveways.
# Otherwise a parked car separates the player from the door interaction.
unique690('x=b.x+side*2.41,z=b.z+side*1.81;', 'x=b.x+Math.sign(L[b.lot].entry.x-b.x)*2.41,z=b.z+side*1.81;')
unique690('freeFoot({x:b.x+2.28,z:b.z})', 'freeFoot({x:b.x+Math.sign(homeLot().entry.x-b.x)*2.28,z:b.z})')
# A long pickup left no route between the rear cabinets and its bumper in
# a shallow single. The slab, cabinets, collision and door share this depth.
unique690('+(count-1)*.153,4.19,5.12)', '+(count-1)*.153,count===1?4.48:4.19,5.12)')
unique690('const b=nearest212(),home=dist(p,end216(true))<1.12,street=dist(p,end216(false))<1.12;', '''const b=nearest212(),home=dist(p,end216(true))<1.12,unit=unit216();
 const street=abs(p.z-end216(false).z)<1.12&&abs(p.x)<unit.width*.5+.15;''')
unique690("if(n>=0)list[0]=['e',label392", "if(n>=0&&!home&&!street)list[0]=['e',label392")
unique690(' doorway157();closeAll();p.lot=target;G.access=', ' auto484=null;held527=false;doorway157();closeAll();p.lot=target;G.access=')
# Walking onto the mat starts the stair controller in multistory homes.
# Keep the two ground-floor exits there, without teleporting off a flight.
unique690(" if(stairDest484(l,-1))out.push(['r','Downstairs',()=>resume527(v,-1)]);", """ if(stairDest484(l,-1))out.push(['r','Downstairs',()=>resume527(v,-1)]);
 if(l===homeLot()&&v.seg==='in'&&!v.auto){
  out[0][0]='r';out.unshift(['e','Exit home',exitLot]);
  out.push(['g','Home garage',()=>{leave484(p.q[0]);doorway157();show('homeGarage')}])
 }""")
# Pick the visible front door and shutter, not just an invisible rectangle
# on the approach mat 1.68 m in front of the wall. Keep the original gates.
unique690('  const l=front560();if(!l||!clearLine(p,l.entry,.12))return false;', '''  const l=front560(),shutter=garagePrompt(null);
  if(!l&&!shutter)return false;
  const home=homeLot(),bay=home.apron;
  const face=home.front185?.face||Math.sign(home.v),{F,U,R,eye,scale}=CAM;
  const dx=(x-W*.5)/scale,dy=(H*.5-y)/scale,dz=F[2]+U[2]*dy+R[2]*dx;
  const hits=(cx,cz,width,height)=>{
   if(abs(dz)<.0001||face*(p.z-cz)<-.25)return false;
   const t=(cz-eye[2])/dz,h=eye[1]+t*(F[1]+U[1]*dy)-lift126(cx,cz);
   return t>0&&h>=0&&h<=height&&abs(eye[0]+t*(F[0]+R[0]*dx+U[0]*dy)-cx)<=width*.5
  };
  if(shutter&&hits(bay.x,bay.front+face*.57,bay.room216.width,3.12)){
   shutter[2]();return true
  }
  if(!l||!clearLine(p,l.entry,.12))return false;
  if(hits(l.entry.x,l.entry.z-face*1.4,1.58,2.83)){enter560();return true}''')
