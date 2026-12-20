# Open two previously closed ends of the grid. The centerline is the single
# source for geometry, collision, route finding, minimap and moving traffic.
after(2179,part('route74.js'))
before(2435,part('viaduct74.js'))
before(2899,part('motorway74.js'))
edit(2435,'tr(q.x,q.z,a);workPoints.push({...q,a});', 'tr(q.x,q.z,a);const opened=west&&abs(i)===7;if(!opened)workPoints.push({...q,a});')
edit(2435,'   for(let s of [-1,1]){\n    let x=s*5.3,z=7.67;', '   if(!opened){\n   for(let s of [-1,1]){\n    let x=s*5.3,z=7.67;')
edit(2435,"1.66,'work');\n   for(let j=7.81;", "1.66,'work');}\n   for(let j=7.81;")
edit(2551,'tapered(z,-.2,x,100,h,','tapered(z-209,-.2,x,100,h,')
edit(2552,'catalogParcels();','catalogParcels();build74();')
edit(2386,'if(x<WORLD_MIN+r||z<WORLD_MIN+r', 'if(x<WORLD_MIN+r&&rail74(x,z,r)||z<WORLD_MIN+r')
edit(2391,'x=cl(x,WORLD_MIN+4,441);','x=cl(x,west74+4,441);')
edit(2842,'if(x-ex<WORLD_MIN||x+ex>OUTER_LIMIT', 'if(x-ex<WORLD_MIN){const rail=rail74(x,z,0,q);if(rail)return rail}\n  if(x+ex>OUTER_LIMIT')
edit(1049,'a.lot?-6.8:WORLD_MIN','a.lot?-6.8:west74')
edit(1070,'v.pos?.x,SPAWN.x,WORLD_MIN','v.pos?.x,SPAWN.x,west74')
after(1072,"if(v.loop74===true&&c.ai&&!c.own&&!c.stolen&&!c.loan&&!c.serviceRide&&!c.booking)c.loop74=true;")
edit(1091,'x:num(q?.x,0,WORLD_MIN','x:num(q?.x,0,west74')
edit(1293,'x:num(a.x,SPAWN.x,WORLD_MIN','x:num(a.x,SPAWN.x,west74')
edit(2842,'function prepareFleet(){','function prepareFleet(){\n seedTraffic74();')
edit(2842,'p.ride=c.id;Object.assign(p,{x:c.x,z:c.z,a:c.a});','delete c.loop74;p.ride=c.id;Object.assign(p,{x:c.x,z:c.z,a:c.a});')
edit(2899,'function trafficExit(c){','function trafficExit(c){\n if(c.loop74&&nextExit74(c))return;')
edit(2899,'function streamTraffic(c){','function streamTraffic(c){\n if(c.loop74)return;')
edit(2899,'  c.stall=c.s<.75?', '  if(c.loop74&&bypassTraffic74(c,dt))continue;\n  c.stall=c.s<.75?')
edit(2425,'function available61(c,type){','function available61(c,type){\n if(c?.loop74)return false;')
edit(2423,'function roadFrame(c){', "function roadFrame(c){\n const q=on74(c);if(q){const side=cos(c.a-q.a)>0?1:-1,a=q.a+(side>0?0:PI);return {a,d:mod(Math.round(a/(PI/2)),4),offset:q.r*side,along:45}}")
edit(2423,"function lightAhead(c){", "function lightAhead(c){\n if(on74(c))return '';")
edit(2423,'function crossedSignal(c){','function crossedSignal(c){\n if(on74(c)){lastJunction.delete(c);return false}')
edit(2423,'function checkCurb(c){',"function checkCurb(c){\n if(on74(c))return {reason:'SR 18 · Freeway'};")
edit(2423,'if(lessonFor(c))return 24;if(lotAround(c)', 'if(lessonFor(c))return 24;const link=on74(c);if(link)return link.limit;if(lotAround(c)')
edit(2423,'function roadBadge(c){', '''function roadBadge(c){
 const link=on74(c);if(link)return `<div class="light-ahead" style="color:#8debd6">SR 18 · ${bridgeHere74(link.s)?'Canyon Bridge':cos(c.a-link.a)>0?'Millhaven':'Arroyo Heights'}</div>`;''')
