# An audible instruction is a scene, not a stack of notifications or a
# progress meter. Keep dispatch, sightings, citations and hearings independent.
before(1293,part('encounter523.js'))
edit(286,'</style>',part('voice523.css')+'\n</style>')
edit(1496,'strike515=flinch515=null;reset519();','strike515=flinch515=null;seen518=voice523=null;reset519();')
edit(1293," toast('Officer: “You’re free to go.”','var(--green)')", " say523('clear',2.65)")
edit(1293," if(!o.check)toast('Officer: “Hold on while I check the report.”');", " say523('check');")
edit(1293,"const label=G.surrender?'Surrendering':held339()?'Detained':G.officerOrdered?'Officer nearby':", "const label=heard523()?'':G.surrender?'Surrendering':held339()?'Detained':")
edit(1293,"if(label){if(seen518?.owner!==p)","if(label||heard523()){if(seen518?.owner!==p)")
edit(1293,"return G.officerOrdered&&!G.surrender&&!car()?'Stand still · Listen to the officer':''", "return heard523()?caption523():''")
edit(1293,"if(before>0&&!l.bolos.length&&!priority112())msg('Palmera City','Your last outstanding bulletin has expired.');", "if(before>0&&!l.bolos.length&&!priority112())hudTimer=0;")
edit(1115,"if(G.heat&&p===a)add('worried','The city is on my case.',36+G.heat*8,'Situation');", "if(p===a&&G.heat&&(G.surrender||G.officerOrdered||held339()))add('worried','I need to stay calm.',52,'Situation');")
edit(1411,'if(me&&(G.heat||G.accident))return [', 'if(me&&(G.officerOrdered||G.surrender||G.accident))return [')
edit(1137,"if(a===p)toast('Fear realized", "if(a===p&&k!=='arrest')toast('Fear realized")
edit(1311,'Resolve your wanted status first.', 'Check your city record before checking in.')
edit(1879,'You cannot enter during a pursuit.', 'I need to stay outside for now.')
edit(3052,r"toast('Horn \u00b7 nearby drivers ease off.')",'')
# Drop only repeated ambient feedback. Never lose the queue when advancing
# from one notice to another; personal receipts and timed instructions win.
edit(729,' if(active){\n  if(active.textContent===s', ''' const repeats523=ambient523(s,priority,family,now518);
 if(repeats523===true){
  if(!active&&waiting.length){const next=waiting.shift();placeToast272(next.m,next.color,waiting)}
  return
 }
 if(active){
  if(active.textContent===s''')
edit(729,' m.priority513=priority;', ''' if(repeats523){
  repeats523.delete(s);repeats523.set(s,now518);
  if(repeats523.size>14)repeats523.delete(repeats523.keys().next().value)
 }
 m.priority513=priority;''')
edit(729,'if(family)waiting=waiting.filter(v=>!v.family);', '''if(family)waiting=waiting.filter(v=>!v.family);
    if(repeats523)waiting=waiting.filter(v=>!v.ambient);''')
edit(729,'stamp:now518,owner:p,city:G','stamp:now518,owner:p,city:G,ambient:!!repeats523')
# A real stop can turn into an arrest or an identity check, not both.
edit(2930," toast('Tackled. “Stop resisting. Hands behind your back.”','var(--red)');", " say523('down');")
edit(2930,' if(d>2.7)o.order=0;\n const t339=G.local.trail?.person===p.id?tackle339(o,d):0;if(t339)return t339>1;', ''' if(d>2.7)o.order=0;
 const approach=contact523(o,d,dt);
 if(approach)return approach===2;''')
section(2930,' o.motion=0;o.a=angle(o,p);if((!o.order||o.yield515', '\n}\nfunction pursuit(dt)', ''' o.motion=0;o.a=angle(o,p);o.order=1;G.officerOrdered=true;
 if(!inspected510(o,null,dt))return false;
 say523('arrest');return true''')
edit(2930,"if(!o.order){toast('Officer: “Step out of the vehicle.”','var(--red)');Sound.play('alert')}","say523('out');")
edit(2930,"if(o.order>(G.surrender?1.56:3.75)&&speed<.8){vehicleNow.s=0;startExchange(vehicleNow,'pull',o,s)}", """if(o.order>(G.surrender?2.35:4.8)&&speed<.45){
   if(G.surrender&&doorSide(vehicleNow)){leaveCar(true);if(!car()||exchange)return false}
   if(doorSide(vehicleNow)){vehicleNow.s=0;startExchange(vehicleNow,'pull',o,s)}
  }""")
edit(2423,"if(G.heat){G.surrender=true;toast('Officer: “Step out of the vehicle. You are under arrest.”','var(--red)')}", "if(G.heat){G.surrender=true;say523('out',2.1)}")
edit(2842,"G.officerOrdered=false;toast('Officer: “Stay here.”');Sound.play('action')", "G.officerOrdered=false;say523('wait',1.1);Sound.play('action')")
edit(2930,"updateSearch(dt);dispatch296(dt);", "updateSearch(dt);dispatch296(dt);if(voice523?.code!=='clear'&&voice523?.until<worldTime)voice523=null;")
edit(1300,'function clearHeat(){if(G)', 'function clearHeat(){voice523=null;if(G)')
edit(2930,'if(!freshContact())policeNear=999;', '''if(!freshContact())policeNear=999;
 if(!G.officerOrdered&&voice523&&voice523.until-worldTime<=.16&&!held339())voice523=null;''')
# Do not draw the old ARREST timer on the scene. Player pose still follows
# the real contact window and the officer can lose contact at any time.
assert src[2826].startswith('if(caught>.02)') and src[2826].endswith('H*.22+16)}')
line(2827,'')
edit(2992,'function prompts(){\n const list=','''function prompts(){
 const call=actions523();if(call)return call;
 const list=''')
edit(3031,"if(G.surrender&&G.heat)help=arrival384();if(G.officerOrdered&&car())help='Officer at the door · Stop &amp; step out with <kbd>F</kbd>';if(G.surrender)help='Surrendering · Waiting for an officer';", "if(G.surrender&&G.heat)help='Waiting for an officer';")
edit(3032,'renderHello();renderStreetCaption();paint147', '''renderHello();renderStreetCaption();
const voiceLine523=heard523()&&!exchange&&!inFacility()&&!dialogue&&!playerStop();
$('helpbar').classList.toggle('voice523',!!voiceLine523);
if(voiceLine523)help=caption523();
paint147''')
edit(3033,"markup=(playerStop()?[['e','Respond']", "markup=(handPad523||(playerStop()?[['e','Respond']")
edit(3033,'if(touchMode()){const pad=', '''const handPad523=touchMode()&&pad523();
$('hud').classList.toggle('hand523',!!handPad523);
if(touchMode()){const pad=''')
edit(3033,"]).map(([k,n])=>`<button data-touch=", "])).map(([k,n])=>`<button data-touch=")
edit(3037,"if(G.surrender&&!['escape','p','k'].includes(k))", "if(G.surrender&&!['escape','p','k','c'].includes(k))")
edit(3036,"if(playing&&p&&rising512(p)","if(playing&&p&&(held339()||rising512(p))")
# No keyboard-layout dependence or new binding. The contextual prompt is
# the same click, tap or rebindable Interact action a resident already uses.
