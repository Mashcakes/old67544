from cityChecks349 import open_city,pl,browser,errors
import sys

def run(touch):
 pg,q=open_city(touch);panel=pg.locator('#panel')
 def hit(name):
  b=panel.get_by_role('button',name=name,exact=True).first;b.tap() if touch else b.click()
 def shot(n):
  if '--shots' in sys.argv:pg.wait_for_timeout(130);pg.screenshot(path='.tmp/qa47/'+n+str(touch)+'.png')
 try:
  q('''G.flags.autonomy=G.flags.biology=G.flags.socialEvents=false;window.start556=()=>{closeAll();p.hp=62;p.bio.injury=17;const s=[...anchors552.values()].find(s=>!occupied552(s)&&clear552(s,p)&&dist(s.front,L.clinic)>265&&canStand(s.front));Object.assign(p,s.front,{lot:'',a:s.a,ride:0});sit552(s);if(!player552())throw Error('bench');player552().u=1;request201()};window.call556=()=>[p.down,waiting556(),!!player552(),!!seat244(),myCall201()?.q.phase,p.lot,frame54(0)];start556();0''');hit('Call ambulance')
  a=q('rate=0;call556()');print('Bench',a);shot('bench');assert a==[False,True,True,False,0,'',0],a
  a=q('''let err=reload54(),b=call556();handleKey('v');const old=coords(p);camYaw=p.a;key.w=true;for(let i=0;i<19;i++)simulate(.05);key.w=false;let v=myCall201();[err,b,call556(),dist(p,old),dist(v.q,p),!!v.q.seat556]''');print('Walk',a);assert a[0]==0 and a[1][2] and a[2]==[False,True,False,False,0,'',0] and a[3]>.4 and a[4:]==[0,False],a
  q("show('facility');rate=0;0");shot('call');assert q('fit349()')==0;hit('Follow crew')
  a=q('''rate=0;let v=myCall201();v.q.at=v.inbound.length-.04;simulate(.05);let b=call556();if(!v.q.phase)step201(v);rescueTick201(stageTime316(v)*.51,false);let d=call556();[b,d]''');print('Assessment',a);shot('assess');assert not a[1][0] and a[1][4]==1 and a[1][-1]==0,a
  r=q('''startWorld(newState(profile({age:33}),'parole',G.flags));rate=0;enter349('home');let f=roomFurniture().find(f=>f.k==='sofa');startSeat198(f);let n=0;while(!seat244()&&n++<750)simulate(.05);let b=!!seat244(),old=coords(p);dispatch201(p,'injury');rate=0;let d=call556(),k=dist(old,p);[b,d,k]''');print('Inside',r);shot('indoor');assert r==[True,[False,True,False,True,0,'home',0],0],r
  r=q('''let e=reload54(),b=call556();handleKey('v');handleKey('v');let n=0;while(p.lot&&n++<500)simulate(.05);[e,b,n,p.lot,p.down,frame54(0)]''');print('Exit',r);assert not r[0] and r[1][3] and r[2]<500 and r[3:]==['',False,0],r
  r=q('''startWorld(newState(profile({age:21}),'free',G.flags));closeAll();rate=0;Object.assign(p,{down:true,hp:0});dispatch201(p,'injury');rate=0;let a=coords(p);key.w=true;for(let i=0;i<15;i++)simulate(.05);key.w=false;[call556(),dist(a,p)]''');assert r==[[True,False,False,False,0,'',0],0],r
  print('PASS ·',touch,'ambulatory waiting, seat, on foot, assessment, interior, incapacitated control')
 finally:pg.close()

if __name__=='__main__':
 try:run(False);run(True);assert not errors,errors
 finally:browser.close();pl.stop()
