# Render the same flight either side of the room boundary. Walking, not
# the fallback object interaction, drives the arms. Keep camera settings.
after(1411,part('landing527.js'))
edit(286,'</style>', '''#hud.performing #queue button[data-stair527][data-key]{display:flex;justify-content:center}
@media(max-width:710px){
 #hud.performing #queue:has([data-stair527]){max-width:calc(100vw - 24px);gap:5px}
 #hud.performing #queue:has([data-stair527]) button:first-child{flex-basis:100%;justify-content:center;min-height:33px;padding:6px 9px}
 #hud.performing #queue button[data-stair527]{flex:1 0 auto;min-height:37px}
}
</style>''')
edit(1411,'run484=2.79,rise484=1.271','run484=3.47,rise484=1.28')
edit(1411,"p.q.unshift(q);walkTarget=null;stride113=null;Object.assign(p,{x:door.x,z:door.z});", "Object.assign(q.live,{face:p.a,clock:walkPhase/9,enter527:dist(p,door)>.015});p.q.unshift(q);walkTarget=null;stride113=null;")
edit(1411,"Sound.play('move');p.lot=dest.id;G.access=", "p.lot=dest.id;roomViewLot=p.lot;G.access=")
edit(1411,"Object.assign(p,{x:door.x,z:door.z,a:0});runAnim=0;hudTimer=0;", "Object.assign(p,{x:door.x,z:door.z,a:0});walkPhase=v.clock*9;runAnim=0;hudTimer=0;held527=true;")
edit(1411," else{const l=L[p.lot];toast(l.level246?(l.level246+1)+'F · '+l.short:'1F · Main floor')}", '')
edit(1411,' q.where=p.lot;q.elapsed=Math.max(q.elapsed,1e-4);', ''' q.where=p.lot;q.elapsed=Math.max(q.elapsed,1e-4);
 if(v.enter527){
  const d=dist(p,door),step=Math.min(d,dt*(needsCrutches(p)?.79:1.58));
  v.face+=ad(v.face,angle(p,door))*cl(dt*10,0,1);
  if(d>0){p.x=mix(p.x,door.x,step/d);p.z=mix(p.z,door.z,step/d)}
  stride493(v,step,false);v.moving=.78;
  if(d<=step+.001)v.enter527=false;
  return true
 }''')
edit(1411,' const tired=needsCrutches(p)||p.bio.stamina<3||legPain120(p)>55,run=', ''' // Don't leave someone walking against the end of the hall. Continue
 // around a lone corner, or let them select a floor at a fork.
 if(!v.auto){
  if(mag<.12)v.exit527=false;
  if(v.seg==='in'){
   if(v.exit527&&mag>.12){dz=-mag;dx=0}
   else if(abs(dx)>.31&&abs(dz)<.26&&v.t<1)dz=abs(dx);
   if(v.t>=.997&&abs(dx)<.28&&dz>.31&&!!up!==!!down)dx=side*(up?-dz:dz)
  }else if(abs(dx)<.28&&abs(dz)>.26)dx=(v.seg==='up'?-side:side)*dz*(v.cross527?-1:1)
 }
 const tired=needsCrutches(p)||p.bio.stamina<3||legPain120(p)>55,run=''')
edit(1411,"if(hasAccess(l)){v.seg='up';v.t=0;return true}","if(hasAccess(l)){v.seg='up';v.cross527=false;v.vel=0;v.t=0;return true}")
edit(1411,"else if(want<-.35&&down){v.seg='down';v.t=0;return true}","else if(want<-.35&&down){v.seg='down';v.cross527=false;v.vel=0;v.t=0;return true}")
edit(1411,'q.where=p.lot;v.vel=-abs(v.vel)', 'q.where=p.lot;v.cross527=!v.cross527;v.vel=-abs(v.vel)')
edit(1411,"}else if(v.t<=0){v.seg='in';v.t=1;v.vel=0}","}else if(v.t<=0&&adv<=0){v.seg='in';v.t=1;v.vel=0;v.exit527=true}")
edit(1411,"v.moving=abs(v.vel)>.06?run?1:.83:0;", "v.moving=cl(abs(v.vel)/pace,0,1)*(run?1:.83);")
edit(1411,' const l=L[p.lot];if(!l?.floors246){auto484=null;return}', ''' if(held527){if(Math.hypot(pad484.fw,pad484.lr)<.19||dist(p,door)>.82)held527=false;else if(!auto484)return}
 const l=L[p.lot];if(!l?.floors246){auto484=null;return}''')
