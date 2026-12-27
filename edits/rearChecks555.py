"""Follow an actual street arrest into the back of the arresting officer's car."""
from escortChecks525 import BOOT,UNIT,ROOM,CHECKS,ESCORT,open_city,browser,pl,errors
import sys

def test(mobile):
 pg,q=open_city(mobile)
 def shot(n):
  if '--shots' in sys.argv:pg.wait_for_timeout(192);pg.screenshot(path='.tmp/qa47/'+n+str(mobile)+'.png')
 try:
  for script in (BOOT,UNIT,ROOM,CHECKS,ESCORT):q(script)
  b=q('''order523(-8);hands523();let i=0;while(!inFacility()&&i++<550)simulate(.05);
  window.patrol555=()=>tripsToStation.get(courtFor(p)?.id);let t=patrol555();[!!t?.staff384,t?.staff384?.f.name,t?.c.id,frame54(0)]''');print('Arrest',b);assert b[0] and not b[-1],b
  r=q('''let t=patrol555(),n=0;while(!t.load525&&n++<700)simulate(.05);while(t.load525<.56&&n++<765)simulate(.05);camYaw=t.c.a-1;camHold=3;let x=[!!t.driver,rear428(t.c,1),dist(t.staff384,p),t.load525,frame54(0)];x''');print('Rear hinge',r);shot('door');assert not r[0] and r[1] and .57<=r[2]<=2.02 and not r[-1],r
  r=q('''let a=reload54(),t=patrol555(),n=0;while(!t.driver&&n++<48)simulate(.05);let b=[a,t.staff384?.f.name,t.driver===p.f,t.c.vacant,frame54(0)];let v=reload54();b.push(v,patrol555()?.driver?.name===p.f.name);b''');assert r==[0,b[1],True,True,0,0,True],r
  s=q('''let n=0;while(!p.ride&&n++<380)simulate(.05);window.test555=()=>{const c=car();if(!c)return 'no car';camMode=1;camYaw=c.a;camHold=1;let roles=[];const was=occupant62;occupant62=(car,f,s,...args)=>{if(car===c)roles.push([f.name,s]);return was(car,f,s,...args)};let err=frame54(0);occupant62=was;let v=patrol555();return [c.id,driverOf(c).name,v?.driver===p.f,!!v?.staff384,booked555(c),rear454(c),!!atWheel(),$('dash').style.display,$('speed').hidden,err,roles,+(cos(c.a)*(CAM.eye[0]-c.x)+sin(c.a)*(CAM.eye[2]-c.z)).toFixed(3)]};test555()''');print('Passenger view',s);shot('rear');assert s[:11]==[b[2],b[1],True,False,True,1,False,'none',True,0,[[b[1],-1]]] and s[11]>.03,s
  h=q('''handleKey('f');handleKey('shift');openDrive(car());let a=[!!exchange,!!ui.length,!!p.ride];for(let i=0;i<20;i++)simulate(.05);[a,reload54(),test555()]''');print('Restored',h);assert h[0]==[False,False,True] and not h[1] and h[2][:11]==s[:11],h
  r=q('''camMode=0;let t=patrol555(),d=t.d,i=0;while(i++<4500&&d.stage==='transit')simulate(.05);[d.stage,G.stat.arrests,G.civic.cases.length,p.ride,frame54(0)]''');assert r==['holding',1,1,0,0],r
  print('PASS ·',mobile,'escort, officer at rear door then wheel, passenger cab, seat restored, single intake')
 finally:pg.close()

if __name__=='__main__':
 try:test(False);test(True);assert not errors,errors
 finally:browser.close();pl.stop()
