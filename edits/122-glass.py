# Reflect through each panel's surface from the real eye. Never put a
# second actor behind the wall, store a screenshot, or recur into a mirror.
before(2300,part('glass122.js'))
after(2301,'if(plane122){points=through122(points,plane122);if(!points)return;k*=plane122.gain;e+=.047}')
after(2706,'roomGlass122();')
edit(2661,"}else{box(-w*.32", "}else if(k==='mirror'){frame122(w,z,c)}else{box(-w*.32")
edit(1889,'if(!m.band101)fixtureMotion(m);','if(!m.band101&&!plane122)fixtureMotion(m);')
edit(1889,"if(['mirror','sink','vanity'].includes(f.k))html+=groomLink();", "if(['mirror','vanity'].includes(f.k))html+=glassLink122(f);\n if(['mirror','sink','vanity'].includes(f.k))html+=groomLink();")
edit(1892,"if(f.k==='mirror'){", "if(f.k==='mirror'&&option==='use'){")
edit(1889,'function vanityMirror(w){','function vanityMirror(w,f){\n const lamp=light122(f);')
edit(1889,".055,.055,.047,'#ffeebd',7,.63)",".055,.055,.047,lamp[1],7,lamp[2])")
edit(1889,"for(let i=0;i<4;i++)cylinder(.546", "vanityTop122(w,f);for(let i=0;i<4;i++)cylinder(.546")
for ix in range(2678,2689):
 if 'vanityMirror(w)' in src[ix-1]:edit(ix,'vanityMirror(w)','vanityMirror(w,f)')
for ix in [906,1042]:edit(ix,'condition:num(f.condition,', "...(f.k==='vanity'?{light122:int(f.light122,1,0,3)}:{}),condition:num(f.condition,")
edit(1889,'if(q.floor102&&!other)return roomPath', 'if(q.mirror122&&!other)return mirrorRoute122(q.station);\n if(q.floor102&&!other)return roomPath')
edit(286,'</style>',part('glass122.css')+'\n</style>')