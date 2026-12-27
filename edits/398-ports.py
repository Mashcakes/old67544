# Attended charging uses the ordinary walk, station reservation, activity
# queue and time conflict guard. An unplugged cable is not an ongoing task.
after(1580,part('ports398.js'))
after(1654,part('public398.js'))
edit(286,'</style>',part('ports398.css')+'\n</style>')
edit(1654,'function liveLabel(q){const v=q.live;', 'function liveLabel(q){const v=q.live;if(v.port397)return progress398(q);')
edit(1654,'function liveProgress(q,dt){', 'function liveProgress(q,dt){\n if(q.live.port397)return tick398(q);')
edit(1889,'if(q.live?.site262&&!other){yaw=', '''if(q.live?.port397&&f&&!other){
  const pos=tip398(f),atPort=fixturePoint(f,pos,.255);at=start;yaw=angle(a,atPort);kind=u<.14||u>.9?'reach':'listen';tilt=.084*ease
 }
 if(q.live?.site262&&!other){yaw=''')
edit(2678,'if(k===\'table\'&&(p.lot===homeId()||residential186()))kitchenTable();', '''if(!location200&&!f.prop)portProp398(f,k);
if(k==='table'&&(p.lot===homeId()||residential186()))kitchenTable();''')
edit(1964,'${wasteLink373()}${inHome70()?', '${wasteLink373()}${plugLink398()}${inHome70()?')
edit(1969,'${kitchenLink239(f)}${deviceDesk(f)}', '${kitchenLink239(f)}${deviceDesk(f)}${portLink398(f)}')
edit(1579,"${lost?'':cloudButton43(false)}${btn('Tech stores'", "${lost?'':btn('Charging',()=>open398(),'grow',false,'bolt')+cloudButton43(false)}${btn('Tech stores'")
edit(1579,'if(access&&atShelf())buttons+=', "if(access)buttons+=btn('Charge',()=>open398(v.id),'small',!can,'bolt');\n    if(access&&atShelf())buttons+=")
edit(1579,"V.phone=o=>handUnit().data.found121>now()?missing121():phonePanel", "V.phone=o=>handUnit().data.found121>now()?missing121():handUnit().data.charge<1?V.power398(o):phonePanel")
edit(1580,' const name=d?\'Quick settings\':\'Control Center\',battery=', " if(a.charge<1)return V.power398(o);\n const name=d?'Quick settings':'Control Center',battery=")
edit(1580,"  if(a.power)b+=phoneCable(u)","  b+=btn('Charging options',()=>open398(),'fill',false,'bolt')+phoneCable(u)")
edit(1580,'  }else if(data===\'Battery\'){'.lstrip(), "}else if(data==='Charging'){\n  body=sheet398(o);\n }else if(data==='Battery'){")
edit(1580,"or connect a charged SnapPack.')+phoneCable(u);", "or connect a charged SnapPack.')+btn('Charging options',()=>open398(),'fill',false,'bolt')+phoneCable(u);")
edit(1580,"${a.power&&a.charge<99.99||battery<2?phoneCable(u):''}", "${a.power||battery<12?btn('Charging options',()=>open398(),'fill',false,'bolt')+phoneCable(u):''}")
# Public charging is a layer of the same map and uses actual feeder status.
edit(790,"function serviceSearch(l){return (l.id==='orchard'", "function serviceSearch(l){return (own(stops398,l.id)?'phone charging station outlets USB charger ':'')+(l.id==='orchard'")
edit(1654,"requests:'311',safety:'Safety'", "requests:'311',safety:'Safety',charge:'Charge'")
edit(1654,"if(k==='safety')return marks396();", "if(k==='charge')return marks398();\n if(k==='safety')return marks396();")
edit(1654,"if(k==='safety')return public396(c,q);", "if(k==='charge')return public398(c,q);\n if(k==='safety')return public396(c,q);")
edit(1654,"k==='safety'?'Reported incidents in the past", "k==='charge'?'Public phone charging. Open sites have power. Outlets are shared and may be in use.':k==='safety'?'Reported incidents in the past")
edit(1654,"box393('Quick links',row393('city393'", "box393('Quick links',outlets398(c)+row393('city393'")
edit(1551,'<h2>Phone controls</h2>', '<h2>Charging</h2><p>Use Settings → Battery, My devices or Objects. A flat phone opens charging controls, not its apps. At home or in a dorm, use the wall adapter or plug in during sleep. Simply walking inside won’t charge it. For a shared outlet, select Charge on the City Hall service map. Each session lasts up to 30 minutes at public counters. Turn on a computer for USB power. A notebook in your bag stops sharing at 20%.</p><p>Buy a Boost adapter, Driver mode cable or SnapPack at a tech store. A fitted cable draws power from a running car. A connected pack charges while you move. Refill it from an outlet, not by waiting until midnight. Charging slows near full and in extreme temperatures. All equipment uses city time.</p><h2>Phone controls</h2>')
