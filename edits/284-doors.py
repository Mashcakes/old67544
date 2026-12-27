# Only voluntary entries and exits use the latch. Scripted parking, recovery,
# lessons and bus evacuations keep their existing handoffs.
after(2105,part('continuity284.js'))
edit(2842,' c.s=0;runAnim=0;resetKeys();sitIn(c)', ''' if(!isOpenRide(c)&&c.type!==18)return wheelDoor284(c,true);
 c.s=0;runAnim=0;resetKeys();sitIn(c)''')
edit(2842,'function leaveCar(){','function leaveCar(voluntary=false){')
edit(2842,'linkIdentity(c);c.s=0;let s=doorSide', 'linkIdentity(c);c.s=0;if(voluntary===true&&!isOpenRide(c)&&c.type!==18)return wheelDoor284(c,false);let s=doorSide')
edit(2842,'if(c.coach175)c.open175=worldTime+2.1;', 'return stepOut284(c,pt)\n}\nfunction stepOut284(c,pt){\n if(c.coach175)c.open175=worldTime+2.1;')
edit(3004,"'Dismount':'Exit vehicle',leaveCar]", "'Dismount':'Exit vehicle',()=>leaveCar(true)]")
edit(3040,'else if(car())leaveCar();','else if(car())leaveCar(true);')
edit(2842,'function startExchange(c,kind,officer=null,side=0){','function startExchange(c,kind,officer=null,side=0,wheel284=false){')
edit(2842," if(kind==='board'||kind==='drop'){\n  if(!G.rideJob||tripCar()!==c)return;\n  side=1", " if(!wheel284&&(kind==='board'||kind==='drop')){\n  if(!G.rideJob||tripCar()!==c)return;\n  side=doorSide(c,1)||1")
edit(2842,' exchange={kind,c,officer,side,target,start:', ' exchange={kind,c,wheel284,officer,side,target,start:')
edit(2842,"duration:kind==='jack'?4.8", "duration:wheel284?(kind==='board'?1.08:1.04):kind==='jack'?4.8")
edit(2842,' let e=exchange,{c,side,kind,target}=e;c.s=0;', ''' let e=exchange,{c,side,kind,target}=e;c.s=0;
 if(e.wheel284&&(c.removed||c.stored||G.rideJob||!canStand(target,.302)||kind==='board'&&(occupiedCar(c)||p.ride)||kind==='drop'&&car()!==c)){
  endExchange();toast('The door is blocked.');return
 }''')
edit(2842,"toast('Walk closer to the passenger door.')", "toast(e.wheel284?'Walk closer to the driver’s door.':'Walk closer to the passenger door.')")
edit(2842," c.door=0;endExchange();\n if(kind==='jack'){", """ c.door=0;endExchange();
 if(e.wheel284)return kind==='board'?sitIn(c):stepOut284(c,target);
 if(kind==='jack'){""")
edit(2842,'humanoid(p.f,p.x,p.z,p.a,walkPhase,runAnim);return}', 'humanoid(careLook(p),p.x,p.z,p.a,walkPhase,runAnim);return}')
edit(2842,'return rideBody71(p.f,e)', 'return rideBody71(careLook(p),e)')
edit(2105,'const {c,side}=e,seat=side,cz=glass62(c).cabZ', 'const {c,side}=e,seat=e.wheel284?-1:e===exchange?1:side,cz=glass62(c).cabZ')
edit(2105,' const v=sill251(f,e);occupant62(e.c,f,v.seat,v.cz,true,v);tr()', ''' const v=sill251(f,e);
 if(e===exchange)cab284(e.c,f,v,v.eye,v.cz,v.scale,false,v.seat,v);
 else occupant62(e.c,f,v.seat,v.cz,true,v);
 tr()''')
edit(2617,'if(driver&&!entry&&c.id===p.ride&&!G.rideJob)return driver275(c,f.photo121?f:careLook(p),at,eye,cz,scale,phone);','if(!entry&&c.id===p.ride&&s===(G.rideJob?1:-1))return cab284(c,f.photo121?f:careLook(p),at,eye,cz,scale,phone,s);')
section(2617,'function driver275(', 'function pedals275(', '')
edit(2554,'if(pose?.cab275)pedals275(pose,knee,foot,hip);','if(pose?.cab275)step284(pose,knee,foot,hip,side);')
edit(2554,'if(pose?.cab275)grip275(pose,side,elbow,hand,bob,wide);','if(pose?.cab275)hands284(pose,side,elbow,hand,bob,wide);')
edit(2617,' if(beltOn(m.cab275)){',' if((m.seat===1||beltOn(m.cab275))&&(!m.sill||m.sill.t>.968)){')
edit(2617,'const clip=[.206*w,Y-.67,-.145],chest=[-.023,Y-.404,-.221];', 'const clip=[-m.seat*.206*w,Y-.67,-.145],chest=[m.seat*.023,Y-.404,-.221];')
edit(2617,'link([-.223*w,Y-.19,-.109],chest','link([m.seat*.223*w,Y-.19,-.109],chest')
edit(2617,"const turn=m.photo?m.photo.pose==='Profile'?.39:.15:cl((m.cab275.steer||0)*.66,-.39,.39);", "const turn=m.sill?-.128*m.sill.fold*m.sill.side:m.photo?-m.seat*(m.photo.pose==='Profile'?.39:.15):m.seat===1?.115*sin(realTime*.45):cl((m.cab275.steer||0)*.66,-.39,.39);")
edit(2554,'if(!f.private123&&!pose?.band101','if((!pose?.cab275||pose.sill&&pose.sill.t<.23)&&!f.private123&&!pose?.band101')
edit(1549,'At a stopped bus, E opens', 'Use F beside a stopped car. Walk to a clear front door and wait for the latch before pulling away. At a stopped bus, E opens')
