# Keep the lighter cabin portrait at every distance. The full walking
# model is never lowered through a car, not even during a fare handoff.
section(2617,'let crown130=null;','function chair62(',part('lowSeat145.js')+'\n')
section(2617,'function legs130(', 'function cabinShell130(', '')
edit(2300,' if(crown130&&y>crown130.base)y=crown130.base+Math.min(crown130.cap,(y-crown130.base)*crown130.fit);','')
edit(2554,'||pose?.seat130','')
edit(2554,'if(pose?.seat130)legs130(pose,side,knee,foot,hip);else if(pose)', 'if(pose)')
edit(2554,'if(pose?.seat130)hands130(pose,side,elbow,hand,bob,wide);','')
edit(2554,'if(pose?.belt130)strap130(pose,wide,bob);','')
section(2601,'if(pose?.seat130&&pose.headroom<.46){','if(pose?.helmet)','')
edit(2601,'crown130=null;','')
edit(2617,' if(close&&!c.showroom){sit130(c,f,s);return}', '')
edit(2617,'tapered(0,-.59,.033,.409*width,.343,.301,.495*width,.284,ink);box(0,-.279,0,.126,.207,.126,sn);', '''if(close)trousers145(c,f,s,cz,eye,scale);
 tapered(0,-.687,.016,.392*width,.452,.315,.477*width,.281,ink);
 tapered(0,-.258,.013,.481*width,.067,.289,.254*width,.22,ink);
 box(0,-.223,0,.135,.157,.14,sn);
 if(close){
  box(0,-.258,-.115,.176,.035,.023,tint(ink,.74));
  if([6,16,20,21,33,34,38].includes(f.look))tapered(0,-.522,-.149,.071,.279,.023,.038,.026,f.pal.accent);
  if(f.look===16)box(-.143*width,-.356,-.141,.062,.074,.025,'#e4b663')
 }''')
edit(2617,'[s*.193*width,-.214,-.112],[-s*.192,-.605,-.159]', '[s*.19*width,-.215,-.111],[-s*.19,-.661,-.171]')
edit(2617,'if(beltOn(c)||!driver)link(', 'if((beltOn(c)||!driver)&&(!c.door||s!==c.doorSide))link(')
edit(2617,'hair3(f,0,0,!close);','seatHair145(f,close);')
edit(2617,'const rear=cd>2.28&&![4,29,40].includes(c.type);','const rear=cd>2.28&&![4,11,12,17,18,29,40,43].includes(c.type);')
edit(2617,'const r=cz+cd*.311;box(0,.65,r,w*.737,.274,.243,trim);','const r=cz+cd*.31;box(0,.39,r-.29,w*.712,.126,.564,trim);box(0,.444,r,w*.737,.481,.168,trim);')
edit(2617,'const dark=\'#191e2d\',z=cz-Math.min(1.1,cd*.413);',"const dark='#191e2d',z=hinge71(c,cz,cd).start-.025;")
edit(2617,'box(0,.373,cz-.282,.176,.306,1.27,dark);','box(0,.314,cz-.282,.176,.365,1.27,dark);')
edit(2617,'const trim=upholstery[c.cargo?.trim||0]||\'#3c4555\',close=c.id===p.ride||dist(c,p)<15||c.showroom,', "const trim=upholstery[c.cargo?.trim||0]||'#3c4555',close=c.id===p.ride||dist(c,p)<10||c.showroom,")
edit(2617,'box(0,base-.49,z,w*2.02,.057,3.38,dark);', 'box(0,base-.585,z,w*2.02,.053,3.38,dark);')
edit(2617,'top=y+.361,base=y-.36', 'top=y+.362,base=y-.365')
edit(2617,'const front=z-1.04', 'const front=z-1.138')
edit(2617,'box(0,base-.491,front+.145,w*2.041,.465,.457,dark);', 'box(0,base-.536,front+.145,w*2.041,.51,.457,dark);')
edit(2617,'if(G.rideJob){const f=driverOf(c),a=sitting62', '''if(!G.rideJob&&abs(ad(c.a,camYaw))>.55)steering62(c,s.x,y-.301,z-.478,dark,true);
 if(G.rideJob){const f=driverOf(c),a=sitting62''')
