"""Every speed passes the same time, in fewer steps, and reaches the same kind of town."""
from cityChecks349 import open_city,browser,pl,errors
def run():
 pg,q=open_city();pg.set_default_timeout(200000)
 r=q('[1,2,4,8].map(t=>[1/60,1/30,.05,.055].map(d=>steps602(t,d)))');print('Steps',r)
 assert r[0]==[1,1,1,1] and r[1]==[1,2,2,3] and r[2]==[2,3,4,5] and r[3]==[3,6,8,9],r
 q("G.flags.traffic=true;rate=0;Object.assign(p,freeFoot(coords(L.diner.entry)),{lot:''});closeAll();for(let i=0;i<100;i++){simulate(.05);if(ui.length)closeAll()};0")
 # Cost of the simulation in one 60 fps picture, old way and new way.
 t=q('''(()=>{const go=(times,n)=>{const a=performance.now();for(let f=0;f<60;f++)for(let i=0;i<n;i++){simulate(times/60/n);if(ui.length)closeAll()}return +((performance.now()-a)/60).toFixed(1)};return [2,4,8].map(x=>[go(x,x),go(x,steps602(x,1/60))])})()''');print('ms per picture at 2x 4x 8x, before and after',t)
 assert t[2][1]<t[2][0]*.7,t
 # The live loop: clock against the world at each speed.
 for s in (1,2,4,8):
  q(f'rate={s};window.a602=[worldTime,now()];0');pg.wait_for_timeout(1500);b=q('[(worldTime-a602[0]),(now()-a602[1])*60]');assert b[0]>0 and abs(b[1]/b[0]-1)<.03,(s,b)
 q('rate=0;0')
 # Driving flat out: same distance and no wall passed through at either step.
 d=q('''(()=>{const out=[];for(const n of [8,steps602(8,1/60)]){const c=G.cars.find(c=>c.own),l=roadLeg(-6,2,1),s=lanePoint(l,30);G.cars=[c];walkers=[];G.flags.traffic=false;Object.assign(c,{x:s.x,z:s.z,a:s.a,s:0,hp:100});sitIn(c);closeAll();camYaw=c.a;key.w=true;for(let f=0;f<22;f++)for(let i=0;i<n;i++)simulate(8/60/n);key.w=false;out.push([+dist(c,s).toFixed(1),+c.s.toFixed(1),solid(c.x,c.z,.3)]);c.s=0;p.ride=0}return out})()''');print('Drive',d)
 assert abs(d[0][0]-d[1][0])<d[0][0]*.08 and not d[1][2],d
 pg.close()
if __name__=='__main__':
 try:run();assert not errors,errors;print('PASS · step count, cost, clock, driving')
 finally:browser.close();pl.stop()
