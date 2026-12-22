"""Device-local download queues, power, storage and cloud handoff."""
from filmChecks import city,pl,browser,errors
import sys

setup='''G.flags.traffic=G.flags.biology=G.flags.motives=G.flags.socialEvents=false;trafficTick(.05);closeAll();
 window.device235=(pc=false,id='')=>{const u=handUnit(pc,id),d=u.data.transfer230;return [u.id,u.data.apps.slice(),pending235(u),d?.pct||0,!!d?.paused,available235(u),u.data.charge,gl.getError()]};
 window.fit235=()=>{let p=$('panel'),b=$('windowPane83')||p.querySelector('.device-scroll')||p;return [p.scrollWidth-p.clientWidth,b.scrollWidth-b.clientWidth,gl.getError()]};'''

def phone():
 a,q=city((390,842),True)
 try:
  a.set_default_timeout(5200);panel=a.locator('#panel')
  def hit(name):panel.get_by_role('button',name=name,exact=True).first.tap()
  def row(sku,name):panel.locator('[data-sku230="'+sku+'"]').get_by_role('button',name=name,exact=True).tap()
  q(setup+'''visitAt(L.home);enterLot('home');closeAll();let d=handUnit().data;d.charge=37;d.power=true;d.wifi170=false;show('phone',{store:true,want:'Playbay'})''')
  row('Playbay','Get');hit('Pause download');row('Tally','Queue');row('Soundwave','Queue')
  snap=q('device235()');assert snap[2]==['Playbay','Tally','Soundwave'] and 0<snap[3]<1 and snap[4] and snap[5]==22.444 and snap[6]<37,snap
  panel.locator('.waiting235 summary').tap();hit('Cancel Tally download')
  # A plain array has no source OS. Use a real second FruitPhone's list.
  x=q('''let x=device235();net36().plan.vault.until=500;let m=G.modern;m.phones.lime=loadMachine({apps:['Playbay','Soundwave','Tally']},false);m.phone='lime';save375(handUnit(),true);m.phone='leaf';let list=backups375('fruit',true)[0];restoreApps36(handUnit(),list.apps,list,true);[x,device235()]''')
  assert x[0][2]==['Playbay','Soundwave'] and x[1][2]==['Playbay','Soundwave','Tally'] and x[1][3:]==snap[3:],x
  for w,h in [(320,720),(662,330),(401,809)]:
   a.set_viewport_size({'width':w,'height':h});a.wait_for_timeout(190);assert q('fit235()')==[0,0,0]
   if '--shots' in sys.argv:a.screenshot(path=f'.tmp/store235{w}.jpg',quality=90)
  assert q('''closeAll();let n=reload54();let d=handUnit().data;d.charge=1.05;d.power=true;show('phone',{store:true});[n,device235()[2]]''')==[0,x[1][2]]
  hit('Resume download');panel.locator('.waitPower235').wait_for();paused=q('device235()');assert paused[2]==x[1][2] and paused[3]>snap[3] and paused[6]==1,paused
  # reload54 advances one frame. Without an outage, the home outlet already
  # supplies enough power during that frame to restart the download.
  before,err,after=q('''transferTick230(2);let old=device235();closeAll();G.flags.rent=true;Object.assign(G.grid114,{mode:1,start:now()-.01,end:now()+1});let ok=reload54();show('phone',{store:true});[old,ok,device235()]''')
  assert before==paused and not err and after[:6]==paused[:6] and .99<after[6]<1 and not after[7],after
  hit('Charge to resume');hit('Use pocket battery · +55%');hit('Return to previous screen');panel.locator('#directory-query').fill('tall')
  # Download ticks are frame-limited under software WebGL on the build VM.
  a.wait_for_function('!document.querySelector(".batch235")',timeout=26000)
  done=q('''[device235(),$('directory-query').value,document.activeElement.id,$('panel').querySelector('[data-sku230="Tally"]').hidden]''');assert done[0][1:3]==[['Vylo','Property','Insurance','Playbay','Soundwave','Tally'],[]] and done[0][5]==snap[5] and 55<done[0][6]<56 and done[1:]==['tall','directory-query',False],done
  print('PASS · queue, duplicate Nimbus restore, cancellation, reservation, battery hold, recharge, search and reload',flush=True)
 finally:a.close()