# Continuous hollow shell instead of swapping the whole chassis at close.
section(2105,'function cutaway71(', 'function panel71(', '')
setlines(2621,2624,'''const {cabZ,cd}=glass62(c),ch=h-.87;
const inside145=!simple&&(c.showroom||c.id===p.ride||exchange?.c===c||openSide71||dist(c,p)<23);
if(inside145){
 tub145(c,w,l,h,color,openSide71,cabZ,cd,van,pickup);
 openCabin(c,w,l,h,cd,cabZ,ch,color)
}else{
 tapered(0,.24,0,w*.93,.3,l*.98,w,l,color);
 tapered(0,.54,0,w,.31,l,w*.95,l*.96,color);
 tapered(0,.84,cabZ,w*.94,ch,cd,w*(low?.73:.83),cd*(van?.92:.72),'#324956',0,0,.08);
}''')
edit(2626,'if(van)box(', 'if(van&&!inside145)box(')
edit(2629,'s*w*.444,.86,cabZ+.12,.09,ch,.12','s*w*.444,.86,cabZ+.227,.09,ch,.105')
# Normal entry goes straight to the original access and safety checks.
# A fare still walks to the curb-side passenger door and waits for its latch.
section(2105,'function rideBody71(', 'function turnLights62(', '''function rideBody71(f,e){
 if(entered71(e)||e===exchange&&camMode===1)return;
 const c=e.c,a=e.target,t=e.time/e.duration,u=e.kind==='drop'?1-t:t;
 const at=localPoint(c,e.side*CAR[c.type].w*.464,-glass62(c).cabZ+.21);
 humanoid(f,a.x,a.z,angle(a,at),u*4,0,0,1,u>.08?'reach':'')
}
''')
edit(2105,'1-e.time/e.duration)>.919;', '1-e.time/e.duration)>.49;')
edit(2105,'[.187,.39,.67,-.043]', '[.369,.5,.664,.231]')
edit(2842,"kind==='board'||kind==='drop'?2.47:1.12", "kind==='board'?1.02:kind==='drop'?.94:1.12")
edit(1169,'target,side:1,time:0,duration:2.47','target,side:1,time:0,duration:.97')
edit(3004,'()=>transfer130(c,true)','leaveCar')
edit(3004,'()=>transfer130(v,false)','()=>enterCar(v)')
edit(3040,'transfer130(car(),true)','leaveCar()')
edit(3040,'transfer130(c,false)','enterCar(c)')
edit(2842,'if(e.walk){humanoid(p.f,', 'if(e.walk){if(camMode===1)return;humanoid(p.f,')
edit(2842,"e.personal130?'Walk closer to the driver door.':",'')
section(2842,' }else if(e.personal130){'," }else if(kind==='board')boardTrip(c)",'')
edit(2842,'dt,3.18,.15','dt,3.78,.15')
edit(2773,'!isOpenRide(c)&&!exchange)insideCar62', '!isOpenRide(c))insideCar62')
# Independent, opt-in cinematography. Vehicle following must not be used
# to switch camera, zoom or steer the view for ordinary interactions.
edit(1539,"+toggle('Camera shake'", "+toggle('Cinematic activity camera',opt.cuts145===true,v=>set('cuts145',v))+toggle('Camera shake'")
for n in [1580,1654,1889,2179,2743,2745]:edit(n,'opt.autocam', 'opt.cuts145')
edit(2744,'||bayCamera()||scenicCamera()||roadCamera()', '||opt.cuts145&&bayCamera()||scenicCamera()||opt.cuts145&&roadCamera()')
edit(2754,'if(!c&&camMode===0&&p.q[0]?.elapsed', 'if(opt.cuts145&&!c&&camMode===0&&p.q[0]?.elapsed')
edit(2842,'runAnim=0;jump=jumpV=0;camMode=0;hudTimer=0;', 'runAnim=0;jump=jumpV=0;hudTimer=0;')
edit(2842,'a:c.a});camYaw=c.a;camHold=0;camPitch=.25;camZoom=1;jump=', 'a:c.a});if(camMode===1)camYaw=c.a;camHold=Math.max(camHold,.38);jump=')
edit(2842,'p.ride=0;p.a=c.a;camYaw=p.a;endParkAssist()', 'p.ride=0;p.a=c.a;endParkAssist()')
edit(2895,'!freeLook&&camHold<=0&&opt.autocam&&camMode!==2', '!freeLook&&camHold<=0&&opt.autocam&&camMode!==2&&abs(c.s)>.45')
edit(2896,'!freeLook&&camMode===1&&camHold<=0', '!freeLook&&camMode===1&&camHold<=0&&opt.autocam&&abs(c.s)>.45')
edit(2425,'p.armed=false;walkTarget=null;camMode=0;', 'p.armed=false;walkTarget=null;')
edit(2425,'p.a=c.a;camYaw=c.a;camPitch=.28;camZoom=1.08;camHold=0;walkTarget=null;', 'p.a=c.a;if(camMode===1)camYaw=c.a;camHold=Math.max(camHold,.41);walkTarget=null;')
edit(2425,'p.a=c.a;camZoom=1;toast(\'Left the cab', "p.a=c.a;toast('Left the cab")
edit(2425,'if(early){Object.assign(p,q);camYaw=c.a;', 'if(early){Object.assign(p,q);')
edit(2425,'p.a=angle(q,l);camYaw=p.a;camPitch=.24;camZoom=1;', 'p.a=angle(q,l);')
edit(2188,'setTurn(c,1);facePickup61(c);', 'setTurn(c,1);if(opt.cuts145)facePickup61(c);')
edit(2425,' facePickup61(j.pickup);hudTimer=0;', ' if(opt.cuts145)facePickup61(j.pickup);hudTimer=0;')
edit(2425,"Sound.play('horn');facePickup61(c);", "Sound.play('horn');if(opt.cuts145)facePickup61(c);")
edit(2419,'if(camHold<=0)camYaw+=ad(camYaw,c.a)*cl(dt*3.59', 'if(opt.autocam&&camMode!==2&&abs(c.s)>.45&&camHold<=0)camYaw+=ad(camYaw,c.a)*cl(dt*3.59')
