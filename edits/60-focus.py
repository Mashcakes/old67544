# Presets only change the character's GPS driving. Auto Drive, lessons,
# pickup drivers, parking and single-block maneuvers remain law-abiding.
section(2423,'function focusLoad(g,at=g.at){','function laneClearance(c,g,view){',part('pace60.js'))
edit(2423,"if(left<1.1&&abs(c.s)<.25)e.halt", """if(g.urgency===2){if(left<1.2)e.passed=true;return ''}
 const clear=g.urgency===1&&left<19&&clearJunction60(c,e);
 if(left<1.1&&abs(c.s)<.25)e.halt""")
edit(2423,"if(stop&&!(e.halt>=.96))return 'Stop sign';", "if(stop&&!clear&&!(e.halt>=.96))return 'Stop sign';")
edit(2423,"if(!stop&&signal>=0){\n  if(signal===0)return 'Red light'", "if(!stop&&!clear&&signal>=0){\n  if(signal===0)return 'Red light'")
# Both travel controllers use the same physical limits. The passenger
# controller below always asks for normal traffic rules (urgency zero).
edit(2423,"let target=Math.min(g.limit,localLimit(c))/3.6*weather,stop=left", "g.urgency=urgency60(c,g);\n let target=paceTarget60(g,c)*weather,stop=left")
edit(2423,"target=Math.min(target,Math.sqrt(b.cap*b.cap+2*brake*di))", "const cap=g.urgency===2&&a.s<g.phase?b.cap===12.5?23:b.cap<9?b.cap*1.38:b.cap:b.cap;\n  target=Math.min(target,Math.sqrt(cap*cap+2*brake*di))")
edit(2423,"const k=localLimit(roadSample(g,g.at+at))/3.6;", "const k=paceTarget60(g,roadSample(g,g.at+at));")
edit(2423,"dt*(g.mode==='auto'?2.44:3.06)*weather", "dt*(g.mode==='auto'?2.44:g.urgency===2?5.62:g.urgency?4.12:g.limit<=24?2.32:3.06)*weather")
edit(2423,"g.limit=driving.limit=cl(Math.round((g.limit+inc*step)/step)*step,8,56)","g.limit=driving.limit=g.limit>56?inc>0?108:g.limit===108?72:56:cl(Math.round((g.limit+inc*step)/step)*step,8,56)")
edit(2423,"limit:d.limit||40", "limit:roadTrip()?.limit||Math.min(d.limit||40,56)")
section(2423,'function tripAdvice(){','function roadBadge(c){', '''function tripAdvice(){
 const g=roadTrip(),cost=Math.round(g.spent),strain=freeFocus60(g);
 const note=g.mode==='auto'?'Auto Drive · Stay alert':g.kind!=='gps'?'Focus · No mood cost':pace60(g).name+' · '+(cost?'−'+cost+' Fun':g.length<=strain?'No mood cost':usDistance44(Math.max(0,Math.round(strain-g.at)))+' until fatigue');
 return note+' · '+speedText(g.limit)+' cap · Brake to cancel'
}''')
section(2423,'const roadCaps={','V.roadFocus=o=>{',part('paceChoices60.js'))
edit(2423,"if(auto)o.kind='gps';", "if(auto)o.kind='gps';if(auto||o.kind!=='gps')o.limit=Math.min(o.limit,56);")
edit(2423,"body+=speedPicks(o);", "body+=speedPicks(o,g);")
section(2423,"if(!live&&g.kind==='gps'&&!auto&&price&&G.flags.motives)","if(live)body+=`<div class=\"note\">${esc(live.notice)}",'')
edit(2423,"const g=live||o.route,matched=!!g,price=matched?Math.ceil(focusLoad(g,g.length)):0;", "const g=live||o.route,matched=!!g;")
edit(2423,"'Your character drives and parks. Parking and the first 250 m have no focus penalty. Longer trips reduce Fun and raise stress.'} Local limits apply. Steer or brake to take over.","'Your character drives and parks. Steer or brake to take over.'}")
edit(2423,'${Math.round(g.length-g.at)} m','${usDistance44(Math.round(g.length-g.at))}')
edit(2423,"Math.round(g.walk)+' m walk'", "usDistance44(Math.round(g.walk))+' walk'")
edit(1551,'The first 250 m are easy. Longer drives draw down Fun and build stress.', 'Relaxed, City and Posted obey road rules. With practice, your character can travel farther without fatigue. The route preview shows the cost. Rush only presses ahead on clear streets and slows down around patrols. Panic ignores signs, lights and speed limits. Both can earn tickets. Physical obstacles, weather and pedestrians still matter. Auto Drive, parking and short maneuvers never use these risky modes.')
edit(286,'</style>',part('pace60.css')+'\n</style>')