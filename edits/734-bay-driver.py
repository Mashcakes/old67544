# Same ride on both sides of the shutter. A bay is hidden from street traffic
# but remains a valid seat, including when loading a save made while browsing.
before(2423,part('driver734.js'))
unique690('const car=()=>p?.ride&&G?.cars.find(c=>c.id===p.ride&&!c.removed)||null;', 'const car=()=>p?.ride&&G?.cars.find(c=>c.id===p.ride&&(!c.removed||c.bay710&&c.bay710.id===p.lot&&!c.order702))||null;')
unique690('if(a.ride===c.id){a.ride=0;a.lot=v.id;Object.assign(a,door,{a:0})}', '''if(a.ride===c.id){
   if(a.id===g.active&&a.lot===v.id&&!arr(raw.orders702).some(j=>j?.car===c.id))Object.assign(a,{x:c.x,z:c.z,a:c.a});
   else{a.ride=0;a.lot=v.id;Object.assign(a,door,{a:0})}
  }''')
unique690('if(!g.cars.some(c=>c.id===a.ride&&!c.removed)||a.lot)a.ride=0;', 'if(!g.cars.some(c=>c.id===a.ride&&(a.lot?c.bay710?.id===a.lot:!c.removed)))a.ride=0;')
unique690('if(p.lot&&indoorBlocked(p.x,p.z,.24))Object.assign(p,inBay212()', 'if(atLift734()){stop734(car());camMode=0;camYaw=PI-.72;camPitch=.24}\nelse if(p.lot&&indoorBlocked(p.x,p.z,.24))Object.assign(p,inBay212()')
unique690('if(!G.house.includes(id)||id===p.id)return;',"if(!G.house.includes(id)||id===p.id)return;\nif(atLift734()||rolling710())return toast('Park and get out before switching drivers.');")
unique690('const atWheel=()=>!!car()&&!G.rideJob', 'const atWheel=()=>!!car()&&!p.lot&&!G.rideJob')
unique690('const seat671=c=>atWheel()||', 'const seat671=c=>atWheel()||!!(c?.bay710&&p?.ride===c.id)||')
unique690('if(G.rideJob&&G.rideJob.carId===c.id){}else drive(c,dt,fw,lr);','if(here710(c)||G.rideJob&&G.rideJob.carId===c.id){}else drive(c,dt,fw,lr);')
unique690(' if(shops646.includes(id)&&!p.lot&&car())return approach710(car(),id);', ''' const entering734=rolling710()&&roll710.phase==='in'&&roll710.id===id&&roll710.c===car();
 if(!entering734&&shops646.includes(id)&&!p.lot&&car())return approach710(car(),id);''')
unique690("if(car()){toast('Leave your vehicle first.');return}","if(car()&&!entering734){toast('Leave your vehicle first.');return}")
unique690('if(distanceToLot(p,l)>9&&!(shops646.includes(id)&&front710(p,id)))','if(!entering734&&distanceToLot(p,l)>9&&!(shops646.includes(id)&&front710(p,id)))')
unique690('function exitLot(vehicle168=null){', '''function exitLot(vehicle168=null){
 if(atLift734()&&!(rolling710()&&roll710.phase==='out'&&vehicle168?.type!=null))return toast('Get out first or choose Drive out.');''')
unique690('function walkTo314(t,retry=0){',"function walkTo314(t,retry=0){\n if(atLift734()||rolling710())return false;")
unique690("function queueFurn(index,option='use',extra=null,auto=false){", "function queueFurn(index,option='use',extra=null,auto=false){\n if(atLift734())return toast('Get out of the vehicle first.');")
# Keep the street-to-room transition, both ramps, and the apron on one track.
unique690('const c=occupant710(lot,n);if(c&&dx<CAR[c.type].w*.5+.045+r', '''// Reserve the swept lane before enterLot places staff and visitors.
  if(rolling710()&&roll710.id===lot&&roll710.lane===n&&z> -2.12-r)return true;
  const c=occupant710(lot,n);if(c&&dx<CAR[c.type].w*.5+.045+r''')
