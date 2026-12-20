# The storage shortcut and the vehicle list used to bypass the only screen
# that could actually open the shutter. All departure routes use one guard.
edit(1475,'c.stored&&(p.lot===homeId()||!p.lot&&!p.ride&&distanceToLot(p,homeLot())<16)', 'c.stored&&(inHome70()||!p.lot&&!p.ride&&distanceToLot(p,homeLot())<16)')
edit(1475,'(garageAccess(c)||!p.lot&&!c.removed', '(garageAccess(c)||inHome70()&&!c.removed&&homeBay(c)||!p.lot&&!c.removed')
edit(1475,'${warn}${right}</div></div>', '${warn}${storageExit168(c)}${right}</div></div>')
edit(1837,'${televisionLink43()}', '${garageTile158()}${televisionLink43()}')
edit(3040,"case 'f':if(car())", "case 'f':if(inHome70())show('homeGarage');else if(car())")
edit(3005,"if(!p.lot||p.lot===homeId()){const trunk=nearbyCargo();", "if(!p.lot){const trunk=nearbyCargo();")
edit(3037,"let match=prompts().find(a=>a[0]===k);", "if(k==='z'&&inHome70()&&!p.q.length)k='g';let match=prompts().find(a=>a[0]===k);")
for n in [2994,3059]:edit(n,'inHome70()&&homeLot().apron','inHome70()')
edit(2101,"${!stored&&c!==car()?btn(c.claim?", "${!stored&&inHome70()&&!inOtherUse(c)?departBtn168(c):!stored&&c!==car()?btn(c.claim?")
edit(2101,"${stored?btn(inHome70()&&homeLot().apron?'Leave in car':p.lot===homeId()?'Go outside & retrieve':garageAccess(c)?", "${stored?inHome70()?departBtn168(c):btn(garageAccess(c)?")
edit(2101,"if(home&&p.lot===homeId()&&!homeLot().apron)exitLot();",'')
# Converted residences without a personal driveway use a legal curb on the
# same block. Validate the spot before closing either interior.
edit(1654,'const b=homeLot().apron,inside=inHome70();','''const inside=inHome70(),b=homeLot().apron||(inside&&c?.own&&(c.stored?curb168(c):c));
 if(!b&&inside)return toast('No clear curb outside. Wait for a space to open.');''')
edit(1654,'if(!inHome70()||!homeLot().apron)return', 'if(!inHome70())return')
edit(1654,'local=!!b&&(inside||!p.lot&&dist(p,b)<=10)', 'local=inside||!!b&&!p.lot&&dist(p,b)<=10')
edit(1654,"const spot=c.stored?{x:b.x,z:b.z,a:mod(b.a+PI,TAU),type:c.type}:c;", "const spot=c.stored?{x:b.x,z:b.z,a:b.curb168?b.a:mod(b.a+PI,TAU),type:c.type}:c;")
edit(1654,"if(!c.stored&&(c.removed||!homeBay(c)||abs(c.s)>.4||!drive))return;", "if(!c.stored&&(c.removed||!(homeBay(c)||inside&&byHome168(c))||abs(c.s)>.4||!drive))return toast('This vehicle is no longer parked here.');")
edit(1654,' if(inside){exitLot();if(p.lot)return}', ''' if(call163(c))return toast('Open Towing & impound to manage the pending pickup.');
 if(inside){exitLot(drive?spot:null);if(p.lot)return}''')
# Leave from this bay, not the main door or the upstairs placeholder coordinate.
edit(1886,'function exitLot(){','function exitLot(vehicle168=null){')
edit(1887,'let l=L[p.lot];p.lot=',"let l=L[L[p.lot]?.parent67]||L[p.lot];p.lot=")
edit(1887,'Object.assign(p,freeFoot(l.entry||','Object.assign(p,vehicle168?.type!=null&&Number.isFinite(vehicle168.x)?coords(vehicle168):freeFoot(l.entry||')
edit(1654,'if(inside){camYaw=c.a;camPitch=.211;camHold=.85;boom108=null}', '''if(inside){camYaw=c.a;camPitch=.211;camHold=.85;boom108=null;shot95=null;syncPerspective();hudTimer=0;
  banner(CAR[c.type].n,homeBay(c)?'Driveway · check the sidewalk before pulling out':'Curbside · check traffic before pulling out',2200)}''')
section(1654,'function streetCars158(', 'V.homeGarage=()=>{',part('keys168.js')+'\n')
edit(1654,'c.own&&(c.stored||!c.removed&&homeBay(c))).length;', 'c.own&&(c.stored||!c.removed&&(homeBay(c)||byHome168(c)))).length;')
edit(1654,' const fleet=G.cars.filter(c=>c.own&&(c.stored||!c.removed&&homeBay(c)));', ''' const fleet=G.cars.filter(c=>c.own&&(c.stored||!c.removed&&(homeBay(c)||inside&&byHome168(c))));''')
section(1654,'  return `<div class="box"><div class="between"><strong><span class="bullet" style="background:${c.col}"></span>${name}</strong>${tag(stored?',"\n }).join('');\n return panel('Home garage'", '  return garageCard168(c,locked)')
edit(1654,"`${inside?'<h3>Choose a vehicle</h3>':''}","`${inside?garageIntro168(fleet):''}")
edit(1654,"rows||'<div class=\"note\">There are no vehicles in your garage or driveway.</div>'", "rows||(inside&&G.cars.some(c=>c.own&&!c.removed)?'':'<div class=\"note\">There are no vehicles in your garage or driveway.</div>')")
edit(1654,"'Leave from the driver’s seat or bring a vehicle out and stay on foot.'", "'Take the wheel or retrieve a vehicle and leave on foot.'")
edit(1654,"toast(CAR[c.type].n+' is in your driveway.'", "toast(CAR[c.type].n+(b.curb168?' is at the curb.':' is in your driveway.')")
edit(1654,'Keep the driveway clear.</p>',"${b?'Keep the driveway clear.':'Shared garage · vehicles are brought to a clear curb on your block.'}</p>")
edit(2125,"if(homeLot().apron)add('car','Home garage'", "add('car','Home garage'")
edit(1551,'At home use <kbd>G</kbd> or Home actions → Home garage.', 'From either floor, use <kbd>G</kbd>, <kbd>F</kbd> or Household → Home → Home garage.')
edit(286,'</style>',part('keys168.css')+'\n</style>')