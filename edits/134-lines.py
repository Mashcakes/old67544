# Public transit is a timetable, not a collection of personal vehicles.
# Never append a new vehicle to a save on load or reuse a garage model ID.
after(2423,part('lines134.js'))
edit(2423,'if(!lightRide(c))for(const edge of junctions88', 'if(!c.cityBus134&&!lightRide(c))for(const edge of junctions88')
edit(2423,'const line=length+to-11.86-CAR[c.type].l*.5', 'const line=length+to-11.86-(c.cityBus134?4.64:CAR[c.type].l*.5)')
edit(1092,'g.spirit128=readSquads128(g,raw.spirit128);', 'g.spirit128=readSquads128(g,raw.spirit128);g.link134=readLink134(g,raw.link134);')
edit(1498,'initCity();applyTitles();','initCity();initLines134();G.link134??=readLink134(G);applyTitles();')
edit(1263,'function advance(hours,sleeping=null){','''function advance(hours,sleeping=null){
 if(hours>.01&&G.link134&&!G.link134.session)G.link134.time+=hours*720;''')
edit(2959,'worldTime+=dt;','worldTime+=dt;G.link134.time+=dt;')
