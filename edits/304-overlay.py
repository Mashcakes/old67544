# Privacy lives in the final screen pixels of existing opaque garments. No
# independent volume, no camera-facing prop, no readback of the framebuffer.
edit(1889,part('privacy285.js'),part('veil304.js'))
edit(2554,' if(pose?.cover285)mosaic285(f,pose,hip,should,wide);','')
edit(2554,' const torsoLean=leanPose+hush*.191;', ''' const mask304=pose?.cover285?level304(pose):0;
 const torsoLean=leanPose+hush*.191;''')
edit(2554,'let start=[x0,hip+(seated&&skirt?.012:.072),0];','veil304=mask304;let start=[x0,hip+(seated&&skirt?.012:.072),0];')
edit(2554,'if(region120?.loss){if(!device120(knee,foot,region120,wide,true))continue}', 'veil304=0;if(region120?.loss){if(!device120(knee,foot,region120,wide,true))continue}')
edit(2554,' leanPose=torsoLean;\n if(skirt&&seated)', ' leanPose=torsoLean;veil304=mask304;\n if(skirt&&seated)')
edit(2554,' form.top148=true;const front=', ' if(pose?.cover285!==2)veil304=0;\n form.top148=true;const front=')
edit(2554,' if(skirt&&!seated){\n  const col=', ' if(skirt&&!seated){\n  veil304=mask304;const col=')
edit(2554,' if(has(0,2,3,4,5,6,7,8,9,10,11,13,14,16,17,18,19,20,21,22,23,25,28,29)){', ' if(pose?.cover285!==2)veil304=0;\n if(has(0,2,3,4,5,6,7,8,9,10,11,13,14,16,17,18,19,20,21,22,23,25,28,29)){')
edit(2554,' if(!bodyEye108||f.onScreen56){\n  cylinder(0,should+', ' veil304=0;\n if(!bodyEye108||f.onScreen56){\n  cylinder(0,should+')
edit(2554, 'if(lk>=30&&lk<=32){for(let s of [-1,1])', 'if(!f.spa123&&lk>=30&&lk<=32){for(let s of [-1,1])')
edit(2554,'if(f.spa123||lk===robe245)wrap123', 'if(pose?.cover285===2)veil304=mask304;if(f.dry304||lk===robe245)wrap123')
edit(2554,'expectingShape(f,waist,wide,topColor);','expectingShape(f,waist,wide,topColor);veil304=0;')
# Mark only the actor triangles; depth, mirrors, glass and the washroom keep
# using the regular scene's renderer. Negative -2 is reserved for lamps.
after(2301,'if(veil304)e=veil304;')
after(2262,'varying mediump float pixel304;')
before(2264,'pixel304=glow< -3.?-glow-3.:0.;if(pixel304>0.)glow=0.;')
edit(2272,'uniform bool lampPass;', 'uniform bool lampPass;varying mediump float pixel304;')
edit(2272,' else gl_FragColor=vec4(vcolor,1.0);',part('veil304.glsl'))
edit(2376,'ps,cssRGB(color)])', 'ps,cssRGB(color),f[4]<-3?-f[4]-3:0])')
edit(2379,'for(let [z,a,c] of all)', 'for(let [z,a,c,veil] of all)')
edit(2379,'g.strokeStyle=c;g.stroke()', 'g.strokeStyle=c;g.stroke();if(veil)soft304(g,veil)')
# Change before stepping in. Exit, towel and re-dress outside the tub.
edit(1889,"edge=q.seat244&&q.live?.lounge198!=='nap'?1:","edge=bath123(q.kind)?Math.min(u-.103,.922-u)*7.7:q.seat244&&q.live?.lounge198!=='nap'?1:")
edit(1889,"if(!bath||u<.116||u>.915)return;", """if(!bath)return;
 if(u<.094||u>.923){
  for(const k of ['hair','frames','shades','wrist','jewel','shoes'])f[k]=a.f[k];
  return
 }""")
edit(1889,"f.look=31;f.spa123=true;f.wrist=", "f.look=31;f.shoes=5;f.spa123=true;f.wear110=targetSize110(f);f.dry304=u>.796;f.wrist=")
edit(1889,"const dry=m.kind==='dry',cloth=dry?'#f3dbb2':'#d5eae3'", "const dry=f.dry304,cloth=dry?'#f2d6ae':'#81adaa'")
edit(1889,"u>.214&&u<.72){f.look=15;f.shoes=5;", "u>.214&&u<.72){f.look=31;f.spa123=true;f.jewel=f.wrist=0;f.shoes=5;")
edit(1889,"if(!other&&q.changing&&q.kind==='styleUp'&&q.changing.copy96!==worn96(a))", "if(!other&&q.kind==='styleUp'&&m.cover285)")
edit(1889,"m.f&&m.u>.135&&m.u<.906)folded245(a.f,m,true)", "m.f&&m.u>.094&&m.u<.923)folded245(a.f,m,true)")
edit(1889,'z=bath?.514:.602,y=bath?.738:.036;',"z=bath?(m.f.k==='shower2'?.754:.658):.602,y=bath?.689:.036;")
edit(1889,"if(bath){box(x,y-.021,z,.402,.024,.272,'#977357');box(x-.143,y-.18,z,.05,.17,.049,'#524948')}", """if(bath){
  box(x,y-.039,z,.394,.039,.263,'#956446');
  for(const side of [-1,1]){
   box(x+.139*side,.041,z,.035,y-.078,.121,'#554441');
   box(x+.094*side,.053,z+.048,.115,.093,.238,f.pal.shoes||'#3d4146')
  }
 }""")
edit(1889,"if(!f||m.ease<.32)return;", "if(!f||m.ease<.32&&!bath123(m.action))return;")
edit(1889,'const drawn=easeBody((m.ease-.36)/.58);', 'const drawn=easeBody(portion(m.u,.163,.214))*easeBody(portion(1-m.u,.143,.193));')
edit(1889,"if(m.u>.16&&m.u<.79)for(let i=0;i<14;i++)", "if(m.u>.18&&m.u<.785)for(let i=0;i<14;i++)")
edit(1889,"for(let i=0;i<37;i++)oval((i%8-3.5)*.228,.646+.026*sin(t*5+i),-.389+Math.floor(i/8)*.181,.168,.125,.165,'#e8faf7',6,.12)","foam304(m)")
edit(1551,'A privacy mosaic follows the person during bathing, changing and bathroom visits.', 'A screen-space privacy filter follows the outfit during bathing, clothes changes and bathroom visits. Only a temporary, opaque base layer is used while washing.')
