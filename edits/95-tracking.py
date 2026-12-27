# A single camera operator for gameplay shots only. Leave movies, games,
# character previews and the separate title city on their own timelines.
edit(2743,'function syncPerspective(){',part('operator95.js')+'\nfunction syncPerspective(){')
edit(2766,'if(watching)townCamera();else chooseCamera();','if(watching)townCamera();else trackShot95();')
edit(1498,'worldTime=0;', 'shot95=null;worldTime=0;')
edit(2745,'if(exchange&&camMode!==2)', 'if(exchange&&camMode===0&&opt.autocam&&!calm95.matches&&camHold<.35)')
edit(1889,'const mixIn=easeBody(Math.min(q.elapsed,q.total-q.elapsed)/.695);', 'const mixIn=easeBody(Math.min(q.elapsed,q.total-q.elapsed)/Math.min(1.06,q.total*.39));')
edit(1889,'const turn=manual?0:front?-ad(camYaw,m.f.r*PI/2-.33):profile?.94:rest?.54:.24;', '''const turn=manual?0:front?cl(-ad(camYaw,m.f.r*PI/2-.33),-1.14,1.14):profile?.76:rest?.54:.24;''')
section(1889,' // A seat facing away gets a reverse shot,', ' camera(aim,camYaw-mixIn*turn,','')
edit(1889,'q.viewAngle=[base-1.83,base+1.83,base-1.26,base+1.26]', 'q.viewAngle=[base-1.83,base+1.83,base-1.26,base+1.26,camYaw-.58,camYaw+.58]')
edit(1889,'let cost=abs(ad(camYaw,yaw))*.03;', 'let cost=abs(ad(camYaw,yaw))*.328;')
edit(1889,'camera({x:m.x+.084*sin(base),z:m.z-.084*cos(base),y:(face?1.19:.95)*h},q.viewAngle,.31,dist*camZoom,1.78);return true', '''const frame=12.8*cl(1.4/Math.max(.6,W/H),1,1.72),angle95=camYaw+ad(camYaw,q.viewAngle)*zoom;
 camera({x:mix(p.x*.2,m.x+.084*sin(base),zoom),z:mix(p.z*.18,m.z-.084*cos(base),zoom),y:mix(.45,(face?1.19:.95)*h,zoom)},angle95,mix(.79,.31,zoom),mix(frame,dist,zoom)*camZoom,1.78);return true''')
edit(2743,'const focus=m&&!q.manualCam', 'const focus=m&&!calm95.matches&&!q.manualCam')
edit(1654,'const yaw=angle(p,a)+d.side*1.14,tilt=', 'const yaw=angle(p,a)-d.side*1.14,tilt=')
