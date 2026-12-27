# Never mint an officer or cruiser in response to an incident. Civilian
# traffic density, pooled patrols, and units assigned to a call are distinct.
after(2412,part('radio384.js'))
edit(2412,'!!c&&c.type===8&&!c.removed&&c.hp>0&&!c.response&&!c.pursuit&&!c.serviceRide&&c!==car()&&occupiedCar(c)', '!!c&&c.type===8&&!!c.patrol&&!c.removed&&!c.stolen&&!c.pilot&&!c.stored&&!c.booking&&!c.returnNav&&!c.flooded&&c.hp>0&&c.fuel>0&&!c.response&&!c.pursuit&&!c.serviceRide&&c!==car()&&occupiedCar(c)')
edit(2412,' c.fromBeat=!!c.patrol&&!c.transient;', ''' plans384.delete(c);c.blocked=0;delete c.reconsider;delete c.taking88;circleRuns89.delete(c);carCuts143.delete(c);
 c.fromBeat=!!c.patrol&&!c.transient;''')
edit(2412,' if(c.post296)release296(c);', ''' if(c.post296)release296(c);
 plans384.delete(c);
 if(recall384(c))return;''')
edit(2412,' inspection=null;patrolScan=0;', ''' inspection=null;patrolScan=0;returning384.clear();nextCall384=0;
 // Old saves without a fleet used to generate cars on each load. Only
 // migrate that format once. A damaged, stolen or unavailable unit counts.
 for(const c of G.cars)if(c.type===8&&c.patrol&&c.offShift61){c.removed=false;delete c.offShift61}
 if(G.roster384||G.cars.some(c=>c.type===8&&c.patrol))return;''')
edit(2412,'[...police,inspection?.c,localUnit,...streetStops.map(s=>s.unit)]','[...police,inspection?.c,localUnit,...streetStops.map(s=>s.unit),...returning384.keys()]')
edit(2412,'response:false,vacant:false,s:0,nav:null,plan:null','response:false,vacant:false,s:c.s,nav:null,plan:null')
edit(1095,'cars:saveFleet().map(savedCar147),roadside:', 'cars:saveFleet().map(savedCar147),roster384:true,radio384:saveRadio384(),yield384:!!G.surrender,officers:[],roadside:')
after(1075,'g.roster384=!!raw.roster384;g.radio384=arr(raw.radio384).slice(0,48);g.yield384=raw.yield384===true;')
edit(1029,'g.search=num(raw.search,g.heat?20:0,0,100)', 'g.search=num(raw.search,g.heat?20:0,0,155)')
edit(2412,'plans384.delete(c);c.blocked=0;', 'plans384.delete(c);delete c.pad384;delete c.after384;c.blocked=0;')
after(1501,'restoreRadio384();')
edit(2899,'if(c.deck88)return;delete c.taking88;', 'if(c.patrol||c.deck88)return;delete c.taking88;')
edit(2899,' if(!G.flags.traffic)return motorStep139(dt);','')
edit(2899,'if(c.ai&&!c.removed&&!c.own&&!c.response', 'if(c.ai&&!c.patrol&&!c.removed&&!c.own&&!c.response')
edit(2899,'  return\n }\n for(const c of G.cars)if(c.offShift61){', ' }\n for(const c of G.cars)if(c.offShift61&&(c.patrol||G.flags.traffic)){')
edit(2899,'if(dist(c,p)>189&&!blockedAt(c,c.x,c.z,c.a))','if((c.patrol||dist(c,p)>189)&&!blockedAt(c,c.x,c.z,c.a))')
edit(2899,'if(c.stall>13&&dist(c,p)>205)', 'if(!c.patrol&&c.stall>13&&dist(c,p)>205)')
edit(2899,'c.stall>9.4&&dist(c,p)<145', 'c.stall>9.4&&(c.patrol||dist(c,p)<145)')
edit(2985,'if(G.town.orders.length||returning356.size)', 'if(p.lot&&G.heat)trafficTick(dt);\nif(G.town.orders.length||returning356.size)')
# Keep the existing traffic stop, driver handover, investigation and booking
# pipelines. A free unit must be physically available for each one.
section(2930,'function spawnUnit(target,i){','function sendOfficer(c){','')
edit(2930,' if(c.post296&&hold296(c,dt,target))return;', ''' if(c.post296&&hold296(c,dt,target))return;
 if(c.hp<=0||c.removed||c.fuel<=0){c.s=0;c.braking=true;return}''')
