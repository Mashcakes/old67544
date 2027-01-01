before(2423,part('lanes766.js'))
# Initial traffic starts between the correct lines. Loading a save never
# reseeds a mid-turn car, a patrol on an assignment or a parked vehicle.
unique690('prepareFleet();resumeSwim325();','prepareFleet(!loaded);resumeSwim325();')
unique690('function prepareFleet(){','function prepareFleet(fresh=watching){')
unique690('curbSeed252(c,placed)}let spot=parkingSpot(c,c,c.a,placed);','curbSeed252(c,placed)}if(fresh)place766(c,placed);let spot=parkingSpot(c,c,c.a,placed);')
unique690('if(ahead<10.98){delete c.deck88;return false}', 'if(ahead<10.98){delete c.deck88;exits766.set(c,inbound766(c)?.key);return false}')
unique690('if(takeCut143(c))return;', '''const plan766=approach766.get(c);
 if((!plan766?.side||carCuts143.has(c))&&takeCut143(c)){approach766.delete(c);exits766.delete(c);return}
 if(leave766(c))return;''')
all763('delete c.taking88;circleRuns89.delete(c);carCuts143.delete(c);','delete c.taking88;circleRuns89.delete(c);carCuts143.delete(c);approach766.delete(c);exits766.delete(c);')
unique690('let d=c.d,a=link?link.a:d*PI/2,right=ride?ride.exit:link?1.81:c.taking88?2.69:arrivalLane88(c),', '''const lane766=!link&&!ride&&!c.turnTo?inbound766(c):null,decision766=approachLane766(c,lane766);
  let d=c.d,a=link?link.a:d*PI/2,right=ride?ride.exit:link?1.81:c.taking88?lane88(10):line766(c,lane766,decision766),''')
unique690('if(!ride&&!c.turnTo&&D<3.95){trafficExit(c);continue}', '''if(!ride&&!c.turnTo&&D<(link?3.95:10.08)){
   if(link)trafficExit(c);else corner766(c,d);continue
  }''')
unique690('let bend=!c.turnTo&&D>8?', 'let bend=!c.turnTo&&!exits766.has(c)&&D>8?')
unique690('const outer=c.id%3===0&&!c.patrol&&!c.taking88&&!isOpenRide(c)&&clearOuter388(l);', 'const outer=approach766.get(c)?.outer??right766(l,c,at);')
# Don't steer onto the lane separator as the through road reaches the box.
unique690('const q=expressPoint88(e,end,true),from=', 'const q=expressPoint88(e,end,right766(e,c,t)),from=')
unique690('add(edge,s+lead,[from,...guideCurve(from,lanePoint(edge,s+lead),', 'add(edge,s+lead,[from,...guideCurve(from,center766(edge,s+lead,r>3.91),')
unique690('if(n)append(n.origin.path);', '''if(n)append(n.origin.path);
 const strips=strips766(legs,points.at(-1),end,c);''')
unique690('add(expressPoint88(l,t,true));', 'add(expressPoint88(l,t,strips[i].outer));')
unique690('if(!l.span88)trace94(l,points.at(-1),extent-9.25,add);', 'if(!l.span88)trace766(l,points.at(-1),extent-9.25,add,strips[i],turns,points);')
unique690('entry=lanePoint(l,extent-Math.max(0,Math.min(9.25,to))),exit=lanePoint(next,9.25);', 'entry=center766(l,extent-Math.max(0,Math.min(9.25,to)),strips[i].final),exit=center766(next,9.25,strips[i+1].outer);')
unique690('if(n){trace94(n.edge,points.at(-1),alongLeg(n.edge,end.path[0]),add);', 'if(n){trace766(n.edge,points.at(-1),alongLeg(n.edge,end.path[0]),add,strips.at(-1),turns,points);')
unique690('if(l.span88||roadRun94(l)||to>10.18)events.push', 'if(l.span88||avenue388(l)||roadRun94(l)||to>10.18)events.push')
unique690('}else if(!turn)add(exit,12.5);','''}else if(!turn)add(exit,12.5);
  else if((avenue388(l)||avenue388(next))&&!c.cityBus134){
   append(guideCurve(points.at(-1),exit,turn>0?3.96:6.14,false,.393));
   turns.push({start,end:length,side:turn,text:turn>0?'Right turn':'Left turn'})
  }''')
