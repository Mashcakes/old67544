# In title town a sports cut must not turn off traffic at the scene. The old
# NPC timeout advanced from the back of a queue straight into the curb bay.
# Keep the saved-game EMS route and explicit player detour exactly as shipped.
before(2423,part('access431.js'))
edit(2423,'const g=q.phase===0?v.inbound:v.trip,gap=g.length-q.at,near=!skip&&!p.lot&&dist(c,p)<116;', '''let g=q.phase===0?v.inbound:v.trip,gap=g.length-q.at;
    const near=!skip&&(watching||!p.lot&&dist(c,p)<116);''')
edit(2423,'     const hit=laneClearance(c,g,Math.min(38,4+q.speed*q.speed/10));\n     if(hit&&hit.other!==a){', '''     const hit=laneClearance(c,g,Math.min(38,4+q.speed*q.speed/10));
     if(watching&&hit&&bypass431(v,g,hit)){
      g=q.phase===0?v.inbound:v.trip;clear=gap=g.length;speed=Math.min(speed,6.25)
     }else if(hit&&(watching||hit.other!==a)){''')
edit(2423,'       if(v.wait>14&&a!==p){', '''       if(watching&&v.wait>2.4&&q.speed<.15&&walkIn431(v)){step201(v);continue}
       if(!watching&&v.wait>14&&a!==p){''')
edit(2423,'      clear=Math.min(clear,hit.gap);\n      if(clear<.12){', '''      clear=Math.min(clear,hit.gap);
      if(watching&&hit.what==='Pedestrian'&&clear<2.5)yield431(v,hit.other,d);
      if(clear<.12){''')
edit(2423,'function laneClearance(c,g,view){\n const others=[],agents=[];', '''function laneClearance(c,g,view){
 const others=[],agents=[];
 if(watching&&c.ems201)sceneFeet431(agents,c,view);''')
# A helper should step out of the ambulance's projected parking space,
# not into the path of its front corner as it pulls up.
edit(3147,'s.near429=[0,.39,-.39,.77,-.77].map', 's.near429=[0,.39,-.39,.77,-.77,1.12,-1.12,1.56,-1.56,2.05,-2.05].map')
edit(3147,'0,radius)).find(q=>canStand(q,.365)&&footSegment(a,q));', '''0,radius)).find(q=>(!crew||room431(run,q))&&canStand(q,.365)&&footSegment(a,q));''')
edit(3147,' if(!walking)face(police?o:angry?car:point);', ''' if(!walking){
  face(police?o:angry?car:point);
  if(crew&&spot&&dist(spot,a)<.25)a.stay416=worldTime+4.5
 }''')