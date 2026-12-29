# Nobody is left on the pavement because Mercy's three vehicles are out.
before(2423,part('cover589.js'))
edit(2423,"unit316:int(x.unit316,0,0,999),car557:", "county589:int(x.county589,0,0,99),from589:Array.isArray(x.from589)&&x.from589.length===3&&x.from589.every(Number.isInteger)&&roadLeg(...x.from589)?x.from589.slice():null,unit316:int(x.unit316,0,0,999),car557:")
edit(2423,' if(resume){const c=fleet557().find(', ''' if(resume&&q.county589)return county589(q);
 if(resume){const c=fleet557().find(''')
edit(2423,' return free557().sort((a,b)=>(a.ready557||0)-(b.ready557||0))[0]', ' return free557().sort((a,b)=>(a.ready557||0)-(b.ready557||0))[0]||(asked589?county589(q):undefined)')
edit(2423,'const stop=endpoint201(q.bay)||curb201(c,q),dock=bay557(c);\n if(!stop)', 'const stop=endpoint201(q.bay)||curb201(c,q),dock=stop&&(c.county589?dock589(c,q,stop):bay557(c));\n if(!stop||!dock)')
edit(2423,'const {inbound,trip}=routes557(c,stop,dock);', 'const {inbound,trip}=c.county589?routes589(c,stop,dock,q):routes557(c,stop,dock);')
edit(2423,'q.bay=stop.value;q.dock=null;', 'q.bay=stop.value;q.dock=c.county589?dock.value:null;')
edit(2423,"banner('Mercy EMS','Medic '+q.unit316+' is on the way',2500)", "banner(c.county589?'County EMS':'Mercy EMS',c.county589?'Medic '+q.unit316+' is covering for Mercy':'Medic '+q.unit316+' is on the way',2500)")
edit(2423,'startChart319(v);runs201.set(key,v);', 'startChart319(v);runs201.set(key,v);if(c.county589&&!G.cars.includes(c))G.cars.push(c);')
edit(2423," const {c}=v,t=teams557.get(c);vans316.delete(c);", " const {c}=v,t=teams557.get(c);if(c.county589)return leave589(c);vans316.delete(c);")
edit(2423,"  if(!free557().length)return;\n  dispatch201(a,s.reason)", "  if(free557().length)dispatch201(a,s.reason);else askCounty589(a,s)")
edit(2423,"'Stay nearby or cancel your request in Emergency services.'", "'Stay nearby. A county crew will be asked to cover if Mercy stays busy.'")
edit(2423,"Dispatch will queue your call for the next crew.", "Your call joins the queue. A county crew can cover after about 20 minutes.")
edit(2423,"civicHero('care','Mercy EMS · Unit '+q.unit316", "civicHero('care',(v.c.county589?'County':'Mercy')+' EMS · Unit '+q.unit316")
edit(2423,"n:'Mercy EMS',label:stages201", "n:c.county589?'County EMS':'Mercy EMS',label:stages201")
edit(2423,'if(skipped&&pending557.size)assign557(true);', 'if(skipped){fleetTick589(true);if(pending557.size)assign557(true)}')
edit(2959,'if(pending557.size)assign557();', 'fleetTick589();if(pending557.size)assign557();')
edit(1071,"c.service557=v.service557===true}", "c.service557=v.service557===true;if(v.out589)c.out589=num(v.out589,0,0,1e8)}")
edit(1071,"'transient','hot342'", "'transient','county589','hot342'")
edit(1095,"service557:!!c.service557}", "service557:!!c.service557,out589:c.out589||0}")
edit(1095,"'transient','serviceRide'", "'transient','county589','serviceRide'")
# Rear doors and both sides of the box carry the service's own name.
_found=0
for _n,_row in enumerate(src):
    if "'MERCY EMS'," in _row and 'facadeType(' in _row:
        _found+=_row.count("'MERCY EMS',");src[_n]=_row.replace("'MERCY EMS',","c.county589?'COUNTY EMS':'MERCY EMS',")
assert _found==2,_found
