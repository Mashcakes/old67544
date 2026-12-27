# Traffic only. The player's handlebar, hired vehicles, motorcycles and
# emergency services keep their existing controls. No new save fields.
after(2423,part('rider541.js'))
edit(790,'cruise:lightRide(c)?6:r(11,15),s:6})','''cruise:lightRide(c)?6:r(11,15),s:6});
  if(lightRide(c)){
   const l=approach541(c);if(l)Object.assign(c,edgePoint541(c,l,alongLeg(l,c)),{s:pace541(c),cruise:8})
  }''')
edit(2179,'if(run&&abs(acrossLeg(l,c))<7.2){const v=lanePoint(l,alongLeg(l,c),c.ai?3.25:curbLane);', 'if(run&&abs(acrossLeg(l,c))<7.2){const v=riding541(c)?edgePoint541(c,l,alongLeg(l,c)):lanePoint(l,alongLeg(l,c),c.ai?3.25:curbLane);')
edit(1072,'c.cruise=num(v.cruise,11,6,18);','c.cruise=lightRide(c)&&c.ai&&v.cruise===6?8:num(v.cruise,11,6,18);')
edit(2899,' if(takeCut143(c))return;', ''' if(lightRide(c)&&!carCuts143.has(c)){
  const run=runs541.get(c),out=run?.out||choose541(c);
  if(out){
   const side=mod(out.d-c.d,4);if(side)setTurn(c,side===1?1:-1);
   Object.assign(c,{ix:out.I,iz:out.J,d:out.d,taking88:null,turnTo:edgePoint541(c,out,11.6)});
   runs541.delete(c);return
  }
 }
 if(takeCut143(c))return;''')
edit(2899,'let t=lanePoint(e,rnd(18,94));a=t.a;', 'let t=lightRide(c)?edgePoint541(c,e,rnd(18,94)):lanePoint(e,rnd(18,94));a=t.a;')
edit(2899,'turnTo:null,s:8,stall:0','turnTo:null,s:lightRide(c)?pace541(c):8,stall:0')
edit(2899,'  const link=carCuts143.get(c);','''  const link=carCuts143.get(c),ride=!link&&!c.turnTo&&lightRide(c)?line541(c):null;''')
edit(2899,'right=link?1.81:c.taking88?', 'right=ride?ride.exit:link?1.81:c.taking88?')
edit(2899,'  if(!c.turnTo&&D<3.95){trafficExit(c);continue}', '''  if(ride&&D<=10.1&&ride.ready){
   trafficExit(c);const path=guideCurve(c,c.turnTo,4.8,false,.51);
   circleRuns89.set(c,path);c.turnTo=path.shift();continue
  }
  if(!ride&&!c.turnTo&&D<3.95){trafficExit(c);continue}''')
edit(2899,'  let aim=bend?angle(c,bend):', '''  if(ride){bend=ride.point;goal=Math.min(goal,ride.cap)}
  if(lightRide(c))goal=Math.min(goal,pace541(c)*(G.weather==='Rain'?.82:1),c.turnTo?4.34:Infinity);
  let aim=bend?angle(c,bend):''')
edit(2899,'if(ft<0||abs(sd)>2.175)continue;', '''if(ft<0)continue;
   if(lightRide(c)||lightRide(b)){
    const margin=clearance541(c,b,ride,ft,sd);if(margin===Infinity)continue;
    goal=Math.min(goal,margin);continue
   }
   if(abs(sd)>2.175)continue;''')
edit(2899,'  if(c.stall>9.4&&','  if(!lightRide(c)&&c.stall>9.4&&')
edit(2899,'  if(c.d%2===1||contact535.has(c))settle535(c,dt,true);', '''  if(lightRide(c)){
   c.pedal=mod((c.pedal||0)+abs(v)*(c.type===26?.88:1.24),TAU);
   c.steer=mix(c.steer||0,abs(v)>.012?cl(turn*c.s/dt/8.5,-.74,.74):0,1-Math.exp(-7*dt))
  }else if(c.d%2===1||contact535.has(c))settle535(c,dt,true);''')
# Stopped, occupied cycles wait for traffic themselves. The operator still
# clears abandoned boards and bicycles, but cannot move a mounted rider.
edit(2423,' if(b.still340<(c.ai?1.2:2.6))return;', ' if(c.ai||b.still340<2.6)return;')
edit(2423,"  if(c.ai){c.stopFor=worldTime+3.2;c.driverLine='Go ahead.';c.lineUntil=worldTime+2.4}\n  else if(c.own", '  if(c.own')
# A driver closing on a rider in the outside lane should change to the
# inside lane when the same checked space used for a car pass is open.
edit(2423,'if(at<m.start&&(!unattended162(m.b)||','if(at<m.start&&(!riding541(m.b)&&!unattended162(m.b)||')
edit(2423,'if(q===c||q.ai||q.removed||q.laid512||q.deck88||abs(q.s)>.25)continue;', '''const rider=riding541(q)&&avenue&&lane>3.5&&q.d===c.d&&!q.turnTo&&q.s<c.s-1.5;
  if(q===c||q.removed||q.laid512||q.deck88||!rider&&(q.ai||abs(q.s)>.25))continue;''')
edit(2423,'>w+.5*CAR[q.type].w+.49||!unattended162(q))continue;', '>w+.5*CAR[q.type].w+(rider?1.1:.49)||!rider&&!unattended162(q))continue;')
edit(2617,"kind:'rider',u:.5,board,scoot,motor", "kind:'rider',u:.5,board,scoot,motor,arm541:c.ai&&!scoot&&!board&&!motor&&c.s>1.2&&abs(c.steer||0)<.28?blinking(c):0")
edit(2617,' if(m.board){e.splice(0,3,.368*s,', ''' if(m.arm541===s){e.splice(0,3,.482*s,1.316,-.082);h.splice(0,3,.753*s,1.309,-.106);return true}
 if(m.board){e.splice(0,3,.368*s,''')
