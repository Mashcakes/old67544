"""Measure the physical speed, not just the selected pace or an overlay."""
from cityChecks349 import open_city,pl,browser,errors
from pathlib import Path
import sys
SET=Path('edits/focusChecks.py').read_text().split("q('''",1)[1].split("''')",1)[0]
def run(t):
 pg,q=open_city(t);pg.set_default_timeout(42000);panel=pg.locator('#panel')
 def tap(s):
  b=panel.get_by_role('button',name=s,exact=True).first
  if t:b.tap(timeout=13500)
  else:b.click(timeout=13500)
 def shot(k):
  if '--shots' in sys.argv:pg.wait_for_timeout(375);pg.screenshot(path=f'.tmp/qa82/pace-{t}-{k}.jpg',quality=92)
 try:
  if t:pg.set_viewport_size({'width':320,'height':568})
  q(SET);unit='mph' if t else 'km/h';q('G.modern.miles='+str(t).lower()+''';Object.assign(mapUnit160(),{paired287:[key287(car())],project389:true,quiet287:true,charge:79});car().s=37;redraw();0''');tap('Panic');shot('in')
  a=q('''let o=current().arg;[o.limit,$('panel').querySelector('.pulse674').innerText,fit349(),level674(car())]''');assert a[0]==133 and a[2:]==[0,83] and unit in a[1],a
  tap('+');assert q('current().arg.limit')>133;tap('City');q('car().s=0;0');tap('Panic');assert q('current().arg.limit')==108
  assert panel.get_by_role('button',name='−',exact=True).first.is_disabled();tap('+');tap('Start focus')
  a=q('''window.test674=roadTrip();let g=test674,c=car();let s=[0,5,12,25,38].map(v=>{c.s=v;return [urgency60(c,g),load674(c.s)]});c.s=0;for(let i=0;i<5;i++)handleKey('[');const low=[g.limit,pace60(g).name];handleKey(']');[s,low,g.limit,roadTrip()===g,gl.getError()]''');assert a[1]==[108,'Panic'] and a[2]>108 and a[3:] == [True,0] and all(k[0]<j[0] and k[1]<j[1] for k,j in zip(a[0],a[0][1:])),a
  a=q('''let g=roadTrip();G.heat=2;G.search=90;let f=frame54(36);[g===roadTrip(),g.at>0,!!$('radar').project389,!!linked287(),mapUnit160().quiet287,g.urgency,tripAdvice(),f]''');print('Heat',t,a)
  assert a[:5]==[True]*5 and a[5]>0 and 'Panic ' in a[6] and a[-1]==0,a
  q('handleKey(\'v\');0');tap('Rush');tap('Resume');a=q('''let ok=roadTrip()===test674,pace=pace60(roadTrip()).name;clearHeat();key.s=true;frame54(2);resetKeys();let h=!!roadTrip();stopRoadTrip();set229();[ok,pace,h,!!G.pin,gl.getError()]''');assert a==[True,'Rush',False,True,0],a
  tap('Start focus');a=q('''let e=frame54(18),d=mapUnit160();d.charge=0;let err=frame54(3),pin=G.pin.id;openRoadFocus();[e,err,!roadTrip(),pin,!current()?.arg.route,!!$('empty673'),$('panel').innerText.includes('GPS unavailable')]''');assert a==[0,0,True,'clinic',True,True,True],a
  print('PASS',unit,'current speed, floor, steps, live changes, heat, braking and GPS loss')
 finally:pg.close()
if __name__=='__main__':
 try:run(False);run(True);assert not errors,errors
 finally:browser.close();pl.stop()
