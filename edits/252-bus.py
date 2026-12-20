# A timetable proposes progress, not permission to move. Keep one service
# clock per physical coach so doors, fares, trip planner and street agree.
before(2421,part('clearance252.js'))
edit(2421,'function clearFleet136(){near136=[];cast136.clear()}', 'function clearFleet136(){near136=[];cast136.clear();forget252()}')
edit(2421,'w:1.225,l:4.665','w:1.294,l:4.746')
section(2421,'function hitsCoach136(', 'function followBus136(','''function hitsCoach136(c,x,z,a){
 for(const t of near136){
  if(abs(t.x-x)>10||abs(t.z-z)>10)continue;
  const hit=overlap(boundsFor(c,x,z,a),t.shell);if(!hit)continue;
  const old=overlap(boundsFor(c),t.shell);
  if(!old||hit.depth>=old.depth-1e-6)return true
 }return false
}
''')
section(2421,'function delayBus136(', '// Stage every coach',part('pace252.js')+'\n')
edit(2421,''' near136.length=proposals174.length=0;if(watching||!lines134.B1||p.lot)return;
 const s=live134(),line=s?.hops[s.i],onRail=line&&lines134[line.key].rail;''',''' near136.length=proposals174.length=0;if(watching||!lines134.B1||p.lot){forget252();return}
 const s=live134(),line=s?.hops[s.i];
 const keep=abs(sec134()-dt-stamp252)<.001;
 if(!keep)last252.clear();stamp252=sec134();
 street252.clear();for(const c of G.cars)if(!c.removed&&!c.deck88)street252.add(c);
 for(const c of police)if(!c.removed&&!c.deck88)street252.add(c);''')
edit(2421,'const b=pos134(h),range=dist(b,p);if(range>214)continue;', 'const b=pos134(h);')
edit(2421,'if(!onRail&&range<119)delayBus136(h,b,dt);','delayBus136(h,b,dt);')
section(2421,' for(const b of proposals174){\n  for(let n=0;n<96;', 'function streetFleet136(omit=null)', ''' for(const b of proposals174)reserve252(b);
 last252.clear();for(const b of near136)last252.set(token134(b),b);
 street252.clear()
}
''')
edit(2421,'if(!visible(b,5.1)||omit&&', 'if(abs(b.x-p.x)>184||abs(b.z-p.z)>184||!visible(b,5.1)||omit&&')
edit(2421,'const r=lines134[h.key],l=leg134(h),b=pos134(h),age=b.age;', 'const r=lines134[h.key],l=leg134(h),b=running252(h),age=b.age;')
edit(2421,"a<0?.82:b.speed<1?1:.36", "a<0?.82:b.speed<1||b.brake252?1:.36")
edit(2421,".127,.091,.054,'#ed9740',.64)",".127,.091,.054,'#ed9740',b.turn252===s&&mod(worldTime,1)<.54?1:.12)")
# Reserve space *at generation*. Don't move saved vehicles, including a
# car a player has deliberately left blocking a stop.
edit(997,']);',']).curb252=true;')
edit(2842,'let spot=parkingSpot(c,c,c.a,placed);', 'if(c.curb252){delete c.curb252;if(!watching&&lines134.B1)curbSeed252(c,placed)}let spot=parkingSpot(c,c,c.a,placed);')
# The occasional unassigned AI coach returns to the pool, not passenger
# service. No more stopping in a through lane on an arbitrary timer.
edit(2899,'||c.type===18&&mod(worldTime+c.id*13,22)<3','')
edit(2617,' if(c.coach175)return manualCoach175(c,simple);', ''' if(c.coach175)return manualCoach175(c,simple);
 if(c.type===18&&c.ai&&!c.own&&!watching&&lines134.B1)return coach136({...c,key:'B1',index:0,unit:0,door:0,age:0,metres:c.km*1000,speed:abs(c.s),coach175:true,spare252:c},simple);''')
edit(2421,"  if(b.id===p.ride&&camMode!==1)rider136", "  if(b.spare252)rider136(b,driverOf(b.spare252),-.648,-3.398,0,true,true);\n  else if(b.id===p.ride&&camMode!==1)rider136")
edit(2842,'w:c.coach175?1.246:d.w*.5+.038,l:c.coach175?4.724:d.l*.5+.052','w:c.coach175||c.type===18&&c.ai?1.294:d.w*.5+.038,l:c.coach175||c.type===18&&c.ai?4.746:d.l*.5+.052')
# The Lines board and passenger display read the same delayed unit.
after(2421,part('board252.js'))
edit(2421,"}).join('')}</svg>`\n}\nfunction routePanel135", "}).join('')}${markers252(r)}</svg>`\n}\nfunction routePanel135")
edit(2421,"</div><p>Solid lines are subways.", "</div>${serviceBoard252(r)}<p>Solid lines are subways.")
edit(2421,"const subtitle=(s.until>sec134()&&s.line)||", "const subtitle=(s.until>sec134()&&s.line)||(!r.rail&&hold252(h))||")
edit(2421,"'Palmera Transit',usClock44(G.h)+' · '+money(G.cash)", "'Palmera Transit',dateLabel237(G.day,handUnit())+' · '+deviceTime237(G.h,handUnit())+' · '+money(G.cash)")
edit(2421,"${!r.rail&&delay134(h)>3?' · Delayed':''}","${r.rail?'':' · '+unit252(h)+(hold252(h)?' · Held':delay134(h)>3?' · Delayed':'')}")
edit(286,'</style>',part('board252.css')+'\n</style>')
