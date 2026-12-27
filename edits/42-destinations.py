# Reuse two park blocks and the regular sightseeing, parking and vehicle
# systems. Do not advance the city RNG or shift any existing fleet IDs.
edit(790,'const sights=trips28.map',"""trips28.push(
 ['sundown','Sundown Drive-In',4,-6,0,-5,'D','#ffad7b','Watch Last Train to Palmera','Art','viewArt','art',6,1.25,18,24],
 ['backlot','Founders Film Set',4,-6,31,-21,'S','#e6a1cc','Act in a screen test','Art','speaking','social',0,.75,9,18],
 ['quayCourse','North Quay Motor Park',-4,-7,0,8,'Q','#7ee1de','Walk the racing line with a coach','Cars','notes','drive',0,.5,7,21]);
const sights=trips28.map""")
edit(790,'const publicLots=lots28.map',"lots28.push(['screenLot','Sundown Cinema',4,-6,0,17,10,0],['pitLot','Quay Paddock',-4,-7,26,32,6,1]);\nconst publicLots=lots28.map")
edit(790,'function heldForPublicUse(x,z,u,v){',"""L.sundown.lotId=L.backlot.lotId='screenLot';L.quayCourse.lotId='pitLot';
function heldForPublicUse(x,z,u,v){
 if(publicLots.some(l=>l.id!=='alumniLot'&&l.i===idx(x)&&l.j===idx(z)&&abs(l.z-z-v)<5&&lotAccess(l).includes(Math.sign(u+x-l.x))))return true;""")
edit(790,"for(const l of publicLots)for(const b of l.parking.stalls)if(b.zone==='general'&&b.bay%4===0)","for(const l of publicLots)if(l.id!=='screenLot'&&l.id!=='pitLot')for(const b of l.parking.stalls)if(b.zone==='general'&&b.bay%4===0)")
edit(790,"function serviceSearch(l){return [", "function serviceSearch(l){return [l.id==='sundown'?'cinema drive in movies film screening':l.id==='quayCourse'?'cars time trial racing track driving':l.id==='backlot'?'acting auditions studio film movie casting':'',")
edit(790,"l.storefront?.stock?'dealer car", "l.storefront?.stock?.some(i=>i===27||i===28)?'EV electric auto drive self driving Voltra Rivora dealer car dealership showroom vehicles':l.storefront?.stock?'dealer car")
edit(2510,'if(isOval)libertyOval(x,z);',"const filmPark=i===4&&j===-6,motorPark=i===-4&&j===-7;if(filmPark)driveInGround(x,z);else if(motorPark)quayGround(x,z);else if(isOval)libertyOval(x,z);")
edit(2511,'const place=isOval?', 'const place=filmPark||motorPark?parkRim(x,z,filmPark):isOval?')
edit(2512,'if(!isRink&&!isOval)','if(!isRink&&!isOval&&!filmPark&&!motorPark)')
edit(2493,'if(lot.i===i&&lot.j===j)lotMarkings(lot);','if(lot.i===i&&lot.j===j){lotMarkings(lot);lotApproach(lot)}')
after(2179,part('motorParks.js'))
edit(2179,'iceMap(ctx,s);ovalMap(ctx);','iceMap(ctx,s);ovalMap(ctx);motorMap(ctx,s,big,cx,cz,diameter);')
edit(2179,'const sightStory={',"""const sightStory={
 sundown:['The last train leaves in five minutes. Where should the story take us?','Ride downtown','Drive the coast','The city lights come into view.','The long way home, with the radio on.'],
 backlot:['You spot a familiar face on the platform. Give us a different read.','Call out','Hold their gaze','That energy really comes through. Cut!','We can feel the hesitation. That’s a wrap.'],
 quayCourse:['A tight turn is coming up. What will you practice?','Braking early','Looking through the turn','Gentle inputs keep the car balanced.','Pick a smooth line between the gates.'],""")
