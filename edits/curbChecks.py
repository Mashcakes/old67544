"""Run a single seeded 4x route to bound the browser simulation time."""
import sys
from filmChecks import city, browser, pl, errors, Path

def check(skill,stop):
 page,q=city((394,844),True);page.set_default_timeout(4500)
 tap=lambda k:page.locator('#panel').get_by_role('button',name=k,exact=True).first.tap()
 try:
  q(Path('edits/focusChecks.py').read_text().split("q('''")[1].split("'''")[0]);q(f'p.skills.drive={skill};G.h=10;opt.timeScale=4;redraw()')
  forecast=q('''window.est234=()=>{let g=current().arg.route,f=forecast234(g);return [Math.round(f.eta*60),Math.round(f.left),f.reserve]};window.drv234=()=>{let g=roadTrip(),n=0,t=now(),first=0;while(roadTrip()&&!ui.length&&n++<5300){simulate(.05);if(!first&&attentionDebt90()>=1)first=Math.round(g.at)}return [Math.round((now()-t)*60),first,Math.max(0,Math.round(100*(1-attentionDebt90()))),G.pin?.id,!checkCurb(car()).reason,Math.round(dist(car(),L.clinic.entry)),g.at>=g.length-.01,frame54()]};est234()''');tap('Start focus')
  if stop:
   q("frame54(878);handleKey('v')");tap('Pull over');park=q('drv234()');print('curb',park,flush=True);assert park[3:5]==['clinic',True] and park[6:]==[True,0],park
   tap('Simulate');assert q("current()?.id==='roadFocus'&&!!current().arg.route"),q("$('panel').innerText")
   forecast=q('est234()');tap('Start focus')
  actual=q('drv234()');print('4x, skill',skill,'rest',stop,'expected',forecast,'actual',actual,flush=True)
  assert actual[3:5]==['clinic',True] and actual[6:]==[True,0] and 7<actual[5]<65 and abs(actual[0]-forecast[0])<14 and abs(actual[2]-forecast[2])<8,actual
  if actual[1]:assert abs(actual[1]-forecast[1])<70,actual
 finally:page.close()
if __name__=='__main__':
 try:check(10 if 'experienced' in sys.argv else 0,'stop' in sys.argv);assert not errors,errors
 finally:browser.close();pl.stop()
