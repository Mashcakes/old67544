"""Walk real steps in an occupied diner, a queue and a blocked doorway."""
from cityChecks349 import open_city, browser, pl, errors
import sys

TRIAL='''const rng520=rng(4033);Math.random=()=>rng520(0,1);
startWorld(newState(profile({name:'Casey',age:33}),'free',{...opt.flags,streetLife:false,traffic:false,autonomy:false,motives:false,weather:false,rent:false},false,4033));rate=0;
G.h=12;G.weather='Clear';delete G.front72;trafficTick(.05);walkers=[];near136.length=0;
window.room520=(lot)=>{
 enter349(lot);closeAll();guests=[];
 for(const w of people())if(w!==p&&w.lot===lot)w.lot='';
 Object.assign(p,{x:-5,z:4.4});
};
window.walk520=(f=G.people.nia.f,dt=.05,unit=false,remove=0,speed=2.49)=>{
 const lot=p.lot,lib=lot==='library',a={f,...cellCenter(...(lib?[5,0]:[10,1])),lot,ph:0,a:0,unit:unit?42:0};
 const end=cellCenter(...(lib?[10,1]:[0,0])),place=lib?cellCenter(5,1):{x:0,z:-2};
 let change=0,last,onward=0,wait=0,near=9,bad=0,fast=0,n=0,when=-1;
 const b=G.people.june;Object.assign(b,place,{lot,ride:0,seated:false,gone:false,ward:0,down:false});
 if(!lib)Object.assign(G.people.nolan,{x:2.6,z:-.65,lot,ride:0,seated:false,gone:false,ward:0,down:false});
 const bodies=[p,...guests,b,...(lib?[]:[G.people.nolan])];
 while(n++<Math.ceil(21/dt)&&dist(a,end)>.23){
  if(n===remove){when=dist(a,end);b.lot='';for(const v of guests)v.gone=true}
  worldTime+=dt;const before=coords(a);
  if(!walkToward(a,end,dt,speed,.23))break;
  if(a.path!==last){last=a.path;change++}
  const travel=dist(a,before);fast=Math.max(fast,travel/(dt*speed*walkRate(a.f)));
  if(travel<.001)wait++;else if(n<remove)onward+=travel;
  if(indoorBlocked(a.x,a.z,.309,lot)||inside381(a,lot)||!footSegment(before,a,lot,.301))bad++;
  for(const v of bodies)if(v.lot===lot&&!v.gone)near=Math.min(near,dist(a,v));
 }
 return [n,change,wait,+dist(a,end).toFixed(3),+near.toFixed(4),bad,+fast.toFixed(4),dist(b,place),+when.toFixed(2),+onward.toFixed(2)]
};room520('diner');0'''


def test():
 pg,q=open_city()
 try:
  q(TRIAL)
  sample=q('walk520()');print('Diner · steps / plans / waits / remaining / clearance / hits / max speed ratio / displaced',sample[:8]);
  runs=q('''let rows=[];for(let a of people())for(const dt of [.02,.033,.05,.08])rows.push([a.id,dt,...walk520(a.f,dt)]);rows''')
  bad=[x for x in runs if x[5]>.231 or x[6]<.6319 or x[7] or x[8]>1.001 or x[9]]
  print('Diner · gaits',len(runs),'issues',len(bad),bad[:3]);assert not bad
  v=q('''let tests=[1.62,2.12,2.49,2.75,3.1,4.14].flatMap(s=>[walk520(G.people.nia.f,.05,false,0,s),walk520(G.people.nia.f,.05,true,0,s)]);[tests,frame54(0)]''')
  assert v[1]==0 and all(x[3]<=.231 and x[4]>=.6319 and not x[5] and x[6]<=1.001 and not x[7] for x in v[0]),v
  lib=q('''room520('library');let single=[false,true].map(o=>walk520(G.people.nia.f,.05,o,124));
  let all=[false,true].map(o=>{guests=[-1,1].map(dx=>({...cellCenter(5,1),x:dx*.77,lot:p.lot}));return walk520(G.people.nia.f,.05,o,124)});guests=[];[single,all,gl.getError()]''');print('Library · one bystander / closed queue then cleared',lib)
  assert not lib[2] and all(x[3]<=.231 and x[4]>=.6319 and not x[5] and x[6]<=1.001 and not x[7] for x in lib[0]+lib[1]),lib
  assert all(x[2]>84 and x[8]>5 and x[9]<1.6 for x in lib[1]),lib
  limits=q('''const a={lot:p.lot,...cellCenter(5,0),path:[cellCenter(10,1)]};
  const suite={cells:new Set([tile262({i:5,j:1})]),doors:[]};p.q=[{where:p.lot,room333:suite,elapsed:.5}];
  const closed=!bypass520(a,a.path[0],.2,[]);p.q=[];const open=!!bypass520(a,a.path[0],.2,[]);
  room520('station');const u={lot:p.lot,...door,path:[{x:5.2,z:-1.95}]};[closed,open,!bypass520(u,u.path[0],.23,[]),frame54(0)]''');assert limits==[True,True,True,0],limits
  print('PASS · no shortcut through people or furniture, no displacement, wait and restart, visitor and officer')
 finally:pg.close()

if __name__=='__main__':
 try:test();assert not errors,errors
 finally:browser.close();pl.stop()
