# Observe real displacement instead of the requested motor speed. A green
# light releases the queue; a parked responder never owns the whole box.
region711('function junctionBusy(c){','function trafficExit(c){',part('box768.js')+'\n')
unique690('if(!h||desired<4)return false;', 'if(!h||desired<4||held768(h.b))return false;')
unique690('if(c.deck88&&onBelt88(c,dt))continue;', 'if(step768(c,dt))continue;\n  if(c.deck88&&onBelt88(c,dt))continue;')
unique690('if(!c.patrol&&(c.stall>13&&dist(c,p)>205', 'if(!c.patrol&&!held768(c)&&!motion768.get(c)?.plan&&(c.stall>13&&dist(c,p)>205')
unique690('if(p.deck88===c.deck88&&!p.ride&&!p.lot){\n  const s=alongLeg(e,p);', '''let foot768=false;
 if(p.deck88===c.deck88&&!p.ride&&!p.lot){
  const s=alongLeg(e,p);foot768=s>=t&&s<t+18&&abs(offset766(e,p,s)-shift767(c,e,f.m,s))<side767(c)+.85;''')
unique690('const step=c.s*dt;c.stall=step<.4*dt?', '''track768(c,signal||foot768||f.h&&held768(f.h.b)||c.stopFor>worldTime||c.avoid>now());
 const step=c.s*dt;c.stall=step<.4*dt?''')
unique690('let cs=cos(c.a),sn=sin(c.a),half=CAR[c.type].l/2;\n  for(const b of cars139.around(c.x,c.z,24))', '''let waitFor768=red||gap<18||!!way593||c.avoid>now()||c.stopFor>worldTime;
  let cs=cos(c.a),sn=sin(c.a),half=CAR[c.type].l/2;
  for(const b of cars139.around(c.x,c.z,24))''')
unique690('if(abs(sd)>2.175)continue;\n   if(dual', 'if(abs(sd)>2.175)continue;\n   if(ft<20&&held768(b)&&cos(b.a-c.a)>.62)waitFor768=true;\n   if(dual')
unique690('if(!watching&&!p.lot)goal=followBus136(c,goal);', '''if(!watching&&!p.lot){
   const before=goal;goal=followBus136(c,goal);
   if(goal<.55&&goal<before&&near136.some(b=>dist(c,b)<13&&(b.age<0||b.why252==='Red light'||b.why252==='Queue')))waitFor768=true
  }''')
unique690('if(ft>0&&ft<22&&abs(dx*cs+dz*sn)<1.6)goal=Math.min(goal,Math.max(0,(ft-half-1.4)*1.42))', 'if(ft>0&&ft<22&&abs(dx*cs+dz*sn)<1.6){goal=Math.min(goal,Math.max(0,(ft-half-1.4)*1.42));waitFor768=true}')
unique690('if(!flow767.get(c)?.change&&c.stall>(lightRide(c)?13:9.4)', '''track768(c,waitFor768);
  if(waitFor768){c.stall=0;c.plan=null}
  if((lightRide(c)||link)&&!held768(c)&&c.stall>(lightRide(c)?13:9.4)''')
unique690('if(hold)wait(e.stop-g.at,hold)', "if(hold){wait(e.stop-g.at,hold);if(hold!=='Yield')wait768(c,true)}")
unique690("if(lock&&lock!==c&&!lock.removed&&!idle598(lock)&&abs(lock.x-road(e.i))<11.4&&abs(lock.z-road(e.j))<11.4)return 'Yield';", """if(lock!==c&&claimsBox768(lock,e.i,e.j))return 'Yield';
 if(keepClear768(c,g,e)){wait768(c,true);return 'Queue'}""")
unique690('crossingLocks.set(k,c);e.passed=true','crossingLocks.set(k,c);claims768.set(c,{i:e.i,j:e.j,until:worldTime+.65});e.passed=true')
# Hold a full coach length beyond a crossing and prevent a delayed line
# from compressing into a convoy at the same light.
unique690('limit=e.end+6.6;', 'limit=e.end+12.1;')
unique690('if(abs(c.s||0)<1.25&&occupied(boundsFor(c),c.ems201))', 'if(abs(c.s||0)<1.25&&occupied(boundsFor(c),c.ems201||c.response||c.pursuit||c.stand))')
unique690("if(!c||c.ai||!unattended162(c))return;\n b.block279=c;", """if(c?.ai&&!held768(c))record768(c).bus=worldTime+1.7;
 if(!c||c.ai||!unattended162(c))return;
 b.block279=c;""")
unique690("b.fraction174=Math.min(b.fraction174,.11);b.why252='Spacing'", "b.fraction174=Math.min(b.fraction174,gap<Math.min(18,r.interval*.14)?0:.14);b.why252='Spacing'")
unique690('front-10.83','front-12.38')
# Emergency dispatch can use a vacant adjacent lane too. Check actual bus
# shells before any detour, including the return to the original path.
unique690("if(g.wait>1.1&&!transport&&c.pursuit&&!c.response&&(hit?.what==='Traffic'", "if(g.wait>1.1&&!transport&&(c.pursuit||c.response)&&(hit?.what==='Traffic'")
unique690("path.some(t=>!Number.isFinite(t.x+t.z))||!clearDrivePath(c,path,cars)", "path.some(t=>!Number.isFinite(t.x+t.z)||hitsCoach136(c,t.x,t.z,t.a))||!clearDrivePath(c,path,cars)")
unique690("q.speed<.2&&(hit.what==='Traffic'||hit.what==='Pedestrian')&&swing616", "q.speed<.2&&(hit.what==='Traffic'||hit.what==='Pedestrian'||hit.what==='Bus')&&swing616")
unique690('if(c.deck88||!c.fromBeat)return null;\n const r=roadFrame(c)', 'if(c.deck88||!c.fromBeat)return null;\n const r=roadFrame(c)') if False else None
unique690('return {...lanePoint(l,Math.min(SPAN-13,at+9)),merge61:true,lane627:r.offset<4.7}', 'return {...center766(l,Math.min(SPAN-13,at+9),right766(l,c)),merge61:true,lane627:r.offset<4.7||avenue388(l)&&r.offset<6.72}')
