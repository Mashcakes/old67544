"""Use the real debug gate, focus, buttons, selectors and save reader."""
from cityChecks349 import open_city,pl,browser,errors
import sys

def check(touch):
 pg,q=open_city(touch);panel=pg.locator('#panel');pg.set_default_timeout(17000)
 def click(locator):locator.first.tap() if touch else locator.first.click()
 def hit(title):click(panel.get_by_role('button',name=title,exact=True))
 def sel(title,value):panel.get_by_role('combobox',name=title,exact=True).first.select_option(value)
 def go(name):
  if touch and panel.locator('.return371:visible').count():hit('All systems')
  panel.locator('#seek371').fill(name);panel.locator('#seek371').press('Enter');assert q('fit349()')==0
 def shot(name):
  if '--shots' in sys.argv:
   pg.wait_for_timeout(420);pg.screenshot(path='.tmp/qa45/'+name+str(touch)+'.png')
 try:
  if touch:
   q("show('pause')");panel.locator('h1').dispatch_event('pointerdown',{'pointerType':'touch'});pg.wait_for_timeout(1090)
  else:pg.keyboard.press('Shift+F12')
  pg.locator('#royal-answer').fill('I am here');pg.keyboard.press('Enter');pg.wait_for_selector('#seek371');go('player');shot('player')
  assert q('G.cash')==8500
  for n in ('10,000','100,000','1,000,000'):hit('+$'+n)
  assert q('G.cash')==1118500
  panel.get_by_label('Cash',exact=True).fill('481');hit('Cheats');shot('session');assert q('current().arg.tab')=='session542'
  count=q('switches542.length');assert count==18 and panel.locator('.pairs542 input[type=checkbox]').count()==count
  click(panel.get_by_text('Freeze money · buy anything',exact=True));r=q("let l=G.ledger.length;applySessionCheats();let a=G.cash;[a,spend(100,'Market'),G.cash,G.ledger.length-l,transact(50,'Pay'),G.cash,spend(80,'Club'),G.cash]")
  assert r==[481,True,481,0,True,531,True,531],r
  hit('Enable all cheats');assert q('Object.values(cheats).filter(Boolean).length===18&&G.cash===531')
  hit('Disable all cheats');assert q("!Object.keys(cheats).length&&spend(12,'Shop')&&G.cash===519")
  go('pronouns');shot('identity');sel('Gender','woman');sel('Pronouns','she');sel('Family planning','carry');click(panel.get_by_text('Simulate monthly rhythms',exact=True));sel('Cycle day','27');sel('Height','164');sel('Tone','3');panel.get_by_label('Outgoing',exact=True).first.fill('8');
  read="[p.f.gender,p.f.pronoun,p.f.capacity,cyclePhase(p).day,Math.round(175*p.f.height),p.f.tone109,p.f.personality[1],G.people.nia.f.customPron]"
  sel('Character','nia');sel('Pronouns','custom');panel.get_by_label('Custom pronouns',exact=True).fill('xe / xem');panel.get_by_label('Custom pronouns',exact=True).blur();
  before=q(read);assert before==['woman','she','carry',27,164,3,8,'xe / xem'],before
  q('Object.assign(p,lanePoint(roadLeg(-4,-4,1),45,9.62),{lot:"",a:PI/2})');go('bicycle');click(panel.get_by_text('City traffic',exact=True));sel('Rider','26');hit('Add rider nearby');shot('traffic');r=q('''const b=G.cars.find(v=>v.id===current().arg.last543);[b.type,b.ai,dist(b,p),cycleZone152(b),fit349(),frame54(0)]''');print('Spawn',r);assert r[0:2]==[26,True] and 8<r[2]<98 and r[-2:]==[0,0],r
  go('freeze money');hit('Enable all cheats');assert q('reload54()===0&&!tools108&&!Object.keys(cheats).length&&G.cash===519')
  assert q(read)==before,q(read)
  print('PASS ·',touch,'freeze, grants, all session toggles, character fields, street rider and reload')
 finally:pg.close()

if __name__=='__main__':
 try:check(False);check(True);assert not errors,errors
 finally:browser.close();pl.stop()
