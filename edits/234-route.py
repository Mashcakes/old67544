# Forecast using the actual selected route. No simulated car movement, signal
# reservations, clock changes or skill gains merely from opening the planner.
edit(2423,'function signalColor(i,j,axis){','function signalColor(i,j,axis,when=worldTime){')
edit(2423,'const time=phase152(i,j),age=mod(time,7);','const time=phase152(i,j,when),age=mod(time,7);')
section(2423,'function freeFocus60(g){','function chargeAttention(g,delta,dt=0){',part('forecast234.js'))
edit(2423,'seconds*v.clock*(.2+.8*cl(delta/(seconds*2.4),0,1))/v.hours','effort234(v,seconds,delta)')
edit(2423,'function estimate90(g,cost){\n const v=attention90(g),r=wheelRecord229(),w=window229(v,r),left=Math.floor(w.left),km=Math.max(0,g.length-g.at);', '''function estimate90(g,forecast){
 const {v,r,cost}=forecast,w=forecast,left=Math.floor(w.left),km=Math.max(0,g.length-g.at);''')
edit(2423,"tiring?'Beyond reserve':'Within reserve'", "tiring?'Beyond reserve':'~'+forecast.reserve+'% at parking'")
edit(2423,'function tripSketch(g){','function tripSketch(g,forecast){')
edit(2423,"color=guideTint(g);\n return `<div class=\"trip-sketch\">", """color=guideTint(g);
 let tail='';
 if(forecast?.tiring){
  const pos=g.at+forecast.left,split=roadSample(g,pos),at=point(split);
  tail=`<path d="M${at} L${pts.filter(q=>q.s>pos).map(point).join(' ')}" fill="none" stroke="#ffb373" stroke-width="3.5" stroke-linejoin="round"/>`;
  if(forecast.left>5)tail+=`<circle cx="${X(split.x)}" cy="${Z(split.z)}" r="4" stroke="#1b1e28" stroke-width="2" fill="#ffb373"/>`
 }
 return `<div class="trip-sketch">""")
edit(2423,'stroke-width="3.3" stroke-linejoin="round"/>${walk?', 'stroke-width="3.3" stroke-linejoin="round"/>${tail}${walk?')
edit(2423,'<div class="trip-label"><b>${esc(g.goal.n)}</b><span>${usDistance44(Math.round(g.length-g.at))}</span></div></div>', '${forecast?arrive234(g,forecast):`<div class="trip-label"><b>${esc(g.goal.n)}</b><span>${usDistance44(Math.round(g.length-g.at))}</span></div>`}</div>')
edit(2423,'function speedPicks(o,g){','function speedPicks(o,g,forecast){')
edit(2423,' const cost=Math.ceil(Math.min(48-g.spent,focusLoad(trip,trip.length)-focusLoad(trip)));','')
edit(2423,'estimate90(trip,cost)','estimate90(trip,forecast)')
edit(2423,'body+=tripSketch(g)+', '''const plan={...g,limit:o.limit,mode:o.mode},forecast=gps?forecast234(plan,g):null;
  body+=tripSketch(plan,forecast)+''')
edit(2423,'body+=speedPicks(o,g);','body+=speedPicks(o,g,forecast);if(forecast)body+=deadline234(g,forecast);')
edit(2423,"if(o.kind==='gps')body+=tile('pin',pin?esc(pin.n):'Set GPS destination',pin?'Change destination on the map':'Pick a place or tap a point on the map',()=>openMap(pin?.id||''));", "if(o.kind==='gps')body+=pin?`<button class=\"target234\" ${action(()=>openMap(pin.id||''))}>${ic('pin',16)}<b>${esc(pin.n)}</b><span>Change</span>${ic('right',14)}</button>`:tile('pin','Set GPS destination','Pick a place or tap a point on the map',()=>openMap(''));")
edit(2423,"const note=g.mode==='auto'?'Auto Drive · Stay alert':g.kind!=='gps'?'Focus · No mood cost':", "const note=g.break234?'Pulling over · GPS pin saved':g.mode==='auto'?'Auto Drive · Stay alert':g.kind!=='gps'?'Focus · No mood cost':")
edit(2423,"g.length-g.at<=strain?'Easy drive'", "g.length-g.at<=strain?'Within reserve'")
# Keep the original pin, let the existing local parking guide physically stop
# the car, then offer the normal wait preview. Never stop mid-lane to rest.
edit(2423,"waitForTime(.5,{key:'rest229',label:'Driving break',from:now()+.5})",'offerBreak234()')
edit(2423,'function restPanel229(live,c){',part('rest234.js')+'\nfunction restPanel229(live,c){')
edit(2423,"if(live)return r.rest229?`<p class=\"gold\">${live.approved229?'You can finish this trip.':'Stay in Auto Drive.'} Park and rest before starting a new focus drive.</p>`:'';", "if(live)return pauseDrive234(live,c,r);")
edit(2423,"banner(g.walk>7?'Parked · '","""if(g.break234){
  driving.limit=g.break234.limit;
  if(!on.reason&&canWaitHere()&&offerRoadFocus(c)){
   saveTimer=37;Sound.play('move');offerBreak234();return
  }
 }
 banner(g.walk>7?'Parked · '""")
edit(1576,'&&(!car()||abs(car().s)<.35)', '&&(!car()||!roadTrip()&&abs(car().s)<.35)')
edit(1551,'The preview estimates the time and distance left at this pace.', 'The map estimates your parking time from the actual turns, lights and limits. Amber shows where you may run out of focus. Open the driving settings during a long trip and choose Pull over to keep your destination and look for a legal place to rest.')
edit(286,'</style>',part('route234.css')+'\n</style>')