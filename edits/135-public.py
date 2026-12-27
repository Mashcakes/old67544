# One entry for physical shelters, map, phone and driver jobs. The street
# planner still owns travel by taxi; bus tickets are individual, not fares
# added to that driver's record. Time advances through the city clock.
section(2198,'V.bus=o=>panel(', 'function openMap(', '')
line(2421,'\n'.join(part(file) for file in ['fare135.js','network135.js','board135.js','ride135.js','travelHUD135.js']))
edit(2423,'const book={accounts,late,time:', 'initLines134();const book={accounts,late,time:')
edit(2423,'session:null};\n return book', 'session:null};\n book.session=readSession135(x?.session,g,book);return book')
edit(2423,'function closeActivity(){', 'function closeActivity(){\n if(live134())G.link134.session=null;')
edit(1503,'updateHUD();if(loaded', 'if(live134())restore135();updateHUD();if(loaded')
edit(2959,'moveTransports(dt);quietTick52(dt);', 'moveTransports(dt);if(live134()){transitTick135(dt);return}quietTick52(dt);')
edit(2993,'if(!G)return[];', 'if(!G||live134())return[];')
edit(3037,'if(live128())return input128(k);', 'if(live134())return transitKey135(k);if(live128())return input128(k);')
edit(3012,'if(live128()){hud128();', '''if(live134()){drawTransitHUD135();hudTimer=.081;return}if(!$('travel135').hidden)drawTransitHUD135();if(live128()){hud128();''')
edit(3159,'if(!ui.length&&!live128()', 'if(!ui.length&&!live134()&&!live128()')
edit(512,'<section id="pulse128"','<section id="travel135" hidden aria-label="Palmera Transit"></section><section id="pulse128"')
edit(2176,"if(id.startsWith('bus'))add('car','Bus routes · '+(cityFare()?ordinance('transit')?'Free':'Pass':money(6)),'Choose your stop across town',()=>busRide(),!!G.heat);",'''if(hubId134(l)){
 const i=hubId134(l);add('map',platform134(i)?'Bus & subway':'Bus routes',place134(i)+' · Departures & tickets',()=>busRide(i));
 add('clock','Next departure',departInfo135(i),()=>busRide(i));
}''')
edit(790,"function matchesService(l,k){", "function matchesService(l,k){\n if(k==='transit135')return !!hubId134(l);")
edit(790,'function serviceSearch(l){return [',"function serviceSearch(l){return [hubId134(l)?'transit bus public transport fare pass commute '+(platform134(hubId134(l))?'train rail station metro subway':''):'',")
edit(790,'function serviceApp(l){', '''function serviceApp(l){if(hubId134(l))return btn('Departures',()=>busRide(hubId134(l)),'small',false,'clock');''')
edit(1576,"['parking','Parking'],['outer','Districts']", "['parking','Parking'],['transit135','Transit'],['outer','Districts']")
edit(1576,"const order=['Map','Vylo'", "const order=['Map','Transit','Vylo'")
edit(1576,"const tags={Parking:","const tags={Transit:'subway rail bus stop commute train routes pass metro station ticket',Parking:")
edit(1577,"['map','Map',()=>openMap()]", "['map','Map',()=>openMap()],['map','Transit',()=>busRide()]")
edit(1579,"['Wait','Saves','My ride'].includes(n)","['Wait','Saves','My ride','Transit'].includes(n)")
edit(1579,'const programNotes={',"const programNotes={Transit:'Bus and subway times, tickets and routes',")
edit(2211,'if(!big||!atlasLayer()', "if(big&&mapGroup==='transit135')serviceMap135(ctx,s);else if(!big||!atlasLayer()")
edit(2215,"if(!['parking',", "if(!['transit135','parking',")
edit(2238,"let selected=mapGroup==='outer'?", "let selected=mapGroup==='transit135'&&!l?transitMapCard135():mapGroup==='outer'?")
edit(2238,'${!near?`<div class="actions">${btn(\'Vylo Express', '''${hubId134(l)&&!near?btn('Transit route',()=>busRide(0,hubId134(l)),'fill',false,'map'):''}${!near?`<div class="actions">${btn('Vylo Express''')
edit(1573,"${tile('map','City map'", "${tile('map','Palmera Transit','Bus & subway routes, departures and passes',()=>busRide())}${tile('map','City map'")
edit(700,"if(k==='latch130')", """if(k==='fare135'){note(782,788,.122,'sine',.133);note(1047,1047,.134,'sine',.105,.096)}
 else if(k==='doors135'){noise(.485,.091,1135);note(585,585,.211,'sine',.11);note(437,437,.281,'sine',.107,.212)}
 else if(k==='bell135'){note(986,988,.288,'sine',.123);note(1480,1480,.303,'sine',.041)}
 else if(k==='latch130')""")
edit(677,'const m=isBroadcast43(),q=p.q[0],v=q?.live;', '''if(live134()){
  const session=live134();return session.until>sec134()?say(session,'transit',session.line,{name:'Metro',register109:3,tone109:1},'',.96,session.until):null
 }
 const m=isBroadcast43(),q=p.q[0],v=q?.live;''')
edit(286,'</style>',part('ticket135.css')+'\n</style>')