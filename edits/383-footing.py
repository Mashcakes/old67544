# Cadence follows actual travel, not a clock. Carry the same phase through
# turns, curb yields, crossings, indoor approaches and pedestrian avoidance.
after(816,part('footing383.js'))
edit(2554,'  let x0=side*.118*wide;', '''  if(moving>.01&&!swim&&!riding&&!leap&&!dance&&!fallen&&!seated&&!pose&&!preview&&!f.pulse128&&!sportRig68&&act!=='rider'&&act!=='round53'){
   const t=mod(phase-side*PI*.5,TAU)/TAU,stance=contact383(moving),v=cl((t-stance)/(1-stance),0,1);
   footZ=sole383(f,moving,t);lift=sin(PI*v)**2*moving;
   footY=.118+lift*(.143+.16*sprinting);kneeY=.46+bob+lift*.128;
   q=-footZ/.448
  }
  let x0=side*.118*wide;''')
edit(2924,'  a.x=q.x;a.z=q.z;\n  let target=q.bearing173', '''  const step383=dist(a,q);if(pivot383(a,q.bearing173,dt))continue;
  a.x=q.x;a.z=q.z;
  let target=q.bearing173''')
edit(2924,'a.ph+=dt*cl(sp*4,4.6,11);a.motion=cl(sp*.39,.4,1)','stride383(a,step383,dt)')
edit(2924,' a.a+=ad(a.a,ang)*Math.min(1,dt*13);moveActor(a,sin(ang)*step,-cos(ang)*step,.303);',''' if(d>.1&&a!==p&&pivot383(a,ang,dt))return true;
 if(a.lot&&a!==p&&a.lot===p.lot&&avoid383(a,target,step,dt))return true;
 a.a+=ad(a.a,ang)*Math.min(1,dt*13);moveActor(a,sin(ang)*step,-cos(ang)*step,.303);''')
edit(2924,' const pace=stride/Math.max(dt,.0001);a.motion=cl(pace*.29,.28,1);\n a.ph=(a.ph||0)+stride*strideTempo(a.f)*Math.min(3.7,10/Math.max(1,pace));return true',' stride383(a,stride,dt);return true')
edit(1889,'if(d>.001)a.a=angle(a,t);','if(d>.001){const bearing=angle(a,t);if(a!==p&&d>.1&&pivot383(a,bearing,dt))return true;a.a=bearing}')
edit(1889,'if(a===p){footfall52(v);runAnim=quiet52?.48:.79;walkPhase+=dt*(quiet52?5.65:9)*strideTempo(a.f)}else{a.ph=(a.ph||0)+dt*8*strideTempo(a.f);a.motion=.68}return true', 'if(a===p){footfall52(v);runAnim=quiet52?.48:.85;walkPhase+=cycle383(a.f,runAnim,v)}else stride383(a,v,dt);return true')
edit(2423,'a.ph+=moved*4.1;a.motion=.5;', 'stride383(a,moved,dt);')
edit(2423,'a.ph+=moved*4.1;a.motion=moved>.0001?.55:0;', 'stride383(a,moved,dt);')
edit(2423,'a.ph+=dt*speed*4.45;a.motion=.74;', 'stride383(a,Math.min(remaining,dt*speed),dt);')
edit(2842,'a.ph=(a.ph||0)+dt*5.4;a.motion=.44;', 'stride383(a,dist(last,a),dt);')
edit(1169,'moveActor(a,sin(a.a)*delta,-cos(a.a)*delta,.303);a.motion=.55;a.ph=(a.ph||0)+dt*6;', 'const origin=coords(a);moveActor(a,sin(a.a)*delta,-cos(a.a)*delta,.303);stride383(a,dist(origin,a),dt);')
edit(1169,'a.a=angle(a,t);a.ph+=dist(a,q)*4.25;Object.assign(a,q);a.motion=.54;', 'a.a=angle(a,q);stride383(a,dist(a,q),dt);Object.assign(a,q);')
edit(789,'else a.ph+=dt*5.3;', 'else stride383(a,Math.hypot(a.x-x,a.z-z),dt);')
edit(2649,'let aa=!peerTalking65(a)&&!journeys65.has(a)&&nearby(a,4)', 'let aa=!a.motion&&!dancers382.has(a)&&!peerTalking65(a)&&!journeys65.has(a)&&nearby(a,4)')
edit(2978,'walkPhase+=dt*strideTempo(p.f)*(sprint?12.4:quiet52?5.65:8)*moved;runAnim=mix(runAnim,(sprint?1:quiet52?.48:.69)*moved,cl(dt*12,0,1));', 'runAnim=mix(runAnim,(sprint?1:quiet52?.48:.83)*moved,cl(dt*14,0,1));walkPhase+=swimming()?dt*7*moved:cycle383(p.f,runAnim,Math.hypot(p.x-x,p.z-z));')
edit(1411,'stepTimer=(quiet52?.94:runAnim>.85?1.64:1.23)*(p.lot?.81:1)/strideTempo(p.f);','stepTimer=PI/cycle383(p.f,Math.max(.49,runAnim),1);')
# Offset rhythm and shoulder movement without touching instrument and seated rigs.
edit(2554,'phase=(preview?realTime:worldTime)*(5.7+(f.personality?.[3]||4)*.21);a+=sin(phase)*(.19+moving*.25)', '''const beat=preview?realTime:worldTime;phase=beat*5.843+(f.personality?.[3]||4)*.307+f.height*3.4;
  const step=sin(phase*.5)*.117,shift=step*(.83+.17*sin(beat));
  if(!preview){x+=cos(a)*shift;z+=sin(a)*shift}
  a+=sin(phase)*(.14+moving*.22)''')