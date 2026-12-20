# Reuse the film timeline and performers for Second Set; no separate saves,
# extra credits or timers. Instruments use the same stage rig as live sets.
# A wardrobe change is not a casting change. Retain stature and face in a
# finished shoot, independently of which traits a mirror lets you edit.
edit(1580,"for(const k of [...styleKeys,'name','age','gender'", "for(const k of [...styleKeys,'height','body','jaw','freckles','hipSpan','legRatio','buildDepth','definition','carriage','size','waist','shoulders','name','age','gender'")
edit(1580,'function filmMarks56(m,c){',part('encore101.js')+'\nfunction filmMarks56(m,c){')
edit(1580,' const marks=filmMarks56(m,c),approach=', ' if(concert)return encore101(m,c);\n const marks=filmMarks56(m,c),approach=')
edit(1580,'<span>${esc(m.title)}</span>`;\n  const controls=', '<span>${esc(m.title)}${m.id===4&&!m.lines?\' · \'+chapters101[c.index]:\'\'}</span>`;\n  const controls=')
edit(1580,'${f.lines?byline69(f):billing54(o.key)}</div>', '${f.lines?byline69(f):billing54(o.key)}${scoreCredit101(f)}</div>')
# The front mic and the piano are rooted in the same local axes as the hands.
edit(2554,'if(f.onScreen56)screenArms56(f.onScreen56,side,elbow,hand,bob,wide);', 'if(f.onScreen56)screenArms56(f.onScreen56,side,elbow,hand,bob,wide);\n  if(pose?.band101)playHands101(pose,side,elbow,hand,bob,wide);')
edit(2554,'if(!riding&&!swim&&!seated&&!fallen&&(preview', 'if(!pose?.band101&&!riding&&!swim&&!seated&&!fallen&&(preview')
edit(2554,'force,talk:talk?.5+.5*sin(clock*16)*cos(clock*4):0', 'force,talk:pose?.songMouth??(talk?.5+.5*sin(clock*16)*cos(clock*4):0)')
