# Use the actual eye axis for a look, the phone camera for a photograph,
# and the existing observer for a reflected third-person view.
edit(674,'mouseSens:1,timeScale:2','mouseSens:1,fov213:66,timeScale:2')
edit(676,'opt.mouseSens=num(opt.mouseSens,1,.3,3);','opt.mouseSens=num(opt.mouseSens,1,.3,3);opt.fov213=num(opt.fov213,66,48,85);')
edit(1536,"camera:[['Mouse look',", "camera:[['Mouse look',['fov213','First-person field of view','Vertical angle on foot and in the mirror’s Eyes view.',48,85,1,'°'],")
edit(1536,"['mouseSens',.3,3],['quality',", "['mouseSens',.3,3],['fov213',48,85],['quality',")
edit(1536,"Number(v.toFixed(2))+'×'", "Number(v.toFixed(2))+(unit==='°'?'°':'×')")
edit(2743,'(1.5+focusBlend*.36)*cl(1/camZoom,.8,1.43)', 'glassFocal213()*(1+focusBlend*.24)*cl(1/camZoom,.8,1.43)')
edit(2755,'eyes108(target,yaw,camPitch-.21,1.61+focusBlend*.39)', 'eyes108(target,yaw,camPitch-.21,glassFocal213()*(1+focusBlend*.24))')
edit(2744,'const fore=(.112+.249*down', 'const fore=(.178+.183*down')
edit(2744,'const y=target.y+(p.lot?', 'const y=target.y+.024*h+(p.lot?')
# Standing first-person turn and strafe used to leave the model facing the
# previous direction of travel even when its eyes were looking back at it.
edit(2975,'ad(p.a,target)*cl(dt*15,0,1)', 'ad(p.a,camMode===1&&!swimming()?camYaw:target)*cl(dt*15,0,1)')
edit(2981,'}else{orbit169=null;pace113', '}else{if(camMode===1&&!p.armed&&!swimming()&&!dialogue)p.a+=ad(p.a,camYaw)*cl(dt*13,0,1);orbit169=null;pace113')
edit(2300,"mode:f.k==='mirror'?1:0,tilt:0,turn:0,shift:0", 'mode:2,tilt:0,turn:0,shift:0,pan:0,depth:0')
section(2300,'function mirrorAngle122(o,h,lift){','// Intersect each reflected ray',part('pov213.js'))
edit(2300,'const nx=-m.s,nz=m.c,h=m.x*nx+m.z*nz;\n   const flip=([x,y,z],bias=0)=>{const d=2*(x*nx+z*nz-bias);return [x-nx*d,y,z-nz*d]};', 'const nx=-m.s,nz=m.c,h=m.x*nx+m.z*nz;')
edit(2300,'gl.uniform3fv(l.eye,flip(CAM.eye,h))','gl.uniform3fv(l.eye,reflectRay213(m,CAM.eye,true))')
edit(2300,'gl.uniform3fv(l[k],flip(CAM[k]))','gl.uniform3fv(l[k],reflectRay213(m,CAM[k]))')
edit(2300,"else if(!m||visible197(m,p,.95))humanoid(careLook(p),p.x,p.z,p.a,walkPhase,runAnim,jump,1,p.down?'down':p.seated?'seat':jump>0?'jump':routinePose()||(lower52>.006?'quiet52':p.bio.injury>5?'limp':''))", '''else if(!m||visible197(m,p,.95)){
   const o=current()?.id==='glass207'?current().arg:null,first=old===1&&!finder121();
   const yaw=first&&!o?p.a+ad(p.a,CAM.a)-cl(ad(p.a,CAM.a),-.75,.75):p.a;
   if((o||first)&&!p.down&&!p.seated&&!jump&&lower52<.05)look213=o?.head213||head213(CAM.a,CAM.b*.57);
   try{humanoid(careLook(p),p.x,p.z,yaw,walkPhase,o?0:runAnim,jump,1,p.down?'down':p.seated?'seat':jump>0?'jump':routinePose()||(lower52>.006?'quiet52':p.bio.injury>5?'limp':''))}finally{look213=null}
  }''')
edit(2554,'if(bodyEye108){tr();return}let Y=1.59+bob;', '''if(bodyEye108){tr();return}let Y=1.59+bob;
 if(look213&&silverDraw207)neck213(look213,Y,f.height);''')
edit(2597,'expressFace(f,Y,face);', 'if(look213)face.gaze=cl(ad(look213.yaw,CAM.a)*.022,-.014,.014);expressFace(f,Y,face);')
# The far side of a room divider is not a conversation partner. Apply only
# to spontaneous greetings, social hints and chat between bystanders.
before(1654,part('attention213.js'))
edit(1654,'if(!p.lot&&!clearLine(p,a,.2))return 0;', 'if(!notice213(a,p))return 0;')
edit(1654,'peerOpen51(a,x)&& (a.lot||clearLine(a,x,.18))','peerOpen51(a,x)&&notice213(a,x)')
edit(1654,'if(h.lot!==p.lot||a.lot&&a.lot!==p.lot||unavailable(a)', 'if(h.lot!==p.lot||a.lot&&a.lot!==p.lot||p.lot&&!roomLine213(a,p)||unavailable(a)')
edit(2838,'!a.ride&&!callerBusy(a)).sort((a,b)=>dist(a,p)-dist(b,p))','!a.ride&&!callerBusy(a)&&(!p.lot||roomLine213(p,a))).sort((a,b)=>chatRank213(a)-chatRank213(b))')
edit(2999,'!callerBusy(guests[x.i])&&!isSceneActor(guests[x.i])','!callerBusy(guests[x.i])&&!isSceneActor(guests[x.i])&&roomLine213(p,guests[x.i])')
edit(2821,'if(dist(p,a)<6.6&&!callerBusy(a)', 'if(dist(p,a)<6.6&&roomLine213(p,a)&&!callerBusy(a)')
edit(2822,'a.lot===p.lot)screenLabel', 'a.lot===p.lot&&roomLine213(p,a))screenLabel')
edit(1551,'Drag sideways to shift your stance, up or down to change your gaze, or use the arrow keys.', 'Eyes uses your first-person field of view. Drag to look around. Step sideways with the arrows, use W/S to move closer or farther and Q/E to turn. The reset arrow centers the view.')
edit(286,'</style>',part('pov213.css')+'\n</style>')
