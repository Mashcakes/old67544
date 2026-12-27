# Spatial slots come from the very same transformed bench geometry as the
# collision mesh. Only the walkable point, never an in-seat pose, is saved.
before(1475,part('sidewalks552.js'))
edit(2453,'function streetBench(x,z,w,d,side=1){', 'function streetBench(x,z,w,d,side=1){\n if(survey552)register552(x,z,w,d,side);')
edit(2495,'let r=rng(4012);','survey552=true;let r=rng(4012);')
edit(2552,'parks310();','parks310();finishSurvey552();')
edit(2915,'function resetWalkers(){crossers.clear();','function resetWalkers(){crossers.clear();reset552();')
edit(2423,'if(a.wid<140)continue;if(a.wid>=306)', 'if(a.wid<140)continue;if(startPark552(a))continue;if(a.wid>=306)')
edit(1169,'append(last);append(end);return walkArcs94(path)', 'append(last);append(end);return walkArcs94(lanes552(a,path))')
edit(2423,'function footTrack94(a,t){return a.base+footOffset94(a.horizontal,a.base,t)}', '''function footTrack94(a,t){return a.base+footOffset94(a.horizontal,a.base,t)+bias552(a,t)}''')
edit(2924,'for(let a of walkers){\n  if(a.local250?.onboard)', '''for(let a of walkers){
  if(a.rest552&&follow552(a,dt))continue;
  if(a.local250?.onboard)''')
edit(2924,'  if(a.walkout173&&outward173(a,dt,sp))continue;', '''  if(a.walkout173&&outward173(a,dt,sp))continue;
  if(!p.lot&&G.flags.streetLife&&!(a.benchAt552>worldTime)&&abs(a.x-p.x)<55&&abs(a.z-p.z)<55&&pause552(a))continue;''')
edit(3147,'function drawPasserby(a,act){','function drawPasserby(a,act){\n if(a.rest552&&pose552(a,a.rest552,act))return;')
edit(1889,'function drawPlayerStep(){', "function drawPlayerStep(){if(player552())return pose552(p,player552(),dialogue?'talk':'');")
edit(1889,'function queueTick(dt){','function queueTick(dt){\n if(player552())return relax552(dt);')
edit(1889,'function skipStep(){const q=p.q[0];', 'function skipStep(){const q=p.q[0];if(q?.park552)return stand552();')
edit(1889,"const q=p.q[0],el=$('queue'),active=!!q?.elapsed", "const q=player552()?null:p.q[0],el=$('queue'),active=!!q?.elapsed")
edit(1889,'const html=p.q.map((v,i)=>`<button data-cancel=', 'const html=(player552()?[]:p.q).map((v,i)=>`<button data-cancel=')
edit(2965,'if(p.q[0]?.idle198&&','if(player552()&&move>.38)stand552();\n if(p.q[0]?.idle198&&')
edit(2992,'addPrompt550(list);','addPrompt550(list);prompt552(list);')
edit(3038,"if(k==='b'&&p.q[0]?.live?.onStage)", "if(player552()&&(k===' '||k==='x'))return stand552();if(k==='b'&&p.q[0]?.live?.onStage)")
edit(1654,'!seat244()&&!bench413()', '!seat244()&&!bench413()&&!player552()')
edit(1654,"if(cmd==='walk'){if(bench413())", "if(cmd==='walk'){if(player552())stand552();if(bench413())")
edit(1889,'if(seat244())stand198();else if(bench413())up413(bench413());','if(seat244())stand198();else if(bench413())up413(bench413());else if(player552())stand552();')
edit(1475,'  for(const t of places550().spots)if(spotNear550(t))', '  if(!p.lot)surface552(list);\n  for(const t of places550().spots)if(spotNear550(t))')
edit(1475,' if(!p.lot)return;\n const fs=roomFurniture();for(const f of fs){', ''' if(!p.lot){for(const t of G.places550.spots)if(t.fixed?.startsWith('bench:')&&dist(t,p)<32)items(t.bag,t.x,t.z,.535,anchors552.get(t.fixed)?.a||0);return}
 const fs=roomFurniture();for(const f of fs){''')
edit(1475," riders543:['Rider traffic'", " sidewalk552:['Street life','people','Pedestrians and bench occupancy','people streets walkers side pedestrian walking crowd npc bench park resting seats pathfinding routine',debug552],\n riders543:['Rider traffic'")
