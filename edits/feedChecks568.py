"""Follow six network feeds, not the player or a spectator in a seat."""
from cleatChecks565 import TV565,open_city,pl,browser,errors
import sys

SWEEP='''window.pan568=(id,wide=false,rate=6)=>{
 const f=dayFixture(id),sec=seconds63(f),box=boxScore(f),m={view568:wide?2:0},keys=new Set();
 let peak=0,invalid=0,clipped=0,samples=0,when=null,closest=100,maxY=0;
 for(let i=0;i<=sec*rate;i++){
  let s=phaseAt(f,i/rate/sec),b=sportFrame(s).ball;feed568(m,s,b);keys.add(m.operator568.key.replace(/[0-9]+$/,''));
  let a=project(b.x,b.y,b.z);samples++;
  if(!a||!Number.isFinite(a.x+a.y+a.d)){invalid++;continue}
  let x=a.x/W,y=a.y/H,range=Math.max(Math.abs(x-.5),Math.abs(y-.5));
  if(x<.02||x>.98||y>.94||y<.04)clipped++;
  if(range>peak){peak=range;when=[s.cue,s.index,s.at,x,y,m.operator568.key]}
  closest=Math.min(closest,a.d);maxY=Math.max(maxY,y)
 }
 return [id,[...keys],samples,invalid,clipped,+peak.toFixed(2),+closest.toFixed(1),+maxY.toFixed(2),peak>.42?when:null]
};0'''

def run(mobile):
 pg,q=open_city(mobile);pg.set_default_timeout(55000)
 def shot(label):
  if '--shots' in sys.argv:pg.wait_for_timeout(110);pg.screenshot(path=f'.tmp/qa49/air-{label}-{mobile}.jpg',quality=92)
 def press(k):
  el=pg.locator(f'#match-hud button[data-key="{k}"]:visible');el.tap() if mobile else el.click()
 try:
  q(TV565);q(SWEEP)
  for id in ['diamonds','stadium','flagField','pitch','court','icePark']:
   r=q('''let id="'''+id+'''",f=dayFixture(id),v=boxScore(f).plays[0];let a=air565(id,0,v.snap75?v.snap75+.653:id==='diamonds'?v.lead75+clock566(v.pitches[0]).delivery+.19:3.1),m=liveMatch(),el=$('match-hud');let fit=[...el.querySelectorAll('.desk568,.bug568')].every(b=>b.scrollWidth<=b.clientWidth+1&&b.getBoundingClientRect().right<=innerWidth+.5);[m.source369,a,fit,m.operator568?.key,el.querySelector('svg')?.outerHTML.slice(0,45)]''');print('On air',r);shot(id);assert r[0]=='TV' and not any(r[1][1:]) and r[2] and r[3],r
   v=q(f"pan568('{id}')");print('Track',v);assert v[3]==0 and v[4]==0,v
   if id in ('diamonds','stadium'):
    t=q('''let id="'''+id+'''",f=dayFixture(id),b=boxScore(f).plays;let v=b.find(v=>v.kick==='field'||v.pitches?.some(p=>p.label==='Ground out'))||b[1],pt=v.pitches?.find(p=>p.label==='Ground out')||v.pitches?.[0];air565(id,v.i,pt?pt.from75+clock566(pt).contact+1.9:v.snap75+v.release75+1)''');assert not any(t[1:]),t;shot('cut'+id)
  for expected in ['Track ball','Wide','Broadcast']:
   press('v');a=q("[frame54(0),$('match-hud').querySelector('.mode568').innerText.trim()]");assert a==[0,expected],a
  press('h');assert pg.locator('#match-hud .reveal410').is_visible();press('h');press('t');assert q('liveMatch().speed')==2
  press('x');assert q('!liveMatch()');print('PASS ·',mobile,'TV rigs, clock, controls and clean feed')
 finally:pg.close()
if __name__=='__main__':
 try:run(False);run(True);assert not errors,errors
 finally:browser.close();pl.stop()
