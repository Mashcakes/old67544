# The local streets are still present beneath the new divided road. Both
# the manual controller and guided vehicles change level only at the ramp.
after(2179,part('belt88.js'))
before(2435,part('skyway88.js'))
before(2899,part('driving88.js'))
edit(2552,'build74();river87();','build74();river87();buildBelt88();')
edit(2210,'mapRiver87(ctx,s,big,cx,cz,w/s);','mapRiver87(ctx,s,big,cx,cz,w/s);mapBelt88(ctx,s,big,cx,cz,w/s);')
edit(1475,'mapRiver87(ctx,s,true,cx,cz,880/s);','mapRiver87(ctx,s,true,cx,cz,880/s);mapBelt88(ctx,s,true,cx,cz,880/s);')
edit(790,"l.ramp74?'highway", "l.belt88?'freeway interstate beltway expressway highway interchange overpass freeway ramp bypass SR 18 26 arterial main road viaduct':'',l.ramp74?'highway")
edit(2179,'if(L[o.id]?.ramp74)return V.bypass74', 'if(L[o.id]?.belt88)return beltPage88(L[o.id]);if(L[o.id]?.ramp74)return V.bypass74')
edit(2179,"const bypassTile74=()=>tile('car','SR 18 · Canyon Freeway','Arroyo Heights to Millhaven · '+usDistance44(Math.round(length74)),()=>show('bypass74'));", "const bypassTile74=()=>tile('car','Expressways · SR 18 & SR 26','Canyon, Northbelt, Central and Harbor routes',()=>show('belt88',{}));")
edit(2179,"return panel('SR 18','Regional roads',h,", "h+=tile('map','Interchanges & connecting roads','Northbelt, Central and Harbor routes',()=>show('belt88'));return panel('SR 18','Regional roads',h,")
edit(1650,'SR 18 connects Arroyo Heights with Millhaven. Other construction closures remain in effect.', 'SR 18 now connects to the Northbelt and Harbor expressways. Stay right for local streets.')
edit(1551,'<h2>Canyon Freeway · SR 18</h2>', '<h2>Palmera expressways</h2><p>The expressway is marked in gold on the city map. Take the left lane under a green sign to climb the ramp, or stay right for local addresses. The fast lanes pass above cross streets. Merge before the next exit, slow down and follow the controls at street level. At a roundabout yield to traffic already circulating and keep the island on your left. No parking or walking on the elevated roads.</p><h2>Canyon Freeway · SR 18</h2>')
edit(286,'</style>',part('belt88.css')+'\n</style>')
# Height, occlusion and contact. Never use the horizontal position alone to
# infer the level: two independent streams can occupy the same map pixel.
after(1072,'if(validDeck88(v.deck88,c)&&!lightRide(c)&&!c.stored)c.deck88=v.deck88;\nif(v.local88===true)c.local88=true;')
edit(790,'const vehicleDrop=c=>c.showroom?0:cl(seaDistance(c)*.166,0,.96);', 'const vehicleDrop=c=>c.showroom?0:c.deck88?-carLevel88(c):cl(seaDistance(c)*.166,0,.96);')
edit(2617,'function vehicle(c,simple=false){', '''function vehicle(c,simple=false){
 if(!c.deck88)return bodyCar88(c,simple);
 const v=slope88(c);grade88=v;try{return bodyCar88(c,simple)}finally{grade88=null}
}
function bodyCar88(c,simple){''')
edit(2300,'return[trX+x*trC-z*trS,trY+y*trScale,trZ+x*trS+z*trC]', '''const X=trX+x*trC-z*trS,Z=trZ+x*trS+z*trC;
return[X,trY+y*trScale+(grade88?(X-grade88.x)*grade88.dx+(Z-grade88.z)*grade88.dz:0),Z]''')
edit(2753,'camera({x:p.x,y:0,z:p.z}', 'camera({x:p.x,y:c?.deck88?carLevel88(c):0,z:p.z}')
edit(2754,'jump-drop*.55','jump-drop*(c?.deck88?1:.55)')
edit(2756,'len=chaseClear87(target,yaw,pitch,len,c);', 'if(!c?.deck88)len=chaseClear87(target,yaw,pitch,len,c);')
edit(2772,'if(f.always||inFrame58(f))meshes.push(f.m);', 'if(f.always||inFrame58(f)&&!cutDeck88(f,c))meshes.push(f.m);')
edit(2773,'if(v.removed||!visible(v,4)', 'if(v.removed||v.deck88&&cutDeck88({sky:v.deck88},c)||!visible(v,4)')
edit(2842,'if(!c.removed&&c!==except&&inCarBounds', 'if(!c.removed&&!c.deck88&&c!==except&&inCarBounds')
edit(2842,'function enterCar(c){', "function enterCar(c){\n if(c?.deck88)return toast('That vehicle is on the elevated road.');")
edit(2842,'function leaveCar(){', "function leaveCar(){\n if(car()?.deck88&&!G.rideJob)return leaveExpress88(car());")
edit(2842,'seedTraffic74();', 'seedTraffic74();seedTraffic88();')
edit(2842,'for(let c of G.cars){c.door=0;', 'for(let c of G.cars){if(c.deck88&&!validDeck88(c.deck88,c))delete c.deck88;c.door=0;')
edit(2842,'function blockedAt(c,x,z,a,others=null,walls=true){','function blockedAt(c,x,z,a,others=null,walls=true,level=levelAt88(c,x,z,a)){')
edit(2842,'if(walls){\n  if(x<-1480', 'if(walls&&level){const barrier=guard88(level,q,ex,ez);if(barrier)return barrier}\n else if(walls){\n  if(x<-1480')
edit(2842,'let hit=overlap(q,boundsFor(b));', 'if((level||b.deck88)&&level!==b.deck88&&separate88(level,x,z,b))continue;\n  let hit=overlap(q,boundsFor(b));')
edit(2863,'c.x=X;c.z=Z;c.a=A;', 'const stage=levelAt88(c,X,Z,A);if(stage!==c.deck88){if(stage)c.deck88=stage;else if(c.deck88)delete c.deck88}\n  c.x=X;c.z=Z;c.a=A;')
edit(2863,'if(agents?.length){contactPeople', 'if(!c.deck88&&agents?.length){contactPeople')
edit(2423,'function crossingGap(c){', 'function crossingGap(c){\n if(c.deck88)return Infinity;')
edit(2423,'function roadFrame(c){', 'function roadFrame(c){\n if(c.deck88)return expressFrame88(c);')
edit(2423,"if(on74(c))return '';", "if(on74(c)||c.deck88)return '';")
edit(2423,'if(on74(c)){lastJunction.delete(c);', 'if(on74(c)||c.deck88){lastJunction.delete(c);')
edit(2423,"if(on74(c))return {reason:'SR 18 · Freeway'};", "if(on74(c)||c.deck88)return {reason:c.deck88?'Elevated expressway':'SR 18 · Freeway'};if(rampCurb88(c))return {reason:'Ramp · keep through lanes clear'};")
edit(3004,"if(c){a.push(['f',isOpenRide(c)?'Dismount':'Exit vehicle',leaveCar]);", "if(c){if(c.deck88&&!G.rideJob){if(c.fuel<=0||c.hp<=0)a.push(['f','Road crew',leaveCar]);else a.push(['f','Exit guide',()=>show('belt88')])}else a.push(['f',isOpenRide(c)?'Dismount':'Exit vehicle',leaveCar]);")
edit(2423,'if(lessonFor(c))return 24;const link=', 'if(lessonFor(c))return 24;if(c.deck88)return expressLimit88(c);const link=')
edit(2423,'function roadBadge(c){', 'function roadBadge(c){\n if(c.deck88)return shield88(c);')
edit(2425,'if(c?.loop74)return false;', 'if(c?.loop74||c?.deck88||c?.taking88)return false;')
# The GPS graph owns both street and express edges, not an extra travel menu.
edit(2423,'const lanePoint=(l,t,r=travelLane)=>({x:l.x+t*l.dx-r*l.dz,z:l.z+t*l.dz+r*l.dx,a:l.a});', '''function lanePoint(l,t,r=travelLane){
 if(l.span88)return expressPoint88(l,t);
 if(r===travelLane&&frontage88.has(l.key))r=5.85;
 return {x:l.x+t*l.dx-r*l.dz,z:l.z+t*l.dz+r*l.dx,a:l.a}
}''')
edit(2423,'if(on74(c))return depart74(c);', 'if(c.deck88)return depart88(c);if(on74(c))return depart74(c);')
edit(2423,'  if(l.I===EDGE&&l.d===3&&abs(l.J)===7&&!lightRide(c)){', '''  const costLeg88=l.span88?(l.span88-n.t)*.534:SPAN-n.t;
  if(!lightRide(c))for(const edge of junctions88.get(l.I*64+l.J)||[]){
   const turn=routeTurn(l,edge);if(turn===-2)continue;
   const cost=n.cost+costLeg88+13+(turn===0?0:turn>0?7:14);
   if((best.get(edge.key)??Infinity)>cost){best.set(edge.key,cost);queue.push({edge,t:0,cost,origin:n.origin,prev:n})}
  }
  if(l.I===EDGE&&l.d===3&&abs(l.J)===7&&!lightRide(c)){''')
