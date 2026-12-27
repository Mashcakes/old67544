# All timings are local to a recorded possession. Scrubbing a replay runs
# exactly the same restart as standing beside the field. No scoring RNG here.
after(2179,part('restarts415.js'))
edit(2179,'run=easeBody(portion(t,.2,.794)),teams=', 'run=run415(v,t,.2,.794),teams=')
edit(2179,'run=easeBody(portion(t,.18,.805)),pulse=', 'run=run415(v,t,.18,.805),pulse=')
edit(2179,'list[i]=point63(id,x,z,to.y,b*Math.min(1,go*.44)', 'list[i]=point63(id,x,z,mix(a.y,to.y,k),b*Math.min(1,go*.44)')
edit(2179,'if(play.snap75!=null)downClock75(s);else fieldClock75(s);','if(play.snap75!=null)downClock75(s);else fieldClock75(s);call415(s);')
edit(2179,'const line=late?s.pitch?s.pitch.label:v.text:', 'const line=late?s.pitch?s.pitch.label:s.return415||v.text:')
edit(2179,'s.done?s.play.text:grid?s.play.summary', 's.done?s.return415||s.play.text:grid?s.play.summary')
# The line crew gets the ball from the previous down, including punts.
section(2179,' const total=dist(rest,ready),span=Math.min(v.snap75', ' frame.teams[side][2].snap368=', ''' frame.ball=preSnap415(s,ready,rest,!!prior);
''')
edit(2179,'  return grid368(id,v,s.beat,frame,raw,ux,uz)', '''  const live=grid368(id,v,s.beat,frame,raw,ux,uz);
  running415(s,raw);return live''')
edit(2179,'if(glReady)cheeringFans(s);sideline369(s,cast);','if(glReady)cheeringFans(s);sideline369(s,cast);drawCrew415(s,cast,ball);')
# The first pass begins at the actual restart, not the old keeper point.
edit(2179,'unit=.755/weight.reduce((a,b)=>a+b,0);\n const prev=s.box.plays[index-1];let from=!prev||prev.lost?0:hoop?2:d.count-1', '''prev=s.box.plays[index-1],pause=reset415(id,prev)?Math.min(.14,2.9*.755/v.drive75):0,unit=(.755-pause)/weight.reduce((a,b)=>a+b,0);
 let from=!prev||prev.lost||reset415(id,prev)?0:hoop||ice?2:d.count-1''')
edit(2179,'time=last?.755:begin+weight[j]*unit;', 'time=last?.755:begin+weight[j]*unit+(!j?pause:0);')
edit(2179,' spacePlayers68(teams,width,depth,id);return teams',' spacePlayers68(teams,width,depth,id);route415(s,t,teams);return teams')
edit(2179,'  const ball=carry(a),phase=PI*hold', '''  if(!q.begin){const inbound=inbound415(s,teams,level);if(inbound)return inbound}
  const ball=carry(a),phase=PI*hold''')
edit(2179,',drop=hoop?2:d.count-1;', ';')
section(2179,'  if(t>.89&&!v.lost){const dest=carry(teams[def][drop]', '\n }\n const spot=teams[0][0],ringTarget=', '''  if(t>.89&&!v.lost)ball=return415(s,teams,end,carry,level);''')
edit(2179,'else if(t>.92)ownBall(teams[1-v.side][hoop?2:s.d.count-1],-v.dir,portion(t,.92,1));', '''else if(hoop&&t>.932)ownBall(teams[1-v.side][2],-v.dir,portion(t,.941,.964));
 if(s.judge415)goalJudge415(s,frame);
 if(s.returnGrip415){const [a,k]=s.returnGrip415;a.grip368=k;a.face368=angle(a,ball)}''')
# The catcher gathers a foul at the screen. On fair balls an outfielder
# fields low, sets their feet and brings the ball up before the return throw.
edit(2179,'fielding75(attack,defense,rec,t);return {teams,ball:', '''fielding75(attack,defense,rec,t);
 if(foul||hit>0&&hit<4)ball=fieldReturn415(foul,hitSide,defense,fielder,t,landing,pitch,ball);
 return {teams,ball:''')
edit(2179,"const cue=dead?v.i?'Change of sides':'First pitch':dt<delivery", "const cue=dead?v.i?'Change of sides':'First pitch':beat>.856?'Back to the mound':rec.label==='Foul ball'&&beat>.676?'Catcher retrieves':dt<delivery")
edit(2179,"s.done?s.pitch.label:s.cue", "s.done&&s.beat<.856?s.pitch.label:s.cue")
edit(2179,'late?s.pitch?s.pitch.label:s.return415', 'late?s.pitch?s.beat>.856?s.cue:s.pitch.label:s.return415')