# Work within Mercy's existing patient records, clock, invoices and
# appointments. A quote must never consume a deductible or create a bill.
before(2423,part('regions120.js'))
edit(2423,'if(c.care)a.care=loadPlan(c.care);','if(c.body120)a.body120=readBody120(c.body120);if(c.care)a.care=loadPlan(c.care);')
edit(2423,'const needsCrutches=a=>!!careOf(a)?.aid;', 'const needsCrutches=a=>!!careOf(a)?.aid||mobility120(a);')
edit(2423,'const m={kind:v.kind,grade:', 'const m={insured120:int(v.insured120,0,0,50000),deduct120:int(v.deduct120,0,0,500),gross120:int(v.gross120,0,0,50000),kind:v.kind,grade:')
edit(2423,'let injury=Math.max(bio.injury||0,(100-hp)*.19)', 'let injury=Math.max(bio.injury||0,(100-hp)*.19,worst120(r.body120)*.154)')
edit(2423,"m.cost=planItems(m).reduce((s,[,n,price])=>s+n*price,0);return m", "const gross=planItems(m).reduce((s,[,n,price])=>s+n*price,0);return Object.assign(m,rate120(r.body120,gross))")
edit(2423,'r.visits=(r.visits||0)+1;', '''if(!legacy&&(me||r.body120))claim120(r.body120||body120(a),m,careTitle(m));
 r.visits=(r.visits||0)+1;''')
edit(2423,"join('')+timeFact('Total',money(m.cost))}", "join('')+(m.insured120?timeFact('Plan paid','−'+money(m.insured120)):'')+timeFact('Patient total',money(m.cost))}")
edit(2423,'function careClock(dt,sleeping){', 'function careClock(dt,sleeping){\n for(const a of people())if(!a.dead)rehabClock120(a,dt,sleeping===a);')
edit(2423,'if(!remaining(m)){\n   m.end=now();', '''if(!remaining(m)){
   if(r.body120)for(const part of r.body120.parts)if(part.at<=m.start)part.pain=0;
   m.end=now();''')
edit(2423,'if(a===p){driverInjury(c,a,damage,damage>=16,false,v);',"if(a===p){injury120(a,damage,'Traffic injury',true);driverInjury(c,a,damage,damage>=16,false,v);")
edit(2423,'if(knownActor(a))a.bio.injury=Math.max(a.bio.injury,damage*.23)', "if(knownActor(a)){injury120(a,damage,'Traffic injury',true);a.bio.injury=Math.max(a.bio.injury,damage*.23)}")
edit(2423,'if(knownActor(a)){a.bio.injury=Math.max(a.bio.injury,damage*.23);stress(10,a);', "if(knownActor(a)){injury120(a,damage,'Impact');a.bio.injury=Math.max(a.bio.injury,damage*.23);stress(10,a);")
edit(2863,'cruiseOff();p.hp=cl(p.hp-injury,0,100);', "cruiseOff();p.hp=cl(p.hp-injury,0,100);injury120(p,injury,'Collision',true);")
edit(790,'p.hp=Math.max(1,p.hp-damage);b.injury=',"p.hp=Math.max(1,p.hp-damage);injury120(p,damage,'Shark bite',false,true);b.injury=")
edit(1576,'p.hp=Math.max(1,p.hp-injury);p.bio.injury=', "p.hp=Math.max(1,p.hp-injury);injury120(p,injury,'Street incident');p.bio.injury=")
edit(1576,'p.hp=Math.max(1,p.hp-3);hurt=true', "p.hp=Math.max(1,p.hp-3);injury120(p,3,'Fall');hurt=true")
edit(2972,'if(needsCrutches(p)||p.bio.injury>9', 'if(needsCrutches(p)||legPain120(p)>55||p.bio.injury>9')
edit(2973,'let speed=(quiet52?', 'let speed=(1-legPain120(p)*.0029)*(quiet52?')
edit(2979,'p.bio.load+dt*.52', 'p.bio.load+dt*(.52+worst120(recordOf(p)?.body120)*.004)')
edit(1889,'q.total=routineTimes[q.kind]||Math.max(2.65,q.total||0);', "q.total=(routineTimes[q.kind]||Math.max(2.65,q.total||0))*(a===p&&['packUp','stove','desk','vanity','sink'].includes(q.kind)?1+handEffort120(a):1);")
edit(2554,'const form=bodyFit48=bodyForm48(', '''const patient120=!preview&&faceActors.get(f),medical120=patient120&&recordOf(patient120)?.body120;
 const form=bodyFit48=bodyForm48(''')
edit(2554,'foot[1]+=poseLift;if((skirt||shorts)', '''const region120=medical120?.parts?.[side<0?4:5];
  foot[1]+=poseLift;if(!region120?.loss&&(skirt||shorts)''')
edit(2554,'if(!skirt||hem>foot[1]-.05||leap||seated){', '''if(region120?.loss){if(!device120(knee,foot,region120,wide,true))continue}
  else if(!skirt||hem>foot[1]-.05||leap||seated){''')
edit(2554,'if(poseLift){heelMesh', 'if(region120?.pain>28&&!region120.loss&&!simple)brace120(knee,foot,wide,true);\n  if(poseLift){heelMesh')
edit(2554,'link(elbow,hand,.081*sleeveWidth,bareArms?skin:sleeve,.054*wide,7);','''const arm120=medical120?.parts?.[side<0?2:3];
  if(arm120?.loss){device120(elbow,hand,arm120,wide,false);continue}
  link(elbow,hand,.081*sleeveWidth,bareArms?skin:sleeve,.054*wide,7);if(arm120?.pain>26&&!simple)brace120(elbow,hand,wide,false);''')
edit(2423,"let b=tabs({plan:'Care',daily:'Self-care',kit:'Supplies',bill:'Bills'}", "if(t==='regions'||t==='cover120')return clinic120(o,r);\n let b=tabs({plan:'Care',daily:'Self-care',kit:'Supplies',bill:'Bills'}")
edit(2423,"return panel('Health',esc(p.f.name)", "if(t==='plan'||t==='bill')b=(t==='plan'?b+portal120(r):b+coverLink120(r));\n return panel('Health',esc(p.f.name)")
edit(1650,"function healthSummary(){let b=p.bio;", "function healthSummary(){let b=p.bio;if(mobility120(p))return 'Mobility support · see Health → Body map for rehabilitation and fittings.';")
edit(1551,'<h2>Water &amp; power</h2>','<h2>Recovery &amp; coverage</h2><p>Health → Body map shows injuries per region. Sleep, care and rehab take city time. Severe accidents may result in a lasting disability. Mercy offers aid and fitting appointments. Open Health → Medical coverage for individual seven-day policies and claims. This fictional system is separate from vehicle insurance.</p><h2>Water &amp; power</h2>')
edit(286,'</style>',part('regions120.css')+'\n</style>')