def desk():
 a,q=city((1080,730))
 try:
  a.set_default_timeout(4600);panel=a.locator('#panel')
  def hit(name):panel.get_by_role('button',name=name,exact=True).first.click()
  def row(k):return panel.locator('[data-sku230="'+k+'"]').get_by_role('button').last
  q(setup+'''visitAt(L.home);enterLot('home');closeAll();G.flags.rent=true;G.grid114.mode=0;show('computer');openApp83(current().arg,'store')''')
  row('racing').click();hit('Pause download');row('Playbay').click();row('Tally').click();assert row('party').is_disabled()
  state=q('device235(true)');assert state[2]==['racing','Playbay','Tally'] and state[5]==1.14,state
  if '--shots' in sys.argv:a.screenshot(path='.tmp/desk235.jpg',quality=88)
  hit('Cancel download');assert q('device235(true).slice(2,6)')==[['Playbay','Tally'],0,True,15.14]
  state=q('''closeAll();let a=reload54();let u=handUnit(true);Object.assign(G.grid114,{mode:1,start:now()-.01,end:now()+.5});u.data.transfer230.paused=false;transferTick230(3);let off=device235(true);advance(.6);transferTick230(4);transferTick230(4);[a,off.slice(1,4),device235(true),frame54()]''')
  assert state[:2]==[0,[[],['Playbay','Tally'],0]] and state[2][1:3]==[['Playbay','Tally'],[]] and not state[3],state
  print('PASS · PC reservation, full disk, release, power cut, restoration and reload',flush=True)
 finally:a.close()

def replace():
 a,q=city((372,802),True)
 try:
  a.set_default_timeout(4500);panel=a.locator('#panel')
  q(setup+'''visitAt(L.orchardTech);enterLot('orchardTech');closeAll();let d=handUnit().data;d.apps.push('Tally');d.light170=73;d.transfer230={key:'Playbay',pct:.49,paused:true,wait235:['Soundwave']};show('replacePhone',{model:'lime'})''')
  assert 'Switch back' in panel.inner_text();panel.get_by_role('button',name='Buy & set up').first.tap()
  result=q('''let n=0;while(!ui.length&&p.q.length&&n++<490)simulate(.05);let account=web43().fruit.copy;let a=device235();let old=device235(false,'leaf');for(let i=0;i<4;i++)transferTick230(5);let b=device235();closeAll();let e=reload54();changeMachine(false,'leaf');[a,old,b,e,device235(),account.apps,handUnit(false,'lime').data.light170,G.cash]''')
  a1,old,b1,e,same,backup,level,cash=result
  assert a1[0]=='lime' and old==same and old[2:5]==[['Playbay','Soundwave'],.49,True] and e==0 and b1[1]==backup==['Vylo','Property','Insurance','Tally'] and not b1[2] and level==73 and cash==8115,result
  assert q('''let u=handUnit();web43().fruit.copy.apps.push('Playbay','Interests');restoreCloud43(u);const before=device235();restoreCloud43(u);[before[2],before[3],JSON.stringify(before)===JSON.stringify(device235())]''')==[['Playbay','Soundwave','Interests'],.49,True]
  print('PASS · new hardware, old paused offsets, installed-only backup, idempotent cloud restore',flush=True)
 finally:a.close()

if __name__=='__main__':
 try:
  for test in [phone,desk,replace]:
   if not any(n in sys.argv for n in ('phone','desk','replace')) or test.__name__ in sys.argv:test()
  assert not errors,errors
 finally:browser.close();pl.stop()