edit(2179,'const sightHere=l=>!p.lot&&!car()', 'const sightHere=l=>l===L.sundown&&movieSeat(car())||!p.lot&&!car()')
edit(2179,"if(l.id==='libertyTrack')h+=trackLink();", "if(l.lotId)h+=motorVisit(l);if(l.id==='libertyTrack')h+=trackLink();")
edit(2179,"const note=!open?'Closed · visit during opening hours'", "const note=!open?'Closed · visit during opening hours':l.lotId&&G.h+s.duration>l.hours[1]?'Closing soon'")
edit(2179,"const pose=photo?'photo':booth?'parcel':s.pose;", "if(l.lotId&&!photo){if(G.h+h>l.hours[1])return toast('Not enough time before closing.');prepareParkVisit(l,live)}\n if(photo&&l===L.sundown&&car())live.movieCar=car().id;\n const pose=photo?'photo':booth?'parcel':s.pose;")
edit(2179,"if(l.id==='ciderRow')changeNeed", "if(l===L.backlot)creditRole();\n   if(l.id==='ciderRow')changeNeed")
edit(1654,'if(p.q.length||p.ride||G.surrender||exchange||G.heat||!p.lot&&!data.remote', 'if(p.q.length||p.ride&&!(data.movieCar===p.ride&&movieSeat(car()))||G.surrender||exchange||G.heat||!p.lot&&!data.remote')
edit(1654,'if(v.training)adjustTraining(v);',"if(v.training)adjustTraining(v);if(v.place==='backlot')v.motions[1]=n?'listen':'wave';")
edit(2179,'if(concertLens())return true;', 'if(parkLens()||concertLens())return true;')
edit(2772,'parkActivity();','parkActivity();motorActivity();')
edit(2863,'if(roadTrip()&&guidedDrive(c,dt,fw,lr))return;', 'if(p.q[0]?.live?.movieCar&&movieTick(c,dt,fw,lr))return;\n if(roadTrip()&&guidedDrive(c,dt,fw,lr))return;')
edit(2993,'if(liveQuestion())return responseActionsLive();',"if(liveQuestion())return responseActionsLive();if(p.q[0]?.live?.movie)return [['e','Finish film',skipStep],['r','Leave screening',()=>{p.q.shift();hudTimer=0}]];if(motorRun)return [['e','End time trial',()=>endTrial(false)],['v','Drive controls',()=>openDrive(car())]];")
edit(3003,"if(l===L.libertyTrack", "if(movieSeat(c))a.push(['o','Drive-in cinema',()=>show('place',{id:'sundown'})]);if(l===L.quayCourse&&c&&!G.heat)a.push(['o','Time trial',()=>show('stint')]);\nif(l===L.libertyTrack")
edit(2423,"const offerRoadFocus=c=>!!c&&atWheel()", "const offerRoadFocus=c=>!!c&&!motorRun&&atWheel()")
edit(2423,'const cut=drivewayRule(c);if(cut)return cut;',"const cut=drivewayRule(c);if(cut)return cut;\n if(publicLane(c))return {reason:'Keep the lot entrance clear'};if(onMotorLane(c))return {reason:'No parking on the circuit'};")
edit(2423,'if(lotAround(c)||nearWash(c))return 16;', 'if(lotAround(c)||nearWash(c)||publicLane(c))return 16;')
edit(2423,'Keep driveways and garage entrances clear.', 'Leave striped lot entrances, aisles and the North Quay circuit clear. Yield to people on the sidewalk, and keep to 10 mph on parking approaches and in lots. Use wipers in rain. Keep driveways and garage entrances clear.')
edit(2105,"if(mine&&!beltOn(c)&&c.s>4)","if(mine&&c.s>5.6&&!isOpenRide(c)&&G.weather==='Rain'&&c.build?.wipers==='off')return 'Wipers required';\n if(mine&&!beltOn(c)&&c.s>4)")
edit(2423,"charge=reason==='Lights required'?48:","charge=reason==='Wipers required'?30:reason==='Lights required'?48:")
edit(2423,"const reason=s.event.kind==='Lights required'?", "const reason=s.event.kind==='Wipers required'?'Wipers off in rain':s.event.kind==='Lights required'?")
edit(2423,'if(roadTrip())return tripAdvice();',"if(roadTrip())return tripAdvice();if(motorRun)return trialHint();if(p.q[0]?.live?.movie)return 'Sundown Drive-In · Move to leave';\n if(G.weather==='Rain'&&!isOpenRide(c)&&c.build?.wipers==='off')return 'Rain · turn on the wipers in Drive controls';\n if(publicLane(c))return 'Lot entrance · '+speedText(16)+' · Yield to pedestrians · No parking';")
edit(2423,"c.build.lamps='auto';\n closeAll();resetKeys();hudTimer=0;camHold=0;", "c.build.lamps='auto';if(G.weather==='Rain'&&c.build?.wipers==='off')c.build.wipers='auto';\n closeAll();resetKeys();hudTimer=0;camHold=0;")
edit(1326,'if(laps)return lapGoal();', 'if(laps)return lapGoal();if(motorRun)return trialGoal();')
edit(2211,'laps?[g]:','motorRun||laps?[g]:')
edit(2985,'lapTick(dt);','lapTick(dt);if(motorRun)trialTick(dt);')
edit(1492,'laps=null;','motorRun=laps=null;')
edit(1497,'laps=null;','motorRun=laps=null;')
edit(1677,'laps=null;','motorRun=laps=null;')
edit(2842,'function leaveCar(){', 'function leaveCar(){\n if(motorRun)endTrial(false);if(p.q[0]?.live?.movieCar)p.q.shift();')
edit(1551,'<h2>Driving to a destination</h2>', '''<h2>Motor parks</h2><p>Find North Quay Motor Park under Sights. Use the paddock, then pull up to the checkered stripe for a manual time trial. At the Founders Film Set, try a screen test before the evening program. Sundown Drive-In seats walk-ins and parked drivers from 18:00. Start the 75-minute short by 22:45 and choose the ending. Try the front row or a lawn seat for a clear view.</p><h2>Driving to a destination</h2>''')
edit(286,'</style>', '#hud.match-active~#toast{display:none}#hud[inert]{pointer-events:none}#hud[inert] .prompt{pointer-events:none}\n</style>')