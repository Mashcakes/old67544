"""Active line, physically absent phone, battery edge and real tap paths."""
from pairChecks672 import SET,open_city,pl,browser,errors
import sys

def check(t):
 pg,q=open_city(t);pg.set_default_timeout(29000);panel=pg.locator('#panel');pg.set_viewport_size({'width':320,'height':568} if t else {'width':1180,'height':770})
 def shot(key):
  if '--shots' in sys.argv:pg.wait_for_timeout(135);pg.screenshot(path=f'.tmp/qa82/power-{t}-{key}.jpg',quality=92)
 def press(s):
  b=panel.get_by_role('button',name=s,exact=True).first
  if t:b.tap(timeout=14000)
  else:b.click(timeout=14000)
 try:
  q(SET.replace('DROID',str(t).lower()));a=q('''closeAll();window.power673=()=>{let e=frame54(0);return [phone361(),!!$('empty673'),!!$('radar').project389,fit349(),e]};let d=phone672();pair672(car(),d);let v=[power673()];d.charge=.96;v.push(power673());handleKey('p');[v,!!$('panel').querySelector('.blank673 header'),!!$('bigmap')]''');assert a==[[[True,False,True,0,0],[False,True,False,0,0]],True,False],a
  shot('off');press('Plug in USB');assert q("[source397(handUnit()),!!$('panel').querySelector('.powered673 footer')]")==['car',True];shot('charge');press('Resume')
  a=q('''let d=phone672();advance(.15,p);let v=power673();d.charge=1;let z=power673();d.charge=0;let w=power673();show('phone');[v,z,w]''');assert a==[[True,False,True,0,0]]*2+[[False,True,False,0,0]],a
  press('Unplug USB');press('Charging options');assert q("[current().id,fit349()]")==['power398',0];press('My devices');assert not panel.get_by_text('Accessories & plans').count();shot('devices')
  a=q('''let list=[];for(let id of ['controlCenter','dash287','maps','contacts','phone','mobileExtras','bank','internet','calendar','planning272','messages','clock292']){closeAll();if(id==='maps')openMap();else show(id);if(!$('panel').querySelector('.silence673')||fit349()>0||$('bigmap'))list.push(id)}closeAll();let v=G.cash;subscribe36('beacon');let equal=G.cash===v;closeAll();let d=phone672();d.charge=1.01;show('phone');useCharge(handUnit(),2);[list,equal]''');assert a==[[],True],a
  assert q("!!$('panel').querySelector('.silence673')");a=q('''closeAll();leaveCar();closeAll();let d=phone672();d.charge=52;enter349(homeId());show('bag',{box:'shelf'});move651(current().arg,'phone','box');closeAll();exitLot();closeAll();let v=power673();handleKey('m');let title=$('panel').innerText;closeAll();go672();let cold=power673();let saved=reload54();return673();function return673(){return [v,title.slice(0,160),cold,source397(handUnit()),saved,!!$('empty673'),gl.getError()]}''');assert 'Home shelves' in a[1] and 'Lost & Found' not in a[1] and a[0]==a[2]==[False,True,False,0,0] and a[3:]==['',0,True,0],a
  print('PASS',t,'flat, USB recovery, 1% edge, devices, 12 entries, in-app drain, physical location and reload')
 finally:pg.close()
if __name__=='__main__':
 try:check(False);check(True);assert not errors,errors
 finally:browser.close();pl.stop()
