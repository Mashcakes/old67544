"""Exercise both native shades through the actual touch controls."""
from filmChecks import city,pl,browser,errors
import sys

def device(droid):
 a,q=city((375,814) if droid else (390,844),True)
 try:
  a.set_default_timeout(3200);b=a.locator('#panel')
  def tap(label):b.get_by_role('button',name=label,exact=True).first.tap()
  def snap(name):
   dims=q('''let e=$('scroll225');[e.scrollWidth-e.clientWidth,$('panel').scrollWidth-$('panel').clientWidth,gl.getError()]''');assert dims==[0,0,0],dims
   if '--shots' in sys.argv:a.wait_for_timeout(152);a.screenshot(path='.tmp/shade'+name+'225.jpg',quality=90)
  q('''G.flags.traffic=G.flags.motives=G.flags.biology=false;trafficTick(.05);visitAt(L.home);enterLot('home');closeAll();rate=1;Sound.init();
   G.modern.phones.cove=loadMachine({...handUnit().data,light170:71,apps:['Soundwave','Orders','Vylo'],power:true,buds:true,mount:true});
   window.state225=()=>{const f=handUnit().data,d=Sound.output();return [current()?.id,Sound.station(),d.manual,d.out,music49().volume,f.wifi170,f.focus,f.inEar80,f.light170,Math.round(f.charge)]}''')
  if droid:q("changeMachine(false,'cove');closeAll();Sound.listen(5)")
  q("show('phone')");tap('Quick settings' if droid else 'Control Center');snap('droid' if droid else 'fruit')
  tap('Do not disturb' if droid else 'Focus');tap('Wi-Fi');tap('Battery saver' if droid else 'Low power')
  if not droid:
   tap('Get Soundwave');assert q('[current()?.id,current().arg.want]')==['phone','Soundwave']
   q('''back();let u=handUnit();u.data.apps.push('Soundwave');u.data.buds=true;Sound.listen(5);redraw()''')
  tap('AirBuds');tap('Pause');tap('Mute music');state=q('state225()');print('Paused',state);assert state[:8]==['controlCenter',5,'Paused','buds',0,False,True,True],state
  tap('Unmute music');tap('Resume');tap('Next station');assert q('state225().slice(1,5)')==[6,'','buds',72]
  tap('AirBuds');assert q('state225().slice(1,4)')==[6,'Disconnected','phone']
  tap('Resume');tap('Previous station');tap('AirBuds')
  b.get_by_label('Screen brightness',exact=True).tap(position={'x':238,'y':19} if droid else {'x':26,'y':42})
  b.get_by_label('Media volume',exact=True).tap(position={'x':180,'y':20} if droid else {'x':17,'y':63})
  state=q('state225()');print('Mix',state);assert 44<state[4]<66 and 63<state[8]<89,state
  snap('androidMix' if droid else 'fruitMix');tap('Open Soundwave');tap('Mute music');assert q("back();state225()[4]")==0
  tap('Unmute music');assert q('state225()')==state
  tap('Battery settings');b.get_by_role('switch',name='Limit charging to 80%').tap();tap('Go back')
  assert q('handUnit().data.limit225');tap('Stop music');assert q('Sound.station()')==0
  if droid:q("handUnit().data.theme170='light';redraw()");snap('light')
  tap('Tune in');tap('Return to previous screen');assert q('current()?.id')=='phone'
  result=q('''closeAll();const g=reload54(),u=handUnit();[g,u.data.limit225,state225().slice(4,9),G.modern.phones[G.modern.phone==='cove'?'leaf':'cove'].limit225]''')
  assert result==[0,True,state[4:9],False],result
  print('PASS ·', 'Droid' if droid else 'Fruit', 'status → shade, buds, shared pause, level and mute, device settings, reload')
 finally:a.close()

if __name__=='__main__':
 try:device('--droid' in sys.argv);assert not errors,errors
 finally:browser.close();pl.stop()
