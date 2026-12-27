# Three marked stalls at Mercy. Only a new town / pre-roster save gets the
# missing two trucks. A dispatch, a shift or a reload can't replace one.
before(2423,part('fleet557.js'))
# A curb bay that blocks the hospital driveway isn't a parking space. Keep
# the vehicle (and ID) and use the existing nearest empty space search.
edit(2421,' const clear=(x,z)=>{\n  const parked=boundsFor(c,x,z);',' const clear=(x,z)=>{\n  if(apron557(x,z))return false;\n  const parked=boundsFor(c,x,z);')
edit(2842,'if(c.curb252){delete c.curb252;if(!watching&&lines134.B1)curbSeed252(c,placed)}', '''if(c.curb252||!G.roster557&&c.id>11&&c.id<74&&!c.own&&!c.ai&&!c.stolen&&!c.loan&&!c.stand&&!c.pilot&&c.id!==p.ride&&apron557(c.x,c.z)){
delete c.curb252;if(!watching&&lines134.B1||apron557(c.x,c.z))curbSeed252(c,placed)}''')
edit(2423,'   const here=lanePoint(edge,t,curbLane),v=checkCurb({...here,type:c.type});','   const here=lanePoint(edge,t,curbLane),v=checkCurb({...here,type:c.type});if(apron557(here.x,here.z))continue;')
edit(2423,'   if(exclude&&dist(exclude,q)<7.2)continue;','   if(apron557(q.x,q.z)||exclude&&dist(exclude,q)<7.2)continue;')
edit(1075,'g.roster384=!!raw.roster384;', 'g.roster384=!!raw.roster384;g.roster557=raw.roster557===true;')
edit(1071,'if(c.ai&&c.removed&&v.offShift61', '''if(c.type===11&&v.mercy557){c.mercy557=int(v.mercy557,0,0,3);c.unit557=int(v.unit557,20+c.mercy557,1,999);c.ready557=num(v.ready557,0,0,1e8);c.service557=v.service557===true}
if(c.ai&&c.removed&&v.offShift61''')
edit(1095,' if(c.coach175)v.coach175=c.coach175;', ''' if(c.mercy557)Object.assign(v,{mercy557:c.mercy557,unit557:c.unit557,ready557:c.ready557||0,service557:!!c.service557});
 if(c.coach175)v.coach175=c.coach175;''')
edit(2412,'let active=G.cars.filter(c=>c.booking||','let active=G.cars.filter(c=>c.mercy557||c.booking||')
edit(2412,'!c.serviceRide&&c!==car()&&occupiedCar(c)', '!c.serviceRide&&c!==car()&&occupiedCar(c)&&officerReady557(c)')
edit(2423,' for(const [key,r] of Object.entries(G.civic.people))if(r.care)', ' setup557();\n for(const [key,r] of Object.entries(G.civic.people))if(r.care)')
edit(2423,"if(k[0]==='g'&&!guests.includes(a)&&!r.care", "if(k[0]==='g'&&!a.medic557&&!guests.includes(a)&&!r.care")
edit(2423,"if(k[0]==='g'&&!r.care&&!r.debt", "if(k[0]==='g'&&!r.standby557&&!r.rescue201&&!r.care&&!r.debt")
edit(2423,"k[0]==='g'&&(r.care||r.rescue201||detained(k)","k[0]==='g'&&(r.care||r.rescue201||r.standby557||detained(k)")
edit(2423,'if(c.rescue201)a.rescue201=readCall201(c.rescue201);', '''if(c.rescue201)a.rescue201=readCall201(c.rescue201);
  if(!a.rescue201&&readYard556(c.standby557))a.standby557={...readYard556(c.standby557),at:num(c.standby557.at),reason:valid(c.standby557.reason,['injury','illness'],'')};''')
