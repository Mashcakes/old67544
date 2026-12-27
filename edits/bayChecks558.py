"""Render the station and an entire transfer using the same Rescue 350."""
from cityChecks349 import open_city,browser,pl,errors
import sys

def check(touch):
 pg,q=open_city(touch)
 def shot(label):
  if '--shots' in sys.argv:pg.wait_for_timeout(210);pg.screenshot(path='.tmp/qa47/'+label+str(touch)+'.png')
 try:
  r=q('''const l=L.clinic,c=fleet557()[0];G.flags.autonomy=G.flags.streetLife=G.flags.biology=false;Object.assign(p,freeFoot({x:l.x+2,z:l.z+18}),{a:0,lot:''});camMode=0;camYaw=0;camZoom=1.34;camPitch=.241;camHold=20;rate=0;$('toast').replaceChildren();$('banner').classList.remove('show');window.stage558=()=>{let v=myCall201()||body558(fleet557()[0]);return [v.c.id,layout434(v.c).front,v.q.phase,seat558(v,-1)?.name,seat558(v,1)?.name,frame54(0)]};stage558()''');print('Parked',r);assert r[1:]==[-1.826,-1,None,None,0];shot('mercy')
  r=q('''p.bio.injury=24;dispatch201(p,'injury');rate=0;rescueTick201(.65,false);$('banner').classList.remove('show');stage558()''');print('Boarding',r);shot('boarding');assert r[2:]==[0,None,None,0]
  r=q('''let v=myCall201();rescueTick201(.89,false);let crew=v.crew.map(f=>f.name);[crew,stage558()]''');print('Driving',r);shot('departure');assert r[1][3:5]==r[0] and not r[1][-1]
  # Let traffic and officers advance too: a frozen patrol across the route
  # is a real obstacle, not a reason to turn off lane clearance for EMS.
  for t,name in [(1,'aid'),(2,'load'),(3,'cab'),(4,'unload')]:
   k=q('''let v=myCall201(),n=0;while(n++<4400&&v.q.phase<'''+str(t)+''')simulate(.05);if([1,2,4].includes(v.q.phase))rescueTick201(stageTime316(v)*.5,false);v.side=v.q.phase===3;camHold=0;camMode=0;shot95=null;$('toast').replaceChildren();[n,stage558(),!!v.foot432,v.wait]''');print(name,k);shot(name);assert k[1][0:3]==[r[1][0],-1.826,t] and not k[1][-1] and k[1][3:5]==([r[0][0],None] if t==3 else [None,None]),k
  assert q('''let c=myCall201().c;rescueTick201(42,false);[c.id,!!myCall201(),state557(c),p.lot,frame54(0)]''')==[r[1][0],False,'Restocking','clinic',0]
  s=q('''startWorld(newState(profile({age:34}),'parole',G.flags));rate=0;let l=L.clinic,c=placeVehicle(11,l);Object.assign(p,freeFoot(sideSpot(c,-1)));sitIn(c);startTask({type:'medical',n:'Mercy response',ride:c.id,steps:[stop316(c,L.gym,false),stop316(c,l,true)],time:185,fee:440});camMode=1;camYaw=c.a;camHold=12;shot95=null;[frame54(0),seat558(body558(c),-1)===p.f,!!seat558(body558(c),1),c.unit557]''');shot('jobcab');assert s[:3]==[0,True,True]
  assert q('''const c=car();cancelTask();stepOut284(c,sideSpot(c,-1));[!!c.loan,state557(c),frame54(0)]''')==[False,'Restocking',0]
  print('PASS ·',touch,'depot, cab boarding, paired crew, stretcher, occupied bay, job and vehicle return')
 finally:pg.close()
if __name__=='__main__':
 try:check(False);check(True);assert not errors,errors
 finally:browser.close();pl.stop()
