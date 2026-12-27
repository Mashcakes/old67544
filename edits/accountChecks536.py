"""Live accounts, including the observer who missed the start, custody and reloading."""
from responseChecks531 import BOOT,UNIT,SETUP,open_city,browser,pl,errors
import sys

CASES='''window.jump44=(ticks,t=.05)=>{while(ticks-->0)simulate(t)};
window.part44=(n,reply='e',fail=false,interpose='')=>{
 start531('shove',-11,true);let b=G.people.kai;
 if(interpose==='before'){
  Object.assign(b,localPoint(p,0,.54));if(ready530(scene))throw Error('through person');
  handleKey('e');if(scene?.event||strike515)throw Error('struck too early');Object.assign(b,localPoint(p,-1.75,1.14))
 }
 handleKey('e');if(interpose==='after')Object.assign(b,localPoint(p,0,.54));jump44(n);
 if(fail){b.down=true;simulate(.05)}
 const state=()=>{const t=tripsToStation.get(1);return [scene?.stage,!!interview531,(responseWalker||t?.staff384)?.f.name,localUnit?.id||t?.c.id,!!t?.approach384,!!G.local.log[0]?.follow521]};
 const was=state(),gl1=reload54(),after=state();if(!interview531)wait531test();
 if(interview531){if(reply==='away')Object.assign(p,localPoint(p,-14,0));else if(reply)handleKey(reply)}
 let tick=0;while(tick++<550&&(interview531||tripsToStation.get(1)?.approach384))simulate(.05);
 const e=G.local.log[0],d=courtFor(G.people.nia),w=e.statements.find(w=>w.id==='kai');
 return [n,reply,JSON.stringify(was)===JSON.stringify(after),e.method536,!!w.filed,!!w.failed,d?.basis,!!e.defended530,tick,gl1,frame54(0),G.civic.cases.length,G.heat,G.stat.crimes||0,G.local.bolos.length,!!interview531]
};
window.partial44=(reply,load=false)=>{
 start531('shove',0,false);handleKey('e');const u=unit521({x:p.x,z:p.z-11},PI),k=G.people.kai;
 Object.assign(k,localPoint(p,-1.9,1.2),{lot:'',down:false,visit:now()+1,pause:worldTime+13,a:PI});Object.assign(relation('kai'),{trust:45,met:true,tension:0});
 jump44(7);const line=personalLine(k);if(load)reload54();const [asked,orders,heat]=wait531test();
 if(!interview531?.ask536)throw Error('expected voluntary request');
 if(reply){handleKey(reply);jump44(205)}const e=G.local.log[0];
 return [asked,orders,heat,e.statements.filter(w=>w.last536&&!w.person&&!w.outfit).length,line,!!e.resolved,!!e.statement531,G.heat,G.civic.cases[0]?.basis,frame54(0)]
};0'''

def run(touch):
 pg,q=open_city(touch)
 try:
  for s in (BOOT,UNIT,SETUP,CASES):q(s)
  if not touch:
   rows=q('''[10,44,85,117,245,379,452,471,494].map(n=>part44(n)).concat([part44(45,'e',true),part44(30,'e',false,'before'),part44(24,'e',false,'after'),part44(162,'away'),part44(140,''),part44(130,'8')])''')
   print('Reload',rows[:1],rows[4:5],rows[-2:]);
   for i,a in enumerate(rows):
    added=i<6 or 9<=i<12
    assert a[2] and (a[3]=='scene')==added and a[4:6]==[i!=9,i==9] and a[6]==4+int(added)-int(i==9) and a[7]==(i!=11) and a[8]<550 and a[9:]==[0,0,1,0,0,0,False],a
   other=q('''start531('shove',-11,true);const v=G.local;v.bolos.push({id:732,kind:'Unrelated report',area:'Downtown',person:'kai',at:now(),until:now()+4,level:1,carId:0,...coords(p)});handleKey('e');wait531test();handleKey('8');jump44(125);let e=v.log[0];const open=allowed396(e),d={event:e.id,topic:'statement',safe:true,note:'I was walking home from the library.',occur:e.at};let once=record396({},d),twice=allowed396(e),doc=personalReports();reload54();e=G.local.log[0];[open,once,twice,e.method536,e.statements.filter(v=>v.id===p.id).length,G.local.bolos.map(t=>t.id),G.civic.cases.length,doc.includes('at the desk'),frame54(0)]''');print('Desk / unrelated',other);assert other==[True,True,False,'desk',1,[732],1,True,0],other
  partial=q('''['e','8'].flatMap(k=>[partial44(k,false),partial44(k,true)])''');print('Late witnesses',partial[0],partial[3]);
  for n,r in enumerate(partial):assert r[:4]==[True,0,0,2] and 'only saw the end' in r[4] and r[5:]==[n<2,n<2,0,2 if n<2 else None,0],r
  assert not q('partial44("",true);frame54(0)')
  for w,h in ([(375,812),(320,568),(667,375),(915,412),(390,844)] if touch else [(1280,760),(820,564)]):
   pg.set_viewport_size({'width':w,'height':h});pg.wait_for_timeout(125);a=q('''frame54(0);const box=$('incoming'),r=box.getBoundingClientRect();[box.hidden,r.left,r.right,r.bottom,box.scrollWidth-box.clientWidth]''');assert not a[0] and a[1]>=0 and a[2]<=w+1 and a[3]<=h+1 and a[4]<2,a
   if '--shots' in sys.argv:pg.screenshot(path=f'.tmp/qa44/ask-{w}.png')
  if touch:pg.locator('#incoming [data-key="e"]').tap()
  else:pg.keyboard.press('e')
  a=q('''jump44(165);let e=G.local.log[0];[e.method536,G.heat,!!e.resolved,!!interview531,G.civic.cases.length,frame54(0)]''');assert a==['scene',0,True,False,1,0],a
  print('PASS · contact, postponed and interrupted statements, no duplicate charges',touch)
 finally:pg.close()

if __name__=='__main__':
 try:
  for mobile in (False,True):run(mobile)
  assert not errors,errors
 finally:browser.close();pl.stop()
