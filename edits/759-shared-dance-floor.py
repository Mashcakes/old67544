# Routing returns waypoints, posing returns a transform. 382 inserted the
# route branch into BOTH functions. Don't pass an array to humanoid/roomEye.
before(2423,part('groove759.js'))
edit(286,'</style>',part('groove759.css')+'\n</style>')
path759=" if(q.station?.k==='disco'&&!q.annex&&a.lot&&['dance','disco'].includes(q.kind))return toFloor314(a,fixturePoint(q.station,other?.49:-.49,0));"
unique690(path759+'\n if(q.live?.deal124&&!other){yaw', ''' if(q.floor759){
  at=other?q.floor759.mate:q.floor759.place;y=.039;
  yaw=q.partner?(other?-1:1)*PI*.5+q.floor759.angle:q.floor759.yaw
 }
 if(q.live?.deal124&&!other){yaw''')
unique690(path759," if(q.floor759)return toFloor314(a,other?q.floor759.mate:q.floor759.place);\n"+path759)
unique690('function startStep(q,auto=false){', 'function startStep(q,auto=false){\n if(q.station?.k===\'disco\'&&!q.annex&&p.lot&&[\'disco\',\'dance\'].includes(q.kind))reserve759(q);')
unique690('if(q.station&&(q.waiting=reserved(q.station)))',"if(q.floor759?.club&&!liveFloor382(L[p.lot]))return abort('The music has stopped.');\n if(q.station&&(q.waiting=reserved(q.station)))")
unique690('if(a===p){handMotion=null;hudTimer=0;if(q.floor102)', 'if(a===p){handMotion=null;hudTimer=0;if(q.floor102||q.floor759)')
unique690('if(q.done)q.done();else{finishFurn(q,f);', 'if(q.floor759)reward759(q);if(q.done)q.done();else{finishFurn(q,f);')
# A public floor leaves a downstage row for the player. Independent rests
# and movement continue even when the floor has a player reservation.
region711(' if(g&&(g.until<time||dist(g.pos,p)<.78', ' if(!g){\n  const rest=rests382.get(a);', ''' const sharing=p.q[0]?.floor759?.club;
 if(g&&g.arrived&&sharing&&g.until<time+.45)g.until=time+2.5+mod(g.slot*5,8);
 if(g&&(g.until<time||g.pad.condition<=0)){
  dancers382.delete(a);a.rest=0;a.target=a.path=null;a.motion=a.moving=0;
  const exit=[-2.03,2.05].map(z=>fixturePoint(g.pad,0,z)).find(v=>!indoorBlocked(v.x,v.z,.36)&&!inside381(v,p.lot)&&dist(p,v)>1.18);
  rests382.set(a,{lot:l.id,until:time+4+g.slot%4,exit});return false
 }
''')
unique690("const pads=roomFurniture().filter(f=>f.k==='disco'&&f.condition>0&&!p.q.some(q=>q.station===f));", "const pads=roomFurniture().filter(f=>f.k==='disco'&&f.condition>0);")
unique690('const t=fixturePoint(f,offset,0),d=dist(t,a)', 'const t=spot759(f,offset,-.54),d=dist(t,a)')
unique690('if(d>=best||dist(t,p)<.98||focus.some', 'if(d>=best||!sharing&&dist(t,p)<.94||focus.some')
unique690('if(!g.arrived){g.arrived=true;g.until=time+9', 'if(!g.arrived){g.arrived=true;g.since=time;g.until=time+9')
unique690('const peer=guests.find(b=>b!==a&&dancers382.get(b)?.arrived&&dist(b,a)<1.99);', '''const peer=sharing&&dist(a,p)<2.24&&p.q[0]?.elapsed?p:guests.find(b=>b!==a&&dancers382.get(b)?.arrived&&dist(b,a)<1.99);''')
unique690('if(f.wait380)return waiting380(f);if(f.prop)return fixturePanel(f,o.i);', "if(f.wait380)return waiting380(f);if(f.k==='disco'&&L[p.lot].template==='club')return floor382(f);if(f.prop)return fixturePanel(f,o.i);")
unique690('if(!caps.some(Boolean)||!loose550())return h;', "if(!caps.some(Boolean)||!loose550()||f?.k==='disco'&&L[p.lot]?.template==='club'&&!occupied714(f,1))return h;")
unique690("category:'solo',seconds:long?14:7,parts:['Find a spot','Dance to the beat','Catch your breath']", "category:'solo',seconds:(long?48:24)*60/tempo759(),parts:['Find the beat','Dance to the beat','Last few bars']")
unique690("${off?'Check back when the sound system is running.':'Join the crowd or dance solo. Longer sets use more energy and water.'}</p></div><div class=\"stack\">", "${off?'Check back when the sound system is running.':'Step, clap or turn on the beat. Hit three beats for a bonus, or just enjoy the music.'}</p>${off?'':guide759()}</div><div class=\"stack\">")
unique690('Choose Dance floor in Objects to join a song or stay for a set. Visitors take turns, step off to rest and leave room for you.', 'Choose Dance floor in Objects to join a song or stay for a set. Tap Step, Clap or Turn as a beat lights up. Three well-timed moves earn extra fun and practice. You can also let your character dance along. Visitors share the floor and take breaks between songs.')
unique690('const beat=worldTime*1.86,phase=Math.floor(beat),colors=', 'const beat=count759(),phase=Math.floor(beat),colors=')
# Match the light, music, crowd and HUD to a single clock, even on pause.
unique690('function beat128(id){',part('music759.js')+'\nfunction beat128(id){')
unique690('field441(active,c,T);', 'field441(active,c,T);if(active&&rate&&state&&!state.stage&&(!station||state.pause)&&!opt.muted)floorMusic759();')
unique690('if(p?.q[0]?.live?.manual484)return options527(p.q[0].live);','if(p?.q[0]?.live?.manual484)return options527(p.q[0].live);\n if(lead759())return moves759.map(([k,name],i)=>[k,name,()=>tap759(i)]);')
unique690("$('hud').classList.toggle('performing',active);stageWords103(q,active);", "$('hud').classList.toggle('performing',active);stageWords103(q,active);meter759(active&&lead759());")
unique690("'<button data-finish title=\"Complete action", "'<button data-finish aria-label=\"'+(q.floor759?'Finish now':q.idle198?'Stand up':q.live?.series?'Simulate':'Finish now')+'\" title=\"Complete action")
unique690("if(dance){moving=.44+(f.expressive??5)*.026;", "const floor759=dance&&!preview&&motion759(f,act);\n if(floor759){\n  const m=floor759;phase=m.phase;moving=.46*m.strength;\n  if(m.player)cue759(x,z,m);\n  x+=cos(a)*m.shift;z+=sin(a)*m.shift;a+=m.twist;\n  if(!pose)y+=.039\n }else if(dance){moving=.44+(f.expressive??5)*.026;")
unique690('const bodyRoll692=roll;\n if(planted692)roll=0;', '''if(floor759){roll=.083*sin(phase)*floor759.strength;leanPose=.06-.043*cos(phase*2)}
 const bodyRoll692=roll;
 if(planted692||floor759)roll=0;''')
