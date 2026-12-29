"""The broadcaster picks the picture. Replays end before live play; the viewer has no camera; the title feed is untouched."""
from cityChecks349 import open_city,browser,pl,errors
from cleatChecks565 import TV565
def run(touch):
 pg,q=open_city(touch);pg.set_default_timeout(120000);q(TV565)
 for id in ('stadium','flagField','diamonds','pitch','icePark','court'):
  r=q('''(()=>{const id='%s';air565(id,0,1);const m=liveMatch(),f=m.f,sec=seconds63(f);let on=null,max=0,late=0,ahead=0,off=0,n=0,miss=0;const tags=new Set();
   for(let t=2;t<sec-5;t+=.25){const s=phaseAt(f,t/sec),view=tape608(m,s);if(!m.tape608){on=null;continue}tags.add(m.tape608);if(on===null)on=t;max=Math.max(max,t-on);if(view.elapsed>=s.elapsed)ahead++;
    const v=s.play;if(v.snap75!=null&&s.at>v.snap75-2)late++;if(s.pitch&&view.index===s.index&&view.at>s.at)late++;
    const b=sportFrame(view).ball;feed568(m,view,b,null,sportFrame(view).teams);const a=project(b.x,b.y,b.z);n++;if(!a||a.x<0||a.x>W||a.y<0||a.y>H)off++}
   return [id,tags.size,+max.toFixed(1),late,ahead,n?+(off/n).toFixed(3):0]})()'''%id);print('Replays',r)
  assert r[2]<9 and r[3]==0 and r[4]==0 and r[5]<.06,r
  if id in('stadium','flagField','diamonds'):assert r[1]>5,r
 q("air565('stadium',2,1);0")
 b=q("[...$('match-hud').querySelectorAll('button')].map(b=>b.dataset.key)");assert 'v' not in b and 'h' in b and 'x' in b,b
 a=q("(()=>{const m=liveMatch(),k=()=>[m.track,m.view568,m.operator568?.key].join();frame54(0);const x=k();handleKey('v');handleKey('c');frame54(0);return [x,k(),!!liveMatch()]})()");print('Viewer keys',a);assert a[0]==a[1] and a[2],a
 q("handleKey('x');0");assert q('!liveMatch()')
 # The title channel draws through liveDesk, never matchScreen, where the only call to the truck is.
 src=open('palmera.html').read();assert src.count('tape608(m,')==2 and 'const s=tape608(m,m.slice' in src
 pg.close()
if __name__=='__main__':
 try:run(False);run(True);assert not errors,errors;print('PASS · replays, timing, framing, no viewer camera, title unchanged')
 finally:browser.close();pl.stop()
