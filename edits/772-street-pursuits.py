# The encounter has a physical position, not a second menu on the HUD.
before(2423,part('contact772.js')+'\n'+part('chase772.js'))
edit(286,'</style>',part('encounter772.css')+'\n</style>')
unique690('if(private742())return lens742(private742());','if(private742())return lens742(private742());\nif(!watching&&dialogue?.risk771&&contactLens772(dialogue))return;')
unique690('if(!d||d.phone||!opt.cuts145||camMode||d.walk', 'if(!d||d.risk771||d.phone||!opt.cuts145||camMode||d.walk')
unique690('if(farewell)toast(shortName(d.a)+\': \'+farewell)', '''if(d.risk771)leave772(d);
 if(farewell)toast(shortName(d.a)+': '+farewell)''')
unique690("if(!scene&&!dialogue?.risk771&&!inFacility()", "if(!scene&&!dialogue&&!inFacility()")
unique690('if(s.target||s.partner||s.driverCar||dist(a,q)>1.63)return false;', '''if(s.target&&tail771(s)&&!s.driverCar&&!s.followed772&&follow772(s,dt))return true;
 if(s.target||s.partner||s.driverCar||dist(a,q)>(s.style==='armed771'?3.27:1.63))return false;''')
unique690('if(!b||!aware(a,q,p.lot,2.3))return false;', "if(!b||!aware(a,q,p.lot,s.style==='armed771'?3.4:2.3))return false;")
unique690('return plan.watch<plan.delay', '''if(plan.noticed&&v&&s.style==='armed771'&&plan.watch>=plan.delay){commitLocal(s);return true}
 return plan.watch<plan.delay''')
unique690('const a=r.friend||ally745(s)||', 'const a=r.friend&&r.friend!==s.actor?r.friend:ally745(s)||')
unique690('if(!deciding()||scene!==s||unavailable(a))return;', 'if(!deciding()||scene!==s||unavailable(a))return;s.near771=shortName(a);s.back771=true;')
unique690("if(!s||!deciding()||dialogue?.risk771===s)return;", "if(!s||!deciding()||dialogue?.risk771===s)return;\n if(incoming)forgetHello();")
unique690("if(reply==='leave'&&!car()&&!p.down)distance745(s.actor);", "if(reply==='leave'&&!car()&&!p.down&&runAnim<.1&&dist(a,p)<3.62)distance745(s.actor);")
unique690('if(s.driverCar)return true;\n if(!aware(a,p,p.lot,8.2))', '''if(s.driverCar)return true;
 if(s.style==='armed771'&&s.age>2&&dist(p,a)<2&&s.age>=(s.warn772||0)){s.warn772=s.age+3;a.react='aim662';a.reactUntil=worldTime+1;if(dialogue&&!dialogue.next)beat771(dialogue,'Don’t come any closer. I said, stay back!',replies771(s,dialogue))}
 if(!aware(a,p,p.lot,8.2))''')
unique690('if(s.age<1.28)return;s.stage=\'run\';if(dist(a,door)<.62)', "if(s.age<1.28)return;s.stage='run';if(dist(a,door)<.62&&outside772(s))return;if(dist(a,door)<.62)")
unique690("!a.medic557&&!guests.includes(a)&&!r.care", "!a.medic557&&!a.guest772&&!guests.includes(a)&&!r.care")
unique690('function registerVisitor(a){','function registerVisitor(a){\n if(a.source&&actorFor(personKey(a))?.guest772)return false;')
unique690('if(e!==scene?.event||p.lot||localUnit)return;', 'if(e!==scene?.event||p.lot&&!scene.door772||localUnit)return;')
unique690('if(p.lot||dist(p,a)>85||a.down||a.dead||a.gone&&!s.getaway||s.age>(s.limit384||34))', 'if((p.lot&&p.lot!==s.door772)||dist(outside(),a)>(s.getaway?182:118)||a.down||a.dead||a.gone&&!s.getaway||s.age>(s.limit384||34))')
unique690("if(o&&dist(o,a)<8&&v)v.stopFor=worldTime+5", "if(o&&dist(o,a)<8&&v)stopCar772(s,v,o,dt)")
unique690("if(!s.fix537&&s.stage==='run'&&dist(s.runTo,a)>.25){walkToward(a,s.runTo,dt,3.37)}else a.motion=0;", "if(!s.fix537&&s.stage==='run')run772(s,dt,c,o);else a.motion=0;")
unique690('if(!o){unitTick(c,dt,s.getaway||s.fix537||e);return}', '''if(!o){unitTick(c,dt,s.getaway||s.fix537||last772(s,c,e));return}''')
unique690('if(interview531?.ask536===s)answer531(interview531,false);\n if(s.stage===\'settled\')', '''if(interview531?.ask536===s)answer531(interview531,false);
 if(s.stage==='drive'){if(dist(a,o)>4)walkToward(o,a,dt,3.72,3);else{o.a=angle(o,a);o.motion=0}return}
 if(s.stage==='settled')''')
unique690('}else walkToward(o,a,dt,4.05,.64)', '''}else{
  const goal=last772(s,o,s.fix537||e);
  if(dist(goal,o)<.82&&dist(o,a)>2.4){o.motion=0;o.a+=1.5*dt;s.lost772=(s.lost772||0)+dt;if(s.lost772>5.8)finishScene()}
  else walkToward(o,goal,dt,4.34,.64)
 }''')
unique690("s.stage==='settled'?'Stopped':witnessPrompt()?'9 · Report':s.event.playerReport?'Reported':''", "s.stage==='settled'?'Stopped':witnessPrompt()?'9 · Report':s.yield772?'Surrendering':s.stage==='run'?'Fleeing':s.event.playerReport?'Reported':''")
unique690('if(localUnit)departUnit(localUnit);\n responseWalker=localUnit=scene=null;', '''if(a.guest772&&!a.inCustody){a.base=a.z;a.lo=a.x-46;a.hi=a.x+46;a.pause=0;a.walkAwayAt=worldTime+28}
 if(localUnit)departUnit(localUnit);
 responseWalker=localUnit=scene=null;''')
unique690('if(walkers[i].walkAwayAt<worldTime&&!isSceneActor(walkers[i]))walkers.splice(i,1)', '''if(walkers[i].walkAwayAt<worldTime&&!isSceneActor(walkers[i])){
  const a=walkers[i];if(a.guest772){if(a.inCustody||a.inCare||a.down||a.ride||!p.lot&&dist(p,a)<114||callerBusy(a)||speakingWith(a))continue;delete a.guest772}
  walkers.splice(i,1)
 }''')
unique690('h+=test771(o,quick)+debug745(quick);','h+=test771(o,quick)+status772()+debug745(quick);')
