# Frame the visible heads, including the reaction, before dressing the set.
# Never use the current voice amplitude to decide whether a head exists.
before(1580,part('framing276.js'))
edit(1580,'const lens=(X,Y,Z,yaw,pitch,len,focal)=>{', 'const lens=(X,Y,Z,yaw,pitch,len,focal,single=false)=>{')
edit(1580,'camera({...aim,y:Y+base},spin+yaw,pitch,len,focal);', '''camera({...aim,y:Y+base},spin+yaw,pitch,len,focal);
  frameCast276(m,marks,place,single?lead:-1);''')
edit(1580,'dx=space+.58,dz=.97+other.z-d.z+.049*sw','dx=space+1.02,dz=1.42+other.z-d.z+.049*sw')
edit(1580,'d.x-side*.124,d.height*.717', 'd.x-side*.225,(d.height+other.height)*.395')
edit(1580,'lens(d.x-side*cl(w*.14,.05,.19),head-len*(tight?.282:.264),d.z,yaw,tight?.058:.071,len,fac)', 'lens(d.x-side*cl(w*.14,.05,.19),head-len*(tight?.282:.264),d.z,yaw,tight?.058:.071,len,fac,true)')
edit(1580,'if(m.clock192&&!m.angle)return director193(m,c,marks);', '''if(m.clock192&&!m.angle){director193(m,c,marks);return frameCast276(m,marks,{},m.zoom?c.i:-1)}''')
edit(1580,'yaw,mix(.052,.013,m.zoom),len,focal)', 'yaw,mix(.052,.013,m.zoom),len,focal);frameCast276(m,marks,{},m.zoom>.5?c.i:-1)')
# The guide photographer and the push-in just before the twist set their
# own lens after blocking. Recheck those compositions at the final zoom.
edit(1580,'a.b,a.len*(1-v),a.focal)', 'a.b,a.len*(1-v),a.focal);frameCast276(m,marks)')
edit(1580,'len,focal,hero?.257:0)', 'len,focal,hero?.257:0);frameCast276(m,marks,place)')
edit(1580,'len,focal,hero?.276:(side?1:-1)*.16)', 'len,focal,hero?.276:(side?1:-1)*.16);frameCast276(m,marks,place,side)')
edit(1580,' encoreSet101(n,time,m);', ''' if(!m.art209&&!m.direct224&&!m.angle&&m.zoom<.001)frameCast276(m,marks);
 encoreSet101(n,time,m);''')
edit(1580,'f.onScreen56={emotion:c.emotion,force:.17+a.voice', "f.onScreen56={sight223:n===1?eyeline223(m,c,marks,k):null,emotion:c.i===k?c.emotion:'listen',force:.17+a.voice")
edit(1580,'2.74*H/W),1.98);','2.74*H/W),1.98);frameCast276(m,marks);')
edit(2554,'if(bodyEye108){tr();return}let Y=', 'if(bodyEye108&&!f.onScreen56){tr();return}let Y=')
edit(2554,'if(!bodyEye108){\n  cylinder(0,should+', 'if(!bodyEye108||f.onScreen56){\n  cylinder(0,should+')
