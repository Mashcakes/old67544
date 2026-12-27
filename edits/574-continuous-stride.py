# Keep the existing queue item, floor ownership checks and WASD/stick
# decisions. Only the interpolation through the threshold/turn changes.
edit(1411,'Object.assign(q.live,{face:p.a,clock:walkPhase/9,enter527:dist(p,door)>.015});', '''const moving=runAnim>.22||auto?.moving574;
 Object.assign(q.live,{face:p.a,clock:walkPhase/9,enter527:dist(p,door)>.002,
  vel:moving?(needsCrutches(p)?.7:1.4):0,moving:moving?.81:0});''')
edit(1411,'doorway157();closeAll();auto484={id,arrive,lot:p.lot};','const moving574=runAnim>.22;doorway157();closeAll();auto484={id,arrive,lot:p.lot,moving574};')
# Carry fractional frames through the doorway. Do not take a step back to
# reach a waypoint already behind the player's feet on the mat.
section(1411,' if(v.enter527){\n  const d=dist(p,door)', ' const side=l.wing246||1,up=stairDest484(l,1)', ''' const before493=v.clock*9,aid=needsCrutches(p)?.5:1;
 if(v.enter527){
  const goalZ=Math.max(p.z,door.z),d=Math.hypot(p.x-door.x,p.z-goalZ);
  const speed=(1.4+Math.min(1.3,2.34*d))*aid,part=Math.min(dt,d/speed),step=part*speed;
  if(d>.028){
   const face=Math.atan2(door.x-p.x,p.z-goalZ);
   v.face+=cl(ad(v.face,face),-6.4*part,6.4*part)
  }
  if(d>0){p.x=mix(p.x,door.x,step/d);p.z=mix(p.z,goalZ,step/d)}
  stride493(v,step,false);v.moving=.82;v.vel=1.4*aid;
  if(step>=d-.0001){v.enter527=false;v.t=cl((goalZ-door.z)/hall484,0,1)}
  dt-=part;
  if(v.enter527||dt<1e-7){strikePhase458(p,before493,v.clock*9,v.moving);return true}
 }
''')
# Signal the corner during the approach. At a fork the player still has
# to choose a direction, and can stop or reverse at any time.
edit(1411,"else if(v.seg==='in'){if(v.t<1)dz=1;else dx=step>0?-side:side}","else if(v.seg==='in'){if(v.t<1)dz=1;dx=step>0?-side:side}")
edit(1411,'if(v.t>=.997&&abs(dx)<.28&&dz>.31&&!!up!==!!down)', 'if(abs(dx)<.28&&dz>.31&&!!up!==!!down)')
# At the junction, -cos(pi/2) is just below zero. A sideways key or
# stick should choose the visible flight, not look like backing away.
edit(1411,'else if(abs(dx)>.31&&abs(dz)<.26&&v.t<1)dz=abs(dx);','else if(abs(dx)>.31&&abs(dz)<.26)dz=v.t<1?abs(dx):0;')
section(1411," const pace=(v.seg==='in'?1.4:v.seg==='down'?downPace493:upPace493)*(run?1.75:1)", 'function pose484(a,q){',part('stride574.js')+'\n')
# Round the turn inside the level part of the landing; never displace a
# supporting foot on a raised tread. Camera and skeleton use the same root.
edit(1411,' const climbing493=on&&v.moving?', ''' const margin=on?t*run484:(1-v.t)*hall484;
 const bow=v.arc574&&margin<.36?(.36-margin)**2/1.44:0;
 const climbing493=on&&v.moving?''')
edit(1411,'x:v.enter527?a.x:x,y,z:v.enter527?a.z:door.z+(on?1:v.t)*hall484,','x:v.enter527?a.x:x+(v.arc574||0)*bow,y,z:v.enter527?a.z:door.z+(on?1:v.t)*hall484-bow,')
edit(1411,"m.phase527=m.stair527?(v.seg==='up'?u:19-u)*PI:v.clock*9;", "m.phase527=m.stair527&&!v.manual484?(v.seg==='up'?u:19-u)*PI:v.clock*9;")
edit(1411,'m.phase527,m.move*.73,m.y,1,', 'm.phase527,m.move*(v.manual484?1-.27*easeBody(v.t*run484/.5)*Number(!!m.stair527):.73),m.y,1,')
# The leg solver comes in over the flat turn, not a single frame at x=0.
edit(2423,' const v=m.stair527,u=(v.t*run484-.525)/.31,t=', ''' const v=m.stair527,blend=v.manual484?easeBody((v.t*run484-.07)/.44):1;
 if(!blend)return;
 const oldZ=f[2],oldY=f[1],ky=k[1],kz=k[2],u=(v.t*run484-.525)/.31,t=''')
edit(2423,' if(aid&&side===aid.weaker)f[1]+=.041;\n leg527(k,f,hip)', ''' if(aid&&side===aid.weaker)f[1]+=.041;
 leg527(k,f,hip);
 if(blend<1){f[1]=mix(oldY,f[1],blend);f[2]=mix(oldZ,f[2],blend);k[1]=mix(ky,k[1],blend);k[2]=mix(kz,k[2],blend)}''')
