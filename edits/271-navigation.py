# No standing objective. Only a chosen route, a booked ride or a physical
# course has a destination. Never pick the next job by opening the map.
setlines(101,105,'')
section(268,'#objective{','.prompt{','')
section(282,'#objective{','#helpbar,','')
for rule271 in ['#objective strong{font-weight:690}', '#objective small{font-size:9px}', '#hud.performing #objective,']:
    edit(286,rule271,'')
edit(286,':is(#objective,#helpbar)','#helpbar')
edit(517,'<button id="objective" class="glass" data-key="m"></button>','')
setlines(3022,3023,'')
setlines(1327,1337,"""if(G.rideJob)return tripGoal();
if(G.task?.type==='race')return stepGoal();
if(!G.pin||!mapAvailable160())return null;
return {...G.pin,...(!car()&&L[G.pin.id]?coords(doorMark76(L[G.pin.id])):{})}
}""")
section(1496,'function freeGoal(){','// The same liter values','')
edit(1475,'b=bookOfTrips(),g=goal(),fav=b.saved','b=bookOfTrips(),fav=b.saved')
edit(1475,'meeting?.place,g.id,homeId()', 'meeting?.place,homeId()')
edit(1475,"id===g.id?'Objective':",'')
edit(2200,'const occupied=[X(base.x,base.z),X(goal.x,goal.z)];','const occupied=[X(base.x,base.z)];if(goal)occupied.push(X(goal.x,goal.z));')
edit(2211,'route=preview160?', 'route=!g?[]:preview160?')
edit(2211,"else if(!big||!atlasLayer()||mapGroup==='fuel'&&G.pin)","else if(g&&(!big||!atlasLayer()||mapGroup==='fuel'&&G.pin))")
before(2223,'if(g){')
after(2225,'}')
# Keep race gates and driving test markings. Directions belong on the map,
# not in the street, on the pavement or over someone else's front door.
edit(2777,'let target=goal();',"let target=lessonFor(car())||laps||motorRun||G.task?.type==='race'?goal():null;")
edit(2779,'if(!myCall201()', 'if(target&&!myCall201()')
line(2781,'')
setlines(2786,2788,'')
setlines(2812,2813,'drawTripLabels();')
edit(3013,"r.last===G.day?'Checked in':excusedToday()?'Check-in excused':'Check-in due'", "'Case standing'")
edit(3013,"r.free||r.last===G.day?'good':'gold'", "r.free||r.value>=80?'good':'gold'")
edit(1503,'A second chance · Report to Vance','A second chance · Palmera City')
edit(1577,"phone219('CaseLink'),due219()?1:0", "phone219('CaseLink')")
edit(1542,'Interact or complete objective','Interact with your surroundings')
edit(1542,'Objective / hurry ride','Planning / hurry ride')
edit(1542,"['N / B','Hurry or skip during a paid ride']", "['N','Planning'],['N / B','Hurry or skip during a paid ride']")
line(3060,"case 'n':if(mapAvailable160())openPlanning272();else toast('Use a charged phone or a desk calendar.');break;")
# An individually chosen street corner or vehicle has no venue ID. Preserve
# that destination through a save just like a manually selected business.
edit(1498,'if(G.pin&&!publicStop(L[G.pin.id]))','if(G.pin?.id&&!publicStop(L[G.pin.id]))')
edit(2195,'const chooser=ui.find','saveTimer=39;const chooser=ui.find')
edit(2238,"btn('Clear GPS',()=>{G.pin=null;", "btn('Clear GPS',()=>{G.pin=null;saveTimer=39;")
edit(2105,"G.pin={x:c.x,z:c.z,n:d.n,id:''};banner('Ready to ride',d.n+' · outside on GPS')", "banner('Ready to ride',d.n+' · Parked outside')")
edit(2423,"if(bay)G.pin={...coords(c),n:vehicleTag(c),id:''};",'')
edit(2425,'const last=dist(q,l);G.pin=last>7?{...l}:null;', 'const last=dist(q,l);if(last<=7&&G.pin&&dist(G.pin,l)<1)G.pin=null;')
edit(1576,"G.pin=null;hudTimer=0;saveGame(AUTO,true);show('deal',{})", "hudTimer=0;saveGame(AUTO,true);show('deal',{})")
# A stop keeps the real venue ID for directions and approach via its door.
edit(1319,"id:typeof id==='string'&&own(L,id)?id:''", "id:l&&own(L,l.id)&&L[l.id]===l?l.id:''")
edit(3001,"s.action==='use'&&dist(p,s)<7.5", "s.action==='use'&&(dist(p,s)<7.5||s.id&&distanceToLot(p,L[s.id])<7.5)")
edit(1340,"G.pin=null;closeAll();Sound.play('start');banner(t.n,t.steps[0].label)", "saveTimer=39;closeAll();Sound.play('start');toast(t.n+' · Added to Planning')")
edit(1383,'t.i++;G.pin=null;', 't.i++;saveTimer=39;if(G.pin&&dist(G.pin,s)<1)G.pin=null;')
edit(1398,"toast(q.label);Sound.play('cash')", "Sound.play('cash')")
edit(1401,"G.task=null;toast", "G.task=null;saveTimer=39;toast")
edit(1475,"quick('Cancel assignment',()=>{G.task=null;G.pin=null}","quick('Cancel assignment',()=>{G.task=null;saveTimer=39}")
edit(1549,'Open Calendar in the dock.', 'Open Calendar in the dock. Planning (N) keeps your week and reminders together. The map only follows a route you choose. Open a stop, preview it and select Set GPS to see directions on your radar.')
