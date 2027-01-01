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
  # Select the required shape explicitly: the starting draw changes as houses are added.
  a=q('''const g=newState(profile({age:39}),'free',opt.flags,false,8257);
  const l=parcels.find(a=>a.parcel.type==='house'&&a.apron&&a.floors246?.length===4);
  g.property.home=l.id;g.property.deeds[l.id]='house';furnish246(g,l);moveInParking(g);
  startWorld(g);closeAll();rate=0;
  window.arrive560=()=>{let n=0;while(n++<460&&!ui.length&&(p.q.length||auto484))simulate(.05);return [L[p.lot]?.level246,p.q.length,frame54(0),n]};
  [homeLot().floors246.length,frame54(0),prompts().slice(0,3).some(r=>r[2]===enter560)]''');assert a==[4,0,True],a
  press('o');assert q('arrive560().slice(0,3)')==[0,0,0];shot('entry');climb(1,1);shot('return');climb(-1,0)
  q('''camYaw=0;Object.assign(p,door);frame54(0)''');pg.keyboard.down('s');q('''for(let i=0;i<20;i++)simulate(.05);0''');pg.keyboard.press('v');q('''for(let i=0;i<10;i++)simulate(.05);0''');pg.keyboard.up('s');a=q('arrive560()');assert a[:3]==[1,1,0],a;pg.keyboard.press('e');a=q('arrive560()');assert a[:3]==[1,0,0],a
  a=q('''let loaded=reload54();closeAll();const f=freeIndoor(-4,-1,p.lot);Object.assign(p,f);[loaded,frame54(0),dist(p,door)]''');assert a[:2]==[0,0] and a[2]>2,a
  down=pg.locator('#prompts [data-key="@down560"]');down.tap() if touch else down.click()
  a=q('arrive560()');assert a[:3]==[0,0,0],a
  press('e');assert q('''visitAt(homeLot());frame54(0);[p.lot,prompts()[0][1]]''')==['','Enter home'];press('e');assert q('p.lot===homeId()')
  a=q('''camYaw=0;key.s=true;for(let n=0;n<16;n++)simulate(.05);key.s=false;for(let n=0;n<40;n++)simulate(.05);
  [p.q[0]?.live?.seg,prompts().find(r=>r[0]==='e')?.[2]===exitLot,prompts().some(r=>r[0]==='g'),frame54(0)]''');assert a==['in',True,True,0],a
  pg.locator('[data-stair527][data-key="e"]').tap() if touch else press('e')
  assert q("p.lot===''&&canStand(p,.31)")
  if not touch:
   a=q('''exitLot();let counts=[0,0,0],bad=[];G.flags.approaches=false;
   for(let l of parcels.filter(l=>l.parcel.type==='house')){
    G.property.home=l.id;G.property.deeds[l.id]='house';applyTitles();furnish246(G,l);visitAt(l);let o=prompts().find(r=>r[0]==='o');o?.[2]();counts[0]++;
    if(p.lot!==l.id||!hasAccess(l))bad.push(l.id+' entry');
    if(pathProblems(G.room.fs).cut||!footSegment(door,cellCenter(5,6),l.id))bad.push(l.id+' floor');
    const can=!!prompts().find(t=>t[2]===up246);counts[1+Number(can)]++;
    if(can!==(l.floors246.length>1))bad.push(l.id+' levels');if(p.lot)exitLot();closeAll()
    if(!l.apron)continue;
    Object.assign(p,freeFoot(l.apron));garageDoor212();handleKey('e');
    if(p.lot||!atShutter70()||!prompts().some(r=>r[2]===enter560))bad.push(l.id+' garage exit');
    garageDoor212();garageDoor212(true);if(p.lot!==l.id)bad.push(l.id+' garage entry');exitLot()
   }[counts,bad.slice(0,5)]''');print('House register',a);assert a==[[294,93,201],[]],a
  r=q('''closeAll();exitLot();G.property.home='home';applyTitles();visitAt(homeLot());G.h=.25;frame54(0);handleKey('e');let inFlat=p.lot;handleKey('e');returnFlat=[inFlat,p.lot,frame54(0)]'''.replace('returnFlat=',''));assert r==['home','',0],r
  q('''window.pace786=()=>{Object.assign(p,coords(L.pierBays));p.bio.stamina=p.need.energy=100;stride113=null;camYaw=PI/2;
  for(let i=0;i<8;i++)simulate(.05);const a=coords(p);for(let i=0;i<10;i++)simulate(.05);return [dist(p,a),p.bio.stamina]};0''')
  kb=pg.keyboard;kb.down('w');jog=q('pace786()');kb.down('Shift');sprint=q('pace786()');kb.up('Shift')
  kb.down('CapsLock');kb.down('CapsLock');kb.up('CapsLock');walk=q('pace786()');kb.down('ShiftRight');fast=q('pace786()');kb.up('ShiftRight');kb.up('w')
  assert 0<walk[0]<jog[0]<sprint[0] and abs(fast[0]-jog[0])<.01 and fast[1]>sprint[1],(walk,jog,fast,sprint)
  assert q('[reload54(),p.f.footPace749]')==[0,'walk'];kb.press('CapsLock');assert q("p.f.footPace749==='jog'")
  print('PASS ·',touch,'walk/jog/sprint, front entrance, stair hall, garage, upstairs after reload and late apartment entry')
 finally:pg.close()

if __name__=='__main__':
 try:run(False);run(True);assert not errors,errors
 finally:browser.close();pl.stop()
