# Active Mercy units are staffed. The patient, crew and transport share one
# run; no second car, citizen record or charge is created while rendering.
before(2423,part('crew316.js'))
before(2617,part('ambulance316.js'))
edit(2423,'bay:point(x.bay),dock:point(x.dock),radio:', 'bay:point(x.bay),dock:point(x.dock),unit316:int(x.unit316,0,0,999),radio:')
edit(2423,' runs201.set(key,v);G.cars.push(c);', ' staff316(v);runs201.set(key,v);G.cars.push(c);')
edit(2423,' const {q,c,r,a,key}=v;q.age=0;', ' const {q,c,r,a,key}=v;transition316(v);q.age=0;')
edit(2423,'q.phase===1?6.1:q.phase===2?5.6:4.45','stageTime316(v)')
edit(2423,'q.phase===1?q.age<3.35?', 'q.phase===1?q.age<stageTime316(v)*.58?')
section(2423,'function patient201(v){','function rescueCamera201(v){','''function patient201(v){
 const {q,c}=v;
 if(q.phase===3)return c;
 if(q.phase===2||q.phase===4)return roll316(v);
 return {...coords(q),a:angle(q,localPoint(c,-.18,-4.16))}
}''')
edit(2423,' const high=camMode===2,angle=high?', ''' if(drive&&v.side)return bayCamera316(c);
 const high=camMode===2,angle=high?''')
edit(2423,"if(drive&&camMode===1)return camera({...target,y:up+2.64},c.a,.15,.12,1.52);", "if(drive&&camMode===1)return camera({...localPoint(c,.41,1.12),y:1.49-vehicleDrop(c)},c.a,.126,.01,1.36);")
section(2423,'function rescueMesh201(){','function status201(v){',part('carry316.js'))
edit(2423,"['r','Change view',()=>{v.side", "['r',v.q.phase===3?v.side?'Follow unit':'Inside ambulance':'Change view',()=>{v.side")
edit(2423,'q.age/6.1','q.age/stageTime316(v)')
edit(2423,"const b=civicHero('care','Mercy EMS',stages201[q.phase]", "const b=civicHero('care','Mercy EMS · Unit '+q.unit316,stages201[q.phase]")
edit(2423,"+`<div class=\"box\">${stages201.map", "+crewCard316(v)+`<div class=\"box\">${stages201.map")
edit(2423,"btn('Follow crew',closeAll,'primary')", "(q.phase===3?btn(v.side?'Outside view':'Inside ambulance',()=>{v.side=!v.side;camHold=0;closeAll()}):'')+btn('Follow crew',closeAll,'primary')")
edit(2425,'if(a.down&&!a.gone&&dist(p,a)<15)screenLabel','if(a.down&&!a.gone&&!recordOf(a)?.rescue201&&dist(p,a)<15)screenLabel')
edit(2775,'lens121?.other!==a&&!a.gone&&', 'lens121?.other!==a&&!a.gone&&(!a.down||!recordOf(a)?.rescue201)&&')
edit(2617,'if(c.engine289)return pumper289(c,simple);','''if(c.engine289)return pumper289(c,simple);
 if(c.type===11){const v=active316(c);if(v)return ambulance316(v,simple)}''')
edit(2105,'function glass62(c){','function glass62(c){\n if(c.type===11&&active316(c))return {cabZ:-.66,cd:2.47};')
# Never loan an in-service ambulance or the same-model fire apparatus.
edit(1355,'a.type===type&&!a.ai', 'a.type===type&&!a.response&&!a.transient&&!a.ai')
edit(1375,"if(type==='medical')steps.push(makeStep(a,'Collect a patient at '+a.n,'drive'),makeStep(l,'Return to Mercy General','drive'));", "if(type==='medical')steps.push(stop316(v,a,false),stop316(v,l,true));")
after(1089,"if(t.type==='medical')g.task.hold316=num(t.hold316,0,0,8);")
edit(1407,"if(s.action==='ride'", "if(t.type==='medical'&&s.action==='drive'){shift316(t,c,s,dt);return}\nif(s.action==='ride'")
edit(1393,"G.stat.medical++;skill('logic',.43)","handoff316(t);G.stat.medical++;skill('logic',.43)")
edit(2423,'Serious injuries dispatch an ambulance for you or a neighbor.', 'Serious injuries dispatch a staffed ambulance for you or a neighbor. While en route use Inside ambulance to see the treatment bay. On a Mercy driving assignment, stop at each marked curb until your partner finishes loading or transferring the patient.')