unique690('let q=freeIndoor((d.i%3-1)*3.17,-2+d.i%4,w);', 'let q=shops646.includes(w)?freeIndoor((d.i%2?1:-1)*1.16,-1.84,w):freeIndoor((d.i%3-1)*3.17,-2+d.i%4,w);')
unique690('if(roadTrip())stopRoadTrip();cruiseOff();c.s=c.slip=0;c.braking=true;', '''if(roadTrip())stopRoadTrip();cruiseOff();c.s=c.slip=0;c.braking=true;
 const u=controlsFor(c);if(u.off)Sound.cue440('start',c);
 Object.assign(u,{gear:'auto',gearNum:1,reverse:0,off:false});''')
span695('function laneSpot710(c){','function depart710(c){','function laneSpot710(c){return driveway734(c)}\n')
unique690('if(p.q.length||!canTravel()||G.accident||p.ride||p.down||G.surrender||!c.hp', 'if(p.q.length||!canTravel()||G.accident||p.ride&&car()!==c||p.down||G.surrender||!c.hp')
unique690("if(!laneSpot710(c))return toast('The driveway is blocked. Wait for a clear exit.');", """if(!laneSpot710(c))return toast('The driveway is blocked. Wait for a clear exit.');
 if(!p.ride)return door734(c,true);
 const u=controlsFor(c);if(u.off)Sound.cue440('start',c);Object.assign(u,{gear:'reverse',off:false,speed:0});""")
unique690("phase:'out',view:camMode};if(!rate)rate=1", "phase:'out',stop:c.z,view:camMode===3?returnView:camMode};if(!rate)rate=1")
unique690("(phase==='open'?car()!==c:!here710(c))", "car()!==c")
unique690("s.t+=calm95.matches?dt*3.5:dt;const t=s.t;\n if(phase==='open')", "s.dt=Math.max(.0001,calm95.matches?dt*3.5:dt);s.t+=s.dt;const t=s.t;hudTimer-=dt;\n if(phase==='apron')return apron734(s);\n if(phase==='open')")
span695('  if(!blockedAt(c,x,z,a)){\n   c.wheel=', '  if(t<time)return;', '''  if(!clear734(c,{x,z,a,type:c.type})){
   c.braking=true;roll710=null;hudTimer=0;return toast('Entrance blocked. Wait for a clear path to the bay.')
  }
  s.speed=Math.hypot(x-c.x,z-c.z)/s.dt;c.braking=u===0;
  Object.assign(c,{x,z,a});Object.assign(p,{x,z,a});
''')
span695('  leaveCar();if(p.ride){roll710=null;return}', '  d.open=1-easeBody(portion(t,2.66,3.93));', '''  return sill734(s)
 }
 move734(s,s.stop+rollOffset710(s));
 if(phase==='in'){
  c.braking=t>2.41;
''')
unique690('roll710=null;doorway157();camMode=s.view;camYaw=p.a;camPitch=.29;camHold=2;', 'roll710=null;doorway157();stop734(c);camMode=s.view;camYaw=camMode===1?c.a:PI-.72;camPitch=.25;camHold=2;')
span695(' d.open=easeBody(portion(t,0,1.35));if(t<3.95)return;', '\nfunction prompts710(list)', ''' d.open=easeBody(portion(t,0,1.35));if(t>=4.1)street734(s)
}''')
span695(' const k=s.phase===\'out\'?easeBody(portion(s.t,1,4.49)):', '\n}', ''' const k=s.phase==='out'?easeBody(portion(s.t,1.04,4.14)):1-easeBody(portion(s.t,-.39,3.47));
 return (5.18+CAR[s.c.type].l*.5-s.stop)*k''')
