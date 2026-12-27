"""Test athlete centres and possession through every pitch, not just the ball."""
from cleatChecks565 import TV565,open_city,browser,pl,errors
import sys
PATH='''window.path585=(local,seed,day,hz=12)=>{
 G.seed=seed;fixtureCache.delete(G);
 const f=local?createPersonalGame('diamonds','practice'):dayFixture('diamonds',day),box=boxScore(f),total=seconds63(f);
 let last,peak=0,where='',bad=0,walk=0,enough=0,jump=0,ball=0,seen=0,turn=0,cuts=0,clock=0,catchup=0;
 const frame=t=>sportFrame(phaseAt(f,cl(t/total,0,1)));
 for(const v of box.plays){
  clock=Math.max(clock,abs(v.from63-(box.plays[v.i-1]?.to63||0)));
  for(let j=0;j<v.pitches.length;j++){
   const p=v.pitches[j],c=clock566(p),start=v.from63+p.from75,end=start+p.sec75,n=v.pitches[j+1];
   clock=Math.max(clock,abs(end-(n?v.from63+n.from75:v.to63)));
   for(const cut of [start,start+c.delivery,start+c.contact,start+c.contact+c.length*c.scale,end]){
    const a=frame(cut-.000001),b=frame(cut+.000001);cuts++;
    if(a.ball.phase566!=='fence'||b.ball.phase566!=='replacement')ball=Math.max(ball,Math.hypot(dist(a.ball,b.ball),a.ball.y-b.ball.y));
    for(let s=0;s<2;s++)for(let i=0;i<9;i++)jump=Math.max(jump,dist(a.teams[s][i],b.teams[s][i]));
   }
   const bat=frame(start+c.contact).teams[v.side][p.batter];if(abs(bat.fx+.86)>.001||abs(bat.fz-13)>.001)bad++;
   const r=frame(start+.015).teams;if(r.some(row=>row.some(a=>a.gait>.14)))walk++;
   if(n&&p.end&&dist(frame(end-.01).teams[v.side][n.batter],worldField('diamonds',-.86,13))<21)enough++;
   if(c.scale<.99)catchup++
  }
  for(let u=0;u<v.to63-v.from63;u+=1/hz){
   const s=phaseAt(f,(v.from63+u)/total),m=sportFrame(s);
   if(last&&u>0)for(let side=0;side<2;side++)for(let i=0;i<9;i++){
    const a=m.teams[side][i],b=last.teams[side][i],v=dist(a,b)*hz;seen++;
    if(!Number.isFinite(v+a.fx+a.fz))bad++;
    if(v>peak){peak=v;where=[s.index,s.pitchNo,side,i,Math.round(s.at*100)/100,m.ball.phase566,s.pitch.label].join('|')}
   }last=m
  }
 }
 if(local)for(const i of [1,6,10,15]){
  const box=boxScore(f),v=box.plays[i],m={f,slice:phaseAt(f,(v.from63+.25)/total),ux:0,uz:0};easeCall75(m);f.actions[i]={choice:v.style?0:1};f.box=null;
  let b=boxScore(f);turn=Math.max(turn,...b.plays.slice(0,i).map((a,k)=>abs(a.to63-box.plays[k].to63)))
 }
 return [local,seed,seen,bad,clock,jump,ball,+peak.toFixed(3),where,cuts,turn,walk,enough,catchup]
};0'''
def test():
 pg,q=open_city();pg.set_default_timeout(68000)
 try:
  q(TV565);q(PATH)
  for seed,day in [(361003,4),(721,2),(17932,6),(119004,5)]:
   for p in (0,1):
    r=q(f'path585({p},{seed},{day},{16 if seed==361003 else 10})');print('Bases',r)
    assert r[2]>300000 and not r[3] and r[4]<1e-5 and r[5]<.001 and r[6]<.001 and r[7]<9.8 and r[10]<1e-6 and r[11]>12 and r[12]>14 and not r[13],r
  print('PASS · live, practice, tactical changes, runner paths, time and contact')
 finally:pg.close()
if __name__=='__main__':
 try:test();assert not errors,errors
 finally:browser.close();pl.stop()
