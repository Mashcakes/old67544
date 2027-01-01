# The game uses emblems and beats, not device operations. Only an actual
# key still grants normal ownership, shop authority and service access.
edit(286,'</style>',part('locks730.css')+'\n</style>')
unique690("reader718:['Tuning console',235,", "orbit730:['Orbit token',58,'Reusable · unlocks Orbit challenges'],prism730:['Prism tile',145,'Reusable · for advanced symbol boards'],nova730:['Nova charm',245,'Reusable · for guarded circuits'],reader718:['Tuning console',235,")
unique690('({roll718:4,reader718:2,snack:1,', '({roll718:4,reader718:2,orbit730:1,prism730:1,nova730:1,snack:1,')
unique690("||k==='reader718'?'tool'", "||k==='reader718'||tokens730.includes(k)?'tool'")
unique690("if(k==='roll718'||k==='reader718')return tools718(k);", "if(tokens730.includes(k))return show('tools718',{tokens:true});\nif(k==='roll718'||k==='reader718')return tools718(k);")
unique690("['roll718','reader718','kit','parts'].map(k=>", "(o.tokens?[...tokens730,'roll718','reader718','kit','parts']:['roll718','reader718','kit','parts',...tokens730]).map(k=>")
unique690("workshop:['parts','kit','roll718','reader718']", "workshop:['parts','kit','roll718','reader718',...tokens730]")
unique690("${o.need?'Bring the tool roll and repair parts. A kit is not a tool. ':''}Tools are reusable. Carry them or open the trunk and stand at the rear for repairs.","${o.tokens?'Orbit, Prism and Nova are reusable game pieces. Only pieces on you count toward a challenge.':(o.need?'Bring the tool roll and repair parts. A kit is not a tool. ':'')+'Carry tools or open the trunk and stand at the rear for repairs. Carry challenge tokens with you.'}")
unique690('const tracked722=c=>tier722(c)===3||tier722(c)===2&&mod(c.id+G.seed,4)===0;', 'const tracked722=c=>hasGuard730(c,2);')
unique690('restore722(c,v,g);','restore722(c,v,g);read730(c,v,g);')
unique690('if(c.record722)v.record722=c.record722;', 'if(c.record722)v.record722=c.record722;if(c.sec730)v.sec730=c.sec730;')
unique690("later(c,'takenUntil');if(c.apron729)","later(c,'takenUntil');later(c.sec730,'until');if(c.apron729)")
unique690('if(car()===c||access700(c)||current()?.id===\'bag\'', 'if(car()===c||access700(c)||unlatched730(c)||current()?.id===\'bag\'')
unique690('const illegal=!c.own,check=()=>local713(c)', 'const check=()=>local713(c)')
# The cargo puzzle still only releases storage. A door alone is not a start.
span695(' const play=()=>challenge713(CAR[c.type].n+',' show(\'cargoLock713\'', ''' const play=()=>start722(c,()=>{
  if(!check())return;
  release713.set(c,{...coords(p),lot:p.lot,who:p,until:worldTime+48});openStorage(c,side)
 },check);
''')
span695('function accessLink722(c,run,cargo=false){','function challenge722(o,signal){','')
span695('function pulse700(o){','V.pulse700=screen722;', '''function pulse700(o){return try713(o)}
''')
unique690("const success=step722(o);if(success==null)return;", "if(o.signal?.notice730){o.signal.notice730();delete o.signal.notice730}const success=step722(o);if(success==null)return;")
unique690("toast('Attempt failed · Still locked.','var(--red)')", "toast(o.signal?.failed730||'Attempt failed · Still locked.','var(--red)')")
unique690("return panel('Bypass',title,`<div class=\"dial700\">", "return panel(o.signal?.title730||'Bypass',title,`<div class=\"dial700\">")
unique690('closeAll();if(car()===c){ignition(c);Sound.cue440(\'start\',c);return}', "closeAll();if(car()===c){controlsFor(c).off=false;Sound.cue440('start',c);hudTimer=0;return}")
unique690(' d.off=!d.off;if(d.off)delete d.warning559;', " if(d.off&&needs700(c)&&!access700(c))return keyless652(c);\n d.off=!d.off;if(d.off){delete d.warning559;pass700.delete(c)}")
unique690('if(back&&!t.told&&!known){delete c.theft594;', 'if(back&&!t.told&&!known){relock730(c);delete c.theft594;')
unique690('delete c.theft594;c.stolen=false;G.local.bolos=', 'relock730(c);delete c.theft594;c.stolen=false;G.local.bolos=')
unique690("k.at=me652('pocket:0');saveTimer=39;closeAll();advance(mins/60)", "k.at=me652('pocket:0');relock730(c);saveTimer=39;closeAll();advance(mins/60)")
# A locked apartment, house or cabinet uses the same carried items, but a
# distinct puzzle. Do not replace household invitations or the locksmith.
span695('function doorGame714(l,home){','function upper714(f,loading){','')
unique690("()=>doorGame714(l,false),'Match pulses'", "()=>doorGame714(l,false),'Examine door'")
span695(" confirmBox(title,(mine?'You don’t have your home keys.'",'\n}', ''' const stage=fixture730(f,i);
 show('gate730',{title,stages:[stage],check,run:()=>play730(title,stage,check,open),illegal:!mine})''')
