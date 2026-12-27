# A treatment interruption leaves the same incident open. No clinic alert,
# automatic booking on discharge, teleported unit or tracking the patient.
edit(1293,'statement531:!!e.statement531,','statement531:!!e.statement531,return537:e.return537===true,')
edit(2432," if(r.care?.stay&&e.level>1)",""" if(e.physical530&&(a?.down||a?.ward||r.rescue201||r.care?.stay)){
  e.return537=true;e.status='Contact postponed · case open';e.outcome=now()+Math.max(.35,r.care?.stay||0);return
 }
 if(r.care?.stay&&e.level>1)""")
edit(2432,"e.status='Identified · awaiting officer contact';return", "if(e.physical530)e.return537=true;e.status='Identified · awaiting officer contact';return")
edit(2432,' beginBooking(e.actorKey,e,Math.max(1,e.level),car);',' delete e.return537;beginBooking(e.actorKey,e,Math.max(1,e.level),car);')
edit(2432," if(!scene&&!inFacility())streetIncidentClock(area);", " if(!scene&&!inFacility()&&!recognise537())streetIncidentClock(area);")
edit(2432,'function stepScene(dt){', '''// Only on the street, on the same plane, with a clear fresh view. The
// original witness had to identify the person, not just describe clothing.
function recognise537(){
 if(p.lot||G.heat||!G.flags.streetLife||watching||localUnit||interview531||exchange||playerStop()||G.accident||p.armed)return false;
 for(const e of G.local.log){
  if(!e.return537||!e.physical530||e.resolved||!e.reported||e.target!==p.id||e.player||!e.known||now()-e.at>48||e.at>now())continue;
  const a=actorFor(e.actorKey);
  if(!a||!knownActor(a)||!availableForScene(a)||a===p||a.lot||a.seated||a.sleeping||a.q?.length||speakingWith(a)||journeys65.has(a)||callerBusy(a)||dist(a,p)>58||careOf(a)?.stay||recordOf(a)?.rescue201)continue;
  if(!e.statements.some(w=>w.person&&!w.last536&&filed510(w)))continue;
  for(const c of G.cars){
   if(c.type!==8||dist(c,a)>11||abs(c.s)>7||!availableBeat425(c)||!samePlane321(c,a)||!view510(c,a,null).person||!aware(c,a,'',11))continue;
   const fix=coords(a);
   scene={age:0,limit384:27,stage:'run',runTo:fix,fix537:fix,indoor:'',event:e,actor:a,kind:e.kind,area:e.area,target:e.target,started:e.at};
   a.target=a.path=null;a.motion=0;prepareUnit(c);c.response=true;localUnit=c;e.outcome=0;
   e.status='Officer following up';delete e.return537;saveTimer=38;return true
  }
 }
 return false
}
function stepScene(dt){''')
edit(2432,' if(!o){unitTick(c,dt,s.getaway||e);return}', ' if(!o){unitTick(c,dt,s.getaway||s.fix537||e);return}')
edit(2432,' if(s.stage===\'run\'&&dist(s.runTo,a)>.25)', ''' if(s.fix537&&(a.lot||a.ride||dist(a,s.fix537)>3.2)){finishScene();return}
 if(s.stage==='run'&&dist(s.runTo,a)>.25)''')
edit(2432,'if(s.stage===\'run\'&&dist(s.runTo,a)>.25)',"if(!s.fix537&&s.stage==='run'&&dist(s.runTo,a)>.25)")
edit(2432,'return {id:e.id,unit:localUnit?.id,stage:s.stage,age:s.age,runTo:s.runTo,','return {id:e.id,unit:localUnit?.id,stage:s.stage,age:s.age,runTo:s.runTo,seen537:!!s.fix537,')
edit(2432,'if(!e||e.at>now()||now()-e.at>4)return;', '''const again=v.seen537===true&&e?.known&&e.reported&&e.statements.some(w=>!w.last536&&w.person&&filed510(w));
 if(!e||e.at>now()||now()-e.at>(again?48:4))return;''')
edit(2432,'dist(a,p)>85||dist(a,e)>36','dist(a,p)>85||!again&&dist(a,e)>36')
edit(2432,' if(v.ask>0)scene.askLeft536=', ''' if(again)scene.fix537=scene.runTo=coords(a);
 if(v.ask>0)scene.askLeft536=''' )
# Post-treatment walking keeps the actual crutch cadence through boarding.
edit(2412,'const o=t.staff384,c=t.c,pace=1.64,inside=a.lot,sep=', 'const o=t.staff384,c=t.c,pace=needsCrutches(a)?.87:1.64,inside=a.lot,sep=')
edit(2412,'  if(b===p){const moved=dist(from,b);', '''  if(b===a&&a!==p&&needsCrutches(a))a.motion=dist(from,b)>.0001?.8:0;
  if(b===p){const moved=dist(from,b);''')