edit(2930," if(c.duty==='park'){", " if(c.duty==='respond'&&follow384(c,target,dt,d))return;\n if(c.duty==='park'){")
edit(2930,'if(c.blocked>2.15){c.duty=\'park\';return}', "if(c.blocked>2.15&&d<54){c.duty='park';return}")
edit(2930,'if(abs(turn)>.54)v=', 'if(c.response||!freshContact()||G.surrender)v=Math.min(v,cl(d*.48,1.2,16),Math.max(0,crossingGap(c)));if(abs(turn)>.54)v=')
edit(2930,'let deployed=police.filter(c=>!G.officers.some(o=>o.unit===c.id&&o.down)).length;', 'let deployed=police.filter(c=>c.hp>0&&!c.removed&&c.fuel>0&&!c.post296&&!G.officers.some(o=>o.unit===c.id&&o.down)).length;')
edit(2930,'callUnit(police.length);','call384(target);')
edit(2930,'G.search=64;G.heat=6;G.local.trail=null;', 'G.search=64;G.heat=6;')
edit(2930,'if(!freshContact())policeNear=999;', '''if(!freshContact())policeNear=999;
  if(G.surrender&&!deployed&&!police.length&&!G.cars.some(onBeat)){G.surrender=false;toast('No patrol available. Arrange another surrender from Reports.')}
  if(G.surrender&&worldTime-(G.wait384??=worldTime)>130){G.surrender=false;delete G.wait384;toast('Dispatch lost contact. Arrange another surrender from Reports.')}
  if(!G.surrender)delete G.wait384;''')
edit(1300,'if(G)delete G.watch296;', 'if(G){delete G.watch296;delete G.wait384;nextCall384=0;}')
edit(3031,"if(G.heat&&c)help=advisory296(c)||help;", "if(G.heat&&c)help=advisory296(c)||help;if(G.surrender&&G.heat)help=arrival384();")
edit(2423,' let c=closestBeat(aim,63);\n if(!c){c=spawnUnit(aim,0);if(!c)return;G.cars.push(c)}', ''' if((e.next384||0)>worldTime)return;
 let c=patrol384(aim);if(!c){e.status='Awaiting an available patrol · no citation';e.next384=worldTime+2;return}''')
edit(2423,"inspection={e,c,aim,o:null,dwell:0,elapsed:0};e.review='onsite'", "inspection={e,c,aim,o:null,dwell:0,elapsed:0,limit384:Math.max(68,dist(c,aim)/7+22)};e.review='onsite'")
edit(2423,'if(c.removed||o?.down||s.elapsed>68)','if(c.removed||c.hp<=0||o?.down||s.elapsed>(s.limit384||68))')
edit(2423,"if(dist(o,q)>1.2&&(o.run338=(o.run338||0)+dt)<12)", "if(dist(o,q)>1.2)")
section(2432,' const curb=streetAccess(e),q=localPoint','function finishScene(caught=false){', ''' const c=patrol384(e);
 if(!c){e.status='Report logged · waiting for a free unit';scene.again384=worldTime+2;return}
 prepareUnit(c);c.response=true;localUnit=c;scene.limit384=Math.max(34,scene.age+dist(e,c)/8+21)
}''')
edit(2432,'||s.age>34){finishScene();return}', '||s.age>(s.limit384||34)){finishScene();return}')
edit(2432,' if(!c)return;\n if(!o){unitTick', ' if(!c){if(e.reported&&s.again384<=worldTime)respondLocal(e);return}\n if(!o){unitTick')
# A lane closure can only be set up by a car that is already ahead on
# that approach, never by moving a spare unit to an imaginary barricade.
section(2423," const unit=makeCar(-1,8,0,0,r.a,'#283d62');",'function release296(u)',part('closure384.js'))
edit(2423,'function release296(u){delete u.post296;', 'function release296(u){delete u.post296;delete u.setting384;')
edit(2423,' const q=u.post296,d=dist(target,q),cross=', ''' if(u.setting384)return brake384(u,target,dt);
 const q=u.post296,d=dist(target,q),cross=''')
