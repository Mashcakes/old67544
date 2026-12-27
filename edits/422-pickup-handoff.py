# The throw belongs to the park, not the character's next commute. Reuse the
# existing park clocks, rosters, field dimensions and physical collision grid.
after(2179,part('pickup422.js'))
edit(2179, 'function playBall414(b,team,kind,floor){\n const dt=cl(worldTime-b.at,0,.128);b.at=worldTime;', '''function playBall414(b,team,kind,floor,stamp=worldTime){
 if(stamp===worldTime){
  const clock=now();
  if(clock-b.clock422>.1)b.at=Math.min(b.at,stamp-6);
  b.clock422=clock
 }
 const gap=stamp-b.at;
 if(gap>.5)settle422(b,kind,floor,stamp);
 const dt=cl(stamp-b.at,0,.128);b.at=stamp;''')
edit(2179, 'const take=a=>{b.owner=a;', 'const take=a=>{b.gather422=b.y<floor+.3?worldTime:0;b.owner=a;')
edit(2179,'if(b.fetch===a)return b;', 'if(b.fetch===a)return b.reach422||b;')
edit(2179,'b.until=worldTime+.25;', 'b.until=stamp+.25;')
edit(2179,'b.owner=null;b.vy=0;b.until=stamp+.25;b.dropped=true', 'b.owner=null;b.vy=0;b.until=stamp+.25;b.dropped=true;b.set422=0')
edit(2179,'const aim=other?angle(a,other):a.a,pos=localPoint', '''const mark=b.mark422,behind=mark&&dist(a,mark)>.37;
  if(behind)b.set422=worldTime;
  const ready=mark&&!behind&&worldTime-(b.set422||b.since)>.34;
  const aim=behind?angle(a,mark):other?angle(a,other):a.a,pos=localPoint''')
edit(2179,'pos.y=foot?floor:rim&&a.motion>.2?', 'pos.y=mark?.throwIn?ready?1.81:1.1:foot?floor:rim&&!mark&&a.motion>.2?')
edit(2179,'if(other&&!street)face(a,other);', '''if(!behind&&other&&(!street||held>1.91)&&(!foot||mark?.throwIn))face(a,other);''')
edit(2179,'(street?6.3:7.8)*dt/span', '(b.gather422&&worldTime-b.gather422<.28?3.17:street?6.3:7.8)*dt/span')
edit(2179,'if(!other||held<(street?2.24:1.05)', 'if(!other||mark&&!ready||held<(street?2.24:1.05)')
edit(2179,'b.flight={to:other,start,end,duration,wait:coords(other),age:0};b.owner=null;', '''b.flight={to:other,start,end,duration,wait:coords(other),age:0,throwIn:!!mark?.throwIn};b.mark422=null;b.owner=null;''')
edit(2179,'f.end,u,foot?.035:1.22625*f.duration**2', 'f.end,u,foot&&!f.throwIn?.035:1.22625*f.duration**2')
edit(2179,'b.vy-=9.81*h;b.y+=h*b.vy;b.x+=b.vx*h;b.z+=b.vz*h;', '''b.vy-=9.81*h;b.y+=h*b.vy;
  if(b.vx||b.vz)bounce422(b,h,kind);''')
edit(2179,'if(b.until>worldTime||b.y>floor+.28)return b;', '''if(b.until>stamp||b.y>floor+.28||!team.length){b.fetch=null;return b}''')
edit(2179,'if(dist(b,b.fetch)<1.3&&!foot)face(b.fetch,b);\n  if(dist(b,b.fetch)<.61)take(b.fetch)', '''b.reach422=street&&!canStand(b,.32)?freeFoot(b,.325):null;
  if(dist(b,b.fetch)<1.3&&(!foot||b.mark422?.throwIn))face(b.fetch,b);
  if(dist(b,b.fetch)<.61&&footSegment(b.fetch,b,'',.06))take(b.fetch)''')
edit(2179,'a.where===id&&!unavailable(a)&&!a.lot&&a.visit<=now()&&dist(a,l)<16', "a.where===id&&!unavailable(a)&&!a.lot&&a.visit<=now()&&!journeys65.has(a)&&active422(a)&&dist(a,l)<(id==='court'?17:22)")
edit(2179,'for(const [i,a] of players.entries())if(dist(a,p)>2.6&&incoming?.a!==a&&!(a.pause>worldTime)){', 'for(const [i,a] of players.entries())if(dist(a,p)>2.6||involved422(a,b)){')
edit(2179,'a.target=coords(b.owner!==a&&work414(b,a)||', 'a.target=coords(b.owner===a&&b.mark422||b.owner!==a&&work414(b,a)||')
edit(2179,'a.field?.id===id&&!a.gone&&!a.ride&&!a.down&&!a.dead&&!a.ward&&!a.inCare&&!isSceneActor(a)', 'a.field?.id===id&&!a.gone&&!a.ride&&!a.down&&!a.dead&&!a.ward&&!a.inCare&&active422(a)')
edit(2179,'const match=parkBalls368.get(G)?.[id],job=match&&work414(match,a);', 'const match=parkBalls368.get(G)?.[id],job=match&&worldTime-match.at<.16&&work414(match,a);')
edit(2179,'if(d>.165){a.a=angle(a,b);const v=Math.min(sp*dt,d);moveActor(a,sin(a.a)*v,-cos(a.a)*v);', 'if(d>.165){const aim=angle(a,b);turn422(a,aim,dt);const v=Math.min(sp*dt,d);moveActor(a,sin(aim)*v,-cos(aim)*v);')
edit(2179,"else{a.motion=0;a.a=angle(a,l);a.fieldAct=mod(worldTime*.55+i,4)<.47?'wave':''}if(a.receive368>worldTime){a.a+=ad(a.a,a.look368)*Math.min(1,dt*15);a.fieldAct='reach'}", "else{a.motion=0;if(!(a.receive368>worldTime))turn422(a,angle(a,l),dt);a.fieldAct=mod(worldTime*.55+i,4)<.47?'wave':''}if(a.receive368>worldTime){turn422(a,a.look368,dt);a.fieldAct='reach'}")
edit(1169,'if(idle323(a,d))continue;\n  if(a.pause>worldTime||d<2.45&&!(a.flee>worldTime))', '''const playing422=!a.lot&&(a.where==='court'||a.where==='pitch')&&involved422(a);
  if(!playing422&&idle323(a,d))continue;
  if(a.pause>worldTime||!playing422&&d<2.45&&!(a.flee>worldTime))''')
edit(1169,'if(a.target){if(!walkToward(a,a.target,dt,a.flee>worldTime?4.85:a.lot?1.05:1.36))a.target=null}\n  else a.motion=0', '''if(a.target){if(!walkToward(a,a.target,dt,a.flee>worldTime?4.85:a.lot?1.05:playing422?2.28:1.36))a.target=null}
  else a.motion=0;
  if(a.receive368>worldTime&&a.motion<.15)turn422(a,a.look368,dt)''')
edit(2432,"return a.fieldAct||a.promAct||''", "return a.receive368>worldTime?'reach':a.fieldAct||a.promAct||''")