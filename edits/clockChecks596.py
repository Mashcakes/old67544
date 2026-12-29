"""The city clock and the world keep the same ratio at every speed."""
from cityChecks349 import open_city,browser,pl,errors
RUN='''window.pace596=(setup)=>{closeAll();if(p.lot)exitLot();p.ride=0;p.q=[];p.bio.injury=0;setup();const out=[];for(const r of [1,2,4,8]){rate=r;const w=worldTime,n=now();for(let i=0;i<30*r;i++){simulate(.05);if(ui.length)closeAll()}out.push(+((now()-n)*60/(worldTime-w)).toFixed(3))}rate=0;return out};0'''
def run():
 pg,q=open_city();pg.set_default_timeout(200000);q(RUN);q("G.flags.accidents=false;0")
 even=lambda a:max(a)-min(a)<.03
 base=q("pace596(()=>{})");print('Street',base);assert even(base) and .95<base[0]<1.05,base
 home=q("pace596(()=>enter349('home',18))");print('Home',home);assert even(home),home
 for v in ('court','diamonds','pitch','stadium','icePark','flagField'):
  a=q("pace596(()=>{const f=dayFixture('%s');G.h=f.hour+.3;Object.assign(p,freeFoot({x:L['%s'].x+60,z:L['%s'].z+40}),{lot:''})})"%(v,v,v));print('Beside',v,a)
  assert a[0]<.1 and all(.9<x<1.1 for x in a[1:]),(v,a)
 d=q("pace596(()=>{const f=dayFixture('court');G.h=f.hour+.3;const c=G.cars.find(c=>c.own);Object.assign(c,lanePoint(roadLeg(2,1,1),30),{s:0});sitIn(c);closeAll()})");print('Parked in a car at a game',d);assert all(.9<x<1.1 for x in d[1:]),d
 m=q("(()=>{const f=dayFixture('court');G.h=f.hour+.3;const c=car();Object.assign(c,{x:L.court.x+70,z:L.court.z+40});Object.assign(p,coords(c));c.s=9;const a=cityRate63(fixture408());c.s=0;return [!!fixture408(),+(a*60).toFixed(2)]})()");print('Driving past at 1x',m);assert m==[True,1],m
 e=q("pace596(()=>{G.h=9;Object.assign(p,coords(L.library.entry));p.bio.injury=12;dispatch201(p,'injury')})");print('Ambulance call',e);assert even(e),e
 pg.close()
if __name__=='__main__':
 try:run();assert not errors,errors;print('PASS · street, home, six venues, car, ambulance call')
 finally:browser.close();pl.stop()
