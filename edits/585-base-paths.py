# Save enough of each pitch for legs, not just ball flight. Running and
# returning to the dugout can straddle the chalk mark between two pitches.
before(2179,part('paths585.js'))
edit(2179," box.time63=f.mode==='public'?length:18*208", " box.time63=f.mode==='public'?length:18*208;times585(f,box)")
edit(2179,'function easeCall75(m){m.turn75=', '''function easeCall75(m){
 if(m.f.id==='diamonds')m.f.fixed585=m.slice.box.plays.slice(0,m.slice.index).map(v=>v.to63);
 m.turn75=''')
edit(2179,'const pitches=v.pitches,span=v.to63-v.from63;\n v.lead75=v.i?Math.min(span*.12,13):1.28;\n let weight=0;', 'const pitches=v.pitches;v.weight585=0;')
edit(2179,'weight+=p.units75','v.weight585+=p.units75')
edit(2179,' let at=v.lead75;\n for(const p of pitches){p.from75=at;p.sec75=(span-v.lead75)*p.units75/weight;at+=p.sec75}', '')
edit(2179,' const bags=[[-.86,13],[13,0],[0,-13],[-13,0],[0,13]];', ''' const bags=[[-.86,13],[13,0],[0,-13],[-13,0],[0,13]];
 const live=portion(t,.405,1)*(rec.sec75*.964-clock566(rec).contact);''')
section(2179,'  const advance=Math.min(4-j,hit>0?hit:forced||ground&&!j?1:0),','  player.atPlate=!j;attack.push(player)', '''  const advance=Math.min(4-j,hit>0?hit:forced||ground&&!j?1:0);
  const dt=advance?portion(live,.149,.149+bases585(rec,advance)):0;
  const at=j+advance*run585(dt,.121),i0=Math.floor(at),a=bags[i0],b=bags[Math.min(4,i0+1)],k=at-i0;
  const running=dt>0&&dt<1,move=!j&&!rec.take&&t>.314&&t<.488;
  let x=mix(a[0],b[0],k),z=mix(a[1],b[1],k);
  // Touch the inside corner rather than pivoting through ninety degrees
  // in one frame. Out at first: run through the bag into foul territory.
  const corner=Math.round(at),bend=.115-abs(at-corner);
  if(bend>0&&corner>j&&corner<j+advance){
   const s=bend*bend/.46;
   x+=s*(bags[corner-1][0]+bags[corner+1][0]-2*bags[corner][0]);
   z+=s*(bags[corner-1][1]+bags[corner+1][1]-2*bags[corner][1])
  }
  if(ground&&!j){const wide=easeBody(portion(dt,.81,1));x+=.74*wide;z+=.39*wide}
  const player=point63('diamonds',x,z,.062,running?(walk?.54:.97):0,move?'reach':'',running?Math.atan2(b[0]-a[0],a[1]-b[1]):j?null:1.38);''')
# Picking the static formation instead of the actual fielder on contact
# caused a discontinuity in the very first frame of every batted ball.
edit(2179,'runner=defense[i],start=field[i],arrive=', 'runner=defense[i],start=[runner.fx,runner.fz],arrive=')
edit(2179,'const {fly,hit,ground,foul,dead,hitSide:sign,landing,fielder,field}=layout;', 'const {fly,hit,ground,foul,dead,hitSide:sign,landing,fielder}=layout;')
edit(2179,'const k=easeBody(portion(sec,.79,end-1.04));\n  moveTeam63(cur,old,k,\'diamonds\',1.12);', 'switch585(cur,old,sec,end);')
section(2179,' // Long practice slots can have a 30+ second breath.', ' return cur\n}', ''' recover585(s,cur);''')
edit(2179," const done=beat>=(rec.take||rec.label==='Strikeout'||rec.label==='Swinging strike'?.46:rec.label==='Ground out'?.85:.78);", ''' const hit=['','Single','Double','Triple','Home run'].indexOf(rec.label);
 const out=rec.label==='Fly out'?2.67:rec.label==='Ground out'?3.08:rec.label==='Foul ball'?.72:.091;
 const done=dt>=contact+(hit>0?.149+bases585(rec,hit):rec.label==='Walk'?.149+bases585(rec,1):out*clock566(rec).scale);''')
edit(2179," if(t>=length)return p.end?'Batter change':'Pitcher set';", """ if(t>=length){
  const hit=['','Single','Double','Triple','Home run'].indexOf(p.label);
  if(hit>0&&dt<.149+bases585(p,hit))return hit===4?'Home run · rounding the bases':'Runners advancing';
  if(p.label==='Walk'&&dt<.149+bases585(p,1))return 'Ball four · taking first';
  return p.end?'Batter change':'Pitcher set'
 }""")
