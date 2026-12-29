"""Work a full ambulance run, then be the patient: every phase must end, by itself or by key."""
from cityChecks349 import open_city,browser,pl,errors
START='''(()=>{startWorld(newState(profile({age:34}),'free',{...G.flags,motives:false,accidents:false}));rate=0;closeAll();G.h=10;const l=L.clinic,c=placeVehicle(11,l);Object.assign(p,freeFoot(sideSpot(c,-1)),{lot:''});sitIn(c);startTask({type:'medical',n:'Mercy response',ride:c.id,steps:[stop316(c,L.%s,false),stop316(c,l,true)],time:185,fee:440});closeAll();window.C=c;window.to595=i=>{const e=i?bay557(C).here:curb201(C,L.%s.entry).here;Object.assign(C,{x:e.x,z:e.z,a:e.a,s:0});Object.assign(p,coords(C))};window.till=(f,n=2400)=>{let k=0;while(!f()&&k++<n)simulate(.05);return k<n};to595(0);return G.cash})()'''
def shift(touch,place,mode):
 pg,q=open_city(touch);pg.set_default_timeout(200000);cash=q(START%(place,place))
 assert q('till(()=>ask595())'),'question'
 two=q('prompts().map(a=>a[1])');right=q('case595(G.task)[2][0]');assert len(two)==2 and right in two,two
 if mode=='idle':assert q('till(()=>G.task.care595,500)'),'partner'
 else:
  k=q('prompts().find(a=>(a[1]===%r)===%s)[0]'%(right,'true' if mode=='right' else 'false'));q(f"handleKey('{k}');0")
 care=q('G.task.care595');assert care==(2 if mode!='right' else 1) or mode=='idle',care
 assert q('till(()=>G.task.load595)'),'load'
 q("for(let i=0;i<60;i++)simulate(.05);C.s=6;simulate(.05);0");assert q('C.s')==0,'moved with doors open'
 if mode=='wrong':
  # Save with the patient half way to the ambulance.
  r=q("saveGame('testStudio',true);startWorld(readState(store.json('testStudio')),true);closeAll();rate=0;C=G.cars.find(c=>c.id===G.task.ride);[G.task.i,G.task.load595,G.task.hold316>1,G.task.care595]");print('Reload',r);assert r==[0,True,True,2],r
 assert q('till(()=>G.task.i===1)'),'on board'
 q("G.task.elapsed=184.9;G.task.time=185;for(let i=0;i<60;i++)simulate(.05);0");assert q('!!G.task'),'timed out with a patient aboard'
 q('to595(1);0');assert q('till(()=>!G.task)'),'handoff';r=q("[current()?.id,G.cash,G.stat.medical,frame54(0),fit349()]");print(place,mode,two,r);assert r[0]=='run595' and r[1]==cash+440 and r[3:]==[0,0],r
 q("closeAll();if(car())leaveCar(true);till(()=>!p.ride,400);for(let i=0;i<30;i++)simulate(.05);0");assert q('!p.ride&&!C.loan&&!C.removed'),'unit returned'
 pg.close()
def patient(how):
 pg,q=open_city();pg.set_default_timeout(280000);q(START%('gym','gym'))
 q("G.task=null;p.ride=0;C.loan=false;Object.assign(p,coords(L.library.entry),{lot:''});p.bio.injury=12;p.hp=60;dispatch201(p,'injury');rate=0;0")
 if how=='walk':
  # Every step of the public call, in order and on time.
  r=q("(()=>{const seen=[];let n=0;while(myCall201()&&n++<9000){const f=myCall201().q.phase;if(seen.at(-1)?.[0]!==f)seen.push([f,+(n*.05).toFixed(0)]);simulate(.05);if(ui.length)closeAll()}return [seen,p.ward,!!careOf(p)?.stay]})()");print('Phases',r);assert [a[0] for a in r[0]]==[0,1,2,3,4] and r[1:]==[True,True],r
 else:q("till(()=>!myCall201(),9000);0")
 if how=='sleep':
  q("closeAll();fastFacility();0");r=q("[p.ward,p.lot,current()?.id,fit349()]");print('Sleep to discharge',r);assert r==[False,'','leave595',0],r
  q("closeAll();0")
 else:
  q("advance(careOf(p).stay+.02);simulate(.05);0");r=q("[p.ward,!!careOf(p).ready595,prompts().map(a=>a[1])]");print('Cleared',r);assert r[:2]==[True,True] and r[2][0]=='Sign out',r
  if how=='walk':
   q("handleKey('v');handleKey('e');0");assert q('current()?.id')=='leave595'
   b=q("$('panel').innerText.toUpperCase()");assert 'PULSE' in b and 'STILL OWED' in b,b
   q("[...$('panel').querySelectorAll('button')].find(b=>b.textContent.trim()==='Sign out').click();for(let i=0;i<20;i++)simulate(.05);0")
   r=q("[p.ward,p.lot,!!inFacility(),frame54(0)]");print('Signed out',r);assert r==[False,'clinic',False,0],r
   q('exitLot();0');assert q("p.lot===''&&dist(p,L.clinic.entry)<6")
  if how=='late':
   q("rate=0;till(()=>!p.ward,4000);0");r=q("[p.ward,p.lot]");print('Left it two hours',r);assert r==[False,'clinic'],r
  if how=='load':
   r=q("saveGame('testStudio',true);startWorld(readState(store.json('testStudio')),true);closeAll();rate=0;[p.ward,!!careOf(p)?.stay,inFacility(),p.lot]");print('Reload while cleared',r);assert r[0] is False and r[2] is False,r
 q("for(let i=0;i<100;i++)simulate(.05);0");assert q('!p.ward&&!p.down&&!p.inCare&&!myCall201()')
 pg.close()
if __name__=='__main__':
 try:
  shift(False,'gym','right');shift(True,'diner','wrong');shift(False,'library','idle')
  for h in ('walk','sleep','late','load'):patient(h)
  assert not errors,errors;print('PASS · three shifts, reload, timer, return, five phases, four ways home')
 finally:browser.close();pl.stop()
