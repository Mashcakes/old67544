# Keep the existing fully clothed model, timing and joint coverage. Mark
# visibility only. Resolve the *photograph*, including reflections and any
# foreground hands, BEFORE UI, viewfinder or screenshot composition.
edit(1889,'let veil304=0,pattern304;', 'let veil304=0;')
section(1889,'function level304(m){','function foam304(m){',part('camera328.js'))
edit(1889,"cloth=dry?'#f2d6ae':'#81adaa'", "cloth=dry?'#f2d6ae':'#adaeaf'")
edit(2554,'if(f.cuff245&&!region120?.loss)gather245', 'veil304=0;if(f.cuff245&&!region120?.loss)gather245')
edit(2272,part('veil304.glsl'),'''else gl_FragColor=vec4(vcolor,pixel304>0.? .858-.065*pixel304:1.);''')
after(2277,'init328(sh);')
edit(2764,'function drawScene139(){','function drawScene139(){\n block328=0;')
edit(2797,'if(panes207)reflect207(panes207);','if(panes207)reflect207(panes207);develop328();')
edit(1889,'if(camMode!==1)drawStep(p,q);renderMeshes([finishMesh(true)])','if(camMode!==1)drawStep(p,q);renderMeshes([finishMesh(true)]);develop328()')
edit(2375,'(f[4]?1:lit[i])','(f[4]&&f[4]>=-3?1:lit[i])')
edit(2379,';if(veil)soft304(g,veil)','')
after(2379,'if(block328)paper328(g,all)')
edit(1551,'A screen-space privacy filter follows the outfit during bathing, clothes changes and bathroom visits.', 'The camera pixelates private moments during bathing, dressing and bathroom visits, including in mirrors.')
