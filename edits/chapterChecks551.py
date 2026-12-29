"""Mortality, free city, a continuing world and its manual save."""
from cityChecks349 import open_city,browser,errors,pl
import sys

def check(touch):
 pg,q=open_city(touch);panel=pg.locator('#panel')
 def hit(n):
  b=pg.get_by_role('button',name=n,exact=n not in ('New life in this city','New city')).first;b.tap() if touch else b.click()
 def shot(n):
  if '--shots' in sys.argv:pg.wait_for_timeout(270);pg.screenshot(path='.tmp/qa46/'+n+str(touch)+'.png')
 try:
  # Isolate save restoration from automatic purchases of personal supplies.
  q('G.flags.biology=false;0')
  r=q('''enter349('home');G.day=17;G.h=13.6;G.flags.autonomy=G.flags.motives=false;G.cash=711;G.people.nia.purse=322;G.inv={water:5};G.room.fs[0].bins550=[{water:3},{}];G.people.me.skills.body=9;relation('nia').status='Married';relation('nia').trust=90;G.people.nia.mem.push({day:16,h:18,t:'Seen at Palmera.',e:'happy'});window.snap551=()=>[G.seed,G.day,G.cash,G.people.nia.purse,G.cars.length,G.room.fs[0].bins550[0].water,G.people.nia.mem.at(-1)?.t];window.backup551=slots181.find(v=>v[0]!==AUTO)[0];let l=saveGame(backup551,true);[snap551(),l,lives551().mortal,frame54(0)]''');print('Original',r);assert r[1:]==[True,False,0],r
  q("show('health');0");el=panel.locator('.life551 summary');el.tap() if touch else el.click();el=panel.get_by_text('Mortality',exact=True).last;el.tap() if touch else el.click();
  d=q('''closeAll();cheats.safe=true;p.hp=0;simulate(.05);let test=[p.hp,!!G.over,lives551().mortal];cheats={};p.hp=0;simulate(.05);[test,G.over,store.json(AUTO).lives551?.ended,current()?.id,fit349(),gl.getError()]''');print('Life end',d);assert d==[[100,False,True],'Life ended',True,'over',0,0],d
  shot('memorial');hit('Main menu');hit('Continue');shot('chapter');hit('New life in this city');panel.get_by_label('Name',exact=True).first.fill('Riley Stone');hit('Start chapter');hit('Start chapter')
  b=q('''rate=0;[snap551(),p.f.name,p.hp,lives551().history[0]?.name,relation('nia').status,p.lot,places550().spots.at(-1)?.bag?.water,G.inv.water,!!store.json(AUTO).lives551.ended,store.json(backup551).people.me.f.name,frame54(0)]''');print('Successor',b);assert b==[r[0],'Riley Stone',100,'Rowan King','','home',5,1,False,'Rowan King',0],b
  b=q('''for(let i=0;i<50;i++)simulate(.04);let ok=reload54();[p.f.name,ok,gl.getError(),lives551().history.length,p.hp]''');assert b==['Riley Stone',0,0,1,100],b
  q('goTitle()');hit('New Game');hit('New city');hit('Review background');hit('Start game');hit('Start game');r=q('''rate=0;[G.day,G.cash,lives551().history.length,store.json(backup551).people.me.f.name,gl.getError()]''');print('Fresh',r);assert r[0]==1 and r[1]>0 and r[2:]==[0,'Rowan King',0],r
  print('PASS · voluntary mortality, last city, continue and fresh start',touch)
 finally:pg.close()
if __name__=='__main__':
 try:check(False);check(True);assert not errors,errors
 finally:browser.close();pl.stop()
