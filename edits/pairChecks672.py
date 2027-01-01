"""Saved wireless permission vs. plugging in one cable to the current car."""
from cityChecks349 import open_city,browser,pl,errors
import sys
SET=r'''rate=0;closeAll();if(p.lot)exitLot();G.flags.rent=G.flags.weather=G.flags.motives=G.flags.approaches=G.flags.traffic=false;
 if(DROID){G.modern.phones.moto=loadMachine({charge:90},false);G.modern.phone='moto'}
 window.phone672=()=>mapUnit160();window.one672=G.cars.find(q=>q.own).id;window.two672=nextCarId();
 let c=makeCar(two672,1,0,0,0,'#eda120');G.cars.push(c);
 window.go672=(id=one672)=>{closeAll();if(car()){car().s=0;leaveCar()}const q=G.cars.find(a=>a.id===id);
 Object.assign(q,lanePoint(roadLeg(-6,2,1),id===one672?36:58),{own:true,hp:100,fuel:68,ai:false,stored:false,removed:false,s:0});sitIn(q);closeAll()};
 window.read672=()=>{let a=phone672();$('radar').next389=0;updateHUD();return [linked287(),!!$('radar').project389,source397(handUnit()),a.paired287.length,a.quiet287,fit349(),gl.getError()]};
 go672();Object.assign(phone672(),{mount:true,quiet287:true,charge:52,project389:true});show('dash287');read672()'''
def check(t):
 pg,q=open_city(t);pg.set_default_timeout(30000);panel=pg.locator('#panel');pg.set_viewport_size({'width':320,'height':568} if t else {'width':1180,'height':770})
 def hit(name):
  el=panel.get_by_role('button',name=name,exact=True).first
  if t:el.tap(timeout=5800)
  else:el.click(timeout=5800)
 def shot(n):
  if '--shots' in sys.argv:pg.wait_for_timeout(145);pg.screenshot(path=f'.tmp/qa82/pair-{t}-{n}.jpg',quality=92)
 off=[False,False,'',0,True,0,0];wifi=[True,True,'',1,True,0,0];cord=[True,True,'car',1,True,0,0];other=off[:3]+wifi[3:]
 try:
  assert q(SET.replace('DROID',str(t).lower()))==off;shot('add')
  q('car().s=1;redraw();0');assert all(panel.get_by_role('button',name=k,exact=True).first.is_disabled() for k in ('Pair phone','Plug in USB'))
  q('car().s=0;redraw();0');hit('Pair phone');assert q('read672()')==wifi;shot('on');hit('Resume')
  a=q('''G.heat=2;G.search=36;let a=[read672()];for(let i=0;i<6;i++)simulate(.05);a.push(read672());clearHeat();a.push(read672());go672(two672);show('dash287');a.push(read672());a''');assert a==[wifi,wifi,wifi,other],a
  hit('Plug in USB');assert q('read672()')==cord;hit('Resume')
  a=q('''let d=phone672(),before=d.charge;advance(.25,p);const charged=d.charge>before;driving.off=true;let v=read672();driving.off=false;let x=read672();go672();let y=read672();go672(two672);let z=read672();go672();show('dash287');[charged,v,x,y,z]''');assert a==[True,other,cord,wifi,other],a
  hit('Disconnect');assert q('read672()')==other;shot('off');a=q('''closeAll();let v=reload54();show('dash287');[v,read672()]''');assert a==[0,other],a
  hit('Reconnect');assert q('read672()')==wifi;hit('Settings');hit('Forget');assert q('read672()')==off;hit('Dashboard');hit('Plug in USB');hit('Resume');a=q('''let v=reload54(),z=read672();show('dash287');[v,z,!!cord672(phone672(),car())]''');assert a==[0,[True,True,'car',0,True,0,0],True],a
  hit('Unplug USB');assert q('read672()')==off
  print('PASS',t,'purchase ≠ plug, paired A, heat, USB B, power, leave, manual disconnect, reconnect, reload, forget')
 finally:pg.close()
if __name__=='__main__':
 try:check(False);check(True);assert not errors,errors
 finally:browser.close();pl.stop()
