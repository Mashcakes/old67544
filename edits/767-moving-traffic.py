# One physics-based lane change for the two-lane streets and expressways.
region711('function onBelt88(c,dt){','function leaveExpress88(c){',part('flow767.js')+'\n')
unique690('if(!link&&!c.turnTo&&!c.taking88&&!c.plan&&D>10&&!isOpenRide(c))bend=clearance534', '''const dual=lane766&&avenue388(lane766)&&!c.taking88&&!lightRide(c);
  if(!dual&&!link&&!c.turnTo&&!c.taking88&&!c.plan&&D>10&&!isOpenRide(c))bend=clearance534''')
unique690('const go597=way593||link?null:pass597(c,D,red,gap,dt);','const go597=way593||link?null:dual?dual767(c,lane766,goal,red||gap<40,dt):pass597(c,D,red,gap,dt);')
unique690('if(c.stall>(lightRide(c)?13:9.4)', 'if(!flow767.get(c)?.change&&c.stall>(lightRide(c)?13:9.4)')
unique690('if(abs(sd)>2.175)continue;\n   const by597=', 'if(abs(sd)>2.175)continue;\n   if(dual&&flow767.get(c)?.change&&ft>half+half767(b)+.75)continue;\n   const by597=')
# A completed pass must end. The old trailing edge was always one metre
# ahead of the passing car, even when the other car was a block behind it.
unique690('if(m.slow&&!m.b.removed)m.clear=Math.max(at+1,pos+m.space+4);','if(m.slow&&!m.b.removed&&pos+m.space>at)m.clear=pos+m.space+4;')
unique690('if(l.span88||avenue388(l)||roadRun94(l)||to>10.18)events.push','if(l.span88||avenue388(l)||roadRun94(l)||frontage88.has(l.key)||to>10.18)events.push')
# A guide should take the middle of the adjacent lane, not straddle paint.
unique690('if(g.pass162||b.removed||b.response||b.pursuit||b.serviceRide||b.booking||b.stand||b.turnTo||b.s<-.1', 'if(!b||g.pass162||b.removed||b.booking||b.turnTo||b.s<-.1')
unique690('if(!moving&&!unattended162(b)||moving&&(!b.ai||b.braking||b.s>goal*.61', 'if(!moving&&!unattended162(b)&&!b.hazards&&!b.stand&&!b.berth767&&!(b.hp<=0)&&!(g.wait>4&&b.stopFor<=worldTime)||moving&&(!b.ai||b.braking||b.s>goal*.77')
unique690('if(forward<9||!deck&&(!leg||f.cut143||f.curve||frontage88.has', 'if(forward<8.4||!deck&&(!leg||f.cut143||f.curve&&!avenue388(leg)||frontage88.has')
unique690("if(!deck&&(lane==='green'||moving&&lane!=='avenue'))return false;", "if(!deck&&(lane==='green'||moving&&!avenue388(leg)))return false;")
unique690('const limit=moving?goal:Math.min(goal,deck?14.5:7.8),run=cl(limit*(deck?1.37:1.24),8.2,28);', '''const limit=moving?goal:Math.min(goal,deck?14.5:7.8),run=Math.min(cl(limit*(deck?1.37:1.24),8.2,28),forward-half-.55);
 if(run<6.2)return false;''')
unique690('const side=deck?(f.offset>4?-3.676:3.676):off>=1.11?off-width:off+width;', '''const multi767=deck||avenue388(leg),e767=deck?directed88(c):leg;
 if(multi767&&(deck&&f.along<184||!clear767(c,e767,alongLeg(e767,c),!right766(e767,c),run,nearby767(c,e767,78),b)))return false;
 const side=multi767?(right766(e767,c)?-1:1)*(deck?laneWidth764:3.66):off>=1.11?off-width:off+width;''')
unique690('if(q.back||deck&&(!q.deck88||roadFrame(q).along<149)', 'if(q.back||deck&&(!q.deck88||roadFrame(q).along<184)')
unique690('const foot=deck?[]:[...walkers,...people(),...(G.officers||[])].filter', 'const foot=deck?[p].filter(a=>a.deck88===c.deck88&&!a.ride):[...walkers,...people(),...(G.officers||[])].filter')
unique690('if(blockedAt(c,q.x,q.z,q.a,close,true,q.deck88))return false', 'if(deck&&foot.some(a=>inCarBounds(q,a.x,a.z,.95))||blockedAt(c,q.x,q.z,q.a,close,true,q.deck88))return false')
unique690("if(!q.deck88&&near136.length&&hitsCoach136(c,q.x,q.z,q.a))return {gap:Math.max(0,d-1.65),what:'Bus'};", """if(!q.deck88&&near136.length&&hitsCoach136(c,q.x,q.z,q.a)){
   const b=near136.find(v=>abs(q.x-v.x)<11&&abs(q.z-v.z)<11&&overlap(v.shell,boundsFor(q)));
   return {gap:Math.max(0,d-1.65),what:'Bus',other:b?{...shape643(b),berth767:b.age<0}:null}
  }""")
unique690("if(scout&&obstacle?.other&&obstacle.what==='Traffic'&&obstacle.gap<stop", "if(scout&&obstacle?.other&&(obstacle.what==='Traffic'||obstacle.what==='Bus'&&obstacle.other.berth767)&&obstacle.gap<stop")
unique690("if(hit?.what==='Bus'&&c.pursuit&&!c.response)hit.other=coach643(c);", "if(hit?.what==='Bus'&&!hit.other&&c.pursuit&&!c.response)hit.other=coach643(c);")
