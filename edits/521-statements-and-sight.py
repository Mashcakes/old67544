# A radio report and an independent call can belong to the same incident.
# Neither the simulation's actor key nor a weak first description identifies
# anyone. Preserve existing tickets, official-only reports and NPC cases.
before(1293,part('statements521.js'))
edit(1293,"const off=role==='officer'||!!a.unit||vehicle?.type===8,near=", "const off=role==='officer'||!!a.unit||vehicle?.type===8&&vehicle.patrol&&!vehicle.stolen&&!vehicle.pilot,near=")
edit(1293,' // Tall dividers obstruct indoor visibility.', ''' if(lot===p.lot&&!roomLine213(a,q))return false;
 // Tall dividers obstruct indoor visibility.''')
edit(1293," stress(n*3);if(!queueReport(e))", """ if(opt.victim&&!e.citation){e.victimKey=personKey(opt.victim);askHelp219(e,opt.victim)}
 stress(n*3);if(!queueReport(e))""")
edit(1293,'const calls=official.length?official:notes.filter(', 'const calls=official.length?[...official]:notes.filter(')
edit(1293,' if(!calls.length){e.status=notes.length?', ''' const extra=otherCall521(e,official);
 if(extra){calls.push(extra);e.follow521=true}
 if(!calls.length){e.status=notes.length?''')
edit(1293,'e.lot=p.lot;let c=G.cars.find(c=>c.id===e.carId);','e.lot=p.lot;if(e.lot)e.floor521=coords(p);let c=G.cars.find(c=>c.id===e.carId);')
edit(1293,'s.from=now();s.filed=!!official.length;', 's.from=now();s.filed=official.includes(s);')
edit(1293,' if(!calling)dispatchReport(e)', ' if(!calling)dispatchReport(e,!!e.follow521)')
edit(1293,'function dispatchReport(e){\n if(e.reported||!e.pending)return;', '''function dispatchReport(e,added=false){
 if(added){
  if(!e.follow521)return;
  delete e.follow521;
  if(e.resolved||e.known||!e.statements.some(s=>!s.unit&&s.person&&filed510(s)))return
 }else if(e.reported||!e.pending)return;''')
edit(1293,"if(!person&&!outfit&&!carId&&!seen){e.status='Statement filed · identity unknown';return}","""if(!person&&!outfit&&!carId&&!seen){
  e.status='Statement filed · identity unknown';
  if(e.follow521)for(const s of calls){const v=s.radio&&G.cars.find(c=>c.id===s.radio);if(v&&onBeat(v))v.stopFor=Math.max(v.stopFor||0,worldTime+6.2)}
  return
 }
 if(added&&amend521(e,person,outfit))return""")
edit(1293,"recordCase(radio?'Patrol observation':'Report',e.kind,", "recordCase(added?'Statement added':radio?'Patrol observation':'Report',e.kind,")
edit(1293,'if(e.pending)advanceCall(e);', 'if(e.pending||e.follow521)advanceCall(e);')
edit(1293,'if(e.pending)for(const s of e.statements)', 'if(e.pending||e.follow521)for(const s of e.statements)')
edit(1293,'if(e.reported&&s.call&&!s.failed)s.filed=true;', 'if(e.reported&&s.call&&!s.failed&&(!e.follow521||s.unit))s.filed=true;')
edit(1293,'playerReport:!!e.playerReport,lot:safePlace(e.lot),','''playerReport:!!e.playerReport,lot:safePlace(e.lot),floor521:floor521(e.lot,e.floor521),
   follow521:e.follow521===true&&e.reported===true&&!e.citation&&!e.charge&&!e.carId&&!!safeId(e.player)&&!e.known,''')
edit(1293,'if(g.heat){let t=v.trail||{},a=g.people[g.active];', '''if(g.heat){
  if(state.review112.some(f=>f.owner===g.active&&f.order))g.heat=6;
  let t=v.trail||{},a=g.people[g.active];''')
edit(1293,'lot:safePlace(t.lot),deck88:', 'lot:safePlace(t.lot),floor521:floor521(t.lot,t.floor521),deck88:')
edit(1293,'l.trail={...coords(point),lot,deck88:', '''if(!repeat&&l.trail?.person===p.id&&!b.person&&l.bolos.some(v=>v.id===l.trail.id&&v.person===p.id)){hudTimer=0;return}
 l.trail={...coords(point),lot,floor521:floor521(lot,point.floor521),deck88:''')
edit(1293,'if(e.fled338&&radio)G.local.trail.live510=true;', 'if(e.fled338&&radio&&G.local.trail?.id===b.id)G.local.trail.live510=true;')
edit(1293,'if(o.check<1.55)return false;', '''if(o.check<1.55||o.check<6.3&&G.local.log.some(e=>e.id===t.id&&e.follow521))return false;''')
# A momentary sighting belongs to that observer only. Never aim at the
# actor's current coordinates through a wall for the duration of a timer.
edit(1293,'if(following&&b.lost<callTime(1.2)&&!b.break510)return true;', '''if(following&&b.link521&&sight521.get(a)===b&&b.lost<callTime(.24))return true;''')
section(1293,'function updateSearch(){','function cleanStatements(list)',part('look521.js'))
# A fleet beacon dates the vehicle fix, never a sighting of its driver.
edit(2842,"Object.assign(t,coords(c),{lot:'',lost:0,deck88:body321(c).deck88||0})", "Object.assign(t,coords(c),{lot:'',floor521:null,when:now(),lost:0,deck88:body321(c).deck88||0})")
edit(1293,"function freshContact(){return !!G.surrender||followsNotice(G.local.trail)&&G.local.trail.lost<.035}","function freshContact(){return !!G.surrender||!!G.local.trail?.link521&&followsNotice(G.local.trail)}")
edit(2930,'updateSearch();dispatch296(dt);','updateSearch(dt);dispatch296(dt);')
edit(1293,'v!==e&&!v.pending&&!v.review&&!retain425(v)', 'v!==e&&!v.pending&&!v.follow521&&!v.review&&!l.bolos.some(b=>b.id===v.id)&&!retain425(v)')
