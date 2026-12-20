# Player, named passengers, traffic and ride services use one seat datum.
# All dimensions are metres in the existing car's local frame. The near
# model keeps the character rig; distant cars use the light traffic rig.
section(2617,'function sitting62(', 'function steering62(',part('seating130.js'))
edit(2617,'function occupant62(c,f,s,cz,close=false){', '''function occupant62(c,f,s,cz,close=false){
 if(close&&!c.showroom){sit130(c,f,s);return}''')
edit(2617,'const hairHeight=hairRise(f),headScale=Math.min(scale,(d.h-.046-eye)/Math.max(.181,hairHeight));','const headScale=scale;')
section(2617,' if(c.door>.001)box(-(c.doorSide', '  const board=exchange?.c', ''' const rear=cd>2.28&&![4,29,40].includes(c.type);
 cabinShell130(c,w,l,h,cd,cz,trim,color,rear,close);
 for(const s of [-1,1]){
  chair62(c,s,cz,trim,close);''')
edit(2617,'driver=s===-1&&occupiedCar(c);', 'driver=s===-1&&!player&&(occupiedCar(c)||c.id===G.rideJob?.carId);')
edit(2617,'anchor.z-.483','anchor.z-.478')
section(2617,'function seatCamera62(', 'function vehicle(c,simple=false){',part('cockpit130.js'))
# Draw the crown and style within the headliner; never shrink just the
# passenger's head. Restore the parent transform before drawing trim.
edit(2300,'function pt(x,y,z){','function pt(x,y,z){\n if(crown130&&y>crown130.base)y=crown130.base+Math.min(crown130.cap,(y-crown130.base)*crown130.fit);')
edit(2554,"act==='rider'||grade88||swim?0:","act==='rider'||pose?.seat130||grade88||swim?0:")
edit(2554,'if(pose)bendLeg(pose,side,knee,foot,hip);', 'if(pose?.seat130)legs130(pose,side,knee,foot,hip);else if(pose)bendLeg(pose,side,knee,foot,hip);')
edit(2554,'if(pose?.band101)playHands101', 'if(pose?.seat130)hands130(pose,side,elbow,hand,bob,wide);if(pose?.band101)playHands101')
edit(2554,'bodyFit48=null;if(bodyEye108)', 'if(pose?.belt130)strap130(pose,wide,bob);bodyFit48=null;if(bodyEye108)')
before(2601,'''if(pose?.seat130&&pose.headroom<.46){
 const cap=Math.max(.039,pose.headroom-.155);
 crown130={base:Y+.155,cap,fit:Math.min(1,cap/Math.max(.042,hairRise(f)-.155))}
}''')
after(2601,'crown130=null;')
# Align the opening, A-post, B-post, flush pull and panel to a single
# hinge. The Arc is a low liftback, not a tall three-box cab.
section(2105,'function hinge71(', 'function taxiFill71(',part('coach130.js'))
section(2105,'function mirror71(', 'function cutaway71(','''function mirror71(c,s,w,l,cz,cd,color){
 const {start,end}=hinge71(c,cz,cd);
 mirror130(c,s,s*(w*.471),start,color);pull130(c,s,s*w*.471,end,color)
}''')
edit(2105," box(s*w*.223,.393,cabZ-.039,w*.244,.271,.398,'#373a47');", " box(s*w*.274,.356,mid,.025,.055,len,'#40414e');")
edit(2105,'box(s*w*.39,.377,z,w*.188,.461,.028', 'box(s*w*.409,.352,z,w*.143,.489,.022')
section(2105,'function panel71(', 'function turnLights62(',part('transfer130.js'))
edit(2617,'if(c.build?.dust>22)for(const a of [-1,1])', 'if(c.build?.dust>22)for(const a of [-1,1])if(!c.door||a!==c.doorSide)')
edit(2624,'c.showroom||c.own||occupiedCar(c)', 'c.showroom||c.own||dist(c,p)<12||occupiedCar(c)')
edit(2625,'box(0,h-.034,', 'if(c.type===27)arc130(c,w,l,h,cabZ,cd,color,simple);else box(0,h-.034,')
line(2629,"if(!van)post130(c,s,w,h,cabZ,cd,color,low);else box(s*w*.444,.86,cabZ+.12,.09,ch,.12,color);")
edit(2638,"box(0,.55,-l*.504,w*.35", "if(!electric(c))box(0,.55,-l*.504,w*.35")
edit(2638,"box(0,h+.013,cabZ+.075,w*.645", "if(c.type!==27)box(0,h+.013,cabZ+.075,w*.645")
edit(2105,"  }else box(0,.464,-z,w*.419,.21,.051,col);", "  }else if(c.type!==27)box(0,.464,-z,w*.419,.21,.051,col);")
edit(2105,'box(side*w*.48,.672,cabZ+.53,.055,.029,.176,chrome);', "if(!low||c.type===27)box(side*w*.48,.724,cabZ+.724,.032,.032,.172,c.type===27?black:chrome);")
edit(2647,"box(s*w*.496,.46,cabZ+.11,.027,.345,.025,'#343445');", "box(s*w*.496,.38,hinge71(c,cabZ,cd).end,.019,.36,.019,'#343445');")
# A fare or a personal boarding uses the same choreography. Internal
# relocations (garage, emergency, roadside assistance) still seat instantly.
edit(2842,"side=side||doorSide(c,kind==='board'||kind==='drop'?1:-1)||1;", """if((kind==='board'||kind==='drop')&&G.rideJob)side=1;
 side=side||doorSide(c,-1)||1;""")
