# Build 38, review follow-up to 483/490/492/503. Run after the combined recovery.
# The saved order contains scalars, never a live car, actor, city or route graph.
edit(1095, 'let raw={...G,span387:SPAN,', 'let raw={...G,kerb483:snapshot483(),span387:SPAN,')
edit(1091, 'let trip=raw.rideJob,tripVehicle=', 'g.kerb483=readOrder483(raw.kerb483,g);\nlet trip=raw.rideJob,tripVehicle=')
edit(1499, 'if(G.rideJob)restoreFare61();', 'restoreOrder483();\nif(G.rideJob)restoreFare61();')
edit(2093, "valet483={c,city:G,stage:'out'", "valet483={c,city:G,day:G.day,stage:'out'")
section(2093, ' let v=valet483;\n if(v&&v.city!==G)v=valet483=null;', ' const c=v.c,x=v.x;', ''' const v=valet483;
 if(!v||v.city!==G)return;''')
# Don't wait on an active fire or drive a newly disabled car under the old work order.
edit(2093, "if(!G.cars.includes(c)||c.stolen||inSalt(c)||c.removed&&!c.stored)", "if(!G.cars.includes(c)||c.stolen||unsafe289(c)||inSalt(c)||c.removed&&!c.stored)")
edit(2093, "if(v.needs.includes('tire'))for(const t of c.rubber295||[])", "if(v.needs.includes('tire')||v.needs.includes('wreck'))for(const t of c.rubber295||[])")
edit(2093, "if(car()===c)return v.stage==='drive'?0:done483(true);", """if(car()===c)return done483(true);
 if((v.stage==='load'||v.stage==='drive')&&(c.hp<=12||c.bag385||!footPowered(c)&&c.fuel<=0||four295(c)&&c.rubber295?.some(flat295)))return fail483('The car is not safe to drive. Arrange roadside recovery.',!v.cancel490);""")
edit(2093, "if(v.stage==='drive'){\n  if(!v.g){", """if(v.stage==='drive'){
  if(v.seconds>900)return fail483('The drive took too long. Your '+CAR[c.type].n+' is parked where it stopped.',!v.cancel490);
  if(!v.g){""")
edit(2093, 'v.g=serviceRoute61(c,v.pin,true);', 'v.g=v.cancel490&&stoppingRoute61(c)||serviceRoute61(c,v.pin,true);')
edit(2093, 'if(v.retries===2&&!v.moved&&toKerb483(c,coords(c)))v.moved=1;', 'if(v.retries===2&&!v.moved&&!v.cancel490&&!v.started&&toKerb483(c,coords(c)))v.moved=1;')
edit(2093, "if(v.retries>5)return fail483('No way through to you. Your '+CAR[c.type].n+' is parked where it was.')", "if(v.retries>5)return fail483('No clear route. Your '+CAR[c.type].n+' remains where it stopped.',!v.cancel490)")
edit(2093, 'const g=v.g;runGuide61(c,dt,g);Object.assign(x,coords(c));', 'const g=v.g;runGuide61(c,dt,g);if(g.at>0)v.started=true;Object.assign(x,coords(c));')
edit(2093, 'if(!halt61(c)||dist(c,outside())>150&&v.retries<5&&!v.cancel490){v.retries++;v.pin=coords(outside());v.g=null;v.at=v.seconds;return}', '''if(!halt61(c)||dist(c,outside())>150&&v.retries<5&&!v.cancel490){
    if(++v.retries>6)return fail483('No safe drop-off. The car is locked at its last stop.',!v.cancel490);
    v.pin=coords(v.cancel490?c:outside());v.g=null;v.at=v.seconds;return
   }''')
section(2093, '  }else if(g.wait>12){v.g=null;v.retries++;v.at=v.seconds}', " }else if(v.stage==='curb'){", '''  }else if(g.wait>12){
   // Don't spend fifteen minutes requesting the identical route at an impassable junction.
   v.stalls=v.block&&dist(c,v.block)<4?(v.stalls||0)+1:1;v.block=coords(c);
   if(v.stalls>=4)return fail483('The road is blocked. The car is locked where it stopped.',!v.cancel490);
   v.g=null;v.retries++;v.at=v.seconds
  }''')
before(2093,part('reservation483.js'))
# Persist waiting duration (simulation seconds), not a timestamp in the old world's clock.
edit(1091, 'seat454:pickSeat454(typ,trip.seat454)', '''seat454:pickSeat454(typ,trip.seat454),
  wait492:num(trip.wait492,0,0,300),nudge492:!!trip.nudge492,far492:num(trip.far492,0,0,6000)''')
edit(2959, 'wait492();carryTick498()', 'wait492(dt);carryTick498()')
section(2188,'function wait492(){', ' if(t>=180&&!j.nudge492)', '''function wait492(dt){
 const j=G.rideJob;if(!vylo492(j)||j.state!=='waiting'||exchange)return;
 const t=j.wait492=(j.wait492||0)+dt,first=String(j.driver).split(' ')[0];''')
edit(2188, 'const c=tripCar(),d=c&&j.pickup?dist(c,j.pickup):0;\n j.far492=Math.max(j.far492||0,d);', 'const c=tripCar();if(!c||!j.pickup)return 0;const d=dist(c,j.pickup);')
edit(2188,'d<Math.max(90,j.far492*.4)', 'd<(j.far492||d)*.4')
edit(2425,"j[j.state==='riding'?'dock':'pickup']=coords(g.end.here);", """j[j.state==='riding'?'dock':'pickup']=coords(g.end.here);
 if(vylo492(j)&&j.state==='dispatch')j.far492=Math.max(j.far492||0,dist(c,j.pickup));""")
# A driver who cannot reach the curb cancels at the company's cost, not the rider's.
edit(2425, 'function cancelRide(){', 'function cancelRide(provider=false){')
edit(2425, 'if(!c){if(riding)closeTrip();else cancelRide();return}', 'if(!c){if(riding)closeTrip();else cancelRide(true);return}')
edit(2425, 'const fee492=cancelFee492(j);', 'const fee492=provider===true?0:cancelFee492(j);')
edit(2425, 'if(!riding){cancelRide();return}', 'if(!riding){cancelRide(true);return}')
edit(2425, "if(!riding){cancelRide();toast('The curb is blocked · pickup refunded.');return}", "if(!riding){cancelRide(true);return}")
