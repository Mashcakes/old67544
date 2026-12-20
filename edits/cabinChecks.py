"""Drive camera: actual finder frames, roll, metadata and taxi handoff."""
from filmChecks import city,browser,pl,errors

def driver():
 page,q=city((376,815),True);page.set_default_timeout(4500);panel=page.locator('#panel')
 def hit(name):panel.get_by_role('button',name=name,exact=True).first.tap()
 try:
  q('''G.flags.traffic=G.flags.biology=G.flags.motives=false;trafficTick(.05);closeAll();let c=G.cars.find(c=>c.own),b=homeLot().apron;Object.assign(c,b,{type:27,ai:false,stored:false,removed:false,s:0,hp:100});sitIn(c);handUnit().data.stick121=true;show('phone')''');hit('Camera')
  assert q('''[finder121()?.aim237,!!finder121()?.seat237.passenger,frame54(),$('panel').scrollWidth-$('panel').clientWidth]''')==['road',False,0,0]
  hit('Window');hit('Take photo');hit('Selfie');assert not panel.get_by_role('button',name='Ask someone').count() and not panel.get_by_role('button',name='Extend selfie stick').count()
  hit('Change pose');hit('Take photo');hit('Camera roll');panel.locator('.roll121 button').first.tap();assert 'Driver' in panel.inner_text()
  x=q('''const shots=net36().album;closeAll();let code=reload54();const s=net36().album;car().s=6;show('cityCamera');let denied=!finder121();closeAll();car().s=0;show('cityCamera');let yes=!!finder121();car().s=1;tickLens121(.05);[code,shots.map(t=>t.photo===s[shots.indexOf(t)].photo&&t.photo.length>1100),s.map(t=>t.shot237.view),denied,yes,!!current(),frame54()]''')
  assert x==[0,[True,True],['Selfie','Window'],True,True,False,0],x
  print('PASS · stopped driver, two distinct lenses, roll metadata, moving lock and motion exit')
 finally:page.close()

def passenger():
 page,q=city((705,361),True);page.set_default_timeout(5500);panel=page.locator('#panel')
 def hit(name):panel.get_by_role('button',name=name,exact=True).first.tap()
 try:
  out=q('''const r=rng(464432);Math.random=()=>r(0,1);worldTime=0;startWorld(newState(profile({name:'Rowan King',age:27,body:10,hair:4}),'parole',opt.flags,false,464432));rate=0;closeAll();G.parole.free=true;G.cash=8500;G.flags.accidents=G.flags.approaches=G.flags.streetLife=G.flags.bias=G.flags.biology=G.flags.motives=false;
  G.flags.traffic=false;G.weather='Clear';trafficTick(.05);for(let i=0;i<3;i++)reload54();G.flags.traffic=true;trafficTick(.05);
  G.h=13;visitAt(L.library);syncNPCs(true);closeAll();requestTrip({l:L.market,type:'taxi',source:{}});let j=G.rideJob;window.fee237=j.fare;let i=0;while(i++<3500&&j.state!=='waiting')simulate(.09);startExchange(tripCar(),'board');for(let i=0;exchange&&i<620;i++)simulate(.09);for(let i=0;i<200;i++)simulate(.05);show('trip');[j.state,!!cabin237()?.passenger,frame54()]''');assert out==['riding',True,0],out
  hit('Passenger camera');hit('Window');hit('Stabilization');hit('Trip strip');hit('Take photo');hit('Take photo');assert q('[!!finder121().series237,net36().album.length]')==[False,0]
  hit('Take photo');data=q('''let t=now(),o=finder121();rate=1;for(let k=0;k<42&&o.series237;k++)tickLens121(.05);rate=0;let s=net36().album;[now()>t,s.length,s[0]?.shot237.view,s[0]?.shot237.seat,gl.getError(),$('panel').scrollWidth-$('panel').clientWidth]''');assert data==[True,1,'Trip strip','Passenger',0,0],data
  hit('Selfie');page.set_viewport_size({'width':320,'height':715});hit('Take photo');out=q('''let n=0;rate=1;while(finder121()&&n++<3600)tickLens121(.09);const stopped=exchange?.kind;while((exchange||G.rideJob)&&n++<3800)simulate(.09);rate=0;[stopped,!G.rideJob,G.stat.fares,8500-G.cash===fee237,net36().album.length,gl.getError()]''');assert out==['drop',True,1,True,2,0],out
  print('PASS · passenger, cancellation, timed strip, live ride, selfie, automatic exit and single fare')
 finally:page.close()

if __name__=='__main__':
 try:driver();passenger();assert not errors,errors
 finally:browser.close();pl.stop()
