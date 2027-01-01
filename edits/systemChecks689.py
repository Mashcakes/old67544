"""Regression checks for the real debug menu, save data and HUD switch.
Run from the project root after assembly: python3 -B edits/systemChecks689.py
"""
from slotChecks651 import SET,open_city,pl,browser,errors
from cruiseChecks517 import BOOT
import sys


def check(touch):
 page,q=open_city(touch);page.set_default_timeout(25000)
 page.set_viewport_size({'width':320,'height':568} if touch else {'width':1180,'height':770})
 panel=page.locator('#panel')
 def hit(el):
  if touch:el.first.tap()
  else:el.first.click()
 def tap(label):hit(panel.get_by_role('button',name=label,exact=True))
 def choose(label,value):panel.get_by_role('combobox',name=label,exact=True).first.select_option(value)
 def toggle(label):hit(panel.get_by_text(label,exact=True))
 def go(name,tab):
  if touch and panel.locator('.return371:visible').count():tap('All systems')
  search=panel.locator('#seek371');search.fill(name);search.press('Enter')
  a=q("[current().arg.tab,fit349(),$('panel').querySelector('.main371').scrollWidth-$('panel').querySelector('.main371').clientWidth]")
  assert a==[tab,0,0],(name,a)
 def move(ref,dest):
  choose('Carried item',ref);choose('Move to',dest);tap('Move item');assert not q('agree651()')
 def debug():
  if touch:
   q("show('pause');0");panel.locator('h1').dispatch_event('pointerdown',{'pointerType':'touch'});page.wait_for_timeout(1100)
  else:page.keyboard.press('Shift+F12')
  page.locator('#royal-answer').fill('I am here');page.keyboard.press('Enter');panel.locator('#seek371').wait_for()
 try:
  q(SET);q('''rate=0;set651({snack:2,water:6});G.flags.biology=true;p.f.gender='woman';p.f.cycle=true;p.f.wrist=1;
   window.mug85=add652({t:'junk',k:'mug',at:me652('pocket:1')});
   window.car85=()=>G.cars.find(c=>c.own&&c.type===0);window.rig85=()=>rig(car85());0''')
  debug();go('bags','slots685');move('bag:1','pocket:2');assert q("at651('water').includes('pocket:2x1')")
  move('pocket:2','bag');move('cash:wallet','pocket:0');move('obj:bank@me','pocket:3');move('worn:wrist','bag');move(q("'obj:'+mug85.id"),'bag')
  tap('Give five');tap('Remove one');tap('Repack')
  a=q('''const K=kit651();[agree651(),G.inv.water,inWallet651(K),K.loose['pocket:0'],spot652(find652('bank')),p.f.wrist,spot652(mug85)]''')
  assert a==['',10,980,20,'pocket:3',0,'bag'],a
  a=q('''let o=open651('shelf');move651(o,'wallet','box');move651(o,'phone','box');closeAll();let text=[];
   for(const id of ['map','devices','cityCamera','power398']){show(id);const t=$('panel').innerText;text.push((id==='devices'?t.includes('Home shelves'):t.includes('Not available')&&!t.includes('Home shelves'))&&!t.includes('Lost & Found'));closeAll()}
   show('debug',{tab:'slots685'});[G.cash,...text]''');assert a==[20,True,True,True,True],a
  tap('Recover wallet');assert q('[G.cash,inWallet651(kit651())]')==[1000,980]
  go('phone','device');choose('New device','phone:moto');tap('Add device');tap('Use this phone')
  assert q("G.modern.phone==='moto'&&!!store651().left.leaf")
  choose('My devices','phone:leaf');tap('Recover spare to bag');tap('Drain battery')
  assert q("!store651().left.leaf&&G.modern.phones.leaf.charge===0&&phone361()&&packed301()===1")
  choose('My devices','phone:moto');tap('1% charge');toggle('SnapPack');tap('Connect pack');assert q("source397(handUnit())==='pack'")
  field=panel.get_by_label('Battery · %',exact=True);field.fill('100');field.press('Enter');assert not q('mapUnit160().cell397.portable')
  tap('Drain battery');assert not q('phone361()');tap('Full charge');assert q('phone361()')
  choose('New device','pc:air');tap('Add device');tap('Drain battery');assert q('G.modern.desks.air.cell269===0&&phone361()');tap('Full charge')
  print('PASS',touch,'inventory stacks, wallet, keys, loose objects, handset locations, switching, charging and notebook')
  go('cycle','cycle687');tap('Day 2 · Menstrual');tap('Reset coverage') if panel.get_by_role('button',name='Reset coverage',exact=True).is_enabled() else None
  tap('Stock 7 of each');choose('Preferred set','night582');tap('Use daily set');assert panel.get_by_role('button',name='Use daily set').is_disabled()
  assert q('recordOf(p).gear.night582===6&&recordOf(p).aidDay===G.day');tap('Ovulation')
  assert q('''cyclePhase(p).day===14&&!recordOf(p).aidDay&&recordOf(p).gear.night582===6''')
  assert q('''let old=G.postnatal;G.postnatal={carrier:p.id};redraw();setDay687(p,3);let ok=!$('panel').querySelector('.month687');G.postnatal=old;redraw();ok&&cyclePhase(p).day===14''')
  go('Car mods','mods688');choose('Engine','2');choose('Drivetrain','2');tap('Fit manual gearbox');choose('Drivetrain','1');choose('Tire compound','rain');choose('Wheel finish','2');choose('Spoiler','1');choose('Drive mode','sport')
  pre=q('''window.sample85=()=>{let b=rig85();return [car85().mods.engine,b.swap562,b.trans,b.stored562,b.compound,b.wheel,!!car85().mods.spoiler,b.mode,cyclePhase(p).day,recordOf(p).gear.night582,G.modern.phone,spot652(find652('bank')),agree651()]};sample85()''')
  assert pre==[2,True,1,2,'rain',2,True,'sport',14,6,'moto','pocket:3',''],pre
  go('custom','mods688');other=q('''const v=makeCar(nextCarId(),2,0,0,0,'#47685b',true);Object.assign(v,{stored:true,removed:true});G.cars.push(v);window.other85=()=>G.cars.find(c=>c.id===v.id);redraw();String(v.id)''')
  choose('Vehicle to modify',other);choose('Drive mode','custom');choose('Engine and gearbox','2');choose('Steering and suspension','0');choose('Stability control','2')
  a=q('''closeAll();let e=reload54();[e,sample85(),!!tools108,set502(other85()),rig(other85()).mix502]''');assert a==[0,pre,False,'custom',20],a
  debug();go('engine','mods688');tap('Restore factory parts');tap('Cancel');assert q('sample85()')==pre
  tap('Restore factory parts');tap('Restore parts');assert q('''!fitted501(car85()).length&&rig85().compound==='touring'&&!rig85().stored562''')
  print('PASS',touch,'cycle day, care, pause, independent gearbox upgrades, restore, reload')
  q('closeAll();if(p.lot)exitLot();0');q(BOOT);q("rate=0;show('debug',{tab:'mods688'});0")
  assert 'Stop the car' in panel.inner_text();q('car().s=0;redraw();0');go('charging','device');toggle('Driver mode cable');tap('Pair phone');assert q('linked287()')
  tap('Disconnect');assert not q('linked287()');tap('Plug in USB');assert q("linked287()&&source397(handUnit())==='car'")
  tap('Unplug USB');tap('Reconnect');assert q('linked287()');go('HUD','hud689')
  assert q("''+opt.glass689==='true'&&document.documentElement.classList.contains('clear689')")
  toggle('Translucent HUD');tap('View in game')
  solid=q('''window.hud85=()=>{hudTimer=0;frame54(0);let e=$('speed'),s=$('status'),a=getComputedStyle(s);return [document.documentElement.classList.contains('clear689'),a.backgroundImage.includes('0.94'),e.offsetWidth,e.offsetHeight,s.offsetWidth,s.offsetHeight]};hud85()''')
  assert solid[:2]==[False,True],solid
  q("show('settings',{tab:'general'});0");hit(panel.get_by_role('checkbox',name='Translucent HUD'));a=q('closeAll();hud85()');assert a==[True,False]+solid[2:],a
  q("show('settings',{tab:'general'});0");hit(panel.get_by_role('checkbox',name='Translucent HUD'));page.reload();page.locator('#version337').wait_for();assert q("opt.glass689===false&&!document.documentElement.classList.contains('clear689')")
  print('PASS',touch,'motion lock, pairing, disconnect, cable, settings, same bounds and persistent rollback')
 finally:page.close()

if __name__=='__main__':
 try:
  for touch in (False,True):
   if ('--desktop' if touch else '--touch') not in sys.argv:check(touch)
  assert not errors,errors
 finally:browser.close();pl.stop()