unique690("if(s.phase==='open'){\n  const d=s.door,b=L[s.id].bay701", "if(s.phase==='open'||s.phase==='apron'){\n  const d=s.door,b=L[s.id].bay701")
unique690('side=s.lane===1?-1:1,advance=easeBody',"side=s.phase==='apron'?-1:s.lane===1?-1:1,advance=easeBody")
unique690('spread=(2.87+.8*advance)*side*b.face;',"spread=(s.phase==='apron'?5.11:2.87+.8*advance)*side*b.face;")
unique690('const offset=rollOffset710(s),side=Math.sign(a.x),u=cl(offset/5.38,0,1),z=a.z+offset;', 'const offset=a.z-s.stop,side=Math.sign(a.x),u=cl(offset/6.65,0,1),z=a.z;')
# Stay on the driver's side in BOTH bays, clear of the service counter.
span695(' // Track from the clear centre aisle.', ' const focus={x:a.x,y:carSize.h*.53', ''' const eye={x:a.x-(side<0?2.88:4.12)+.46*u,y:2.135+.35*u+.18*(carSize.h-1.4),z:-3.96+1.09*u};
''')
unique690('function gearText(c){const u=driving;', "function gearText(c){const u=driving;if(roll710?.c===c&&!isOpenRide(c))return reversing734(c)?'R':stick508(c)?'M1':'D1';")
unique690('shown=speedNumber(abs(c.s)*3.6);', 'shown=speed734(c);')
unique690("put('read',`<strong${speedNumber(abs(c.s)*3.6)>99?' class=\"long671\"':''}>${speedNumber(abs(c.s)*3.6)}</strong>", "put('read',`<strong${speed734(c)>99?' class=\"long671\"':''}>${speed734(c)}</strong>")
unique690('includes(c.type),brake=c.braking;', 'includes(c.type),brake=c.braking,back=c.s<-.09||reversing734(c);')
unique690("c.s<-.09?'#fffbe7':'#ae9f96',c.s<-.09?1:.16", "back?'#fffbe7':'#ae9f96',back?1:.16")
unique690('cl((m.cab275.steer||0)*.66,-.39,.39);', 'cl((m.cab275.steer||0)*.66,-.39,.39)+glance734(m.cab275);')
unique690('return serviceOpen(L[p.lot])&&!p.ride&&dist(p,c)<=13','return serviceOpen(L[p.lot])&&(!p.ride||car()===c)&&!rolling710()&&dist(p,c)<=13')
# Reuse the normal wheel-door pose, door swing, footsteps and latch sounds.
unique690('function startExchange(c,kind,officer=null,side=0,wheel284=false){','function startExchange(c,kind,officer=null,side=0,wheel284=false,threshold=null){')
unique690('let target=curb||((kind===','let target=threshold||curb||((kind===')
unique690('if(e.wheel284&&(c.removed||c.stored||G.rideJob||!canStand(target,.302)||', 'if(e.wheel284&&(c.removed&&!here710(c)||c.order702||c.stored||G.rideJob||!canStand(target,.302,here710(c)?p.lot:\'\')||')
unique690(" e.time+=dt;let t=cl(e.time/e.duration,0,1);\n if(kind==='board'||kind==='drop')", " if(e.wheel284&&here710(c)&&isOpenRide(c)){endExchange();return collect734(c)}\n e.time+=dt;let t=cl(e.time/e.duration,0,1);\n if(kind==='board'||kind==='drop')")
unique690("if(e.wheel284){if(kind==='board')return sitIn(c);stepOut284", "if(e.wheel284){if(kind==='board')return here710(c)?collect734(c):sitIn(c);stepOut284")
unique690('function leaveCar(voluntary=false){', 'function leaveCar(voluntary=false){\n if(atLift734())return door734(car(),false);')
unique690("if(c.coach175)c.open175=worldTime+2.1;Object.assign(p,freeFoot(pt));", "if(here710(c))return stand734(c,pt);\n if(c.coach175)c.open175=worldTime+2.1;Object.assign(p,freeFoot(pt));")
unique690('if(e===exchange&&camMode===1)return;', 'if(e===exchange&&camMode===1&&!here710(e.c))return;')
unique690('if(e.walk){if(camMode===1)return;humanoid(careLook(p)', 'if(e.walk){if(camMode===1&&!here710(c))return;humanoid(careLook(p)')
unique690('function chooseCamera(){\nsyncPerspective();', '''function chooseCamera(){
syncPerspective();
if(inShop710()&&exchange?.wheel284&&here710(exchange.c))return bayLens734(exchange.c,exchange);
if(atLift734())return bayLens734(car(),null);''')
unique690('const W0=7.15,D=5.2,inspect=inspecting710(),moving=rolling710()&&roll710,eye=camMode===1&&!inspect&&!moving;', 'const W0=7.15,D=5.2,inspect=inspecting710(),moving=rolling710()&&roll710,turn=exchange?.wheel284&&here710(exchange.c),eye=camMode===1&&!inspect&&!moving&&!turn;')
unique690('const subject=inspect||moving?.c;', 'const subject=inspect||moving?.c||(turn&&!exchange.walk?exchange.c:!eye&&atLift734()?car():null);')
span695('  const edit=inspect===c&&!c.order702&&bay658.o,gliding=', ' if(G.orders702?.length)workers702();', '''  const edit=inspect===c&&!c.order702&&bay658.o;
  if(eye&&p.ride===c.id&&!isOpenRide(c))insideCar62(c);
  else bodyCar88(edit?{...c,col:edit.col||c.col,build:{...rig(c),wheel:edit.rim??rig(c).wheel}}:c,false)
 }
 if(turn)renderExchange();
''')
unique690('function view701(c){return {c,yaw:PI+Math.sign(c.x)*.78,', 'function view701(c){return {c,yaw:PI+(p.ride===c.id?-.69:Math.sign(c.x)*.78),')
unique690('if(!opt.bubbles)return;\n for(let i=1;i<=2;i++){\n  const c=occupant710', 'if(!opt.bubbles||atLift734()||rolling710()||exchange)return;\n for(let i=1;i<=2;i++){\n  const c=occupant710')
# An estimate, insufficient funds, or a temporary start is not a handover.
unique690("if(!access700(c))return show('key700',{c,shop729:true});", "if(!shopKeys734(c))return show('key700',{c,shop729:true});")
unique690('p.id!==j.owner||!access700(c)||purse607()<j.price','p.id!==j.owner||!shopKeys734(c)||purse607()<j.price')
span695(" if(car()===c&&!isOpenRide(c)&&!doorSide(c))return toast('Leave space for the driver’s door.');",'\n}', ''' if(car()===c)return door734(c,false,j);
 accept702(c,j)''')
