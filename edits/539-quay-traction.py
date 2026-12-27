# The regular park beds were solid objects across *both* bends. Keep the
# flowers and their collision bounds on the infield beside the scoreboard.
edit(2453,'tr(x+s*26,z+5);planted(0,0,8.02,', 'if(i===-4&&j===-7)tr(x+s*17,z-12);else tr(x+s*26,z+5);planted(0,0,8.02,')
edit(790,"'cars time trial racing track driving'", "'cars time trial racing track driving drift drifting corner practice'")
edit(2179,"<p>${esc(why||'Manual driving only. Stay inside the cones and slow down for the bends.')}</p>", """<p>${esc(why||'Manual driving only. Stay inside the cones and slow down for the bends.')}</p>${!why&&!isOpenRide(car())?`<p><b>Corner practice</b> · ${touchMode()?'Pull back on the stick to slow down. Tap Brake':'Slow down with '+keyHint('s')+'. Tap '+keyHint(' ')+' for the handbrake'} as you turn in. Release it, steer into the slide and ease off to straighten out.</p>`:''}""")
# Show the road through the windshield, but follow the velocity as well as
# the nose in third person. Mouse orbit, overhead and reduced motion opt out.
edit(2895,'camYaw+=ad(camYaw,c.a)*cl(dt*(camMode===1?14:4.2),0,1);', '''{
 const slide=chase539(c),line=c.a-slide*.64*(c.slip||0);
 camYaw+=ad(camYaw,line)*cl(dt*(camMode===1?14:4.2+slide*1.8),0,1)
}''')
edit(2757,'camera(target,yaw,pitch,len,1.77)', '''const widen539=camMode===0&&opt.autocam&&!freeLook&&camHold<=0&&!calm95.matches&&!isOpenRide(c)&&opt.shake?
  .14*easeBody((c.s-9)/27)+.058*chase539(c):0;
 camera(target,yaw,pitch,len,1.77-widen539)''')
edit(2759,'function lampBloom58(){',part('rubber539.js')+'\nfunction lampBloom58(){')
edit(1496,'reset519();','reset519();rubber539.length=vapor539.length=0;')
edit(2863,' settle535(c,dt);saltStep(c,dt);', ' settle535(c,dt);print539(c,dt);saltStep(c,dt);')
before(2796,'if(!p.lot&&rubber539.length)drawRubber539();')
# Reuse the existing depth-tested, alpha-blended sprite pass. Negative
# opacity encodes a daylight-sensitive puff, not an emissive point light.
edit(2265,'col.xy*min(.86,z*.091)', 'col.xy*(col.z<0.?-glow-1.5:min(.86,z*.091))')
edit(2265,' vcolor=col;return;', ' if(col.z<0.)pixel304=1.-.65*dark;vcolor=col;return;')
edit(2272,'gl_FragColor=vec4(1.,.805,.465,v*v*vcolor.z);', 'gl_FragColor=vcolor.z<0.?vec4(vec3(.85,.88,.91)*pixel304,-vcolor.z*v*v*(3.-2.*v)):vec4(1.,.805,.465,v*v*vcolor.z);')
edit(2797,'glReady&&!p.lot&&night>.24)lampBloom58()', 'glReady&&!p.lot&&(night>.24||vapor539.length))lampBloom58()')
edit(2759,' for(const a of cityLamps){',' if(vapor539.length)mist539(data);\n if(power>0)for(const a of cityLamps){')