unique690('let outdoors=force?observeCrime(p,1):[];',"let outdoors=force?observeCrime(p,1,{act730:'door',alarm730:house730(l).alarm}):[];")
unique690('combineWitnesses(outdoors,observeCrime(p,level)),charge:penalty',"combineWitnesses(outdoors,observeCrime(p,level,{act730:'door'}),house730(l).alarm?[alarmNote730(l.id)]:[]),charge:penalty")
# A witness's ability to recognize the player is separate from hearing a
# sound or reading a plate. Other incidents still use the live dispatch queue.
unique690('function reactWitness(a,call,level,mine,q){','function reactWitness(a,call,level,mine,q,ctx){')
span695(' let fear=level>=2||a.f.personality[2]<4;', ' if(a.id&&G.people[a.id]===a)', ''' behavior730(a,call,level,q,ctx);
''')
unique690('  if(opt.odd594&&Math.random()>=opt.odd594(a,!!off))return;', '''  if(opt.odd594&&Math.random()>=opt.odd594(a,!!off))return;
  const ctx={off,direct,mine,staff,known,near,driver,sight,f,r,lot,opt};
  if(!notices730(a,subject,level,ctx))return;''')
unique690('  let note={id,name:f.name,unit:!!off,radio:off&&driver?vehicle.id:0,call,...sight};', '''  call=wouldCall730(a,call,level,ctx);
  let note={id,name:f.name,unit:!!off,radio:off&&driver?vehicle.id:0,call,...sight};''')
unique690('reactWitness(a,note.call,level,mine,q);','reactWitness(a,note.call,level,mine&&(sight.person||direct),q,ctx);')
unique690('observeCrime(q,n,{...opt,vehicle:c});',"observeCrime(q,n,{...opt,act730:opt.act730||reason,vehicle:c});")
unique690("observeCrime(q,1,{vehicle:c,odd594:odd594(c,home,late)})", "observeCrime(q,1,{vehicle:c,act730:'vehicle',odd594:odd594(c,home,late)})")
unique690('function inspect550(){','function inspect550(o,{quick}){')
unique690("return debug714()+group371('Nearby storage'", "return debug714()+debug730(quick)+group371('Nearby storage'")
unique690("return debug722(c,quick)+group371('Ignition keys'", "return debug722(c,quick)+debugLock730(c,quick)+group371('Ignition keys'")
unique690("names722[a.tier]+' · '+a.beats.length+' pulses'+(a.memory.length?' · '+a.memory.length+' symbols':'')+(tracked722(c)?' · Position alert':'')", "names722[a.tier]+' · '+(parts730.filter((_,i)=>hasGuard730(c,1<<i)).join(' / ')||'No add-on protection')")
unique690("'vehicle timed lot pickup", "'vehicle lock token witness ignition anti-theft timed lot pickup")
before(2423,part('locks730.js')+'\n'+part('witness730.js'))