edit(790,"if(alongCoast(p)<WORLD_MIN+25)return 'Roadworks", "if(p.x<road(EDGE)+14&&(on74(p)||abs(abs(p.z-road(0))-7*SPAN)<10))return info74(p);\n if(alongCoast(p)<WORLD_MIN+25)return 'Roadworks")
edit(790,"function serviceSearch(l){return [", "function serviceSearch(l){return [l.ramp74?'highway motorway bridge canyon sr 18 bypass freeway freeway entrance arroyo heights millhaven':'',")
edit(2179,"V.place=o=>{", "V.place=o=>{\n if(L[o.id]?.ramp74)return V.bypass74({id:o.id});")
edit(1576,"Choose a district to see local prices, places and recent reports.</p>","Choose a district to see local prices, places and recent reports.</p>${bypassTile74()}")
edit(2198,'<p>${about}</p>${districtInfo73(name)}',"<p>${about}</p>${['Millhaven','Arroyo Heights','Canyon Palms'].includes(name)?bypassTile74():''}${districtInfo73(name)}")
edit(2198,"function areaNote(l){if(l.parking)","function areaNote(l){if(l.ramp74)return '<br><small>Canyon Freeway · Regional bypass</small>';if(l.parking)")
edit(1650,'Construction closures remain in effect along the north and west roads.', 'SR 18 connects Arroyo Heights with Millhaven. Other construction closures remain in effect.')
edit(2201,'(MAP_SPAN+54)','(MAP_SPAN+252)')
edit(2201,'(mapZoom===1?8:0)','(mapZoom===1?-87:0)')
edit(2201,'cx=edge(cx);cz=edge(cz);', 'cx=cl(cx,west74+inset,453-inset);cz=edge(cz);')
edit(2234,'x:cl(q.x,WORLD_MIN+7,444)','x:cl(q.x,west74+7,444)')
edit(2210,'coastMap(ctx,s,big);','coastMap(ctx,s,big);map74(ctx,s,big,cx,w/s);')
edit(1475,'(MAP_SPAN+54)','(MAP_SPAN+434)')
edit(1475,'coastMap(ctx,s,true);ctx.restore();','coastMap(ctx,s,true);map74(ctx,s,true,cx,880/s);ctx.restore();')
edit(1475,'cx=cl(dragging.cx-dx*t,WORLD_MIN','cx=cl(dragging.cx-dx*t,west74')
edit(790,'const x=road(i);ctx.fillStyle=\'#e58e4c\';','if(east&&abs(i)===7)continue;const x=road(i);ctx.fillStyle=\'#e58e4c\';')
edit(2398,'function roadRoute(a,b){',part('directions74.js')+'\nfunction gridRoute74(a,b){')
edit(2423,'function roadDepartures(c,parked){','function roadDepartures(c,parked){\n if(on74(c))return depart74(c);')
edit(2423,'  for(const turn of [0,1,-1]){', '''  if(l.I===EDGE&&l.d===3&&abs(l.J)===7&&!lightRide(c)){
   const edge=roadLeg(EDGE,-l.J,1),cost=n.cost+SPAN-n.t+length74*.519;
   if((best.get(edge.key)??Infinity)>cost){best.set(edge.key,cost);queue.push({edge,t:0,cost,origin:n.origin,prev:n})}
  }
  for(const turn of [0,1,-1]){''')
edit(2423,'  const start=length;\n  if(!turn)add(exit,12.5);', '''  const start=length;
  if(l.I===EDGE&&l.d===3&&next.d===1&&l.J!==next.j){
   const flow=l.J<0?1:-1;
   for(const pt of lanes74[flow])add(pt);
   if(to>10.18)events.push({i:l.I,j:l.J,axis:1,stop:Math.max(0,line),start,end:points.find(q=>q.s>=start+14)?.s||start+20,turn:0});
   events.push({i:EDGE,j:next.j,axis:1,stop:length-4.72,start:length,end:length+19,turn:0});
   add(exit,11.4);continue
  }
  if(!turn)add(exit,12.5);''')
edit(2423,"const bound=localLimit(q);\n return Math.min(g.limit", "const bound=localLimit(q);\n if(bound>56&&g.limit===56)return bound/3.6;\n return Math.min(g.limit")
edit(2423,"if(o.route)Object.assign(o.route,{mode:o.mode,limit:o.limit})", "if(o.route)Object.assign(o.route,{mode:o.mode,limit:o.limit,bypass:o.route.points.some(q=>q.x<WORLD_MIN-18)})")
edit(2423,'<div class="presets60">${options}</div>', '''<div class="presets60">${options}</div>${g.bypass?'<p>Via SR 18 · Canyon Bridge. Posted follows the freeway limit up to '+speedText(88.5)+'.</p>':''}''')
edit(2423,"return note+' · '+speedText(g.limit)","return note+' · '+speedText(g.limit===56&&g.bypass?88.5:g.limit)")
edit(1551,'<h2>Neighborhoods</h2>', '<h2>Canyon Freeway · SR 18</h2><p>Search the map for SR 18, or open the district guide. Enter westbound at Arroyo Heights or Millhaven. The divided road crosses the canyon and rejoins city streets at the far end. Two lanes each way. Slow down for the approach curves. No curb parking. Focus can use the bypass for a longer drive.</p><h2>Neighborhoods</h2>')