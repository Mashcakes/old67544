# Reuse an unowned downtown office with its original footprint, floor and ID.
# The watch uses the city hiring board, interview and shift ledger.
after(789,"const firePost288='addr174';")
edit(789,'  blocks.push(l);L[id]=l;', '  if(id===firePost288)house288(l);\n  blocks.push(l);L[id]=l;')
after(1654,part('station288.js'))
after(593,"paths.rescue288='M12 22C2 22 2 12 8 7Q7 12 10 12Q14 8 12 2Q19 6 19 13Q21 21 12 22ZM9 18Q9 15 13 12Q17 17 14 19';")
edit(2453,'if(l.agency)publicFront(l,w,h,d);','if(l.id===firePost288)front288(w);else if(l.agency)publicFront(l,w,h,d);')
edit(1654,'const rows=places.filter(x=>x.agency)','const rows=destinations().filter(x=>x.agency)')
edit(1654,'function officePage(l){',"function officePage(l){\n if(l.id===firePost288)return desk288(l);")
edit(1654,'[detail,a,b]=interviewCases[k]||interviewCases.social',"[detail,a,b]=id===firePost288?['A caller sees smoke upstairs. What should you ask them to do?','Go back for a closer look','Leave safely and give the address']:interviewCases[k]||interviewCases.social")
edit(1648,'script:d,key:k,targets:', 'script:d,key:k,...(id===firePost288?brief288(k):{}),targets:')
edit(1648,'const b=careerBrief50(s.site),d=b.script,m=departments50[s.site];s.brief=b;s.calls=[];', 'const b=careerBrief50(s.site),d=b.script,m=departments50[s.site];s.brief=b;s.calls=[];\n if(s.site===firePost288)return watch288(s);')
edit(1648,' s.ticket113={person,task:t};',""" if(s.site===firePost288)t.splice(0,t.length,'counter','Crew check','notes','The board lacks a name. Someone needs to cross-check the sign-in log.','Read the log back','Check with your partner','You confirmed the roll.','Your partner confirms the missing entry.');
 s.ticket113={person,task:t};""")
edit(1684,'let list=people()',"if(o.tab==='services')return services288(o);let list=people()")
edit(1686,"all:'Residents',friends:'Friends',local:'Nearby'","all:'Residents',friends:'Friends',local:'Nearby',services:'Services'")
edit(1579,'sos emergency service call 911 police help crash ambulance hospital dispatch law incident crime','sos emergency service call 911 fire rescue engine safety police help crash ambulance hospital dispatch law incident crime')
edit(1576,'911 · Police, ambulance & collisions','911 · Fire, police & ambulance')
edit(1576,' const items=[];\n if(crash)items.push',""" const items=[],alarm=nearFire289();
 if(alarm)items.push(link219('rescue288',alarm.phase?'Fire response':alarm.kind==='drill'?'Training radio':'Report fire',title289(alarm)+' · '+stage289(alarm),()=>alarm.phase?show('station288'):notify289(alarm,true),'red219'));
 if(crash)items.push""")
edit(1576,"const lines=link219('shield','Police desk'", "const lines=link219('rescue288','Fire & Rescue','Station 4 · Dispatch, safety & incident log',()=>show('station288'),'red219')+link219('shield','Police desk'")
edit(1576,"van?esc(status201(van)):'Incident nearby · call to report'", "alarm?esc(title289(alarm)+' · '+stage289(alarm)):van?esc(status201(van)):'Incident nearby · call to report'")
edit(286,'</style>',part('station288.css')+'\n</style>')
edit(1551,'<h2>Driver mode</h2>', '''<h2>Palmera Fire &amp; Rescue</h2><p>Use Contacts → Services or Emergency → Fire &amp; Rescue to find Station 4 downtown. Visit the counter to attend a response drill or apply for a paid watch. During a drill, report on the training radio and meet the crew on the blue pad.</p><p>With breakdowns enabled, worn electrical equipment and severe wrecks can start fires. Leave, move clear and report the fire through Emergency. Wait for the all-clear before repairs. Check the alarm from home in the Safety tab.</p><h2>Driver mode</h2>''')