edit(2423,'unit316:int(x.unit316,0,0,999),', 'unit316:int(x.unit316,0,0,999),car557:int(x.car557,0,0,1e7),board557:num(x.board557,0,0,1.45),')
# The city and the player's Mercy shift draw from the same available pool.
edit(1354,'let c=car();if(c&&c.type===type)return c;', '''let c=car();if(type===11)return shift557(c);if(c&&c.type===type)return c;''')
after(1368,"if(!v)return toast('No staffed ambulance available at Mercy. Try again after a unit checks in.');")
edit(2423,'const n=60+mod(t.serial273+G.seed,28);','const n=c.unit557||60+mod(t.serial273+G.seed,28);')
edit(2423,'crew:[p.f,member316(n,1)]','crew:[p.f,teams557.get(c)?.faces[1]||member316(n,1)]')
edit(2423,'v.crew=[member316(q.unit316,0),member316(q.unit316,1)];', 'v.crew=teams557.get(c).faces;')
edit(2423,' const v=curb201(car,doorMark76(lot));',' const v=end&&car.mercy557?bay557(car):curb201(car,doorMark76(lot));')
edit(2423,' if(distance>9.4||abs(c.s)>.54){',' if(distance>(drop&&c?.mercy557?2.56:9.4)||abs(c.s)>.54){')
# A route starts at the actual vehicle and ends backed into its assigned
# bay. The two end legs of the guide are deterministic on interrupted loads.
start557=src[2422].index(' const c=Object.assign(makeCar(nextCarId(),11,0,0,0,\'#f1eee6\')')
end557=src[2422].index(' if(here){',start557)
line(2423,src[2422][:start557]+''' const c=select557(q,resume);
 if(!c)return defer557(a,key,r,reason);
 const stop=endpoint201(q.bay)||curb201(c,q),dock=bay557(c);
 if(!stop)return defer557(a,key,r,reason);
 const {inbound,trip}=routes557(c,stop,dock);
 if(!inbound||!trip)return defer557(a,key,r,reason);
 cancel557(key);q.bay=stop.value;q.dock=null;q.car557=c.id;q.unit316=c.unit557;
 if(!resume)q.board557=1.45;
 Object.assign(c,{response:true,stand:false,transient:false,ems201:true,cityBus134:true,duty:'medical',vacant:false});
'''+src[2422][end557:])
edit(2423,'startChart319(v);runs201.set(key,v);G.cars.push(c);', 'startChart319(v);runs201.set(key,v);')
edit(2423,'if(a&&!detained(a)&&!a.dead&&!r.care?.stay){a.inCare=true;beginCare(a,true,q.reason,false,q)}', '''if(a&&!detained(a)&&!a.dead&&!r.care?.stay&&!r.standby557){a.inCare=true;beginCare(a,true,q.reason,false,null,true)}''')
edit(2423,'runs201.delete(key);delete r.rescue201;c.removed=true;\n const index=G.cars.indexOf(c);if(index!==-1)G.cars.splice(index,1);', 'runs201.delete(key);delete r.rescue201;release557(v);')
edit(2423,'function beginCare(a,emergency=false,reason=\'\',legacy=false,transfer=null)', "function beginCare(a,emergency=false,reason='',legacy=false,transfer=null,alternate557=false)")
edit(2423,'if(!transfer&&!legacy&&!detained(k)&&!a.unit', 'if(!alternate557&&!transfer&&!legacy&&!detained(k)&&!a.unit')
edit(2423,'const d=Math.min(left,skip?.34:.081);left-=d;q.age+=d;', '''const d=Math.min(left,skip?.34:.081);left-=d;
   if(!q.phase&&q.board557>0){q.board557=Math.max(0,q.board557-d);continue}
   q.age+=d;''')
edit(2423,'    let clear=gap;\n    if(near){','''    let clear=gap;
    const gear=g.gearStops?.find(t=>t.at>q.at+.013);if(gear)speed=Math.min(speed,Math.sqrt(5.4*(gear.at-q.at)));
    if(near||!skip&&dist(c,L.clinic)<44){''')
edit(2423,'q.speed*d);\n    if(watching&&g.length-q.at', '''q.speed*d);
    if(gear&&q.at>=gear.at-.013){q.at=gear.at;q.speed=0}
    if(watching&&g.length-q.at''')
