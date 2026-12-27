"""Ball support, separation of home runs from new balls, throws and rotations."""
from cleatChecks565 import TV565,open_city,browser,pl,errors
import sys

BASE='''window.test566=(mode,hz)=>{
 let f=mode==='public'?dayFixture('diamonds'):createPersonalGame('diamonds',mode),box=boxScore(f),sec=seconds63(f),air=0,rot=0,walk=0,plant=0,hover=0,bad=0,far=0,peak=0,look=[],last,t=0,phases={},jump=0,seen=0,hr=0,copy=0;
 const pt=t=>sportFrame(phaseAt(f,t/sec));
 for(const v of box.plays){
  for(const p of v.pitches){const at=v.from63+p.from75;
   for(const v of [at,at+clock566(p).delivery,at+clock566(p).contact]){const a=pt(v-1e-6).ball,b=pt(v+1e-6).ball;jump=Math.max(jump,Math.hypot(dist(a,b),a.y-b.y))}
   if(p.label==='Home run')hr++
  }
  if(v.i)rot++;
  const l=pt(v.from63+.43*v.lead75).ball;if(v.i&&l.phase566==='rubber'&&l.y<.191)plant++;
  for(let t=v.from63;t<v.to63;t+=1/hz){const {ball:q,teams}=pt(t),k=q.phase566,all=teams.flat();
   phases[k]=(phases[k]||0)+1;seen++;
   if(!Number.isFinite(q.y+q.z+q.x)||q.y<.1899)bad++;
   if(k==='replacement'&&last?.phase566==='fence'){if(q.loose368?.length===2&&dist(q.loose368[0],last)<.03)copy++;last=null}
   if(last){const speed=hz*Math.hypot(dist(last,q),last.y-q.y);peak=Math.max(peak,speed);
    const close=all.some(a=>dist(a,q)<.77);walk=!close&&speed<1.16&&q.y>.256?walk+1/hz:0;
    if(!close&&['lift','field','set','scoop','place','replacement'].includes(k))far++;
    if(walk>hover){hover=walk;look=[t,k,speed]}
   }
   last=q
  }
 }
 return [mode,seen,rot,plant,hr,copy,bad,far,jump,+peak.toFixed(2),+hover.toFixed(2),look,Object.keys(phases)]
};0'''

def run():
 pg,q=open_city();pg.set_default_timeout(61000)
 try:
  q(TV565);q(BASE)
  for mode,hz in [('public',20),('practice',13)]:
   r=q(f"test566('{mode}',{hz})");print('Diamond',r)
   assert r[2]==r[3]>12 and r[4]==r[5] and not any(r[6:8]) and r[8]<.001 and r[10]<.13,r
  for tag,expr in [('rubber','v.lead75*.49'),('lift','v.lead75-.45'),('wind','p.from75+d.delivery-.73'),('pitch','p.from75+d.delivery+.24'),('throw','p.from75+d.contact+(d.length-.51)*d.scale')]:
   r=q("let v=boxScore(dayFixture('diamonds')).plays[1],p=v.pitches[0],d=clock566(p);air565('diamonds',1,"+expr+")");assert not any(r[1:]),r
   if '--shots' in sys.argv:pg.wait_for_timeout(150);pg.screenshot(path=f'.tmp/qa49/{tag}.jpg')
  print('PASS · diamond, supported exchanges, real drops and return paths, no pitch seams')
 finally:pg.close()

if __name__=='__main__':
 try:run();assert not errors,errors
 finally:browser.close();pl.stop()
