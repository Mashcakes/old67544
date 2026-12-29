"""Take actual parked cars on the city clock: bystanders, an owner's day, returning it, patrols and a save."""
from cityChecks349 import open_city,browser,pl,errors
SET='''window.start594=(h=11,seed=164)=>{startWorld(newState(profile({name:'Lane',age:31}),'free',{...opt.flags,traffic:false,weather:false,autonomy:false,motives:false,biology:false,aging:false,rent:false,socialEvents:false,approaches:false,accidents:false},false,seed));rate=0;closeAll();G.h=h;};
window.pick594=(home,n=0)=>G.cars.filter(c=>!c.own&&!c.ai&&!c.stand&&!c.removed&&!c.loan&&c.type<8&&!occupiedCar(c)&&(zoneCode(idx(c.x),idx(c.z))==='R')===home)[n];
window.take594=(c,alone=true)=>{if(alone){for(const w of walkers)if(dist(w,c)<60)w.gone=true;for(const v of G.cars)if(v!==c&&dist(v,c)<60&&(v.ai||v.patrol||v.stand))v.removed=true;for(const id of G.house.concat(Object.keys(G.people)))if(G.people[id]!==p&&dist(G.people[id],c)<60)G.people[id].x+=400}
 Object.assign(p,freeFoot(sideSpot(c,-1)),{lot:'',ride:0});sitIn(c);closeAll();return c};0'''
def city():
 pg,q=open_city();pg.set_default_timeout(280000);q(SET);return pg,q
def owner():
 pg,q=city()
 try:
  a=q("(()=>{start594(11);const c=take594(pick594(true));window.c594=c;const t=c.theft594;return [c.stolen,G.heat,G.local.log.length,G.local.bolos.length,+(t.at-now()).toFixed(2),t.told]})()")
  print('Nobody saw',a);assert a[0] and not any(a[1:4]) and .2<a[4]<22 and a[5]==0,a
  b=q("(()=>{const c=c594,t=c.theft594;Object.assign(c,lanePoint(roadLeg(3,-6,1),50));Object.assign(p,coords(c));saveGame('testStudio',true);startWorld(readState(store.json('testStudio')),true);closeAll();rate=0;const k=G.cars.find(v=>v.id===c.id);window.c594=k;return [k.stolen,k.theft594.at===t.at,p.ride===k.id]})()");assert all(b),b
  c=q("""(()=>{const t=c594.theft594;p.need.food=p.need.water=100;advance(Math.max(0,t.at-now()-.05));const early=G.local.log.filter(e=>e.kind==='Stolen vehicle').length;advance(.1);for(let i=0;i<9;i++)advance(.1);const e=G.local.log.find(e=>e.kind==='Stolen vehicle'),b=G.local.bolos.find(b=>b.carId===c594.id);
   return [early,e?.reported,e&&+dist(e,t).toFixed(1),e?.statements.map(s=>[s.name===driverOf(c594).name,s.person,s.outfit,s.vehicle]),!!b,b?.person||'',!!b?.outfit,G.heat,G.warrant.identified,G.stat.crimes||0]})()""")
  print('Owner calls',c);assert c[0]==0 and c[1] and c[2]<1 and c[3]==[[True,False,False,True]] and c[4] and c[5]=='' and not c[6] and c[7]==0 and not c[8] and not c[9],c
  d=q("""(()=>{const u=G.cars.find(v=>v.patrol&&!v.removed)||G.cars.find(v=>v.type===8);const see=(ride)=>{clearHeat();const s=localPoint(p,0,14);Object.assign(u,{x:s.x,z:s.z,a:angle(s,p),ai:true,patrol:true,removed:false,s:0,stand:false,vacant:false,response:false,pursuit:false});for(let i=0;i<40&&!G.heat;i++){worldTime+=.05;u.s=0;Object.assign(u,{x:s.x,z:s.z,a:angle(s,p)});patrolTick(.05)}return G.heat};
   const inCar=see();clearHeat();p.ride=0;Object.assign(p,freeFoot(localPoint(c594,-40,30)));const foot=see();clearHeat();police=[];return [inCar,foot]})()""")
  print('Patrol sees the car / the person on foot',d);assert d[0]>0 and d[1]==0,d
  e=q("""(()=>{const t={...c594.theft594};Object.assign(p,coords(L.stadium));for(const v of G.cars)if(v!==c594&&dist(v,t)<7)v.removed=true;advance(8);theftTick594(true);return [c594.stolen,!!c594.theft594,+dist(c594,t).toFixed(1),G.local.bolos.some(b=>b.carId===c594.id),frame54(0)]})()""")
  print('Recovered',e);assert e==[False,False,0,False,0],e
 finally:pg.close()
def returned():
 pg,q=city()
 try:
  a=q("(()=>{start594(10);const c=take594(pick594(false,2)),t={...c.theft594};Object.assign(c,{x:t.x+200});Object.assign(p,coords(c));theftTick594(true);const out=!!c.theft594;Object.assign(c,{x:t.x+3,z:t.z});p.ride=0;Object.assign(p,freeFoot(sideSpot(c,-1)));theftTick594(true);const n=G.local.log.length;advance(20);return [out,c.stolen,!!c.theft594,G.local.log.slice(n).filter(e=>e.kind==='Stolen vehicle').length]})()")
  print('Put back in time',a);assert a==[True,False,False,0],a
 finally:pg.close()
def spread():
 pg,q=city()
 try:
  r=q("""(()=>{const out={};for(const [k,h,home] of [['home 2am',2,true],['home 11am',11,true],['town 9am Mon',9,false],['town 11pm',23,false]]){start594(h);G.day=1;const l=G.cars.filter(c=>!c.own&&!c.ai&&c.type<8&&(zoneCode(idx(c.x),idx(c.z))==='R')===home);const w=l.map(c=>wait594(c,c)).sort((a,b)=>a-b);out[k]=[w.length,w[0],w[w.length>>1],w.at(-1)].map(x=>+x.toFixed(2))}return out})()""");print('Hours until the owner notices',r)
  assert r['town 11pm'][1]>6 and 4<r['home 2am'][2]<7.1 and r['home 11am'][3]<=6 and all(v[1]>=0 and v[3]<24 for v in r.values()),r
  w=q("""(()=>{let calls=0,kinds=new Set,twice=0;const N=60;for(let i=0;i<N;i++){start594(12,300+i);const c=pick594(false,i%5);const near=walkers.filter(w=>!w.gone&&!w.down).slice(0,4);near.forEach((w,j)=>Object.assign(w,freeFoot(localPoint(c,(j%2?5:-5),4+j)),{lot:''}));take594(c,false);const l=G.local.log.filter(e=>e.carId===c.id);if(l.length){calls++;l.forEach(e=>kinds.add(e.kind))}
    if(i<12&&l.length){for(let k=0;k<4;k++)advance(6);const all=G.local.log.filter(e=>e.carId===c.id&&/Stolen|Unowned/.test(e.kind));if(all.filter(e=>e.reported).length>1)twice++}}return [calls,N,[...kinds],twice]})()""")
  print('Four passers-by at noon',w);assert 1<=w[0]<=30 and w[2]==['Unowned vehicle'] and w[3]==0,w
 finally:pg.close()
if __name__=='__main__':
 try:owner();returned();spread();assert not errors,errors;print('PASS · unseen theft, owner report, save, plate only, patrol, recovery, return, bystanders')
 finally:browser.close();pl.stop()