edit(2423,'cost=n.cost+SPAN-n.t+length74*.519;', 'cost=n.cost+costLeg88+length74*.519;')
edit(2423,'const cost=n.cost+SPAN-n.t+(turn===0?0:turn>0?5:14)', 'const cost=n.cost+costLeg88+(turn===0?0:turn>0?5:14)')
edit(2423,'points.push({...drivingPoint(q),s:length,cap,back:!!q.back})', 'points.push({...drivingPoint(q),s:length,cap,back:!!q.back,deck88:q.deck88||0})')
edit(2423,'turn=routeTurn(l,next),to=SPAN-alongLeg(l,points.at(-1));', '''turn=routeTurn(l,next),extent=l.span88||SPAN;
  if(l.span88){
   const from=alongLeg(l,points.at(-1));
   for(let t=from+3.49;t<extent-9.35;t+=3.49)add(expressPoint88(l,t));
   if(from<extent-10)add(expressPoint88(l,extent-9.25),9.1)
  }
  const to=extent-alongLeg(l,points.at(-1));''')
edit(2423,'entry=lanePoint(l,SPAN-Math.max(0,Math.min(9.25,to)))','entry=lanePoint(l,extent-Math.max(0,Math.min(9.25,to)))')
edit(2423,'const a=points.at(-1),pivot=lanePoint(l,SPAN-turn*travelLane)', 'const a=points.at(-1),pivot=lanePoint(l,extent-turn*travelLane)')
edit(2423,'if(to>10.18)events.push({i:l.I,j:l.J,axis:l.d%2,stop:Math.max(0,line),start,end:length,turn})', '''if(l.span88||to>10.18)events.push({i:l.I,j:l.J,axis:l.d%2,stop:Math.max(0,line),start,end:length,turn})''')
edit(2423,'back:b.back,cap:b.cap,idx:i}', 'back:b.back,cap:b.cap,idx:i,deck88:levelGuide88(a,b,u)}')
edit(2423,'hit=blockedAt(c,q.x,q.z,q.a,others);', 'hit=blockedAt(c,q.x,q.z,q.a,others,true,q.deck88);')
edit(2423,'for(const a of agents)if(inCarBounds(q,a.x,a.z,.62))', 'if(!q.deck88)for(const a of agents)if(inCarBounds(q,a.x,a.z,.62))')
edit(2423,'bypass:o.route.points.some(q=>q.x<WORLD_MIN-18)', 'sky88:o.route.points.some(q=>q.deck88),bypass:o.route.points.some(q=>q.x<WORLD_MIN-18)')
edit(2423,"${g.bypass?'<p>Via SR 18", "${g.sky88?'<p>Elevated route · keep left for the ramp, right for local streets.</p>':''}${g.bypass?'<p>Via SR 18")
edit(2398,'if(!a||!b)return [];', '''if(!a||!b)return [];
 const belt=mapPath88(a,b);if(belt)return belt;''')
