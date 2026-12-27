# A street coach is not a loan car. It uses the same lanes, light phases,
# weather and grades as traffic, and never occupies a personal garage slot.
after(2421,'\n'.join(part(k) for k in ['fleet136.js','saloon136.js','bus136.js','station136.js','riding136.js']))
edit(790,"i,j,-11,46.8,'life','b','City bus · transit connections'", "i,j,-11,id==='bus21'?-46.8:46.8,'life','b','City bus · transit connections'")
edit(995,'z=road(j)+(k%2?6:-6);', '''z=road(j)+(k%2?6:-6);
 for(const id of stations134){const l=hub134(id);if(abs(z-l.z)<7&&abs(x-l.x)<14)x=l.x+(l.x>center(i)?-17:17)}''')
edit(2453,"facadeType(2.12,3.23,.257,'B',.76,.74,'#ffd678');tr()", "facadeType(2.12,3.23,.257,'B',.76,.74,'#ffd678');shelter136(l,side);tr()")
edit(2423,"place134(r.links[i]?.to||r.stops[0])", "place134(r.links.find(h=>h.from===i)?.to||r.stops[0])")
edit(2959,'G.link134.time+=dt;', 'G.link134.time+=dt;streetTick136(dt);')
edit(1498,'initCity();initLines134();','clearFleet136();initCity();initLines134();')
edit(2772,'drawPickup();leagueScenery();','drawPickup();leagueScenery();streetFleet136();')
edit(2766,'if(!watching&&surf?.depth', 'if(!watching&&live134())return rideScreen136(live134());if(!watching&&surf?.depth')
edit(2899,'if(!watching&&!p.ride&&!p.lot){let dx=p.x-c.x', '''if(!watching&&!p.lot)goal=followBus136(c,goal);
  if(!watching&&!p.ride&&!p.lot&&!live134()){let dx=p.x-c.x''')
edit(2863,'  const stage=levelAt88(c,X,Z,A);', '''  if(!c.deck88&&hitsCoach136(c,X,Z,A)){c.s=0;c.braking=true;return true}
  const stage=levelAt88(c,X,Z,A);''')
edit(2863,"if(!a.lot&&!a.ride&&abs(a.x-c.x)","if(!(a===p&&live134())&&!a.lot&&!a.ride&&abs(a.x-c.x)")
edit(2842,'function footCar(x,z,r=.31,except=null){','''function footCar(x,z,r=.31,except=null){
 if(!watching&&p&&abs(x-p.x)<112&&abs(z-p.z)<112&&onCoach136(x,z,r))return true;''')
edit(2421,"if(k==='t')rate=rate===8?1:rate*2;", "if(k==='t')rate=rate>=8||!rate?1:rate*2;")
edit(2421,"if(s.platform){if(age>6.2)s.hops=[next134(r,s.platform)];return}", "if(s.platform){if(age>=-.35&&!s.chime){s.chime=true;Sound.play('doors135')}if(age>6.2){s.hops=[next134(r,s.platform)];s.chime=false}return}")
edit(2421,"if(list&&departed134(next)<now+6)s.hops.splice(s.i,Infinity,...list);", "if(departed134(next)<now+6){const change=list||plan134(l.to,leg134(s.hops.at(-1)).to,'all',now+11);if(change)s.hops.splice(s.i,Infinity,...change)}")
edit(2421,"link134().time+=seconds;advance", "link134().time+=seconds;near136=[];advance")
edit(2421,"if(!s.platform&&!lines134[s.hops[s.i].key].rail)trafficTick(dt);", "trafficTick(dt);")
edit(3089,"saveGame(AUTO,true);show('pause')", "saveGame(AUTO,true);show(live134()?'pauseTransit135':'pause')")
edit(700," const dry=!live||tour||p.lot||isBroadcast43()", " const trip=live&&!tour&&live134(),rail=trip&&lines134[trip.hops[trip.i].key].rail;\n const dry=!live||tour||p.lot||rail||isBroadcast43()")
edit(700," tune(a.wave,depth?113:", ''' if(trip){
  const h=trip.hops[trip.i],v=glide134(leg134(h),sec134()-departed134(h)),speed=cl(v.speed/17,0,1);
  const level=rail?trip.platform?.44:1:.83;
  tune(a.wave,(rail?115:77)+speed*76,level*(.063+speed*.21));tune(a.wash,457+speed*327,level*(.012+.041*speed));
  if(rail&&speed>.1&&T>a.railNext){a.railNext=T+.915/(.38+speed);noise(.101,.047,532);note(146,79,.087,'triangle',.05)}
  if(!a.railNext)a.railNext=T;return
 }
 tune(a.wave,depth?113:''')
edit(1820,"'Buses and bus stops; ask passing drivers for a lift (usually no)'", "'Buses, subway platforms, transfers, taxis and lifts'")
edit(1549,'<h2>Ask for a lift</h2>', '''<h2>Buses &amp; subway</h2><p>Choose Transit from All apps on your phone or from the map. Pick a destination, check the connections and set GPS to the boarding stop. On foot, use a shelter to board a city bus or enter a station. The letters A, C and L are subway lines. Select a departure for a single stop or use the trip planner for an automatic transfer. Your first tap covers connections for two city hours. Use Pass for trip history and seven-day passes.</p><p>Choose Ride for a street or train view. Switch cameras with C, speed up with T, request an earlier stop with E or simulate the rest with B. Waiting can be canceled before the fare is taken. Changing platforms in a station does not cost anything.</p><h2>Ask for a lift</h2>''')