edit(1411,'const stepLen=flight?run484/steps493:.7;', 'const stepLen=flight?.31:.7;')
edit(1411,'upPace493=2*run484/steps493,downPace493=2.25*run484/steps493','upPace493=.71,downPace493=.77')
section(1411,'function lift493(t){','const ease493=', '''function lift493(t){return level527((cl(t,0,1)*run484-.525)/.31)/rise484}
''')
edit(1411," return {x,y,z:door.z+(on?1:v.t)*hall484,a:v.face,drop:0,bend:0,tilt:climbing493", " return {x:v.enter527?a.x:x,y,z:v.enter527?a.z:door.z+(on?1:v.t)*hall484,a:v.turn??v.face,stair527:on?v:null,drop:0,bend:0,tilt:climbing493")
edit(1411," const q=spot489(a,v);humanoid(careLook(a),q.x,q.z,v.turn??v.face,v.clock*9,.83,q.y,1,'',false);return true", " return drawClimb527(a,v)")
edit(1411,"v.t+=(out?1:-1)*pace*dt/run484;v.face=", "v.vel=out?pace:-pace;v.t+=v.vel*dt/run484;v.face=")
edit(1411,"a.lot=next.id;v.seg=v.seg==='up'?'down':'up';v.t=1", "a.lot=next.id;v.seg=v.seg==='up'?'down':'up';v.t=1;v.vel=-pace")
edit(1411,"if(v.stage==='door'){", "if(v.stage==='clear527'){if(!walkStep(a,v.path,dt)){stairs489.delete(a);a.motion=0;a.anchor=coords(a);a.nextMove=worldTime+.4}continue}\n  if(v.stage==='door'){")
edit(1411,"Object.assign(a,spacedPoint(freeIndoor(a.x+((DEF[a.id]?.i||0)%3-1)*1.6,door.z-1.6,a.lot),a.lot,a));a.flavor='At home'", "a.ph=v.clock*9;a.flavor='At home';v.stage='clear527';v.path=[cellCenter(5,6)];stairs489.set(a,v)")
edit(1889,'function drawStep(a,q,other=false){', '''function drawStep(a,q,other=false){
 if(!other&&q.live?.manual484)return drawClimb527(a,q.live);''')
edit(1889,"v.seg==='up'?'Stairs up':'Stairs down'", "(v.seg==='up')===(v.vel>=0)?'Stairs up':'Stairs down'")
edit(1889,"function skipStep(){const q=p.q[0];", "function skipStep(){const q=p.q[0];if(q?.live?.manual484)return resume527(q.live);")
edit(1889,".join('')+seatButtons244(q)+(active&&!q.live?.manual484", ".join('')+seatButtons244(q)+buttons527(q)+(active&&!q.live?.manual484")
edit(1648,'function cancel159(i){', '''function cancel159(i){
 if(!i&&p.q[0]?.live?.manual484){resume527(p.q[0].live,0);return true}''')
edit(2992,' const call=actions523();if(call)return call;', ''' const call=actions523();if(call)return call;
 if(p?.q[0]?.live?.manual484)return options527(p.q[0].live);''')
edit(2825,'screenLabel(door,.43,', 'if(!p.q[0]?.live?.manual484)screenLabel(door,.43,')
edit(2743,' const q=p.q[0];if(camMode===1)return roomEye(q);',' const q=p.q[0];if(q?.live?.manual484&&camMode!==1)return view527(q);if(camMode===1)return roomEye(q);')
edit(2743,"const y=m?.kind==='rest'?1.08:","const y=q?.live?.manual484?m.y+1.59*p.f.height:m?.kind==='rest'?1.08:")
edit(2743,' if(!old||!opt.cuts145||calm95.matches', ' if(q?.live?.manual484||!old||!opt.cuts145||calm95.matches')
section(2493,' const flight=(s,up)=>{',' box(0,-.097,z-.106', ''' const flight=(s,up)=>flight527(s,up,z,oak,trim,rail,near);
''')
# All aid primitives are drawn in the arm transform. Only use this rig on
# foot, never on a seat, in the water, or as a prop during another action.
after(2423,part('supports527.js'))
edit(2554," if(!pose&&f.mobility&&!fallen&&!seated&&!swim)crutches3(sw);roll=", " const supported=f.mobility&&!fallen&&!seated&&!swim&&!leap&&!dance&&!riding&&!sportRig68&&!f.pulse128&&(!pose||pose.kind==='walk')&&(!act||act==='limp');\n roll=")
edit(2554," const form=bodyFit48=bodyForm48(f,bob,", " const aid527=supported?support527(phase,moving,medical120,pose):null;\n const form=bodyFit48=bodyForm48(f,bob,")
edit(2554," const torsoLean=leanPose+hush*.191;", " if(aid527){roll=0;leanPose=.07+aid527.transfer*.045}\n const torsoLean=leanPose+hush*.191;")
edit(2554,"if(hush)leanPose=0;if(pose&&!seated", "if(hush||aid527)leanPose=0;if(pose&&!seated")
edit(2554,'  const region120=medical120?.parts?.[side<0?4:5];', '''  if(pose?.stair527)tread527(pose,side,knee,foot,hip,f.height,aid527);
  else if(aid527)limp527(aid527,side,knee,foot,hip);
  const region120=medical120?.parts?.[side<0?4:5];''')
edit(2554,'  const top=[side*(shoulder*.89),should-.008,0],bareArms=', '''  if(aid527)grip527(aid527,side,shoulder,wide,elbow,hand,bob);
  const top=[side*(shoulder*.89),should-.008,0],bareArms=''')
edit(2554,"else if(simple||act==='bird')oval(hand[0]", "else if(aid527)oval(...hand,.061,.061,.062,skin,7);else if(simple||act==='bird')oval(hand[0]")
edit(816,"a.ph=prev+cycle383(a.f,a.motion,d);", "a.ph=prev+(needsCrutches(a)?TAU*d/(.99*a.f.height):cycle383(a.f,a.motion,d));")
edit(816,"walkPhase+=cycle383(p.f,runAnim,distance);", "walkPhase+=needsCrutches(p)?TAU*distance/(.99*p.f.height):cycle383(p.f,runAnim,distance);")
edit(2973,"walkRate(p.f,sprint)*(needsCrutches(p)?.59:1)", "walkRate(p.f,sprint)*(needsCrutches(p)?.32:1)")
edit(1889,"(needsCrutches(a)?.59:1),v=Math.min(d,dt*speed)", "(needsCrutches(a)?.36:1),v=Math.min(d,dt*speed)")