unique690('if(hush||aid527||sportRig68||planted692)leanPose=0;', 'if(hush||aid527||sportRig68||planted692||floor759)leanPose=0;')
unique690('else if(planted692){joint565=.86+bob;roll=bodyRoll692}', 'else if(planted692||floor759){joint565=.86+bob;roll=bodyRoll692}')
unique690('if(pose?.stair527)tread527(pose,side,knee,foot,hip,f.height,aid527);', 'if(floor759)step759(floor759,side,foot,knee,hip-poseLift,f);\n  if(pose?.stair527)tread527(pose,side,knee,foot,hip,f.height,aid527);')
unique690('if(dance)rhythmArm(f,side,hand,elbow,bob,phase,wide);', 'if(floor759)arms759(floor759,side,hand,elbow,bob,wide);else if(dance)rhythmArm(f,side,hand,elbow,bob,phase,wide);')
unique690('if(camMode===3&&focusRoutine())return;', '''if(camMode===3&&q?.floor759?.club&&q.elapsed&&!q.live?.ask&&!lookOn()&&!calm95.matches&&camHold<=0)return view759(q);
 if(camMode===3&&focusRoutine())return;''')
unique690('if(!active)return h;\n const {i,f,route,issue,front}=active;', 'h+=inspector759(id,items);if(!active)return h;\n const {i,f,route,issue,front}=active;')
unique690("'room layout tiles walls entry path doors clear fixtures indoor blocked seats reach front access'", "'room layout tiles walls entry path doors clear fixtures indoor blocked seats reach front access club dance floor dancing lyric beat tempo velvet'")
unique690("if(id==='club')add('music','Dance the night away'", """if(id==='club'&&L[p.lot]?.template==='club'){
 const f=closestFixture(['disco']);
 if(f)add('music','Join the dance floor','One song or a set · '+tempo759()+' BPM',()=>show('object',{i:roomFurniture().indexOf(f)}),!!p.q.length)
}
if(id==='club')add('music','Dance the night away'""")
