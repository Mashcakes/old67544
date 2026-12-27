"""Normal layout cards, not a work order. Use the actual buttons on all four floors."""
from motionChecks527 import SETUP,open_city,pl,browser,errors
import sys

def test(touch):
 pg,q=open_city(touch);panel=pg.locator('#panel')
 def click(n,exact=True):
  b=panel.get_by_role('button',name=n,exact=exact).first
  if touch:b.tap()
  else:b.click()
 try:
  q(SETUP);q('''house527();G.cash=27000;window.sign579=id=>JSON.stringify(roomFurniture(id).map(t=>[t.k,t.i,t.j,t.r,t.condition,t.jot228]));window.snapshot579=()=>[sign579(p.lot),G.cash,room528().stock.length,name391(L[p.lot]),room528().tiles.join(',')];0''')
  for n in range(4):
   if n:q('closeAll();climb246(homeLot().floors246['+str(n)+']);steps527(275)')
   a=q("closeAll();handleKey('b');[current().id,fit349(),snapshot579(),homeLot().floors246.filter(id=>id!==p.lot).map(sign579)]");assert a[:2]==['build',0],a[:2]
   click('Layouts');assert q("[current().id,fit349(),!!document.querySelector('.studio262')]")==['plans186',0,False]
   if n:click(['','Work & study','Bedrooms','Leisure'][n])
   click(['Gallery flat','Study & guest room','Primary suite','Listening room'][n],False);click('Mirror plan');click('Floor & paint',False)
   if '--shots' in sys.argv:pg.wait_for_timeout(320);pg.screenshot(path=f'.tmp/qa51/cards{touch}-{n}.jpg',quality=90)
   cost=q('''let o=current().arg,v=preview579(collection579(o)[o.index],o);[v.issue,v.cost,fit349(),frame54()]''');print('Preview',n,cost);assert not cost[0] and not any(cost[2:])
   click('Use layout');click('Install ·',False)
   after=q("[snapshot579(),homeLot().floors246.filter(id=>id!==p.lot).map(sign579),current().id,!!G.property.sheets262?.[p.lot]]")
   assert after[0][0]!=a[2][0] and after[0][1]==a[2][1]-cost[1] and after[1:]==[a[3],'build',False],after[0][1:]
   click('Undo');b=q('snapshot579()');assert b==a[2],b[1:];click('Redo');assert q('snapshot579()')==after[0]
   assert q('''closeAll();let prev=homeLot().floors246.map(sign579),e=reload54();[e,JSON.stringify(prev)===JSON.stringify(homeLot().floors246.map(sign579)),frame54(0)]''')==[0,True,0]
  print('PASS',touch,'all floors with mirror, paint, storage, costs, undo/redo, reload')
 finally:pg.close()
if __name__=='__main__':
 try:test(False);test(True);assert not errors,errors
 finally:browser.close();pl.stop()
