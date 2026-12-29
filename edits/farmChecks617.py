"""Tule Flats: walls, a full lap by car, routes, saves, field work, beds, prompts, and a boxed-in ambulance."""
from cityChecks349 import open_city,browser,pl,errors
import sys
def run():
 pg,q=open_city();pg.set_default_timeout(150000)
 q("G.flags.traffic=true;G.flags.streetLife=false;G.weather='Clear';G.h=9;if(p.lot)exitLot();closeAll();survey617();0")
 r=q("[solid(road(5),WORLD_MIN-100,.4),solid(FLATS617.x0-6,WORLD_MIN-100,.4),solid(road(5),FLATS617.z0-3,.4),solid(road(4),WORLD_MIN+1.85,.4),solid(road(5),WORLD_MIN+1.85,.4),solid(road(0),WORLD_MIN-20,.4)]")
 print('Walls: field, west, north, gate, fence, elsewhere',r);assert r==[False,True,True,False,True,True],r
 r=q("spine617.filter(t=>solid(t.x,t.z,1.2)).length");print('Blocked road points',r);assert r==0
 r=q("""(()=>{const c=makeCar(nextCarId(),0,road(4),road(EDGE)+6,0,'#c84');c.own=true;G.cars.push(c);sitIn(c);Object.assign(c,{x:spine617[0].x,z:spine617[0].z,a:spine617[0].a});let k=0,bumps=0,t=0,off=0;
  while(k<spine617.length-2&&t<200){const a=spine617[Math.min(k+3,spine617.length-1)],turn=cl(ad(c.a,angle(c,a)),-.09,.09),v=11*.05,was=coords(c);moveVehicle(c,sin(c.a+turn)*v,-cos(c.a+turn)*v,turn);if(dist(was,c)<v*.6)bumps++;while(k<spine617.length-1&&dist(c,spine617[k])<6)k++;off=Math.max(off,abs(frame617(c).offset));t+=.05}
  return [k,spine617.length,bumps,+t.toFixed(0),+off.toFixed(1),localLimit(c),roadLabel89(c)]})()""")
 print('Lap: reached, of, bumps, seconds, widest drift, limit, label',r);assert r[0]>=r[1]-2 and r[2]==0
 r=q("""(()=>{const c=car();Object.assign(c,{x:FARM617.x,z:FARM617.z,a:0,s:0});leaveCar(true);const a=[place617(c),checkCurb(c).reason||''];p.ride=0;Object.assign(p,at617(131,217.6),{lot:'',a:0});
  const w=routePath(freeFoot(coords(L.diner.entry)),coords(FARM617));const legs=w.every((t,i)=>!i||dist(t,w[i-1])<700);return [...a,w.length,dist(w.at(-1),FARM617)<3,legs,w.some(t=>flats617(t)),district(p.x,p.z)]})()""") if q("typeof routePath")=='function' else q("""(()=>{const c=car();Object.assign(c,{x:FARM617.x,z:FARM617.z,a:0,s:0});p.ride=0;Object.assign(p,at617(131,217.6),{lot:'',a:0});const w=route617(freeFoot(coords(L.diner.entry)),coords(FARM617)),b=route617(coords(FARM617),coords(L.diner.entry));return [place617(c),checkCurb(c).reason||'',w?.length,w&&dist(w.at(-1),FARM617)<3,!!b,w.some(t=>flats617(t)),district(p.x,p.z)]})()""")
 print('Yard, curb, route there and back',r);assert r[0]=='Second Mortgage Farm' and r[1]=='' and r[3] and r[4] and r[5] and r[6]=='Tule Flats'
 # Work, food, beds
 r=q("""(()=>{G.cash=200;G.h=9;const a=G.cash;shift618();let n=0;while(p.q.length&&n++<2000){simulate(.05);if(ui.length)closeAll()}return [G.cash-a,G.farm618.work===G.day,G.h,p.q.length]})()""");print('Shift: pay, logged, clock',r);assert r[0]>0 and r[1] and 11.9<r[2]<12.5
 r=q("""(()=>{G.cash=300;const v=G.pantry.veg||0;basket618('veg',8,4);const got=(G.pantry.veg||0)-v;plant618(0,'straw');plant618(1,'tomato');plant618(2,'chile');const f=G.farm618;
  G.weather='Clear';for(let d=0;d<3;d++){const day=G.day+d;f.beds[0].wet=day;if(d<1)f.beds[1].wet=day;farmDay618(day)}
  const ripe=ripe618(f.beds[0]),t={...f.beds[1]},dead=f.beds[2].dead||f.beds[2].dry;const c=G.cash;harvest618(0,true);return [got,ripe,t,dead,G.cash-c,f.beds[0]]})()""");print('Stand, ripe, dry bed, dead, sale',r);assert r[0]==4 and r[1] and r[4]==28 and r[5]is None
 r=q("""(()=>{closeAll();const cars=G.cars.filter(c=>c.own).map(c=>[c.id,c.x,c.z]);Object.assign(p,at617(131,217.6));saveGame('farm617',true);loadGame('farm617');closeAll();const c=G.cars.find(c=>c.id===cars.at(-1)[0]);return [flats617(p),+dist(p,at617(131,217.6)).toFixed(1),c&&+Math.hypot(c.x-cars.at(-1)[1],c.z-cars.at(-1)[2]).toFixed(1),G.farm618?.beds?.map(b=>b?.k||''),G.farm618?.work]})()""")
 print('Reload: still there, moved, car moved, beds',r);assert r[0] and r[1]<2 and (r[2] is None or r[2]<2) and r[3][1]=='tomato'
 r=q("(()=>{const s=[];for(const t of ['stand','work','beds']){show('farm618',{tab:t});s.push($('panel').textContent.length>80)}closeAll();G.heat=0;const a=[];prompts618(a);return [s,a.map(v=>v[1])]})()");print('Panel and prompt',r);assert all(r[0]) and r[1]
 pg.close()
def boxed():
 for name,js in (('parked car',"G.cars.push(makeCar(nextCarId(),0,s.x,s.z,s.a,'#777'))"),('person down',"const w=walkers.find(w=>!w.gone&&!w.lot&&!w.ride);Object.assign(w,{x:s.x,z:s.z});w.down=true;w.groundUntil=worldTime+1e5;w.recover=now()+99")):
  pg,q=open_city();pg.set_default_timeout(150000)
  r=q("""(()=>{G.flags.traffic=false;G.flags.streetLife=true;if(p.lot)exitLot();closeAll();Object.assign(p,freeFoot(coords(L.library.entry)),{lot:''});p.bio.injury=12;p.hp=60;dispatch201(p,'injury');const v=myCall201();let n=0;while(v.q.phase<3&&n++<9000){simulate(.05);if(ui.length)closeAll()}
   const e=roadSample(v.trip,8.4),s={x:e.x,z:e.z,a:e.a};{%s}n=0;while(v.q.phase===3&&n++<4000){simulate(.05);if(ui.length)closeAll()}return [v.q.phase>3,+(n*.05).toFixed(0)]})()"""%js)
  print('Ambulance boxed in by',name,r);assert r[0],r;pg.close()
if __name__=='__main__':
 try:run();boxed();assert not errors,errors;print('PASS · walls, lap, routes, work, stand, beds, reload, panel, boxed-in ambulance')
 finally:browser.close();pl.stop()
