# 518 · The local record is not a radio wired to the resident's head.
# Keep the original witnesses, calls, identifications, case log and timers.
# Presentation goes through the eyes, the other person's actions or the
# resident looking up a filed report, not the unfiled simulation event.
section(1293,'function drawPhoneCalls(){','function localState(v={},g=null){',part('awareness518.js'))
edit(1293,"toast('Statement received. No identification.');return",'return')
edit(1293,"msg('Palmera dispatch',e.kind+' · '+e.area+'. '+idEvidence(b)+'. Bulletin until '+dayStamp(b.until)+'.');",'// The filed bulletin is available from Fines & reports.')
edit(1293,"Sound.play('alert');toast((repeat?'Patrol match · ': 'Reported · ')+b.kind+' · '+G.heat+'★','var(--red)');hudTimer=0",'hudTimer=0')
edit(1293,"toast('The report does not identify you. You’re free to go.'", "toast('Officer: “You’re free to go.”'")
edit(1293,"${tag(agency112())}", "${tag(agency112()+(G.heat?' · Level '+G.heat:''))}")
edit(1549,'Police can also witness an incident themselves.', 'Police can also witness an incident themselves. Watch for a raised phone, a passing unit or a direct order. You won’t know what anyone said just because you saw them make a call.')
edit(1581,'e.player&&(e.pending||e.review||playerStop()?.event===e)', 'e.player===p.id&&(e.reported&&e.review||playerStop()?.event===e)')
edit(1581,'pending=l.log.filter(e=>e.pending&&e.player).length','pending=l.log.filter(e=>e.reported&&e.review&&e.player===p.id).length')
edit(1581,"${pending} witness report${pending>1?'s':''} pending", "${pending} filed report${pending>1?'s':''} under review")
edit(1581,'${l.log.filter(e=>e.player).slice(-10)', '${l.log.filter(e=>e.player===p.id&&e.reported).slice(-10)')
edit(1581,"${e.statements.length} witness${e.statements.length===1?'':'es'}", "${reports.length} statement${reports.length===1?'':'s'}")
edit(2423,"${G.cases.slice(-10).reverse()", "${G.cases.filter(e=>!['No eyewitness report','Witnesses did not report it','No report · vehicle condition only'].includes(e.result)).slice(-10).reverse()")
edit(947,"toast('Service interrupted · Alarm reported'", "toast('Power cut'")
edit(2412,"if(police.length>1&&dist(p,c)<45)toast('Another patrol has joined the search.','var(--gold)');return true",'return true')
edit(2423,";toast('Vehicle damaged. No citation was issued.')",'')
edit(2423," if(e.citation)toast(radio?'Patrol is reviewing the incident.':'Report received. No citation has been issued.','var(--gold)')", '')
edit(2423,"toast('Dispatch has the incident.')", "toast('Stay clear of the road.')")
edit(2423,"toast('No confirmed call. Stay nearby and report the injury.')", "toast('Stay nearby and report the injury.')")
edit(2930,"if(!c.response&&!p.lot&&dist(c,p)<23)toast('A patrol officer steps out.','var(--gold)');",'')
edit(2930,"toast('An officer lunges and misses.','var(--gold)');",'')
edit(2930,"clearHeat();banner('Search suspended','Check Fines & reports for open bulletins');moodlet('calm','I can finally relax.',4,43)","clearHeat();if(recent518())moodlet('calm','It’s quieter now.',4,43)")
# A clear street sighting, not a pin following officers behind buildings.
edit(2220,"if(inspection)dot(inspection.c,'#89caff',6);for(let c of police)dot(c,", "if(inspection&&noticed518(inspection.c))dot(inspection.c,'#89caff',6);for(let c of police)if(noticed518(c))dot(c,")
# Money, inventory and local cues share one corner. Keep the in-world apps,
# existing keys, voice captions and actionable roadside prompts independent.
line(3015,"label147('money',money(G.cash));readStreet518();")
line(3016,'')
edit(3031,"if(!G.accident&&!G.rideJob)help=dispatchHint()||help;if(G.heat)help=agency112()+(G.heat===6?' · Warrant active':policeNear<38?' · Responding':' · Search '+Math.ceil(G.search)+'s');", "if(!G.accident&&!G.rideJob)help=dispatchHint()||help;")
edit(515,'<div id="stars"></div><div id="wanted"></div><div id="money"></div>', '''<div id="wanted" role="status"></div><div class="cash518"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5.5" width="20" height="12" rx="2.3"/><circle cx="12" cy="11.5" r="3.1"/><path d="M5.5 11.5h.4m12.2 0h.4M5 20.5h14"/></svg><div id="money" aria-label="Cash"></div></div>''')
edit(286,'</style>',part('periphery518.css')+'\n</style>')
# Hands, bag and speedometer are already visible. No commentary over them.
edit(2413,"toast(freeLook?'Holstered · Mouse look stays on':'Holstered.');",'')
edit(2413,"toast('Combat mode · '+moves[loadoutKey()].name,'var(--gold)');",'')
edit(2413,"if(!hit){toast('You flip the bird. Nobody notices.');return}","if(!hit)return")
edit(2413,"driver=hit.kind==='car',name=driver?driverOf(a).name:a.f.name;", "driver=hit.kind==='car';")
edit(2413,"toast('You flip off '+name+'.','var(--gold)')",'')
edit(729," const stack=$('toast'),s=m.textContent,active=stack.lastElementChild;", """ const stack=$('toast'),s=m.textContent,active=stack.lastElementChild;
 const now518=performance.now();
 if(!ui.length&&playing&&G&&p){
  if(s.startsWith('GPS · ')&&G.pin&&$('radar').project389)return;
  if(car()&&atWheel()&&!$('speed').hidden&&(s==='Easy drive'||s.startsWith('Drive mode · ')))return
 }""")
edit(729,"waiting=active.wait513||[];", "waiting=(active.wait513||[]).filter(v=>fresh518(v,now518));")
edit(729,"waiting.push({m,color,priority,family});", """if(family)waiting=waiting.filter(v=>!v.family);
    waiting.push({m,color,priority,family,stamp:now518,owner:p,city:G});""")
edit(729,"const list=m.wait513,next=list.shift();m.remove();", """const list=m.wait513.filter(v=>fresh518(v,performance.now())),next=list.shift();m.remove();""")
