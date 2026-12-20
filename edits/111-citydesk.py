# Keep the existing catalogue, release dates, branching endings, talent,
# paid takes and saves. Cut the footage using the broadcast's playhead.
edit(1091,'g.bulletin=arr(raw.bulletin)', 'g.cityPress111=readPress111(raw.cityPress111);g.bulletin=arr(raw.bulletin)')
edit(1580,'function report100(m){',part('press111.js')+'\nfunction report100(m){')
edit(1580,"const tag=e?e.name:'Around town';\n return [", "const desk=wire111(),top=desk[0],follow=desk[1],tag=top?.title||e?.name||'Around town';\n return [")
edit(1580,"[1,'Around town',tag,e?usClock44(e.at):where,local],\n  [0,'City desk',story?.headline||'In the neighborhood','Palmera',newsline],", """top?[1,top.slug,top.title,top.datum,top.line]:[1,'Around town',tag,e?usClock44(e.at):where,local],
  follow?[0,follow.slug,follow.title,follow.datum,follow.line]:top&&e?[0,'Around town',e.name,usClock44(e.at),local]:[0,'City desk',story?.headline||'In the neighborhood','Palmera',!top&&!e?'For more local stories, check the city desk on Palmera Daily.':newsline],""")
edit(1654,'G.municipal.ballot=next;\n if(!winner)return;', '''G.municipal.ballot=next;
 if(!winner)return;
 publish111('Elections','Palmera elects a mayor',winner.name+' won with '+winner.count+' votes. The council will focus on '+cityPolicy[winner.policy][0].toLowerCase()+' through day '+next.end+'.','City Hall','civicHall');''')
edit(2049,"logMemory('Restored a stretch of shoreline", "publish111('Environment','Shoreline cleanup','Volunteers cleared waste from the shore near '+l.n+'. The bay team says the work gives seagrass room to recover.','Coast',l.id);\n logMemory('Restored a stretch of shoreline")
edit(2179,"s.serviceDay=G.day;s.service++;skill(session.answer?", "publish111('Community','Students welcome visitors','Student volunteers hosted visitors at '+l.n+'. It was part of the service program at Westgate University.','Westgate',l.id);s.serviceDay=G.day;s.service++;skill(session.answer?")
edit(1654,"recordCase('Public Works','Crew service',hours+'h completed')", "recordCase('Public Works','Crew service',hours+'h completed');publish111('Community','A helping hand','A local resident completed '+hours+' hours of community work with Palmera’s public works crew.','City desk','')")
edit(2423,"recordCase('Emergency call',e.who,", "publish111('Community','Help at the scene','A passerby called for medical help after a collision in '+district(p.x,p.z)+'. The city is withholding the names of those involved.','Roads','');recordCase('Emergency call',e.who,")
edit(1650,'${forecastCard72()}${outdoors87()}${newsHeadline43(', '${wireCards111()}${forecastCard72()}${outdoors87()}${newsHeadline43(')
edit(1826,'for(const e of G.bulletin.slice(0,4))', 'b+=wireCards111();for(const e of G.bulletin.slice(0,4))')
# Animated bulletin graphics follow the actual rundown, not an invented loop.
edit(1580,"}else{facadeType(0,2.58,-2.454,'PALM'", "}else if(c.beat>0&&c.beat<4){graphic111(c,time)}else{facadeType(0,2.58,-2.454,'PALM'")
edit(1580,'const focus=cl(m.at*8-c.beat,0,1),lean=.032*sin(time*.6),target=close*(c.i?1:-1);', 'const focus=cl(m.at*8-c.beat,0,1),lean=.032*sin(time*.6),target=close*(c.i?1:-1)*easeBody(focus/.18)*easeBody((1-focus)/.18);')
edit(1580,'function showSet69(m){',part('direction111.js')+'\nfunction showSet69(m){')
edit(1580,'function screenArms56(d,side,elbow,hand,y,wide){', 'function screenArms56(d,side,elbow,hand,y,wide){\n if(d.prop111&&side===d.side)return prop111(d,side,elbow,hand,y,wide);')
edit(1580,'f.onScreen56={emotion:c.emotion,force:.17+power*.72', 'f.onScreen56={prop111:a.prop111,emotion:c.emotion,force:.17+power*.72')
edit(1580,'t=m.at*m.beats69*3.9,marks=filmMarks56(m,c);', 't=m.at*m.beats69*3.9,marks=filmMarks56(m,c),scene111=block111(m,c,marks);')
edit(1580,'sky69(m,t);markers=[];tr();stage69[m.id](m,t);tr();performCast56', '''sky69(m,t);markers=[];tr();
 if(scene111.act===1)room111(m,t,scene111);
 else{stage69[m.id](m,t);if(scene111.act===2)tag111(m,t,scene111)}
 tr();performCast56''')
edit(1580,'const marks=filmMarks56(m,c),approach=easeBody(portion(t,0,.19));', 'const marks=filmMarks56(m,c),approach=easeBody(portion(t,0,.19)),scene111=block111(m,c,marks);')
edit(1580,'tr();flat(0,-.04,1,100,80,coast?', '''if(scene111.act===1){room111(m,t*30,scene111);tr();performCast56(m,c,marks);tr();renderMeshes([finishMesh(true)]);ink2.clearRect(0,0,W,H);return}
 tr();flat(0,-.04,1,100,80,coast?''')
edit(1580,'tr();dressSet56(m);performCast56(m,c,marks);', 'tr();dressSet56(m);if(scene111.act===2)tag111(m,t*30,scene111);tr();performCast56(m,c,marks);')
# New, episode-specific continuations. Leave the existing two Pier Nine
# prints and the six audition scripts intact.
edit(1580,'d:id===1&&ep===1?pierStory57(week,d):d,id,week,ep', 'd:id===1&&ep===1?pierStory57(week,d):continuation111(id,ep,d),id,week,ep')