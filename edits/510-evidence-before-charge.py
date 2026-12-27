# A call, a lead, identification and a payable decision are separate facts.
section(1293,'function idEvidence(b){','function cleanStatements(list)',part('evidence510.js'))
edit(1293,'vehicle:!!s.vehicle,call:!!s.call','vehicle:!!s.vehicle,shape510:!!s.shape510,call:!!s.call')
edit(1293,'known:!!e.known,actorKey:civicKeyText(e.actorKey)','known:!!e.known,contact510:!!e.contact510,fled338:int(e.fled338),actorKey:civicKeyText(e.actorKey)')
edit(1293,'linked:!!b.person,cleared:safeId(b.cleared)', 'linked:!!b.person,model510:int(b.model510,-1,-1,CAR.length-1),cleared:safeId(b.cleared)')
edit(1293,'id:int(t.id),person:safeId(t.person)', 'id:int(t.id),break510:!!t.break510,live510:!!t.live510,person:safeId(t.person)')
edit(1293,'if(active){l.trail.outfit=active.outfit;', 'if(active){l.trail.model510=active.model510;l.trail.color=active.color;l.trail.outfit=active.outfit;')
edit(1293,"if(!b.person||b.linked)return;", "if(!b.person||b.linked||!identified510(G.local.log.find(e=>e.id===b.id)))return;")
edit(1293,'const evidence={person,carId,outfit};e.status=idEvidence(evidence);', '''const seen=calls.some(s=>s.shape510)&&G.cars.find(c=>c.id===e.carId);
 const evidence={person,carId,outfit,model510:seen?seen.type:-1};e.status=idEvidence(evidence);
 if(!carId&&e.carId)e.vehicle=seen?CAR[seen.type].n:'';''')
edit(1293,'if(!person&&!outfit&&!carId){','if(!person&&!outfit&&!carId&&!seen){')
edit(1293,"...evidence,vehicle:carId?e.vehicle:'',color:carId?e.color:''", "...evidence,vehicle:e.vehicle||'',color:carId||seen?e.color:''")
edit(1293,'openSearch(b,e,false);','openSearch(b,e,false);if(e.fled338&&radio)G.local.trail.live510=true;')
edit(1293,'outfit:b.outfit,carId:b.carId,id:b.id,lost:0', 'outfit:b.outfit,carId:b.carId,model510:b.model510,color:b.color,id:b.id,lost:0')
section(1293,'  let ident=!!(direct&&!driver||r?.met', '  let call=!!(off||direct||staff', '''  const sight=view510(a,subject,carRef,direct&&!driver,!!r?.met,lot);''')
edit(1293,'call,person:ident,outfit,vehicle:!!carRef','call,...sight')
edit(1293,"l.bolos=l.bolos.filter(b=>b.person!==p.id&&(!c||b.carId!==c.id)&&!(matchesClothing(p.f,b.outfit)&&l.log.some(e=>e.id===b.id&&e.player===p.id)))", "l.bolos=l.bolos.filter(b=>b.person!==p.id)")
# Patrol re-acquisition requires repeated sight of this description, not a global locator.
edit(2412,'G.local.bolos.filter(followsNotice).sort(', 'G.local.bolos.filter(b=>match510(patrol,b)).sort(')
edit(2412,'if(!b)return;\n if(!G.heat||!followsNotice(G.local.trail))', 'if(!b||!acquired510(patrol,b))return;\n if(!G.heat||!followsNotice(G.local.trail))')
section(2412,'function identifyInPerson(){','function observeRoom(o,target,dt)', '')
edit(2842,"if(G.heat&&(G.officers.some(o=>!o.emerging&&aware(o,p,'',10))||police.some(b=>!b.vacant&&aware(b,p,'',9))))linkIdentity(c);c.s=0;", "c.s=0;")
edit(2930,"o.motion=0;G.officerOrdered=true;linkIdentity(vehicleNow);", "o.motion=0;G.officerOrdered=true;if(!inspected510(o,vehicleNow,dt))return false;")
edit(2930, 'if(speed>1.24||dist(o,q)>.92){o.order=0;', 'if(speed>1.24||dist(o,q)>.92){o.order=o.check=0;')
edit(2930,'const t339=tackle339(o,d);','const t339=G.local.trail?.person===p.id?tackle339(o,d):0;')
edit(2930,'if(d>1.27||!footSegment(o,p,o.lot,.22)){walkToward','if(d>1.27||!footSegment(o,p,o.lot,.22)){o.check=0;walkToward')
edit(2930,"if(G.local.trail?.outfit&&!G.local.trail.person){o.check=(o.check||0)+dt;if(o.check<1.72)return false;identifyInPerson()}return true", 'return inspected510(o,null,dt)')
edit(2930,'G.officers=G.officers.filter(o=>!o.done);', 'G.officers=G.officers.filter(o=>!o.done);if(!G.heat)return;')
# Prove who the bill belongs to. A plate/registration is useful for investigation, never personal points.
edit(2423,"const plate=e.statements.some(s=>s.filed&&!s.failed&&s.vehicle);\n const identified=e.known||plate&&e.registered;", "const identified=e.player===p.id&&identified510(e);")
edit(2423,"s.event.known=true;s.event.status='Driver identified", "s.event.known=true;s.event.contact510=true;s.event.status='Driver identified")
edit(2423,"const e=s.event;trafficFine(fix?30:e.charge,", "const e=s.event;if(!ticket510(s))return false;trafficFine(fix?30:e.charge,")
edit(2423,"const e=s.event;if(e.resolved)return;\n if(s.warning)", """const e=s.event;if(e.resolved)return;
 if(s.mine&&!ticket510(s)){e.status='Identification insufficient · no citation';e.resolved=true;return finishStop(s)}
 if(s.warning)""")
