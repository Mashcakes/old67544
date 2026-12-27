# No automatic dolly or focal change in the player's chase view. If a
# lamppost or a wall crosses the ray, cut the foreground, not the shot.
line(2756,'''if(!c)return follow108(target,yaw,pitch,len);''')
line(2757,'''camera(target,yaw,pitch,len,1.77);
 if(!c.deck88&&chaseClear87(target,yaw,pitch,len,c)<len)CAM.clear564=len-.38;''')
edit(2743,'if(!p.lot&&!car()?.deck88&&camMode===0&&frame.len>.45&&!surf.ride86){','if(!p.lot&&!p.ride&&camMode===0&&frame.len>.45&&!surf.ride86){')
edit(2743,' camera(frame,frame.a,frame.b,frame.len,frame.focal)',' camera(frame,frame.a,frame.b,frame.len,frame.focal);if(goal.clear564)CAM.clear564=frame.len-.38')
# In camera space, only remove elevated *static* geometry between subject
# and eye. Keep the pavement, moving traffic and the whole player vehicle.
after(2262,'varying mediump vec3 fore564;')
after(2264,'fore564=vec3(z,pos.y,dot(d,R));')
edit(2272,'uniform bool lampPass;', 'uniform bool lampPass;uniform float clear564;varying mediump vec3 fore564;')
edit(2272,' if(lampPass){',' if(clear564>0.0&&fore564.x<clear564&&fore564.y>.24&&abs(fore564.z)<1.81+.22*fore564.x)discard;\n if(lampPass){')
edit(2276,"'lampPass','units139'","'lampPass','units139','clear564'")
edit(2357,'  const stat=!!m.index;', '''  const stat=!!m.index;
  if(CAM.clear564&&m.buf===dynamicBuffer)gl.uniform1f(loc.clear564,0);''')
edit(2357,' for(const m of meshes){',' if(CAM.clear564)gl.uniform1f(loc.clear564,CAM.clear564);\n for(const m of meshes){')
edit(2357,' if(packed)gl.uniform1f(loc.units139,1);',' if(packed)gl.uniform1f(loc.units139,1);if(CAM.clear564)gl.uniform1f(loc.clear564,0);')
edit(2369,'if(!front||zc/ps.length>farPlane)continue;', 'if(!front||zc/ps.length>farPlane||c.clear564&&m!==meshes.at(-1)&&depth<c.clear564&&f[0].every(v=>v[1]>.24))continue;')
# The two rooms have different local origins. At the landing both cameras
# must see precisely the same tread. Track the walker with translation only;
# do not switch to the old 3.95 m / .34 rad insert at the turn.
section(1411,'function view527(q){','function flight527(','''function view527(q){
 const t=pose484(p,q),v=q.live;
 if(camMode===0)return camera({x:t.x,y:t.y+1.25-.137*lower52,z:t.z},camYaw,cl(camPitch,.08,.81),4.5*camZoom,1.7);
 const frame=framing449(),on=v.seg!=='in',u=on?cl(v.t,0,1):0,progress=easeBody(u),hall=v.enter527?0:on?1:easeBody(v.t);
 const y=(v.seg==='down'?-1:1)*rise484*cl((u*run484-.525)/2.6,0,1);
 const z=mix(p.z*.18,t.z,.26*hall+.48*progress);
 roomLens564({x:t.x*(.2+.8*progress),y:frame.y+y,z},frame)
}
function roomLens564(target,frame){
 const pitch=camMode===2?1.42:lookOn()?cl(camPitch+.59,.38,1.18):frame.pitch;
 camera(target,camYaw,pitch,frame.range*camZoom,1.78)
}''')
edit(2743,'camera({x:p.x*.2,y:frame.y,z:p.z*.18},camYaw,camMode===2?1.42:lookOn()?cl(camPitch+.59,.38,1.18):frame.pitch,frame.range*camZoom,1.78)', 'roomLens564({x:p.x*.2,y:frame.y,z:p.z*.18},frame)')
