before(2899,part('around597.js'))
edit(2899,"if(way593){goal=Math.min(goal,way593.goal);bend=way593.bend||bend}","""if(way593){goal=Math.min(goal,way593.goal);bend=way593.bend||bend}
  const go597=way593||link?null:pass597(c,D,red,gap,dt);if(go597){goal=Math.min(goal,go597.goal);bend=go597.bend||bend}""")
edit(2899,"   if(abs(sd)>2.175)continue;\n","   if(abs(sd)>2.175)continue;\n   const by597=beside597(c,b,ft,sd,goal);if(by597!==null){goal=by597;continue}\n")
edit(2899,"goal=Math.min(goal,Math.max(0,(ft-half-CAR[b.type].l/2-1)*1.58));","goal=Math.min(goal,Math.max(0,(ft-half-CAR[b.type].l/2-room597(c,b))*1.58));")
# Working free of a jam stopped 145 m from the player and clearing one began
# at 205 m. Anything stuck between the two stayed there, holding its junction.
edit(2899,"if(!c.patrol&&c.stall>13&&dist(c,p)>205){streamTraffic(c);continue}","if(!c.patrol&&(c.stall>13&&dist(c,p)>205||c.stall>28&&dist(c,p)>110&&!watching&&!visible(c,6))){streamTraffic(c);continue}")
edit(2899,"if(!lightRide(c)&&c.stall>9.4&&(c.patrol||dist(c,p)<145||","if(c.stall>(lightRide(c)?13:9.4)&&(c.patrol||dist(c,p)<206||")