edit(2899,'c.d=pick(choices);if(c.d!==d)', 'c.d=pick(choices);c.taking88=selectRoad88(c,d);if(c.d!==d)')
edit(2899,'c.turnTo={x:road(c.ix)+cos(a)*3.25+sin(a)*11,z:road(c.iz)+sin(a)*3.25-cos(a)*11};', 'c.turnTo=lanePoint(c.taking88||roadLeg(c.ix,c.iz,c.d),11);')
edit(2899,'c.turnTo={x:road(i)+cos(a)*3.25+sin(a)*11,z:road(j)+sin(a)*3.25-cos(a)*11};', 'c.turnTo=lanePoint(roadLeg(i,j,k),11);')
edit(2899,'if(c.loop74)return;', 'if(c.loop74||c.deck88)return;delete c.taking88;')
edit(2899,'if(c.loop74&&bypassTraffic74(c,dt))continue;', 'if(c.deck88&&onBelt88(c,dt))continue;\n  if(c.loop74&&bypassTraffic74(c,dt))continue;')
edit(2899,'let d=c.d,a=d*PI/2,tx=c.turnTo?.x??road(c.ix)+cos(a)*3.25,tz=c.turnTo?.z??road(c.iz)+sin(a)*3.25,', '''let d=c.d,a=d*PI/2,right=c.taking88?2.34:arrivalLane88(c),tx=c.turnTo?.x??road(c.ix)+cos(a)*right,tz=c.turnTo?.z??road(c.iz)+sin(a)*right,''')
edit(2899,'if(b===c||b.removed)continue;let dx=b.x-c.x', 'if(b===c||b.removed||b.deck88&&carLevel88(b)>2.74)continue;let dx=b.x-c.x')
edit(2842,'delete c.loop74;p.ride=c.id;', 'delete c.loop74;delete c.taking88;p.ride=c.id;')
# Route entries are small numeric IDs in saves, not cyclic graph references.
after(1072,'if(c.ai&&v.taking88&&Number.isInteger(v.taking88.deck88)){const e=edges88.find(l=>l.key===v.taking88.key);if(e&&dist(c,e)<26)c.taking88=e}')
