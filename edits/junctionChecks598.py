"""A stopped car must not own a junction; a moving one still does."""
from cityChecks349 import open_city,browser,pl,errors
def run():
 pg,q=open_city();pg.set_default_timeout(120000)
 for name,state,limit in (('patrol on a call',"{ai:false,stand:true,response:true}",12),('given up',"{ai:true,stall:12,hp:0}",12),('crossing now',"{ai:true,s:4}",None)):
  r=q('''((state)=>{window.sig598??=signalColor;signalColor=()=>2;closeAll();p.ride=0;G.flags.traffic=true;G.flags.streetLife=G.flags.accidents=false;walkers=[];crossingLocks.clear();
   const l=roadLeg(-6,2,1),x=road(l.I),z=road(l.J),s=lanePoint(l,SPAN-26);const c=Object.assign(makeCar(nextCarId(),0,s.x,s.z,s.a,'#48a'),{ai:true,d:1,ix:l.I,iz:l.J,s:0,cruise:11});
   const u=Object.assign(makeCar(nextCarId(),8,x+7.6,z-7.6,0,'#fff'),{s:0,d:0,ix:l.I,iz:l.J},state);G.cars=[c,u];Object.assign(p,{x:s.x+30,z:s.z+40,lot:''});crossingLocks.set(l.I+':'+l.J,u);
   const busy=junctionBusy(c);crossingLocks.set(l.I+':'+l.J,u);if(u.s)return [busy,0,0];let t=0;for(;t<30;t+=.05){worldTime+=.05;trafficTick(.05);if(c.ix!==l.I||c.iz!==l.J)break}signalColor=sig598;return [busy,+t.toFixed(1),200-c.hp-100*(u.hp>0)-100*(u.hp<=0)]})(%s)'''%state)
  print(name,r)
  if limit:assert r[0] is False and r[1]<limit and r[2]==0,(name,r)
  else:assert r[0] is True,(name,r)
 pg.close()
if __name__=='__main__':
 try:run();assert not errors,errors;print('PASS · stopped units release the junction, moving ones keep it')
 finally:browser.close();pl.stop()
