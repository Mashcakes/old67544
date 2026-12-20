# Getting behind the wheel is a change of control, not a passenger cut.
# Retain the existing checks, and the witness / case if forcibly taking a car.
edit(2842,' ignition(c);delete c.open175;', ''' shot95=boom108=null;runAnim=0;c.door=0;
 ignition(c);delete c.open175;''')
edit(2842,'leftParked(c);Sound.play', 'leftParked(c);shot95=boom108=null;Sound.play')
edit(2842," if((kind==='board'||kind==='drop')&&G.rideJob)side=1;", """ if(kind==='board'||kind==='drop'){
  if(!G.rideJob||tripCar()!==c)return;
  side=1
 }
 if(kind==='jack'&&!c.coach175){
  const door=doorSide(c);if(!door)return toast('Both doors are blocked.');
  if(!occupiedCar(c)||p.ride||G.rideJob||c.removed||dist(c,p)>5.1||abs(c.s)>4)return;
  const driver=driverOf(c);c.s=0;c.ai=false;c.vacant=true;resetKeys();Sound.play('alert');
  return takeWheel275(c,door,driver)
 }""")
# Transit has its own service withdrawal and passenger evacuation sequence.
start275=src[2841].index('  let q=freeFoot(localPoint(c,side*')
end275=src[2841].index(" }else if(kind==='pull'){",start275)
transfer275=src[2841][start275:end275]
edit(2842,transfer275,'  takeWheel275(c,side,e.driver)\n')
before(2842,'function takeWheel275(c,side,driver){\n'+transfer275.replace('e.driver','driver')+'}')
section(2842," if(kind==='jack'){\n  if(c.coach175)return renderHandoff175(e,t);",'  let nt=cl((t-.15)'," if(kind==='jack')return renderHandoff175(e,t);\n else{")
edit(2842,"kind==='jack'?(c.coach175?4.8:2.57)","kind==='jack'?4.8")
# Keep actual anatomy, clothing, hands, face, hairstyle and finishes. Only
# the pose is different. Do not write a new profile to the player or car.
before(2617,part('driver275.js'))
edit(2617,' const bend=sin(realTime*2.31+c.id)*.003,down=vehicleDrop(c);', ''' if(driver&&!entry&&c.id===p.ride&&!G.rideJob)return driver275(c,f.photo121?f:careLook(p),at,eye,cz,scale,phone);
 const bend=sin(realTime*2.31+c.id)*.003,down=vehicleDrop(c);''')
edit(2554,'f.onScreen56?y:y+', 'f.onScreen56||pose?.cab275?y:y+')
edit(2554,'if(pose)bendLeg(pose,side,knee,foot,hip);','if(pose?.cab275)pedals275(pose,knee,foot,hip);else if(pose)bendLeg(pose,side,knee,foot,hip);')
edit(2554,'if(f.photo121)hands121(f.photo121,side,elbow,hand,bob,wide);', '''if(pose?.cab275)grip275(pose,side,elbow,hand,bob,wide);
  else if(f.photo121)hands121(f.photo121,side,elbow,hand,bob,wide);''')
edit(2554,' if(look213&&silverDraw207)neck213', ''' if(pose?.cab275)belt275(pose,Y,wide,x,z,a,y);
 else if(look213&&silverDraw207)neck213''')
# Fit tall crests under a low roof without substituting the traffic mesh.
before(2601,'if(pose?.cab275)bodyFit48={crown275:Y+.16,space275:pose.room-.16};')
edit(2300,' if(h>.1&&h<1.485){', ''' if(m.crown275){
  const rise=y-m.crown275;
  if(rise>m.space275*.65)y=m.crown275+m.space275*(1-.35*Math.exp((.65-rise/m.space275)/.35))
 }else if(h>.1&&h<1.485){''')
