# A police heat flag is not a button press. Keep the driver's selected
# assistance until actual intervention, vehicle condition or a manual input.
edit(2423,'&&!washJob&&!playerStop()&&!parkAssist&&!G.heat&&!exchange&&!G.surrender&&!p.q.length;', '&&!washJob&&!playerStop()&&!parkAssist&&!exchange&&!G.surrender&&!p.q.length;')
edit(2423,'function driveRestriction(c,mode){', '''function driveRestriction(c,mode,kind=roadTrip()?.kind){
 if(kind==='gps'&&!phone361())return 'GPS unavailable · Check your phone.';''')
edit(2423,'const c=car(),g=o.route,why=driveRestriction(c,o.mode);', 'const c=car(),g=o.route,why=driveRestriction(c,o.mode,g?.kind);')
edit(2423,'const why=driveRestriction(c,o.mode);','const why=driveRestriction(c,o.mode,o.kind);')
edit(2423,"auto=o.mode==='auto',pin=G.pin,l=L[pin?.id];", "auto=o.mode==='auto',pin=phone361()?G.pin:null,l=L[pin?.id];")
edit(2423,"o.kind,arrival,pin?.x,pin?.z].join(':');", "o.kind,arrival,pin?.x,pin?.z,why].join(':');")
edit(2423,"if(o.kind==='gps')body+=pin?", "if(o.kind==='gps'&&phone361())body+=pin?")
edit(2423,"const limit=cl(o.limit,8,mode==='auto'||g.kind!=='gps'?56:108);", "const limit=paceLimit674(o.limit,mode,g.kind,c);")
edit(2423,"const d=controlsFor(c);d.gear='auto';d.speed=0;d.limit=o.limit;", "o.limit=paceLimit674(o.limit,o.mode,g.kind,c);\n const d=controlsFor(c);d.gear='auto';d.speed=0;d.limit=o.limit;")
edit(2423,"if(auto)o.kind='gps';if(auto||o.kind!=='gps')o.limit=Math.min(o.limit,56);", "if(auto)o.kind='gps';o.limit=paceLimit674(o.limit,o.mode,o.kind,c);")
edit(2423,"const limit=g.limit>56?inc>0?108:g.limit===108?72:56:", "const limit=g.limit>72?adjust674(g.limit,Math.sign(inc)*3):g.limit>56?inc>0?select674():56:")
edit(2423,"const pace60=g=>",part('pace674.js')+'\nconst pace60=g=>')
edit(2423,"Ignores lights, signs and limits. High stress and risk of citations.","Higher speeds raise stress and the risk of running lights. Traffic and turns still slow you down.")
edit(2423,'if(g.limit>72)return 2;', 'if(g.limit>72)return 2*strain674(c.s);')
edit(2423,'if(g.urgency===2)return g.limit/3.6;', 'if(panic674(g))return g.limit/3.6;')
edit(2423,"if(g.urgency===2){if(left<1.2)e.passed=true;return ''}", "if(panic674(g)&&g.urgency>=1){if(left<1.2)e.passed=true;return ''}")
edit(2423,'const cap=g.urgency===2&&a.s<g.phase?b.cap===12.5?23:b.cap<9?b.cap*1.38:b.cap:b.cap;', 'const cap=panic674(g)&&a.s<g.phase?bend674(b.cap,old,g.limit):b.cap;')
edit(2423,'const cap=panic&&2*i<g.phase?(caps[i]===12.5?23:caps[i]<9?caps[i]*1.38:caps[i]):caps[i];', 'const cap=panic&&2*i<g.phase?bend674(caps[i],speed,g.limit):caps[i];')
edit(2423,'if(G.flags.traffic&&!panic&&light&&light.event.stop-pos<', 'if(G.flags.traffic&&(!panic||strain674(speed)<.5)&&light&&light.event.stop-pos<')
edit(2423,'const dt=effort234(v,seconds,ds),dr=ds/v.range;', 'const factor=g.limit>72?load674(speed):1,dt=effort234(v,seconds,ds)*factor,dr=ds/v.range*factor;')
edit(2423,'const r=wheelRecord229(),t=v.m,seconds=dt||delta/v.speed,dist=delta/v.range;', 'const factor=g.limit>72?load674(driver.s):1;\n const r=wheelRecord229(),t=v.m,seconds=dt||delta/v.speed,dist=delta/v.range*factor;')
edit(2423,'const time=effort234(v,seconds,delta);', '''const time=effort234(v,seconds,delta)*factor;
 if(panic674(g)&&G.flags.biology&&delta>0)stress(delta*.022*strain674(driver.s));''')
edit(2423,'const cost=cl(over*delta*.001*v.rate,0,48-', 'const cost=cl(over*delta*.001*v.rate*factor,0,48-')
edit(2423,"const options=speeds60.slice(0,modes?5:3).map(v=>btn(v.name,()=>set(v.cap),(v===t?'selected ':'')+(v.cap>56?'risk60':''))).join('');", """const panic=modes&&o.limit>72,carMax=top674(car());
 const options=speeds60.slice(0,modes?5:3).map(v=>btn(v.name,()=>set(v.cap===108?select674():v.cap),(v===t?'selected ':'')+(v.cap>56?'risk60':''),v.cap===108&&carMax<108)).join('');""")
edit(2423,"const adjust=(label,n)=>btn(label,()=>set(cl(o.limit+n,8,56)),'small',n>0?o.limit>=56:o.limit<=8);", """const adjust=(label,n)=>btn(label,()=>set(panic?adjust674(o.limit,Math.sign(n)*3):cl(o.limit+n,8,56)),'small',panic?(n>0?o.limit>=carMax:o.limit<=108):n>0?o.limit>=56:o.limit<=8);""")
edit(2423,'<h3>Driving pace</h3>',"<h3>${panic?'Panic cap':'Driving pace'}</h3>")
edit(2423,'<div class="presets60">${options}</div>', '<div class="presets60">${options}</div>${panic?readout674(car()):\'\'}')
edit(2423,"return note+' · '+speedText(cap90(g))+' cap · Brake to cancel'", "return (panic674(g)?note.replace('Panic','Panic '+level674(car())+'%'):note)+' · '+speedText(cap90(g))+' cap · Brake to cancel'")
# Pedestrians cross through streets as well as at turning points. Use an
# exposure estimate, not a simulation of pedestrians' future decisions.
edit(2423,'const turns=g.turns.filter(q=>q.start>g.at&&q.start<g.phase);let crossing=0;', 'const turns=g.events.filter(q=>q.start>g.at&&q.start<g.phase&&q.axis!==2);let crossing=0;')
edit(2423,'const pause=crossingTime279(g,turns[crossing++]);', 'const pause=delay674(g,turns[crossing++]);')
edit(1551,'Changing pace or switching assistance applies on Resume', 'Panic starts at your current speed or 67 mph, whichever is higher, up to the car’s limit. Adjust the cap with + and −. Choose a calmer pace to go below 67 mph. Stress follows your actual speed. Losing phone GPS hands you the wheel without deleting the destination. Changing pace or switching assistance applies on Resume')
edit(286,'</style>',part('pace674.css')+'\n</style>')
