"""Follow the actual output, not the name of the active panel."""
from cityChecks349 import open_city,browser,pl,errors
import sys
SET='''Sound.init();G.flags.motives=G.flags.autonomy=G.flags.approaches=false;rate=0;
 window.go580=()=>{Sound.tick(.05,car(),100,worldTime,true);const o=Sound.output();return [Sound.station(),o.out,o.pause,music49().station]};
 window.exit580=()=>{p.ride=0;return go580()};
 window.trip580=(a=0)=>{p.ride=G.cars[a].id;return go580()};
 window.car580=G.cars[0];window.dev580=mapUnit160();dev580.mount=false;dev580.paired287=[key287(car580)];p.f.jewel=4;dev580.charge=96;dev580.apps=dev580.apps.filter(k=>k!=='Soundwave');music49().link=true;
 music49().station=2;Sound.sync();go580()'''
def run(touch):
 page,q=open_city(touch);panel=page.locator('#panel')
 try:
  off=[0,'phone','',0];on=[0,'headset','',0];dash=[4,'dash','',0]
  assert q(SET)==on
  v=q('''trip580();Sound.listen(4);show('wavePlayer',{dash:true});[go580(),fit349(),!!$('panel').innerText.includes('Get Soundwave'),!!$('panel').innerText.includes('Link phone & car audio')]''');assert v==[dash,0,True,False],v
  if '--shots' in sys.argv:page.wait_for_timeout(320);page.screenshot(path=f'.tmp/qa51/tuner{touch}.jpg',quality=90)
  a=q('''closeAll();const v=[exit580(),trip580()];Sound.pause(true);v.push(exit580(),trip580());Sound.pause(false);v.push(exit580());handleKey('r');command211('toggle');Sound.listen(3);v.push(go580());dev580.buds=dev580.inEar80=true;p.f.jewel=0;trip580();Sound.listen(5);v.push(exit580());show('controlCenter');v.push(!!$('panel').querySelector('.key225'));v''');print('Local',touch,a)
  assert a==[on,dash,on,[4,'dash','Paused',0],on,on,[0,'buds','',0],False],a
  v=q('''closeAll();dev580.inEar80=false;dev580.apps.push('Soundwave');dev580.paired287=[];let v=[trip580(),exit580()];dev580.paired287=[key287(car580)];trip580();Sound.listen(6);v.push(go580(),exit580());dev580.inEar80=true;Sound.pause(false);v.push(go580(),trip580(),exit580());show('controlCenter');v''');print('Paired',touch,v)
  assert v==[[5,'dash','',0],off,[6,'dash','',6],[6,'phone','Left vehicle',6],[6,'buds','',6],[6,'dash','',6],[6,'buds','',6]],v
  btn=panel.get_by_role('button',name='Stop music',exact=True).first
  if touch:btn.tap()
  else:btn.click()
  assert q('go580()')==[0,'buds','',0]
  v=q('''closeAll();trip580();Sound.listen(7);dev580.charge=0;let v=[go580(),exit580()];dev580.charge=64;Sound.listen(6);dev580.apps.splice(dev580.apps.indexOf('Soundwave'),1);v.push(go580(),trip580(),exit580());dev580.inEar80=false;enter349('home');show('wavePlayer',{stereo:true});Sound.listen(4);v.push(go580());closeAll();exitLot();v.push(go580());v''');print('Power',touch,v)
  assert v[0][0]==7 and v[1][2] and v[2:]==[[0,'buds','',0],[7,'dash','',0],[0,'buds','',0],[4,'stereo','',4],off],v
  assert q('''let load=reload54();[load,go580(),frame54(0)]''')==[0,off,0]
  print('PASS · separate FM, link, exit, headset, stop, power, removal, stereo and reload')
 finally:page.close()
if __name__=='__main__':
 try:run(False);run(True);assert not errors,errors
 finally:browser.close();pl.stop()