unique690('p.id!==j.owner||!shop647(c)||!access700(c)||!spend(j.price', 'p.id!==j.owner||c.order702||p.ride||!shop647(c)||!shopKeys734(c)||!spend(j.price')
unique690('Leave the car here. You can watch, come back later or skip the wait.', "${p.ride===c.id?'Approve to get out and hand over the keys.':'Leave the car here.'} You can watch, come back later or skip the wait.")
unique690('if(c?.bay710)return here710(c)&&!c.order702&&!p.ride&&!p.q.length', 'if(c?.bay710)return here710(c)&&!c.order702&&(!p.ride||p.ride===c.id)&&!p.q.length')
unique690("k!==find652('car',c.id)||access700(c)||!spend(value,'Replacement keys')", "k!==find652('car',c.id)||(here710(c)?shopKeys734(c):access700(c))||!spend(value,'Replacement keys')")
unique690("(near?accessLink722(c,()=>start722(c)):'')+", "(near&&here710(c)&&access700(c)?tile('car','Drive out','No work requested',()=>depart710(c)):near?accessLink722(c,()=>start722(c)):'')+")
unique690('function pickTime729(c){',"function pickTime729(c){\n if(p.ride===c.id&&here710(c))return 'Driver seated';")
unique690('const ready=r.ready729??=t,deadline=ready+24;', 'if(p.ride===c.id||exchange?.c===c){wake729(G,t+.25);continue}\n   const ready=r.ready729??=t,deadline=ready+24;')
unique690("btn('Back to bay',closeAll,'grow')+foot,'bay658'", "(p.ride===c.id?btn('Get out',()=>leaveCar(true),'grow seat734')+btn('Drive out',()=>depart710(c),'grow'):btn('Back to bay',closeAll,'grow'))+foot,'bay658'")
unique690("'Use the desk or walk to a vehicle to inspect it.'", "c?'Choose work from your seat. You hand over the keys only after approval.':'Use the desk or walk to a vehicle to inspect it.'")
unique690("btn('Drive out',()=>depart710(v),'small',false,'car')", "btn('Drive out',()=>depart710(v),'small',!!p.ride&&p.ride!==v.id,'car')")
unique690("(here?btn('Leave on foot',exitLot,'grow',!!p.q.length,'door')", "(here?c?btn('Get out',()=>leaveCar(true),'grow',false,'door'):btn('Leave on foot',exitLot,'grow',!!p.q.length,'door')")
unique690("' · Bay 0'+a.lane+' · Inside'", "' · Bay 0'+a.lane+(c.id===p.ride?' · Driver seated':' · Parked')")
unique690("(a?timeFact('Shutter',Math.round(a.door.open*100)", "(here710(c)&&p.ride===c.id?action371(btn('Get out',()=>leaveCar(true),'small',false,'door')):'')+(a?timeFact('Shutter',Math.round(a.door.open*100)")
unique690('if(rolling710())return [];\n const call=actions523();', '''if(rolling710()||exchange?.wheel284&&here710(exchange.c))return [];
 if(atLift734()&&!G.heat&&!G.surrender&&!deciding())return controls734(car());
 const call=actions523();''')