edit(2423,'for(const u of police)if(u.post296){', 'for(const u of police)if(u.post296&&!u.setting384){')
edit(2423,' const q=u.post296;tr(q.x,q.z,q.a);', ' if(u.setting384)return;const q=u.post296;tr(q.x,q.z,q.a);')
# Escort the detained resident to a real stopped unit. No distant invisible
# arrest after a report: the review remains open without an officer present.
edit(2432,"  beginBooking(e.actorKey,e,Math.max(1,e.level),e===scene?.event?localUnit:null);e.status='In custody · transport to Central Station'", """  const site=a?.lot?L[a.lot]?.entry:a||e,car=e===scene?.event?localUnit:null;
  if(!car||!responseWalker||responseWalker.down||!site||dist(responseWalker,site)>3.5){e.resolved=false;e.known=true;e.status='Identified · awaiting officer contact';return}
  beginBooking(e.actorKey,e,Math.max(1,e.level),car);e.status='In custody · transport to Central Station'""")
edit(2423,'const unit=police.find(c=>G.officers.some(o=>o.unit===c.id&&!o.down))||police[0],c=car()', 'const unit=holding384(),c=car()')
edit(2423,'const q=coords(outside());closeActivity();Object.assign(p,q);if(unit)police=', 'const q=coords(outside());closeActivity();Object.assign(p,q);if(unit)unit.escort384=G.officers.find(o=>o.unit===unit.id&&!o.down);if(unit)police=')
section(2423,' if(!c)c=closestBeat(location,32);',' if(!G.cars.includes(c))G.cars.push(c);', ''' if(!c)c=closestBeat(location,13);
 if(!c){d.ride=0;return}
 const resume=c.booking===d.id,officer=c.escort384||(!resume&&localUnit===c?responseWalker:null);delete c.escort384;''')
edit(2423,' if(knownActor(a)){a.ride=c.id;Object.assign(a,coords(c))}if(a===p){camYaw=c.a;camHold=0}', ''' if(knownActor(a)&&a.ride!==c.id&&dist(c,a)>1.45){
  t.approach384=true;t.staff384=officer&&!officer.lot?officer:null;t.driver=null;c.vacant=true;
 }else if(knownActor(a)){a.ride=c.id;Object.assign(a,coords(c))}if(a===p){camYaw=c.a;camHold=0}''')
edit(2423,'tripsToStation.get(d.id).boarding=0','const t=tripsToStation.get(d.id);if(t&&!t.approach384)t.boarding=0')
edit(2423,'  t.elapsed+=dt;if(t.boarding>0){t.boarding-=dt;c.doorSide=1;', '  if(t.approach384&&embark384(t,a,dt))continue;\n  t.elapsed+=dt;if(t.boarding>0){t.boarding-=dt;c.doorSide=1;')
edit(2423,"if(t.elapsed>Math.max(18,d.distance/9+15)||far&&d.until<=now()){if(here)toast('Transfer completed via escort.');arriveStation(d)}", "if(far&&d.until<=now())arriveStation(d)")
edit(2423,"  if(!followPlan(c,t,dt)){\n   while(t.route.length>1", "  if(!follow384(c,dock,dt,dist(c,dock),true)&&!followPlan(c,t,dt)){\n   while(t.route.length>1")
edit(2423,"if(dist(c,dock)<5.5){arriveStation(d)", "if(dist(c,dock)<5.5||t.drop384&&dist(c,L.station.entry)<35){arriveStation(d)")
edit(2959,'moveTransports(dt);', 'return384(dt);moveTransports(dt);')
edit(2795,'drawStopOfficers();drawLiveCompanion();', 'drawStopOfficers();drawRadio384();drawLiveCompanion();')
edit(1551,'During a serious pursuit, a marked police roadblock can close a lane.', 'Patrol cars cover the city even when civilian traffic is off. A report goes to an available unit. Travel, weather and congestion take time. The search follows sightings, not a live view of you. Use Reports to arrange surrender and wait for an officer. During a serious pursuit a unit already ahead can stop to close a lane.')