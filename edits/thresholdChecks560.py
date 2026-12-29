"""Doors and treads through HUD, physical input, and pointer rays."""
from cityChecks349 import open_city,pl,browser,errors
import sys

def run(touch):
 pg,q=open_city(touch)
 def press(key):
  if not touch:pg.keyboard.press(key);return
  pg.locator('#prompts [data-key="'+key+'"]').first.tap()
 def shot(tag):
  if '--shots' in sys.argv:pg.screenshot(path='.tmp/qa48/'+tag+str(touch)+'.jpg')
 def climb(direction,floor):
  pt=q('''let dir='''+str(direction)+''',r=project(-dir*L[p.lot].wing246*(.525+4*.31),dir*level527(4),door.z+hall484);[r.x,r.y,document.elementFromPoint(r.x,r.y)?.tagName]''');assert pt[-1]=='CANVAS',pt
  if touch:pg.touchscreen.tap(*pt[:2])
  else:pg.mouse.click(*pt[:2])
  got=q('arrive560()');assert got[:3]==[floor,0,0] and 100<got[3]<455,got
 try:
  a=q('''startWorld(newState(profile({age:39}),'free',opt.flags,false,8257));closeAll();rate=0;
  window.arrive560=()=>{let n=0;while(n++<460&&!ui.length&&(p.q.length||auto484))simulate(.05);return [L[p.lot]?.level246,p.q.length,frame54(0),n]};
  [homeLot().floors246.length,frame54(0),prompts().slice(0,3).some(r=>r[2]===enter560)]''');assert a==[4,0,True],a
  press('o');assert q('arrive560().slice(0,3)')==[0,0,0];shot('entry');climb(1,1);shot('return');climb(-1,0)
  q('''camYaw=0;Object.assign(p,door);frame54(0)''');pg.keyboard.down('s');q('''for(let i=0;i<20;i++)simulate(.05);0''');pg.keyboard.press('v');q('''for(let i=0;i<10;i++)simulate(.05);0''');pg.keyboard.up('s');a=q('arrive560()');assert a[:3]==[1,1,0],a;pg.keyboard.press('e');a=q('arrive560()');assert a[:3]==[1,0,0],a
  a=q('''let loaded=reload54();closeAll();const f=freeIndoor(-4,-1,p.lot);Object.assign(p,f);[loaded,frame54(0),dist(p,door)]''');assert a[:2]==[0,0] and a[2]>2,a
  down=pg.locator('#prompts [data-key="@down560"]');down.tap() if touch else down.click()
  a=q('arrive560()');assert a[:3]==[0,0,0],a
  press('e');assert q('''visitAt(homeLot());frame54(0);[p.lot,prompts()[0][1]]''')==['','Enter home'];press('e');assert q('p.lot===homeId()')
  if not touch:
   a=q('''exitLot();let counts=[0,0,0],bad=[];G.flags.approaches=false;
   for(let l of parcels.filter(l=>l.parcel.type==='house')){
    G.property.home=l.id;G.property.deeds[l.id]='house';applyTitles();visitAt(l);let o=prompts().find(r=>r[0]==='o');o?.[2]();counts[0]++;
    if(p.lot!==l.id||!hasAccess(l))bad.push(l.id+' entry');
    const can=!!prompts().find(t=>t[2]===up246);counts[1+Number(can)]++;
    if(can!==(l.floors246.length>1))bad.push(l.id+' levels');if(p.lot)exitLot();closeAll()
   }[counts,bad.slice(0,5)]''');print('House register',a);assert a==[[279,78,201],[]],a
  r=q('''closeAll();exitLot();G.property.home='home';applyTitles();visitAt(homeLot());G.h=.25;frame54(0);handleKey('e');let inFlat=p.lot;handleKey('e');returnFlat=[inFlat,p.lot,frame54(0)]'''.replace('returnFlat=',''));assert r==['home','',0],r
  print('PASS ·',touch,'curb O, doorstep E, stairs in both directions, handover while walking, upstairs after reload and late apartment entry')
 finally:pg.close()

if __name__=='__main__':
 try:run(False);run(True);assert not errors,errors
 finally:browser.close();pl.stop()