edit(2423,'Object.assign(c,drivingPoint(spot),{s:q.speed,deck88:', 'Object.assign(c,drivingPoint(spot),{s:spot.back?-q.speed:q.speed,deck88:')
edit(2423,'if(watching&&v.phase432!==q.phase)prepare432(v);', 'if(v.phase432!==q.phase)prepare432(v);staffAt557(v);')
edit(2423,'if(watching&&v.foot432)return v.foot432.total;', 'if(v.foot432)return v.foot432.total;')
edit(2423,' if(watching){\n  if(q.phase===3)return {...localPoint(c,-.186,-1.37)', ' if(watching||v.foot432||q.phase===3){\n  if(q.phase===3)return {...localPoint(c,-.186,-1.37)')
edit(2423,'if(watching&&v.foot432){drawCrew432(v,b,raised);continue}', 'if(v.foot432){drawCrew432(v,b,raised);continue}')
edit(2423,'raised=q.phase===1?easeBody(watching&&v.foot432?', 'raised=q.phase===1?easeBody(v.foot432?')
edit(2423,'if(!watching||!v.foot432)return 1;', 'if(!v.foot432)return 1;')
edit(2423,'if(watching&&c.ems201)sceneFeet431(agents,c,view);','if(c.ems201)sceneFeet431(agents,c,view);')
edit(2423,' for(const s of G.responses416.values()){add(s.officer);', ' if(watching)for(const s of G.responses416.values()){add(s.officer);')
edit(2423,'  if(v.q.phase<2)add(v.q);','  if(v.q.phase<2&&(watching||v.c!==c))add(v.q);')
edit(2423,"if(watching&&hit.what==='Pedestrian'&&clear<2.5)yield431(v,hit.other,d);", "if(hit.what==='Pedestrian'&&clear<2.5&&!hit.other.rest552)yield431(v,hit.other,d);")
edit(2423,"if(watching&&v.wait>2.4&&q.speed<.15&&walkIn431(v))", "if(watching&&!q.phase&&v.wait>2.4&&q.speed<.15&&walkIn431(v))")
edit(2423,"if(q.speed<.15&&walkIn431(v)){step201(v);continue}\n        v.edge488", "if(!q.phase&&q.speed<.15&&walkIn431(v)){step201(v);continue}\n        if(dist(c,L.clinic)<44)continue;v.edge488")
edit(2423,'if(watching&&g.length-q.at<.0001){','if((watching||!skip&&q.phase===3)&&g.length-q.at<.0001){')
edit(2423,'if(!watching&&g.length-q.at<.055){','if(!watching&&(skip||q.phase===0)&&g.length-q.at<.055){')
edit(2423,'if(skipped&&runs201.size)rescueTick201', 'if(skipped&&pending557.size)assign557(true);if(skipped&&runs201.size)rescueTick201')
edit(2959,'moveTransports(dt);', 'moveTransports(dt);if(pending557.size)assign557();')
edit(3147,'if(runs201.size)rescueTick201(dt,false);','if(pending557.size)assign557();if(runs201.size)rescueTick201(dt,false);')
# Allow a seated caller to actually use the emergency number as well.
edit(1576,'ready=safeHere219();','ready=safeHere219()||!!((seat244()||player552())&&!p.armed&&!G.surrender);')
edit(1576,"if(self)items.push(link219('care','Ambulance for me',", "if(pending557.has(personalId()))items.push(link219('care','Waiting for an ambulance','No unit free · cancel request',()=>{cancel557(personalId());redraw()},'red219'));else if(self)items.push(link219('care','Ambulance for me',")
edit(2423,'`A crew will collect you for emergency assessment and observation.', "`"+"${free557().length?'An ambulance will come from Mercy General.':'All units are unavailable. Dispatch will queue your call for the next crew.'} If you can walk, stay nearby or sit while you wait.")
edit(2423,"'Mercy EMS','Help is on the way'", "'Mercy EMS','Medic '+q.unit316+' is on the way'")
edit(2423,"const subtitle=q.phase===1?", "const subtitle=!q.phase&&q.board557?'Crew boarding at Mercy':q.phase===1?")
edit(1475," patrol547:['Patrol'", " dispatch557:['Dispatch','care','Ambulances, crews & response queue','emergency call hospital mercy EMS health staffing clinician paramedic rescue ambulance vehicle shift staff dispatch bay injury transfer siren',dispatchDebug557],\n patrol547:['Patrol'")
