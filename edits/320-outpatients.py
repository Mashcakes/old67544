# 319b. A counter reservation is not a hospital admission. A trip may be
# simulated off camera, but the same reservation still owns the final bill.
before(2423,part('dispensary320.js'))
edit(2423,"m.stay=.7;pauseCitizen(a,'care');if(knownActor(a))medicalRoom(a)","if(m.pack220)waitCounter320(a,m)")
edit(2423,'m.zone220=int(v.zone220,-1,-1,5);',"if(v.pickup320&&own(L,v.pickup320)&&L[v.pickup320].template==='clinic')m.pickup320=v.pickup320;\n m.zone220=int(v.zone220,-1,-1,5);")
edit(2423,"if(a.ward&&!r.care&&!r.rescue201", "if(a!==p&&r.care?.pack220&&r.care.grade<3&&!r.rescue201&&!detained(a))waitCounter320(a,r.care);\n  if(a.ward&&!r.care&&!r.rescue201")
edit(1169,'if(!a||onSet224(a)||speakingWith(a)||a===routineGuest()', 'if(!a||a.inCare||onSet224(a)||speakingWith(a)||a===routineGuest()')
edit(1169,'a.lot!==p.lot||residentSteps.has(a)', 'a.lot!==p.lot||a.inCare||residentSteps.has(a)')
edit(2423,"if(r.rescue201||a?.down||me&&a.hp<=0)continue;", "if(r.rescue201||a?.down||me&&a.hp<=0)continue;\n  let before320=0;\n  if(!me&&!was&&m.pack220&&!detained(k))before320=collect320(a,m,k,r,dt,sl);")
edit(2423,'const delta=dt*(sl?1.28:1)*recovery319(m,a,sl),previous=m.progress;', 'const delta=(dt-before320)*(sl?1.28:1)*recovery319(m,a,sl),previous=m.progress;')
edit(2423,'if(!me&&m.pack220)counter319(r,k,m);', 'if(!me&&m.pack220&&now()>=m.pack220)counter319(r,k,m);')
edit(2423,'if(m.stay>0)m.stay+=2;', 'm.stay=Math.min(m.total-m.progress,Math.max(0,m.stay+2));')
edit(2423,'if(i===1&&m.review220&&a!==p)decision319(a,m);','if(i===1&&m.review220&&a!==p&&m.stay>0)decision319(a,m);')
