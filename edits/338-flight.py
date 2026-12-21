# Leaving a traffic stop: step out, drive off, or refuse to pull over.
before(2423,part('flight338.js'))
# 1. Refusing to pull over for 20 seconds was "referred" and the patrol let go. It is now a pursuit by that patrol.
edit(2423,"""   if(s.mine&&s.delay>20&&!s.assist){
    const e=s.event;e.status='Failed to yield · referred';e.resolved=true;
    const entry=logDispatch('Failure to yield',c,{level:1,player:p.id,carId:c.id,vehicle:vehicleTag(c),statements:e.statements.map(v=>({...v}))});queueReport(entry);releasePatrol(s);continue
   }""","""   if(s.mine&&s.delay>20&&!s.assist){flee338(s,'Failure to yield',2);continue}""")
# 2. Out of the car during a stopped stop: ordered back, then treated as running.
edit(2423,"  if(!samePlane321(u,c)||u.removed||c.removed||u.hp<=0||s.mine&&(car()!==c||G.heat||G.accident||exchange)||!s.mine&&dist(p,c)>164){",
"""  if(s.mine&&!G.heat&&!G.accident&&s.phase!=='signal'&&s.phase!=='leave'&&(exchange||car()!==c)&&afoot338(s,dt))continue;
  if(!samePlane321(u,c)||u.removed||c.removed||u.hp<=0||s.mine&&(car()!==c||G.heat||G.accident||exchange)||!s.mine&&dist(p,c)>164){""")
# 3. Choices while stopped.
edit(2423,"function stopActions(s){\n","function stopActions(s){\n if(s.mine&&s.phase!=='signal'&&car()!==s.driver)return exchange?[]:[back338(s)];\n")
edit(2423," if(s.phase==='papers')return [['e','Present documents',()=>showDriverPapers(s)]];"," if(s.phase==='papers')return [['e','Present documents',()=>showDriverPapers(s)],...leave338(s)];")
edit(2423,"()=>recordStop(s)]];","()=>recordStop(s)],...leave338(s)];")
edit(2423," return []\n}\nfunction stopCaption(s){"," return s.phase==='signal'?[]:leave338(s)\n}\nfunction stopCaption(s){")
# 4. The door opens during a stopped stop, on a second press.
edit(2842," if(parkAssist||playerStop())return toast('Finish your stop first.');"," if(parkAssist)return toast('Finish your stop first.');if(held338())return;")
edit(2930," if(c.response)return false;if(!freshContact()){o.order=0;"," if(mount338(o,c,dt))return false;\n if(c.response)return false;if(!freshContact()){o.order=0;")
# 5. Touch: the two new choices need buttons.
edit(3033,"playerStop()?[['e','Respond'],[' ','Brake'],['c','Cam'],['escape','Pause']]","playerStop()?[['e','Respond'],[' ','Brake'],['x','Drive off'],['f','Door'],['c','Cam'],['escape','Pause']]")
