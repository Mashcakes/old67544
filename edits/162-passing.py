# Keep the right through lane on a full width expressway. Merge before
# single-lane exits. A temporary displacement does not rewrite GPS lengths,
# stop-line stations, parking curves, accident history or the navigation graph.
edit(2179,'const q=expressPoint88(e,end),from=', 'const q=expressPoint88(e,end,true),from=')
edit(2423,'add(expressPoint88(l,t));','add(expressPoint88(l,t,true));')
edit(2423,'function roadSample(g,at){','function spine162(g,at){')
before(2423,part('pass162.js'))
edit(2423,' const obstacle=laneClearance(c,g,Math.min(view,left));if(obstacle)wait(obstacle.gap,obstacle.what,obstacle.other);', ''' const scout=!g.pass162&&g.age>=(g.scan162||0)&&!current.back&&g.phase-g.at>13&&stop>8;
 if(scout)g.scan162=g.age+.216;
 let obstacle=laneClearance(c,g,Math.min(scout?Math.max(view,32+old*1.38):view,left));
 if(scout&&obstacle?.other&&obstacle.what==='Traffic'&&obstacle.gap<stop&&pass162(c,g,obstacle.other,target,old))obstacle=laneClearance(c,g,Math.min(view,left));
 if(obstacle)wait(obstacle.gap,obstacle.what,obstacle.other);
 const pass=g.pass162;
 if(pass){
  if(g.at>=pass.end)g.pass162=null;
  else target=Math.min(target,pass.limit)
 }''')
edit(2423,' const turn=nextTurn&&nextTurn.start-g.at<Math.max(14,old*1.94)?nextTurn.side:0;', ''' const turn=g.pass162?indicator162(pass,g.at,old):nextTurn&&nextTurn.start-g.at<Math.max(14,old*1.94)?nextTurn.side:0;''')
edit(2423,"?what:pos.back?'Reversing':g.at>=g.phase?", "?what:g.pass162?(g.at>pass.merge?'Merging back':g.at<pass.out?'Checking gap':pass.moving?'Overtaking':'Passing obstruction'):pos.back?'Reversing':g.at>=g.phase?")
# A stationary coach and every real pedestrian have priority in both lanes.
edit(2423,"  q.type=c.type;\n  if(!q.deck88)for(const a of agents)", "  q.type=c.type;\n  if(!q.deck88&&near136.length&&hitsCoach136(c,q.x,q.z,q.a))return {gap:Math.max(0,d-1.65),what:'Bus'};\n  if(!q.deck88)for(const a of agents)")
edit(2423,' const g=roadTrip(),line=[];let prev=car();', ''' const g=roadTrip(),line=[];let prev=car();
 if(g.pass162)for(let s=g.at+2.6;s<g.pass162.end;s+=2.6){prev=roadSample(g,s);line.push(prev);if(short&&s>g.at+77)return line}''')
edit(2423,'const q=g.points[i];if(i<g.points.length-1&&dist(q,prev)', 'const q=g.points[i];if(g.pass162&&q.s<g.pass162.end)continue;if(i<g.points.length-1&&dist(q,prev)')
# Preserve a valid departure for a driver who has already stopped short of
# a stranded car. Never let the initial join curve tunnel through a vehicle.
edit(2423,'if(lead>2.1)add(edge,s+lead,', '''if(lead>2.1&&s>14&&abs(r-travelLane)<.24&&da<.14&&!frontage88.has(edge.key)&&!roadRun94(edge)&&parked.some(v=>dist(c,v)<11&&abs(acrossLeg(edge,v)-r)<1.9&&alongLeg(edge,v)>s))add(edge,s,[from]);
   else if(lead>2.1)add(edge,s+lead,''')