unique690("markup=(handPad523||(playerStop()?", "markup=(handPad523||(atLift734()&&!G.heat?[['e','Shop'],['f','Get out'],['r','Drive out'],['g','Desk'],['p','Phone'],['c','Cam']]:playerStop()?")
unique690("if(inBay212()&&!p.q.length)help=bayTip212();", "if(inBay212()&&!p.q.length)help=bayTip212();\nif(rolling710())help='';else if(atLift734()&&!exchange&&!G.heat)help=opt.tips?'Parked · Bay 0'+car().bay710.lane+' · Review work or drive out.':'';")
unique690('}else if(!inFacility()&&!inspecting710()&&!rolling710()){', '}else if(!inFacility()&&!inspecting710()&&!rolling710()&&!atLift734()&&!exchange?.c?.bay710){')
unique690("case 'o':p.lot?show('objects')", "case 'o':atLift734()?show('reception701',{id:p.lot}):p.lot?show('objects')")
unique690('!isOpenRide(c)&&!rolling710();$(\'dash\')', '!isOpenRide(c)&&!rolling710()&&!inspecting710();$(\'dash\')')
# closeAll hides the overlay but keeps the panel for later reuse. Its old
# class must not hide driving, door and touch controls after leaving the quote.
unique690('body:has(#panel.bay658) :is(#hud,#toast,#touch)', 'body:has(#overlay:not([hidden]) #panel.bay658) :is(#hud,#touch)')
edit(286,'</style>', '''@media(max-width:420px){#panel.bay658 .foot:has(.seat734){padding-inline:9px;gap:5px}#panel.bay658 .foot:has(.seat734) button{min-width:0;padding-inline:7px;font-size:13px}}
</style>''')
