# Keep the EMS report with the existing patient and bill. New fields are
# optional for old saves. Only the originally assigned unit can file it.
before(2423,part('chart319.js'))
edit(2423,'unit316:int(x.unit316,0,0,999),radio:', 'unit316:int(x.unit316,0,0,999),chart319:readChart319(x.chart319),radio:')
edit(2423,'staff316(v);runs201.set(key,v);','staff316(v);startChart319(v);runs201.set(key,v);')
edit(2423,'transition316(v);q.age=0;', 'transition316(v);report319(v);q.age=0;')
edit(2423,'beginCare(a,true,q.reason,false,true)', 'beginCare(a,true,q.reason,false,q)')
edit(2423,'if(transfer){m.ambulance201=true;', 'if(transfer){m.ambulance201=true;m.chart319=readChart319(transfer.chart319)||{unit:int(transfer.unit316,0,0,999)};')
edit(2423,'readVisit220(m,v);if(v.ambulance201)', 'readVisit220(m,v);if(v.chart319)m.chart319=readChart319(v.chart319);if(v.ambulance201)')
edit(2423,'if(c.bill)a.bill=loadPlan(c.bill);', 'if(c.bill)a.bill=a.care&&a.care.start===c.bill.start?a.care:loadPlan(c.bill);')
edit(2423,"timeFact('EMT · driver',esc(crew[0].name))", "timeFact('EMT · driver',crew[0].name)")
edit(2423,"timeFact('Paramedic',esc(crew[1].name))", "timeFact('Paramedic',crew[1].name)")
edit(2423,'+crewCard316(v)+', '+crewCard316(v)+patient319(v)+')
# If a bus or a pedestrian holds the lane, don't phase through them. Allow
# the player to take a timed alternate approach, retaining loading & handoff.
edit(2423,"if(hit.what==='Traffic'&&v.wait>.8&&!g.pass162)","if(hit.what==='Traffic'&&!g.pass162&&q.speed>1.25)")
edit(2423,"if(v.wait<5||hit.what==='Pedestrian'||hit.what==='Bus')clear=Math.min(clear,hit.gap);\n      if(clear<.12)v.wait+=d", """clear=Math.min(clear,hit.gap);
      if(clear<.12){
       v.wait+=d;
       if(v.wait>=6&&v.wait-d<6&&a===p)toast('Blocked route · EMS details for alternate access.');
       if(v.wait>14&&a!==p){v.q.chart319.divert=true;step201(v);continue}
      }else v.wait=0""")
edit(2423,"wait>.8?'Waiting for a clear lane'", "wait>=6?'Blocked · Open EMS details':wait>.8?'Waiting for a clear lane'")
edit(2423,'admit220(a,m,r,legacy);', '''admit220(a,m,r,legacy);
 if(!legacy){const file=m.chart319??={};file.arrival=reading319(a,m)}''')
edit(2423,'m.zone220=wardRegion202(a);', 'm.zone220=wardRegion202(a);')
edit(2423,'if(a!==p)return;\n delete r.triage220;', '''if(a!==p&&m.stay)return;
 delete r.triage220;''')
edit(2423,'m.pack220=now()+minutes/60;Object.assign', 'm.pack220=now()+(a===p?minutes/60:.7);Object.assign')
edit(2423,'if(m.pack220&&now()>=m.pack220&&!m.alert220&&me)', 'if(m.pack220&&now()>=m.pack220&&!m.alert220&&me&&!was)')
edit(2423,'const delta=dt*(sl?1.28:1)*(m.pack220?.34:1),previous=m.progress;', '''const delta=dt*(sl?1.28:1)*recovery319(m,a,sl),previous=m.progress;''')
edit(2423,"if(was&&!m.stay&&!detained(k)){if(m.loan220)m.aid=true;resumeCitizen", """if(was&&!m.stay&&!detained(k)){
   if(!me&&m.pack220)counter319(r,k,m);
   if(m.loan220&&!m.pack220)m.aid=true;
   if(m.chart319)m.chart319.release=reading319(a,m);
   resumeCitizen""")
edit(2423,"if(m.rounded202&(1<<i))return;", "if(m.rounded202&(1<<i))return;\n if(i===1&&m.review220&&a!==p)decision319(a,m);")
edit(2423,'if(m.pack220)return pending220(m);', 'if(m.pack220)return pending220(m);')
edit(2423,'const needs=m.review220&&!m.surgery220,open=', 'const needs=m.review220&&!m.surgery220&&!m.chart319?.rehab,open=')
edit(2423,"const note=m.surgery220?'Surgical repair complete", "const note=m.chart319?.rehab?'Rehabilitation chosen · continue mobility care.':m.surgery220?'Surgical repair complete")
edit(2423,"btn('Surgical consultation',()=>surgical220(m),'fill',!!p.q.length,'care')", "btn('Surgical consultation',()=>surgical220(m),'fill',!!p.q.length,'care')+btn('Choose rehabilitation',()=>rehab319(m),'fill',!!p.q.length,'body')")
edit(2423,'&&m.review220&&!m.surgery220&&!m.walk202', '&&m.review220&&!m.surgery220&&!m.chart319?.rehab&&!m.walk202')
edit(2423,'m.surgery220=true;m.stay=Math.max(4,m.stay+2);', '(m.chart319??={}).surgery=now();m.surgery220=true;m.stay=Math.max(4,m.stay+2);')
edit(2423,'m.pack220=0;m.filled220=m.progress;m.aid=m.loan220;', 'm.pack220=0;m.filled220=m.progress;m.aid=m.loan220;\n   (m.chart319??={}).rx=now();complete319(m,"pickup");')
edit(2423,'+wardExtra220(m)+medicalProgress(m)', '+wardExtra220(m)+summary319(m)+medicalProgress(m)')
edit(2423,"const note=[ache,quote.ill>0?'Feeling unwell':''].filter(Boolean).join(' · ');", "const note=[ache,quote.ill>0?quote.ill>=13?'Chills & fatigue':'Low energy':''].filter(Boolean).join(' · ');")
edit(2423,'function medicalProgress(m){if(m.pack220)', 'function medicalProgress(m){if(m.pack220)')
edit(2423,"const quote=makeCarePlan(p,true),estimate=", "const quote=makeCarePlan(p,true,p.bio.ill>25?'illness':'injury'),estimate=")
edit(286,'</style>',part('chart319.css')+'\n</style>')
