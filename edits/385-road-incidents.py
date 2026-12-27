# Keep high-speed impacts distinct from a glancing contact. The player,
# witnesses, claims and driver record all refer to the original collision.
after(2105,part('road385.js'))
edit(286,'</style>',part('incident385.css')+'\n</style>')
after(1091,'if(raw.road385)g.road385=read385(raw.road385,g);')
after(1072,'if(v.bag385===true&&c.hp<100&&four295(c)){c.bag385=true;c.hazards=true}')
edit(1095,'if(c.hp<100&&c.panels290)v.panels290=c.panels290;', 'if(c.hp<100&&c.panels290)v.panels290=c.panels290;\n if(c.hp<100&&c.bag385)v.bag385=true;')
edit(2105,'if(c.hp===100)delete c.panels290;', 'if(c.hp===100){delete c.panels290;delete c.bag385}')
edit(2105,"if(!rows.length)return '';\n const detail=unsafe289(c)", "if(c.bag385)rows.push('Airbag deployed · reduced speed until full repair');\n if(!rows.length)return '';\n const detail=unsafe289(c)")
edit(2105,'const d=c.panels290,steel=', 'if(c.bag385&&!simple)bag385(c,w,l);\n const d=c.panels290,steel=')
edit(2863,'const liable219=responsible219(c,b,old,nv,otherV,hit,speed);', '''const liable219=responsible219(c,b,old,nv,otherV,hit,speed);
 const involved=player&&(c===player||b===player),normal385=G.flags.accidents&&involved&&speed>2.7?impulse385(c,b,old,nv,hit,speed):null;
 const prior385=normal385?player?.hp:0,seq385=G.local.seq;''')
edit(2863,'if(speed>2.7){impact(c,speed,hit);', '''if(normal385){impact(c,normal385.a,hit);if(b)impact(b,normal385.b,hit,true)}
  else if(speed>2.7){impact(c,speed,hit);''')
edit(2863,'if(b){b.braking=true;if(b.ai)b.stopFor=', '''if(normal385){
  const front=c===player;
  if(player&&prior385>player.hp&&speed>=4.7&&!G.rideJob&&!lessonFor(player))scene385(player,front?b:c,front?normal385.a:normal385.b,seq385,hit);
  return rebound385(c,b,normal385)
 }
if(b){b.braking=true;if(b.ai)b.stopFor=''')
edit(2863,'let injury=Math.max(0,v-(isOpenRide(c)?5:12))*.72*(beltOn(c)?1:1.45);', '''const air=protect385(c,v,hit,other);
  let injury=G.flags.accidents?injury385(c,v,air):Math.max(0,v-(isOpenRide(c)?5:12))*.72*(beltOn(c)?1:1.45);''')
edit(2863,'limit=Math.min(limit*controls.max,tires.cap);', 'limit=Math.min(limit*controls.max,tires.cap,c.bag385&&c.hp<100?4.3:Infinity);')
edit(2863,'if(c===car())lr=cl(lr+sway341()', 'if(c.bag385&&c.hp>=100)delete c.bag385;\n  if(c===car())lr=cl(lr+sway341()')
edit(2105,'if(d.off){fw=0;d.speed=0}', 'if(d.off){fw=0;d.speed=0}if(c.bag385)d.speed=0;')
edit(2423,'if(speed>16){let v=c.pilot?', 'if(speed>16&&(!G.flags.accidents||b!==car())){let v=c.pilot?')
edit(2423,"if(serious)G.accident={event:e.id,statements,carId:c.id,x:c.x,z:c.z,who:a.f.name,fatal,timer:22,reported:false};", "if(serious){G.accident={event:e.id,statements,carId:c.id,x:c.x,z:c.z,who:a.f.name,fatal,timer:45,reported:false};if(!lightRide(c))c.hazards=true}")
edit(1091,'timer:num(raw.accident.timer,10,0,35)','timer:num(raw.accident.timer,10,0,45)')
# Existing reports are not duplicated. A timer by itself is not a call.
edit(2423,"else if(e.timer<=0){G.accident=null;recordCase('Collision',e.who,e.statements?.some(s=>s.filed)?'An eyewitness requested emergency care':'Incident closed');toast('Emergency services took over at the scene.')}", """else if(e.timer<=0){
   const log=G.local.log.find(v=>v.id===e.event),victim=log&&actorFor(log.victimKey);
   if(log?.reported||victim&&(victim.inCare||victim.ward||recordOf(victim)?.rescue201)){
    G.accident=null;recordCase('Collision',e.who,'Help requested at the scene');toast('Dispatch has the incident.')
   }else{e.timer=20;toast('No confirmed call. Stay nearby and report the injury.')}
  }""")
edit(2959,'return384(dt);moveTransports(dt);','return384(dt);watch385(dt);moveTransports(dt);')
edit(2993,"a.push(['e','Call emergency services',reportCrash]);", "a.push(['e','Call emergency services',reportCrash]);\nelse if(near385()&&safeHere219()&&!G.heat&&!exchange&&!G.rideJob&&!p.armed)a.push(['e','Collision scene',()=>show('incident385')]);")
edit(1581,"if(tab==='local')body+=deskLink163()+", "if(tab==='local')body+=link385()+deskLink163()+")
edit(2103,'${garageTile158()}${deskLink163()}', '${link385()}${garageTile158()}${deskLink163()}')
edit(1551,'Patrol cars cover the city', 'After a collision, stop and open Collision scene. Check on the other driver and exchange details while they are there. For a parked vehicle, leave contact information. Injuries and fires take priority. Vehicle damage, an incident statement and a Harbor Mutual claim are separate. Find your last incident in Vehicles or Fines &amp; reports → Neighborhoods. A deployed airbag limits the car to low speed until fully repaired.</p><p>Patrol cars cover the city')