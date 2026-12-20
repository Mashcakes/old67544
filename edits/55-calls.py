# One appointment per performer. The studio, Work and Beacon share the
# same call sheet and use the ordinary calendar, wait and queue machinery.
edit(1580,'return {counts,reel:trimReel54(g,reel)}','return {counts,reel:trimReel54(g,reel),calls:readCalls55(g,v?.calls,reel)}')
section(1580,'function castingDesk43(){','function startFilm43(o,f){',part('calls55.js')+'\n'+part('casting55.js'))
edit(1646,"artist:'Music',record:'Pay & hours'},tab,v=>{o.tab=v;redraw()}","artist:'Music',acting:'Acting',record:'Pay & hours'},tab,v=>{if(v==='acting')return show('roles43');o.tab=v;redraw()}")
edit(1576,"Work:'jobs career shift employment crews'", "Work:'jobs career shift employment crews beacon casting acting actor film audition'")
edit(1576,'const set=artist49().booking;', '''const shoot=myCall55();if(shoot?.day===day)add('casting','Call · '+program43(shoot.key).title,'camera',shoot.hour,shoot.hour+callGrace55,'Founders Film Set · Check in before '+usClock44(shoot.hour+callGrace55)+' · 1h on set',()=>show('roles43'),'backlot','due');
 const set=artist49().booking;''')
edit(1576,"if(id==='shift'&&p.job)return show('shift');", "if(id==='casting'&&myCall55())return show('roles43');\n if(id==='shift'&&p.job)return show('shift');")
edit(1576,"else if(!here)links+=btn('Ride'", "else if(t.key==='casting'&&!future&&sightHere(l))links+=btn('Check in',t.view,'small primary',false,'camera');\n  else if(!here)links+=btn('Ride'")
edit(1267,'G.h+=dt;if(hours>=.5)', 'G.h+=dt;if(G.studio.calls.length)studioClock55();if(hours>=.5)')
edit(2179,'Day shoot · One paid take per day.', 'Screen test · Paid once a day, separately from Beacon roles.')
edit(3003,"if(l===L.libertyTrack&&!c&&!G.heat)", "if(!p.q.length&&sightHere(L.backlot)&&!a.some(v=>v[0]==='b'))a.unshift(['b',myCall55()?'My call sheet':'Casting calls',()=>show('roles43')]);\nif(l===L.libertyTrack&&!c&&!G.heat)")
edit(1551,'<h2>Working in Palmera</h2>', '<h2>Acting at Founders</h2><p>Work → Acting and Beacon TV → Casting calls show the same roles. Walk in from 9 AM through 5 PM, or book today or tomorrow. Check in on foot within 15 minutes of your call. Calendar can take you to the map or let you wait. Waiting never moves you to set. One speaking role per actor per day. The separate screen test still pays once a day.</p><h2>Working in Palmera</h2>')
edit(286,'</style>',part('casting55.css')+'\n</style>')