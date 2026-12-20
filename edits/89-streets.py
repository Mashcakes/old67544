# Residential circles share one exit path between traffic, Focus, cabs and
# the street markings. No existing door, curb cut or corner signal is moved.
before(2423,part('streets89.js'))
before(2453,part('blocks89.js'))
edit(2552,'river87();buildBelt88();','river87();buildBelt88();streetBlocks89();')
edit(2491,'blockStyle73(l,x,z,w,d,h,kind,face,c);','blockStyle73(l,x,z,w,d,h,kind,face,c);sideWall89(l,x,z,w,d,h,kind,c);')
edit(2461,'if(!isEstate67(l))tapered(x,h+.35,z,w+1,2.15,d+1,w*.76,d*.36,roof)', 'if(!isEstate67(l))roof89(l,x,z,w,d,h,roof)')
edit(2210,'mapBelt88(ctx,s,big,cx,cz,w/s);','mapBelt88(ctx,s,big,cx,cz,w/s);mapCircles89(ctx,s,big);')
edit(1475,'mapBelt88(ctx,s,true,cx,cz,880/s);','mapBelt88(ctx,s,true,cx,cz,880/s);mapCircles89(ctx,s,true);')
edit(2423,'if(!turn)add(exit,12.5);','''if(circle89(l.I,l.J)){
   const v=points.at(-1);append(curve89(v,exit,l.I,l.J,l.d,next.d));
   turns.push({start,end:length,side:turn||0,text:'Circle · '+(turn===1?'1st exit':turn===-1?'3rd exit':'2nd exit')})
  }else if(!turn)add(exit,12.5);''')
edit(2423,'if(g.urgency===2){if(left<1.2)e.passed', '''if(circle89(e.i,e.j)&&left<17&&circleYield89(c,e.i,e.j))return 'Yield';
 if(g.urgency===2){if(left<1.2)e.passed''')
edit(2899,'if(c.turnTo&&dist(c,c.turnTo)<2.15)c.turnTo=null;', '''if(c.turnTo&&dist(c,c.turnTo)<(circleRuns89.has(c)?1.46:2.15)){
   const path=circleRuns89.get(c);c.turnTo=path?.shift()||null;if(!c.turnTo)circleRuns89.delete(c)
  }''')
edit(2899,'if(!c.turnTo&&D<3.95){trafficExit(c);continue}', '''if(!c.turnTo&&circle89(c.ix,c.iz)&&D<10.22){
   const i=c.ix,j=c.iz;trafficExit(c);const path=curve89(c,c.turnTo,i,j,d,c.d);
   circleRuns89.set(c,path);c.turnTo=path.shift();continue
  }
  if(!c.turnTo&&D<3.95){trafficExit(c);continue}''')
edit(2899,'mustYield(c,dt,D)||junctionBusy(c)', 'mustYield(c,dt,D)||circle89(c.ix,c.iz)&&circleYield89(c,c.ix,c.iz)||junctionBusy(c)')
edit(2899,'goal=trafficPace(c,goal,red,D);','goal=trafficPace(c,goal,red,D);if(circleRuns89.has(c)||circle89(c.ix,c.iz)&&D<25)goal=Math.min(goal,4.85);')
edit(2899,'if(c.loop74||c.deck88)return;delete c.taking88;', 'if(c.loop74||c.deck88)return;delete c.taking88;circleRuns89.delete(c);')
edit(2423,'if(gameCurb(c)||campusCrossing(c))return 24;const k=', 'if(gameCurb(c)||campusCrossing(c))return 24;const street=streetLimit89(c);if(street)return street;const k=')
edit(2423,'if(c.deck88)return shield88(c);', '''if(c.deck88)return shield88(c);
 const label=roadLabel89(c);if(label)return `<div class="light-ahead" style="color:#abe8e2">${label}</div>`;''')
edit(1500,'if(!p.lot&&solid(', 'if(!p.lot&&!p.ride&&solid(')
# Long routes can approach the ramp over a spoke or from another ramp. A
# curb stop at the end of a street should try nearby blocks if that block
# contains only a ramp and no lawful curb.
edit(2423,'ends=curbArrivals(c,near,parked);if(dist(near,pin)>.01)', '''ends=curbArrivals(c,near,parked);
   if(!ends.length&&rampCurb88(near)){
    for(const [dx,dz] of roadAxes){const side={x:near.x+dx*38,z:near.z+dz*38};
     for(const v of curbArrivals(c,side,parked)){v.walk=dist(v.here,pin);v.cost=v.walk*5;ends.push(v)}
    }
   }
   if(dist(near,pin)>.01)''')
edit(1551,'<h2>Palmera expressways</h2>', '<h2>Traffic circles</h2><p>Look for a green island on the street map. Yield to vehicles already in the circle, drive counterclockwise, and use the first exit for a right turn, the second to continue ahead, or the third to go left. Signed avenues carry through traffic. Local streets have a slower pace and curbside parking.</p><h2>Palmera expressways</h2>')
