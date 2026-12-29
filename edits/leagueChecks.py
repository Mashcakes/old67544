"""City pitch, clock and possession regressions. Run after assemble.py."""
from filmChecks import city,openGame,errors,sim,browser,pl

def timeline():
 a,q=city()
 try:
  out=q('''leagueIds.map(id=>{
   const f=dayFixture(id),t=seconds63(f),b=boxScore(f),on=phaseAt(f,0),end=phaseAt(f,1),legacy=!!f.legacy;let gap=0,blink=0,invalid=0;
   for(let i=0;i<b.plays.length;i++){
    const v=b.plays[i],frac=v.from63!=null?v.from63/t:i/b.plays.length;
    const before=sportFrame(phaseAt(f,Math.max(0,frac-.00000001))),after=sportFrame(phaseAt(f,frac+.00000001));
    gap=Math.max(gap,dist(before.ball,after.ball));
    for(let a=0;a<2;a++)for(let j=0;j<on.d.count;j++)blink=Math.max(blink,dist(before.teams[a][j],after.teams[a][j]));
    for(const k of [.006,.34,.602,.87,.97]){
     const s=phaseAt(f,i/b.plays.length+k/b.plays.length),pts=sportFrame(s,0,0);
     if([...pts.teams.flat(),pts.ball].some(p=>!Number.isFinite(p.x+p.z+p.y)))invalid++
    }
    if(v.pitches)for(const p of v.pitches)if(p.balls>3||p.strikes>2||p.take&&p.label==='Home run'||p.label==='Walk'&&p.balls!==3||p.label==='Strikeout'&&p.strikes!==2)invalid++
   }
   return [f.id,b.plays.length,b.pitchTotal||0,t,legacy,gap,blink,invalid,end.score.join(',')===b.score.join(',')]
  })''')
  for row in out:
   print('Continuity',row,flush=True)
   assert not row[4] and max(row[5:8])<.001 and row[8]
   if row[0]=='diamonds':assert row[2]>=100
  assert q('''saveGame('oldFixtures',true);let v=store.json('oldFixtures');delete v.league.fullDay;v.league.tickets=[{day:2,id:'court',owner:p.id,stake:5,pick:1,placed:1,done:false}];[load54(v),...[1,2,3].map(day=>boxScore(dayFixture('court',day)).plays.length),reload54(),boxScore(dayFixture('court',2)).plays.length]''')==[0,36,36,160,0,36]
 finally:a.close()

def watch():
 a,q=city()
 try:
  q('''G.flags.biology=G.flags.motives=G.flags.traffic=false;Object.assign(p,L.home.entry);enterLot('home');closeAll();window.watch63=(id,frac=.11,tape=false)=>{closeAll();let f=dayFixture(id);G.h=f.hour+f.hours*frac;watchLeague(f,false,tape);let m=liveMatch();if(!m)throw Error('did not start '+id+': '+current()?.id);let start=m.slice.elapsed;handleKey('v');let err=frame54(31);return [m.slice.timer,m.slice.elapsed-start,err,m.track,m.start,m.speed]};''')
  for n in ['pitch','icePark','flagField','diamonds','court','stadium']:
   live=q(f"watch63('{n}')")
   assert abs(live[1]-1.55)<.002 and live[2]==0 and not live[3] and abs(live[4]-.11)<.0001 and live[5]==1,live
   assert q("handleKey('t');let speed=liveMatch().speed;handleKey('x');[speed,!liveMatch(),!!p.q.length]")==[2,True,False]
   tape=q(f"watch63('{n}',.66,true)")
   assert tape[4]==0
   assert q("handleKey(' ');[current()?.id,!!liveMatch(),gl.getError()]")==['finalScore',False,0]
   print('Live / from start',n,live[0],flush=True)
  assert q('''closeAll();const f=dayFixture('stadium'),before=now();watchLeague(f,true);let a=liveMatch();handleKey(' ');[a.repeat,a.start,Math.round((now()-before)*60),current()?.id]''')==[True,0,30,'finalScore']
 finally:a.close()

def title():
 a=openGame((1080,664),False,True)
 try:
  for n in range(6,12):
   a.locator('#feed63').select_option(str(n));a.wait_for_timeout(235)
   data=sim(a,"""reel.hold=true;reel.dirty=true;cityFilm(performance.now());let was=reel.clocks[reel.game.id];G=reel.town;p=G.people.me;stepFeed63(23);let result=[reel.game.id,reel.clocks[reel.game.id]-was,gl.getError(),$('fixture63').innerText];p=G=null;result""")
   print('Full title feed',data,flush=True);assert data[1:3]==[23,0] and data[3]
 finally:a.close()

if __name__=='__main__':
 try:
  timeline();watch();title();assert not errors,errors
 finally:browser.close();pl.stop()