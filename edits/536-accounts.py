# A call for help after the breakaway is not testimony about who started it.
# Keep the one event. Only an independent completed account can add to it.
before(2432,part('accounts536.js'))
edit(1293,'if(!f||notes.some(w=>w.id===id))return;', 'if(!f||notes.some(w=>w.id===id)||opt.after536?.statements.some(w=>w.id===id||a.unit&&w.radio===a.unit))return;')
edit(1293,'  const sight=view510(a,subject,carRef,direct&&!driver,!!r?.met,lot);','''  const sight=view510(a,subject,carRef,direct&&!driver,!!r?.met,lot);
  if(opt.after536&&(!sight.outfit||!aware(a,opt.npc,lot,18)||callerBusy(a)))return;''')
edit(1293,'...sight};speaking.set(note,a);notes.push(note);', '''...sight};
  if(opt.after536)Object.assign(note,{last536:true,person:false,outfit:false,call:call&&!opt.after536.pending&&!opt.after536.reported});
  speaking.set(note,a);notes.push(note);''')
edit(1293,'reactWitness(a,call,level,mine,q);else if(vehicle&&call&&', 'reactWitness(a,note.call,level,mine,q);else if(vehicle&&note.call&&')
edit(1576,'s.contact530=false;s.event.defended530=true;', 's.contact530=false;s.event.defended530=true;ending536(s);')
edit(1654," if(incident?.physical530&&incident.statements.some(w=>w.id===a.id&&!w.failed))return", " if(incident?.physical530&&incident.statements.some(w=>w.id===a.id&&w.last536))return 'I only saw the end of that. Are you all right?';\n if(incident?.physical530&&incident.statements.some(w=>w.id===a.id&&!w.failed))return")
edit(1293,'unit:!!s.unit,filed:!!s.filed', 'unit:!!s.unit,last536:!!s.last536,filed:!!s.filed')
edit(1293,' const extra=otherCall521(e,official);', ''' const extra=e.physical530&&official.length&&!official.some(w=>w.person)?
  notes.find(w=>w.call&&!w.unit&&w.person&&!w.failed&&!callerBusy(callerFor(w))):otherCall521(e,official);''')
edit(1293,'  if(!s.remote&&a&&(a.down', '  if(e.physical530&&!s.remote&&!a){s.failed=true;continue}\n  if(!s.remote&&a&&(a.down')
edit(1293,'  delete e.follow521;\n  if(e.resolved', '''  delete e.follow521;
  if(e.physical530){
   if(e.statements.some(w=>!w.unit&&w.id!==e.target&&w.person&&filed510(w))){
    e.known=true;if(e.resolved)supplement536(e);hudTimer=0;saveTimer=38
   }
   return
  }
  if(e.resolved''')
edit(1293,'!e.carId&&!!safeId(e.player)&&!e.known,description:', '!e.carId&&(!!safeId(e.player)&&!e.known||!!e.physical530&&!e.player&&!!safeId(e.target)),description:')
edit(2423,'(e.statements||[]).filter(t=>t.filed&&!t.failed),basis=', '(e.statements||[]).filter(t=>t.filed&&!t.failed&&!t.last536),basis=')
edit(2432,'  const d=G.civic.cases.find(v=>v.event===e.id&&v.key===e.actorKey);\n  if(d&&d.stage===\'transit\')d.basis=Math.min(6,d.basis+1)', '  supplement536(e)')
edit(2432,'notes=e.statements.filter(s=>s.filed&&!s.failed);','notes=e.statements.filter(s=>s.filed&&!s.failed&&!s.last536);')
edit(2432,' if(o.down){finishScene();return}\n if(s.stage===\'settled\')', ''' if(o.down){finishScene();return}
 if(e.physical530&&!facts536(e)){inquire536(s,o,dt);return}
 if(interview531?.ask536===s)answer531(interview531,false);
 if(s.stage==='settled')''')
edit(2432,'finishScene(!e.physical530||e.statements.some(w=>filed510(w)&&(w.person||w.unit||w.outfit)))', 'finishScene(!e.physical530||facts536(e))')
edit(2432,' const s=scene;if(!s)return;\n let a=s.actor,v=s.victim,e=s.event;', ''' const s=scene;if(!s)return;
 if(interview531?.ask536===s)answer531(interview531,false);
 let a=s.actor,v=s.victim,e=s.event;''')