edit(2842,"kind==='board'||kind==='drop'?1.72:1.12", "kind==='board'||kind==='drop'?2.47:1.12")
edit(1169,'target,side:1,time:0,duration:1.72','target,side:1,time:0,duration:2.47')
edit(2842,"e.time+=dt;let t=cl(e.time/e.duration,0,1);", """e.time+=dt;let t=cl(e.time/e.duration,0,1);
 if(kind==='board'||kind==='drop'){
  if(t>=.046&&!e.open130){e.open130=true;Sound.play('latch130')}
  if(t>=.95&&!e.shut130){e.shut130=true;Sound.play('shut130')}
 }""")
edit(2842,"}else if(kind==='board')boardTrip(c);else if(kind==='drop')finishTrip(c)", """}else if(e.personal130){
  if(kind==='board')enterCar(c);else{leaveCar();if(!p.ride)Object.assign(p,target)}
 }else if(kind==='board')boardTrip(c);else if(kind==='drop')finishTrip(c)""")
edit(2842,"toast('Walk closer to the passenger door.');", "toast(e.personal130?'Walk closer to the driver door.':'Walk closer to the passenger door.');")
edit(3004,"'Exit vehicle',leaveCar]", "'Exit vehicle',()=>transfer130(c,true)]")
edit(3004,'()=>enterCar(v)])','()=>transfer130(v,false)])')
edit(3040,"case 'f':if(car())leaveCar();else{let c=nearestCar();if(c)enterCar(c);", "case 'f':if(car())transfer130(car(),true);else{let c=nearestCar();if(c)transfer130(c,false);")
edit(2745,"?.514:.42),.29,Math.max(6.35,5*H/W),1.85", "?.407:.42),.246,Math.max(5.94,4.84*H/W),1.91")
edit(700,"if(k==='shutter'){noise(","""if(k==='latch130'){noise(.073,.156,1320);note(257,127,.077,'triangle',.118)}
 else if(k==='shut130'){noise(.162,.263,271);note(133,43,.19,'sine',.193);noise(.074,.094,1233)}
 else if(k==='shutter'){noise(""")
edit(2863,'force*=controls.torque;limit*=controls.max;', '''const chassis=roadFeel130(c,d,old);force*=controls.torque*chassis.thrust;limit*=controls.max;''')
edit(2863,'controls.coast*(1.07+old*.042)','controls.coast*(1.07+old*.042)+chassis.lift')
edit(2863,'lr*lock,cl(dt*8,0,1)', 'lr*lock*chassis.rack,1-Math.exp(-dt*chassis.follow)')
edit(2863,'Math.max(1.25,d.l*.58)*grip','Math.max(1.25,chassis.base)*grip')
edit(1475,"dash.classList.toggle('passenger62',!!G.rideJob)","dash.classList.toggle('turn130',abs(ad(c.a,camYaw))>.55);dash.classList.toggle('passenger62',!!G.rideJob)")
edit(286,'</style>','''#hud.has-dash #dash{transition:opacity .18s}#hud #dash.turn130{opacity:0}
</style>''')
