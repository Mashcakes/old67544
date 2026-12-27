# Retain the room, officer, assignment and walks through the handoff. No
# separate custody cutscene and no second instance of the patrol driver.
edit(2423,'function closeActivity(){','function closeActivity(escort525=false){')
edit(2423,"p.armor=0;p.lot='';p.q=[];", "p.armor=0;if(!escort525)p.lot='';p.q=[];")
edit(2423,'G.access=null;guests=[];walkTarget=null;runAnim=jump=jumpV=0;camMode=0;camPitch=.26;camZoom=1;', 'G.access=null;walkTarget=null;runAnim=jump=jumpV=0;if(!escort525){guests=[];camMode=0;camPitch=.26;camZoom=1}')
edit(2423,' const q=coords(outside());closeActivity();Object.assign(p,q);if(unit)unit.escort384=G.officers.find(o=>o.unit===unit.id&&!o.down);', ''' const o=unit&&G.officers.find(o=>o.unit===unit.id&&!o.down&&o.lot===p.lot);
 const walk=!!(o&&p.lot&&L[p.lot]?.entry),q=walk?coords(p):coords(outside());closeActivity(walk);Object.assign(p,q);if(unit)unit.escort384=o;''')
edit(2423,"if(knownActor(a)){a.lot='';a.where='station';a.flavor='In police transport';", "if(knownActor(a)){if(!here||!unit?.escort384?.lot)a.lot='';a.where='station';a.flavor='In police transport';")
edit(2423,'  if(z.intake203)c.intake203=true;', '''  if(c.stage==='transit'&&c.ride&&z.walk525?.unit===c.ride){
   const o=z.walk525;
   if(Number.isFinite(o.x)&&Number.isFinite(o.z))c.walk525={unit:c.ride,x:o.x,z:o.z,a:num(o.a),ph:num(o.ph),side:o.side===1?1:-1,lot:own(L,o.lot)&&L[o.lot].entry?o.lot:''}
  }
  if(z.intake203)c.intake203=true;''')
edit(2423,' return {...c,people}\n}', ''' const cases=c.cases.map(d=>{
  const t=d.stage==='transit'&&tripsToStation.get(d.id),o=t?.approach384&&t.staff384;
  if(!o||d.key!==personalId())return d;
  return {...d,walk525:{...coords(o),lot:o.lot,unit:o.unit,a:o.a,ph:o.ph,side:o.side}}
 });
 return {...c,people,cases}
}''')
edit(2423,' const resume=c.booking===d.id,officer=c.escort384||', ''' const saved=d.walk525;delete d.walk525;
 const escort=a===p&&saved?.unit===c.id&&saved.lot===a.lot&&dist(a,saved)<14&&
  (!a.lot?dist(c,a)<450:dist(c,L[a.lot].entry)<450&&!indoorBlocked(saved.x,saved.z,.28,a.lot))?{...saved,f:driverOf(c),hp:100,emerging:0,motion:0}:null;
 if(a===p&&a.lot&&!escort&&!c.escort384){Object.assign(a,freeFoot(L[a.lot].entry||c));a.lot=''}
 const resume=c.booking===d.id,officer=c.escort384||escort||''')
edit(2423,'if(knownActor(a)&&a.ride!==c.id&&dist(c,a)>1.45){','if(knownActor(a)&&a.ride!==c.id&&(a.lot||officer&&a===p||dist(c,a)>1.45)){')
edit(2423,'t.staff384=officer&&!officer.lot?officer:null;', '''t.staff384=officer&&officer.lot===a.lot?officer:null;
  if(t.staff384){officer.path=officer.endPath=null;officer.order=0;officer.motion=0;t.front525=!!a.lot&&dist(officer,door)<dist(a,door)}''')
edit(2423,'if(a===p){camYaw=c.a;camHold=0}', 'if(a===p&&!a.lot){camYaw=t.approach384?angle(a,c):c.a;camHold=0}')
edit(2423,'if(wardClock202(dt)||insideAction(dt))return;runAnim=0;walkTarget=null;', 'if(wardClock202(dt)||insideAction(dt))return;if(!tripsToStation.get(courtFor(p)?.id)?.approach384)runAnim=0;walkTarget=null;')
edit(2412,'function embark384(t,a,dt){',part('walk525.js')+'\nfunction embark384(t,a,dt){\n if(t.staff384&&a===p)return toCruiser525(t,a,dt);')
# A lane route can carry the car beyond the end of an old local maneuver.
# Do not reverse the trip to replay a stale turn when the lane route ends.
edit(2423,'  if(!follow384(c,dock,dt,dist(c,dock),true)&&!followPlan(c,t,dt)){', '''  if(t.plan?.length&&dist(c,t.plan[0])>2)t.plan=null;
  if(!follow384(c,dock,dt,dist(c,dock),true)&&!followPlan(c,t,dt)){''')
