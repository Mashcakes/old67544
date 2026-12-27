# 517 · The city card and a switch on the steering wheel must not dispatch
# the same action. Preserve the contextual K shortcut, including on foot.
edit(513,'id="status" class="glass" data-key="k" aria-label="Parole file"',
     'id="status" class="glass" data-key="@cityRecord" aria-label="City record" title="City record · CaseLink"')
edit(518,'</button><button id="radio"', '</button><button type="button" id="cruise517" data-key="@cruise517" aria-label="Set cruise control" aria-pressed="false" hidden></button><button id="radio"')
edit(286,'</style>',part('cruise517.css')+'\n</style>')
edit(1542,"['k','Cruise / city record']", "['k','Set / cancel cruise at the wheel']")
edit(1542,"['@documents','Documents']", "['@documents','Documents'],['@cityRecord','City record / CaseLink']")
edit(1542,"['K','City record / CaseLink']", "['Top left · K on foot','City record / CaseLink']")
edit(1542,"'Set cruise / lower / raise speed'", "'Set or cancel cruise / lower / raise · equipped vehicles'")
edit(1549,'city record (K)','city record (top left)')
edit(1551,'and cruise. B fastens your belt or helmet; K sets or cancels cruise. Brake to disengage.',
     'and cruise on equipped vehicles. B fastens your belt or helmet. Use the Cruise switch below the speedometer or press K to set your speed or cancel. Brake to disengage. The top-left card opens your city record.')
edit(2423,'pay in Fines & reports or press K','see Fines & reports in your city record')
edit(3037,"if(G.surrender&&!['escape','p','k'].includes(k))return;", """if(k==='@cityRecord')return show('file');
if(G.surrender&&!['escape','p','k'].includes(k))return;
if(k==='@cruise517')return switchCruise(car());""")
edit(3037,"'r','k','[',']'].includes(k)","'r','k','[',']','@cityRecord','@cruise517'].includes(k)")
section(2105,'function switchCruise(c,inc=0){','function driveKey(k){',part('cruise517.js')+'\n')
# During route guidance these keys have an independent meaning. A hidden
# cruise switch must not steal the driver's existing take-over shortcut.
edit(2105,"if(k==='k'||k==='['||k===']'){switchCruise(c,k==='['?-1:k===']'?1:0);return true}", """if(k==='k'||k==='['||k===']'){
  const inc=k==='['?-1:k===']'?1:0;
  if(roadTrip()){if(inc)bumpRoadSpeed(inc);else stopRoadTrip('Back in control')}
  else switchCruise(c,inc);
  return true
 }""")
edit(2105,"+(driving.speed?'SET '+speedNumber(driving.speed):'')",'')
section(2105,"${low?'':`<h3>Cruise · ", ' <h3>Signals</h3>', '${panel517(c,d,actionNow)}\n')
edit(2105,"if(d.off){fw=0;d.speed=0}if(c.bag385)d.speed=0;", """if(d.off)fw=0;
 if(d.speed&&(!canHold517(c,d)||d.model517!==c.type||c.s*3.6<minimum517(c)-8))d.speed=0;""")
edit(3020,"$('speed').hidden=!c;", "instrument517(c);$('speed').hidden=!c;")
# Give the same right of way to the cruise switch as to the speedometer.
for n517,t517 in enumerate(src,1):
 if "'trip389','speed','mood','shortcuts'" in t517:
  edit(n517,"'trip389','speed','mood','shortcuts'", "'trip389','speed','cruise517','mood','shortcuts'")
