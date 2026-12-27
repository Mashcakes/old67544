# Keep the attack and the immediate breakaway on the same local incident.
# This is not a personal immunity timer or a change to the wanted system.
before(1576,part('defense530.js'))
edit(1576,"if(d>1.74||!aware(a,p,p.lot,2)){walkToward(a,p,dt,p.lot?1.8:3.25,1.2)","if(d>(physical530(s)?1.18:1.74)||!aware(a,p,p.lot,2)){walkToward(a,p,dt,p.lot?1.8:3.25,physical530(s)?.96:1.2)")
edit(1576,"a.moving=a.motion=0;a.a=angle(a,p);a.react='talk';a.reactUntil=worldTime+13;", "a.moving=a.motion=0;a.a=angle(a,p);a.react=physical530(s)?'reach':'talk';a.reactUntil=worldTime+13;")
edit(1576,' if(other&&other[2])rows.push(other);',""" if(!s.speaking112&&ready530(s))rows.splice(1,0,['e','Defend yourself',()=>{if(scene===s)respondTarget('defend')}]);
 if(other&&other[2])rows.push(other);""")
edit(1576," if(!deciding())return;\n if(reply==='talk'", " if(!deciding())return;\n const guard530=reply==='defend'&&ready530(scene);if(reply==='defend'&&!guard530)return;\n if(reply==='talk'")
edit(1576,"reply==='give'||reply==='talk'&&Math.random()>odds||grab&&reply!=='talk'&&Math.random()>", "reply==='give'||(reply==='talk'||guard530)&&Math.random()>odds||grab&&!guard530&&reply!=='talk'&&Math.random()>")
edit(1576,"const status=biasIncident(s)?", "const status=guard530&&!loss?'Tried to break away':biasIncident(s)?")
edit(1576,' attachOffender(s.event,a);personalFallout(a,p);', ''' attachOffender(s.event,a);
 if(physical530(s)){
  const e=s.event;e.physical530=true;e.victimKey=personalId();
  s.contact530=reply!=='give'&&(reply!=='talk'||loss)&&dist(a,p)<1.53;
  if(s.contact530){a.react='reach';a.shout=''}
  if(guard530)guardStep530(guard530)
 }
 personalFallout(a,p);''')
edit(1576," if(knownActor(s.actor))relation(s.actor.id).giveSpace=", " if(!s.event?.physical530&&knownActor(s.actor))relation(s.actor.id).giveSpace=")
edit(2432," const r=relation(a.id,v.id);if(!r.met)return;", """ const r=relation(a.id,v.id);if(!r.met)return;
 if(v===p&&scene?.actor===a&&scene.event?.physical530){
  // A safety separation isn't a slight by the person who was attacked.
  // Respect any independent boundary that was already in place.
  if(!(r.giveSpace>now()))r.giveSpace=scene.event.apart530=now()+72;
  r.nextHello=Math.max(r.nextHello||0,r.giveSpace);cancelDates(a);
  if(recordOf(p).trusted===a.id)recordOf(p).check=0;
  return
 }""")
edit(1293,'property52:readLoss52(e.property52),', '''physical530:!!(e.physical530&&!e.player&&safeId(e.target)&&civicKeyText(e.actorKey)),defended530:!!e.defended530,apart530:num(e.apart530),property52:readLoss52(e.property52),''')
edit(1411,"const line=r.giveSpace>now()?'They have asked for space.'", "const line=apart530(a,r)?'Keeping my distance after the incident.':r.giveSpace>now()?'They have asked for space.'")
edit(1654,"if(r.giveSpace>now())return 'Needs some space';", "if(apart530(a,r))return 'Keeping apart for safety';if(r.giveSpace>now())return 'Needs some space';")
edit(1654," else if(r.giveSpace>now())talkBeat(d,'I’d rather", " else if(known&&apart530(a,r))talkBeat(d,'I was out of line. I’ll leave you alone.',[['Leave','bye']],'boundary');\n else if(r.giveSpace>now())talkBeat(d,'I’d rather")
edit(1654," const greeting=personalGreeting(a,r);if(greeting)return greeting;", """ if(apart530(a,r))return 'I was out of line. I’ll leave you alone.';
 const incident=recentShock(a);
 if(incident?.physical530&&incident.statements.some(w=>w.id===a.id&&!w.failed))return 'I saw what happened. Are you okay? I can stay with you.';
 const greeting=personalGreeting(a,r);if(greeting)return greeting;""")
# Both the direct response and ordinary fists go through the existing contact
# timing, recipient, reach, obstruction and separation checks. No kit change.
edit(2413," if(p.armed){strike515=null;p.armed=false;", " if(strike515?.guard530){strike515=null;return}\n if(p.armed){strike515=null;p.armed=false;")
edit(2413," if(!p.armed||inFacility())return '';", " if(strike515?.guard530)return 'strike515';\n if(!p.armed||inFacility())return '';")
edit(2795,'closeKit515()?movePose()', 'closeKit515()||strike515?.guard530?movePose()')
edit(2795,'p.armed?movePose()', 'p.armed||strike515?.guard530?movePose()')
edit(2981,'camMode===1&&!p.armed&&!swimming()', 'camMode===1&&!p.armed&&!strike515?.guard530&&!swimming()')
edit(2413,'||!closeKit515()||armedWeapon()!==s.k||held339()', '||(s.guard530?p.armed||p.ride||!s.done&&!active530(s.guard530):!closeKit515()||armedWeapon()!==s.k)||held339()')
edit(2413," if(s.done)return;\n const h=s.hit,a=h?.a;", " if(s.done)return;\n if(s.guard530)p.a+=ad(p.a,s.yaw)*cl(dt*18,0,1);\n const h=s.hit,a=h?.a;")
edit(2413," if(!final||abs(ad(s.yaw,final.yaw))>.31", " if(!final||final.kind!=='car'&&!clear530(p,a)||abs(ad(s.yaw,final.yaw))>.31")
edit(2413,"  hurtCivilian(q,pulse?25:k==='fists'?12:17);", "  if(k==='fists'&&active530(q))return separate530(q);\n  hurtCivilian(q,pulse?25:k==='fists'?12:17);")
edit(2432,' if(s.stage===\'take\'&&s.age>1.18){', ''' if(s.contact530&&!active530(a))s.contact530=false;
 if(s.stage==='take'&&s.age>1.18){''')
edit(2423," if(s.age<1.28)return;s.stage='run';", " if(s.contact530&&!active530(a))s.contact530=false;\n if(s.age<1.28)return;s.stage='run';")