section(2423,' // The first offence still stands:', ' c.indicating=false;u.door=0;', ''' if(!e.resolved){
  const assessed=s.mine&&e.charge&&!faults296[e.kind]&&ticket510(s);
  if(assessed)addRoadTicket(s);
  e.resolved=true;e.status=kind+(assessed?' · citation issued':' · pursuit, no citation')
 }''')
edit(2423,'statements:e.statements.map(v=>({...v,person:v.person||known}))', 'statements:e.statements.filter(filed510).map(v=>({...v,person:v.person||known,shape510:true}))')
# Never promote an anonymous trail or every case against today's car into court charges.
section(2423,' let reasons=G.local.bolos.filter(b=>b.person===p.id||b.id===wanted?.id', ' const q=coords(outside());closeActivity();', ''' const reasons=G.local.bolos.filter(b=>b.person===p.id&&G.local.log.some(e=>e.id===b.id&&e.player===p.id&&identified510(e)));
 const order=priority112(),rows=order?file112().rows:[];
 if(!reasons.length&&!rows.length)return release510();
 const primary=reasons.find(b=>b.id===wanted?.id)||reasons.at(-1)||rows.at(-1);
 const latest=G.local.log.find(e=>e.id===primary.id);
 const level=cl(Math.max(1,...reasons.map(b=>b.level),...rows.map(r=>r.level)),1,5);
 const what=[...new Set([...reasons,...rows].map(b=>b.kind))].join(', ');
 const e={id:primary.id,kind:what,area:latest?.area||district(outside().x,outside().z),known:true,statements:latest?.statements||[],level};''')
# Clothing notice: the officer has to maintain sight of this resident, on foot, for the warning period.
edit(1535,'if(home||p.lot||d.billed){d.observed=0;', 'if(home||p.lot||p.ride||d.billed){d.observed=0;')
edit(1535,'if(!officer){d.seen=false;d.observed=0;return}\n if(!d.warning||!d.seen){', '''if(!officer||!view510(officer,p,null).person){d.seen=false;d.observed=0;return}
 if(!d.warning||!d.seen||d.unit510!==officer.id){
  d.unit510=officer.id;''')