edit(2432,'v.t.c.booking===v.t.d.id&&tripsToStation.get(v.t.d.id)===v.t&&later531(v.e)', '(v.ask536?scene===v.ask536&&v.o===responseWalker&&!facts536(v.e)&&!v.e.resolved:v.t.c.booking===v.t.d.id&&tripsToStation.get(v.t.d.id)===v.t&&later531(v.e))')
edit(2432,' if(!t.approach384){t.staff384=null;t.c.vacant=false}', ' if(t&&!t.approach384){t.staff384=null;t.c.vacant=false}')
edit(2432,' if(yes&&canHear531(v))file531(e,true);', ''' if(yes&&canHear531(v)){
  if(v.ask536){
   reportScene();if(e.playerReport){e.statement531=true;e.method536='scene';recordCase('Victim statement',e.kind,'At the scene');saveTimer=38}
  }else file531(e,true)
 }''')
edit(2432," e.statement531=true;recordCase('Victim statement'", " e.statement531=true;e.method536=here?'scene':here===null?'desk':'phone';recordCase('Victim statement'")
edit(2432,"(here?' · At the scene':' · By phone')", "(here?' · At the scene':here===null?' · At the desk':' · By phone')")
edit(2432,"useHands(here?'talk':'dial',2.4);", "useHands(here?'talk':here===null?'notes':'dial',2.4);")
edit(1293,'statement531:!!e.statement531,apart530:', "statement531:!!e.statement531,method536:valid(e.method536,['desk','phone','scene'],''),apart530:")
edit(1576,"(e.statement531?' · Statement filed':'')", "(e.statement531?' · Statement filed'+({desk:' at the desk',phone:' by phone',scene:' at the scene'}[e.method536]||''):e.playerReport?' · Call received':'')")
edit(1576,'if(later531(e))return file531(e,false);','if(later531(e))return file531(e,desk?null:false);')
edit(1654,'const seen396=e=>!!e&&!e.player', 'const seen396=e=>later531(e)||!!e&&!e.player')
edit(2432,"lastHello=v;box.className='glass exchange112'", "lastHello=v;box.className='glass exchange112 account536'")
edit(2432,'${portrait(v.o)}<div class="grow"><header><b>Officer</b><small>${esc(v.e.kind)}', '''<div class="portrait" aria-hidden="true">${ic('shield',23)}</div><div class="grow"><header><b>${esc(v.o.f.name)}</b><small>${esc(v.e.kind)}''')
edit(2432,'“We have them in custody. Are you okay? Can you tell me what happened?”',"“${v.ask536?'Are you hurt? I don’t know how this started. Can you tell me what happened?':v.e.playerReport?'They’re in custody. We have your call. Are you up to giving a statement?':'We have them in custody. Are you okay? Can you tell me what happened?'}”")
edit(286,'</style>', '''#incoming.account536{border-color:#75ace169;background:linear-gradient(110deg,#17273dfc,#131927fa)}
#incoming.account536 .portrait{background:#253f5b;color:#a9d9ff;border-color:#8bbcf648}
#incoming.account536 .grow header{gap:6px;flex-wrap:wrap}#incoming.account536 .grow header small{color:#a6d7ff}
#incoming.account536 .answers112 .reply{color:#101c2d;background:#a4d5fa;border:1px solid transparent;min-height:36px;padding-inline:13px}
#incoming.account536 .answers112 .reply:last-child{color:#e0ebf9;background:#ecf6ff0a;border-color:#d4eaff48}
#incoming.account536 .answers112 .reply:focus-visible,#incoming.account536 .answers112 .reply:hover{border-color:white;filter:brightness(1.12)}
#incoming.account536 .answers112 .reply kbd{color:#142c48;background:#39658f24;border-color:#315b8729}
#incoming.account536 .reply:last-child kbd{color:#e0ebf9;background:#adc6e52b}
@media(pointer:coarse){#incoming.account536 .answers112 .reply{min-height:40px}}
</style>''')
edit(2432,"if(!witnessPrompt())return;useHands('dial',4.6);", "if(!witnessPrompt()&&!(scene?.asked536&&!scene.event?.playerReport&&scene.event?.target===p.id))return;useHands(scene.asked536?'talk':'dial',scene.asked536?2.4:4.6);")
edit(2432,"recordCase('Personal incident',e.kind,'Called for help');toast('Dispatch received your call.');", "if(!scene.asked536)recordCase('Personal incident',e.kind,'Called for help');toast(scene.asked536?'Officer: “Thank you for telling me.”':'Dispatch received your call.');")
edit(2432,"o.down?'down':o.order?'reach':''", "o.down?'down':o===interview531?.o?'talk':o.order?'reach':''")
edit(2432,"driverReactions();if(scene?.event&&p.lot===", "driverReactions();if(!interview531&&scene?.event&&p.lot===")
# A written account is not an emergency call. Remember which one was given.
edit(1576,"recordCase('Statement',e.kind,'Reported to the city');", "if(e.physical530&&desk){e.statement531=true;e.method536='desk'}recordCase('Statement',e.kind,'Reported to the city');")
# A save mid-contact used to reclassify the attending officer as returning.
edit(1095,'radio384:saveRadio384(),yield384:', 'field536:save536(),radio384:saveRadio384(),yield384:')
edit(1075,'g.roster384=!!raw.roster384;', 'g.field536=raw.field536;g.roster384=!!raw.roster384;')
edit(2412,' for(const r of G.radio384||[]){', ' const saved536=G.field536;delete G.field536;restore536(saved536);\n for(const r of G.radio384||[]){')
edit(2412,"  const e=r.task==='inspect'&&!inspection", "  if(r.task==='return'&&scene?.event?.physical530&&saved536?.unit===c.id&&!localUnit&&scene.event.reported){resume536(c,o,saved536);continue}\n  const e=r.task==='inspect'&&!inspection")
# Keep a named civilian, the officer, and the remaining offer together in
# transit. No new interview on load after declining it or leaving the scene.
edit(2423,"  if(!o||d.key!==personalId())return d;", "  if(!o||d.key!==personalId()&&!civil536(d))return d;")
edit(2423,'walk525:{...coords(o),lot:o.lot,unit:o.unit,a:o.a,ph:o.ph,side:o.side}', 'walk525:{...coords(o),lot:o.lot,unit:o.unit,a:o.a,ph:o.ph,side:o.side,offer536:interview531?.t===t&&canHear531(interview531)?interview531.until-worldTime:0,door536:t.load525||0}')
edit(2423,'c.walk525={unit:c.ride,x:o.x,z:o.z,a:num(o.a),', 'c.walk525={unit:c.ride,offer536:num(o.offer536,0,0,14),door536:num(o.door536,0,0,.72),x:o.x,z:o.z,a:num(o.a),')
edit(2423,'const escort=a===p&&saved?.unit===c.id', 'const escort=(a===p||knownActor(a)&&!a.lot&&civil536(d))&&saved?.unit===c.id')
edit(2423,'a.lot||officer&&a===p||dist(c,a)>1.45','a.lot||officer&&(a===p||civil536(d))||dist(c,a)>1.45')
edit(2423,'}t.driver=null;c.vacant=true;', '''}t.driver=null;c.vacant=true;
  if(escort&&t.staff384===escort){
   t.load525=saved.door536;
   if(saved.offer536&&!interview531){
    const e=civil536(d),v={city:G,owner:p,e,t,o:escort,until:worldTime+saved.offer536};
    if(e&&canHear531(v))interview531=v
   }
  }''')
edit(2412,' if(t.staff384&&a===p)return toCruiser525(t,a,dt);', ' if(t.staff384&&(a===p||knownActor(a)&&!a.lot&&civil536(t.d)))return toCruiser525(t,a,dt);')
edit(2412,'t.load525=(t.load525||0)+dt;runAnim=o.motion=0;', 't.load525=(t.load525||0)+dt;if(a===p)runAnim=0;a.motion=o.motion=0;')
edit(2423,"if(t){let c=t.c;c.booking=0;tripsToStation.delete(d.id);", "if(t){if(interview531?.t===t)answer531(interview531,false);let c=t.c;c.booking=0;tripsToStation.delete(d.id);")