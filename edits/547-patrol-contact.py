# Use the live road stop, not a second police AI or a civilian phone call.
before(2423,part('contact547.js'))
edit(2863,' const prior385=normal385?player?.hp:0,seq385=G.local.seq;', ''' const prior385=normal385?player?.hp:0,seq385=G.local.seq;
 const patrol547=involved&&b&&contact547(player,c===player?b:c,liable219,speed,hit);''')
edit(2863,'if(liable219===player&&player&&!hit.environment','if(!patrol547&&liable219===player&&player&&!hit.environment')
edit(2423,"if(driver){driver.stopFor=worldTime+5;driver.driverLine='Is everyone all right?'", "if(driver&&driver.type!==8){driver.stopFor=worldTime+5;driver.driverLine='Is everyone all right?'")
edit(2423,' const reason=faults296[s.event.kind]?.[0]||'," const reason=stopReason547(s)||faults296[s.event.kind]?.[0]||")
edit(2423,'s.warning=!!(faults296[s.event.kind]',"s.warning=s.event.kind==='Patrol car contact'||!!(faults296[s.event.kind]")
edit(2423,"'Written warning · no speeding fine.'", "s.event.kind==='Patrol car contact'?'Contact recorded · no damage citation.':'Written warning · no speeding fine.'")
edit(2423,'marks:fix?0:1,area:e.area','marks:fix?0:e.points||1,area:e.area')
edit(2413," if(driver){a.driverLine='Seriously?'", " if(driver&&a.type===8){if(occupiedCar(a))radio547(a,'Keep your attention on the road.');return}\n if(driver){a.driverLine='Seriously?'")
# At a traffic stop and in a pursuit the car is not in the set of ordinary
# parked cars. Only offer F when the same door can actually be reached.
edit(2832,'for(let c of G.cars){if(c.booking||c.response||c.pilot', 'for(let c of (max===4.4&&police.length?G.cars.concat(police):G.cars)){if(c.booking||c.response&&!(max===4.4&&atStop342(c))||c.pilot')
edit(2832,'if(v<d&&(!c.ai||abs(c.s)<3.5))', 'if(v<d&&(!(c.ai||c.type===8)||abs(c.s)<3.5)&&!c.deck88&&(!playerStop()||playerStop().unit!==c))')
edit(3004,"v.own||v.loan?'Enter ':occupiedCar(v)?'Carjack ':'Take '","v.own||v.loan?'Enter ':occupiedCar(v)?v.type===8?'Try patrol door · ':'Carjack ':'Take '")
edit(1293,"return [['e',p.armed?'Lower hands & comply':'Comply',hands523],...(p.armed?[['h','Holster',()=>toggleHolster()]]:[])]", "return [['e',p.armed?'Lower hands & comply':'Comply',hands523],...(p.armed?[['h','Holster',()=>toggleHolster()]]:[]),...door547()]")
edit(1293,"k==='f'?'Exit':n", "k==='f'&&car()?'Exit':n")
edit(2842,"  queueReport(logDispatch('Attempted carjacking of a patrol car'", """  if(!occupiedCar(c)||c.removed||p.ride||dist(c,p)>5.1||abs(c.s)>4||p.lot)return toast('The patrol car is no longer within reach.');
  abandon547(c);c.s=0;c.braking=true;
  queueReport(logDispatch('Attempted carjacking of a patrol car'""")
edit(2842,"  stress(8);toast('Officer:","  if(G.heat&&police.includes(c)&&!G.officers.some(a=>a.unit===c.id))sendOfficer(c);\n  stress(8);toast('Officer:")
# A public service stop has an officer out in the street too.
edit(2842,' for(const a of G.officers||[])if(!a.lot&&!a.ride)crowd139.add(a);',' for(const a of G.officers||[])if(!a.lot&&!a.ride)crowd139.add(a);\n for(const s of streetStops)if(s.o&&!s.o.down&&!s.o.emerging)crowd139.add(s.o);')
edit(2863,'if(abs(c.s)>.01){agents=[];for(let group of [G.officers||[],walkers,Object.values(G.people)])', 'if(abs(c.s)>.01){agents=streetStops.flatMap(s=>s.o&&!s.o.down&&!s.o.emerging?[s.o]:[]);for(let group of [G.officers||[],walkers,Object.values(G.people)])')
edit(2423,' if(serious)askHelp219(e,a);queueReport(e);',''' if(a.unit&&(!fatal&&!a.down)&&!statements.some(x=>x.unit&&x.radio===a.unit))statements.push({id:'unit'+a.unit,radio:a.unit,unit:true,person:false,vehicle:true,shape510:true,name:a.f.name,call:true});
 if(serious)askHelp219(e,a);queueReport(e);''')
edit(2423,"  if(!samePlane321(u,c)||u.removed||c.removed||u.hp<=0||s.mine", "  if(o?.down||!samePlane321(u,c)||u.removed||c.removed||u.hp<=0||s.mine")
edit(1475," riders543:['Rider traffic'", " patrol547:['Patrol','shield','Units, door access & traffic stops','officer patrol police contact crash carjack stolen emergency stops',patrolView547],\n riders543:['Rider traffic'")
