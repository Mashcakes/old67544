"""Velocity around live play calls, including changing a call under way."""
from cleatChecks565 import open_city,browser,pl,errors,TV565
import sys
SET='''G.seed=361003;fixtureCache.delete(G);
window.turn587=(id,n=36,repeat=false)=>{
 let gap=0,peak=0,avg=0,worst='',late=0,commit=0,snap=0,ball=0,frames=0,old=0;
 for(let j=0;j<n;j++){
  const f=createPersonalGame(id,'practice');f.seed+=j*1337;
  const box=boxScore(f),sec=seconds63(f),index=j%box.plays.length,v=box.plays[index];
  const start=phaseAt(f,(v.from63+.0001)/sec),u=(typeof window587==='function'?window587(start):callBy(f))*.995;
  const t=v.from63+(v.to63-v.from63)*u,m={f,slice:phaseAt(f,t/sec),ux:0,uz:0};
  const act=choice=>{easeCall75(m);f.actions[index]={choice};f.box=null};
  let seen=sportFrame(m.slice);act(v.style?0:1);
  for(let k=0;k<=59;k++){
   const at=t+k*.04;if(repeat&&k===10){m.slice=phaseAt(f,at/sec);m.slice.turn75=m.turn75;seen=sportFrame(m.slice);act(v.style)}
   const s=phaseAt(f,at/sec),dt=at-m.turn75.at;
   if(dt<(typeof window587==='function'?2.15:.91))s.turn75=m.turn75;
   const r=sportFrame(s),distance=dist(seen.ball,r.ball);
   if(dt<.0001){gap=Math.max(gap,distance);if(s.index!==index)late++;if(s.play.snap75&&s.at>=s.play.snap75)snap++;if(s.pitch&&s.at>s.play.lead75)commit++;old=Math.max(old,...s.box.plays.slice(0,index).map((p,i)=>abs(p.to63-box.plays[i].to63)))}
   for(let side=0;side<2;side++)for(let i=0;i<s.d.count;i++){
    const a=r.teams[side][i],d=dist(a,seen.teams[side][i]);
    if(dt<.0001)gap=Math.max(gap,d);
    if(!Number.isFinite(d+distance+a.x+a.y+a.z+ r.ball.y))throw Error('nonfinite '+id);
    if(d*25>peak){peak=d*25;worst=[j,index,k,side,i,s.beat.toFixed(3)].join('|')}
    frames++;avg+=d*25
   }
   ball=Math.max(ball,distance*25);seen=r
  }
 }
 return [id,n,+peak.toFixed(3),worst,+ball.toFixed(2),gap,late,snap,commit,old,frames,+(avg/frames).toFixed(2)]
};
window.sweep587=(id,hz=12,day=4)=>{
 const f=dayFixture(id,day),sec=seconds63(f),b=boxScore(f);let max=0,k='',count=0,hard=0,last;
 for(let t=0;t<sec;t+=1/hz){const s=phaseAt(f,t/sec),a=sportFrame(s).teams.flat();
  if(last)for(let i=0;i<a.length;i++){
   const d=dist(last[i],a[i])*hz;count++;if(d>10)hard++;
   if(d>max){max=d;k=[s.index,s.at.toFixed(3),s.beat.toFixed(3),i].join(':')}
  }last=a
 }
 return [id,count,hard,+max.toFixed(2),k]
};0'''
def run():
 # Report every venue, then fail. The first failure used to hide the rest.
 bad=[]
 def need(ok,what):
  if not ok:bad.append(what);print('FAIL',what)
 pg,q=open_city();pg.set_default_timeout(65000)
 try:
  q(TV565);q(SET)
  for id in ['stadium','flagField','diamonds','court','pitch','icePark']:
   for rep in ['false','true']:
    a=q(f"turn587('{id}',42,{rep})");print('Call',rep,a)
    need(a[2]<12.6 and a[4]<47 and max(a[5:10])<.00001,a)
   a=q(f"sweep587('{id}')");print('Away',a);need(a[2]<25 and a[3]<12.9,a)
   k=q('''if(liveMatch())handleKey('x');closeAll();const f=createPersonalGame('''+repr(id)+''','practice');beginLeague(f,true,false);const m=liveMatch();let a=frame54(3);handleKey('e');frame54(4);handleKey('r');let c=m.f.actions[0];let e=frame54(9);[a,e,c?.choice,m.slice.at,gl.getError()]''');need(k[:3]==[0,0,1] and not k[-1],k)
  assert not bad,bad
  print('PASS · turnover, re-call, scorebook, walking and input')
 finally:pg.close()
if __name__=='__main__':
 try:run();assert not errors,errors
 finally:browser.close();pl.stop()
