"""Drivers go round obstructions and slow traffic, give way first, and towns keep moving."""
from cityChecks349 import open_city,browser,pl,errors
import sys
SET='''window.legs597={};for(let i=EDGE;i<9;i++)for(let j=EDGE;j<9;j++)for(const d of [1,2]){const l=roadLeg(i,j,d);if(!l||frontage88.has(l.key)||roadRun94(l))continue;const t=streetType89(Math.min(l.i,l.I),Math.min(l.j,l.J),!l.dx);(legs597[t]??=[]).push(l)}
window.sig597=signalColor;
window.log597=[];window.go597=(kind,what,start=20,opt={})=>{const l=legs597[kind][legs597[kind].length>>1],lane=avenue388(l)?1.94:travelLane;signalColor=()=>opt.red?0:2;G.flags.traffic=true;G.flags.streetLife=G.flags.accidents=false;G.weather=opt.rain?'Rain':'Clear';walkers=[];crossingLocks.clear();p.ride=0;
 const mk=(t,off,type=0,way=l)=>{const s=lanePoint(way,t,off);return Object.assign(makeCar(nextCarId(),type,s.x,s.z,s.a,'#48a'),{ai:true,d:way.d,ix:way.I,iz:way.J,s:0,cruise:11})};
 const b=mk(what==='slow'?40:62,lane+(what==='double'?1.1:0),what==='double'?5:0);if(what==='slow')b.cruise=opt.pace||4;else b.ai=false;if(what==='double')Object.assign(b,{stand:true,hazards:true});
 G.cars=[b];const c=mk(start,lane);while(c.id%3===0)c.id=nextCarId()+1000;c.s=start<40?8:0;G.cars.push(c);Object.assign(p,{x:c.x+60,z:c.z+60,lot:''});
 if(what==='mine'){b.own=true;Object.assign(p,coords(b),{ride:b.id})}
 const back=roadLeg(l.I,l.J,mod(l.d+2,4)),on=[];if(opt.oncoming)for(let k=0;k<opt.oncoming;k++){const o=mk(28+k*17,avenue388(back)?1.94:travelLane,0,back);o.s=10;G.cars.push(o);on.push(o)}
 let t=0,left=9,past=0,near=99,signal=0;for(;t<(opt.time||60);t+=.05){worldTime+=.05;trafficTick(.05);const at=alongLeg(l,c);if(blinking(c))signal=1;
  for(const o of on)if(!o.removed&&o.d===back.d&&o.ix===back.I&&o.iz===back.J&&abs(alongLeg(l,o)-at)<4.6)near=Math.min(near,abs(acrossLeg(l,o)-acrossLeg(l,c))-CAR[c.type].w);
  if(at>alongLeg(l,b)+5||c.ix!==l.I||c.iz!==l.J){past=1;break}left=Math.min(left,acrossLeg(l,c))}
 signalColor=sig597;p.ride=0;return [past,+t.toFixed(1),+left.toFixed(1),+near.toFixed(2),c.hp+b.hp+on.reduce((a,o)=>a+100-o.hp,0),signal]};0'''
def streets():
 pg,q=open_city();pg.set_default_timeout(280000);q(SET);kinds=q('Object.keys(legs597)')
 for k in kinds:
  row=[q(f"go597('{k}','{w}',{s})") for w,s in (('parked',20),('parked',53),('double',20),('double',53),('slow',20))];print(k,[(r[1],r[2]) for r in row])
  for r in row:assert r[0]==1 and r[1]<16 and r[4]==200,(k,row)
  assert row[0][5]==1 and row[4][5]==1,('signals',k,row)
 a=q("go597('local','parked',20,{oncoming:3})");print('Oncoming traffic first',a);assert a[0] and a[3]>.25 and a[4]==200,a
 a=q("go597('local','slow',20,{oncoming:3})");print('Slow car, oncoming',a);assert a[3]>.25 and a[4]==200,a
 a=q("go597('local','slow',20,{pace:7.4,time:14})");print('Not much slower: follow',a);assert a[2]>2.8,a
 a=q("go597('local','parked',20,{rain:true})");print('Rain',a);assert a[0] and a[4]==200,a
 a=q("go597('local','mine',20)");print('Player stopped in the lane',a);assert a[0] and 7<a[1]<40 and a[4]==200,a
 # A queue at a red light is a queue.
 r=q('''(()=>{const l=legs597.local[legs597.local.length>>1];signalColor=()=>0;walkers=[];crossingLocks.clear();G.cars=[];for(let k=0;k<4;k++){const s=lanePoint(l,SPAN-20-k*9);G.cars.push(Object.assign(makeCar(nextCarId(),0,s.x,s.z,s.a,'#48a'),{ai:true,d:l.d,ix:l.I,iz:l.J,s:0,cruise:11}))}Object.assign(p,{x:G.cars[0].x+60,z:G.cars[0].z+60});let left=9;for(let i=0;i<500;i++){worldTime+=.05;trafficTick(.05);for(const c of G.cars)left=Math.min(left,acrossLeg(l,c))}signalColor=sig597;return [+left.toFixed(1),G.cars.every(c=>c.hp===100),G.cars.map(c=>+(SPAN-alongLeg(l,c)).toFixed(0))]})()''');print('Red light queue',r);assert r[0]>2.8 and r[1] and r[2][0]>9,r
 pg.close()
def town(seeds,mins=4):
 for seed in seeds:
  pg,q=open_city();pg.set_default_timeout(290000)
  r=q('''(([seed,mins])=>{startWorld(newState(profile({age:31}),'free',{...opt.flags,traffic:true,weather:false,autonomy:false,motives:false,biology:false,aging:false,rent:false,accidents:false,approaches:false,socialEvents:false},false,seed));closeAll();rate=0;G.h=11;const rr=rng(seed*77+5);Math.random=()=>rr(0,1);Object.assign(p,freeFoot(coords(L.diner.entry)),{lot:''});let passes=0;const set=around597.set.bind(around597);around597.set=(c,m)=>{passes++;return set(c,m)};
   const w=new Map();let worst=0,sp=0,n=0;for(let i=0;i<mins*1200;i++){simulate(.05);if(ui.length)closeAll();p.hp=100;if(i%%4)continue;for(const c of G.cars){if(!c.ai||c.removed||c.patrol||dist(c,p)>190)continue;n++;sp+=abs(c.s);const v=w.get(c)||{t:0,x:c.x,z:c.z};if(Math.hypot(c.x-v.x,c.z-v.z)>1.5)Object.assign(v,{t:0,x:c.x,z:c.z});else v.t+=.2;w.set(c,v);worst=Math.max(worst,v.t)}}return [+worst.toFixed(0),+(sp/n).toFixed(1),passes]})(%s)'''%([seed,mins]));print('Town',seed,'longest halt s, mean m/s, passes',r,flush=True);assert r[0]<45 and r[1]>5.5,r
  pg.close()
if __name__=='__main__':
 try:streets();town([int(a) for a in sys.argv[1:]] or [2,8]);assert not errors,errors;print('PASS · five street types, gaps, signals, rain, player, red light, whole towns')
 finally:browser.close();pl.stop()
