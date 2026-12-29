"""Field response and the on-duty ambulance. Every handoff must settle once."""
from filmChecks import city,browser,pl,errors
import sys
setup='''closeAll();G.flags.biology=G.flags.motives=G.flags.socialEvents=G.flags.autonomy=G.flags.traffic=false;G.flags.weather=false;trafficTick(.05);visitAt(L.home);closeAll();G.weather='Clear';opt.tips=opt.bubbles=false;rate=0;
window.sh316=(ph,ang=0,age=0,inside=false)=>{let v=myCall201();if(!v)return null;
 for(let i=0;i<4e3&&v.q.phase<ph;i++)rescueTick201(.05,false);
 if(age>0&&age<1)age*=stageTime316(v);if(age>v.q.age)rescueTick201(age-v.q.age,false);
 v.side=inside;camMode=0;camYaw=v.c.a+ang;camHold=102;camPitch=.187;camZoom=.818;shot95=null;rate=0;$('toast').innerHTML='';$('banner').classList.remove('show');
 return [v.q.phase,frame54(0),v.q.contact,v.q.radio,v.crew.map(a=>a.name),gl.getError()]};'''
def call():
 a,q=city((1002,633));a.set_default_timeout(3400)
 try:
  first=q(setup+'''p.bio.injury=28;body120(p).parts[4].pain=84;dispatch201(p,'injury');sh316(0)''');assert first[0]==0 and not first[-1],first
  for i,par in enumerate(['1,.8,.66','2,.76,.77','3,1.76,4','3,2.86','3,0,4,true','3,0,4']):
   r=q('sh316('+par+')');assert r==[int(par[0]),0,i>0,i>1,first[4],0],r
   if '--shots' in sys.argv:a.wait_for_timeout(178);a.screenshot(path=f'.tmp/emsN{i}.jpg',quality=89)
  r=q('''let d=myCall201().q;let g=reload54(),v=myCall201();show('facility');[d.unit316===v.q.unit316,g,v.crew.map(e=>e.name),v.q.phase,v.crew.every(x=>$('panel').innerText.includes(x.name)),G.cash,G.cars.filter(c=>c.ems201).length]''');assert r==[True,0,first[4],3,True,8500,1],r
  # This harness advances the ambulance separately; a coach at a crossing
  # can stay parked for the entire sweep. Exercise the actual dispatch UI.
  phase,hold=q('''closeAll();sh316(4);const v=myCall201();if(v?.wait>=6)show('facility');[v?.q.phase,v?.wait]''')
  if phase==3:
   assert hold>=6
   a.get_by_role('button',name='Request alternate access').first.click()
   a.get_by_role('button',name='Take detour').first.click()
   assert q('rate=0;myCall201()?.q.chart319.divert')
  r=q('''rescueTick201(31,false);frame54(0);let m=careOf(p),a=G.cash,k=reload54();let b=careOf(p);[m?.stay>0,!!myCall201(),p.lot,k,8500-a===m?.cost-share610(m),a===G.cash,b?.review220,planItems(b).filter(x=>x[0].includes('Ambulance')).length]''');assert r==[True,False,'clinic',0,True,True,True,1],r
  print('PASS · same crew across assessment, loading, transport, bay camera and reload; one ward handoff and bill')
 finally:a.close()
def shift():
 a,q=city((909,637))
 try:
  r=q(setup+'''const c=G.cars.find(c=>c.type===11&&!c.response);p.ride=c.id;c.loan=true;c.s=0;const rows=[stop316(c,L.gym,false),stop316(c,L.clinic,true)];startTask({type:'medical',n:'Mercy response',ride:c.id,steps:rows,time:185,fee:440});
  window.pullUp316=()=>{let c=car(),s=stepGoal();Object.assign(c,coords(s));Object.assign(p,coords(s));c.s=0;return active316(c).a.f.name};window.till595=f=>{let n=0;while(!f()&&n++<1500)taskTick(.05);return n<1500};
  let patient=pullUp316();for(let i=0;i<42;i++)taskTick(.05);c.s=4;taskTick(.1);const hold=G.task.hold316;c.s=0;for(let i=0;i<61;i++)taskTick(.05);let e=frame54(0);[hold,patient,e,reload54(),G.task?.i,!!car(),G.task.hold316]''');assert r[0]==0 and r[2:6]==[0,0,0,True] and r[6]>2.9,r
  # Stage 595 replaced the six-second timer: assess, answer, load, drive, hand over.
  t=q('''let a=pullUp316();const ok=[till595(()=>ask595())];answer595(G.task.serial273%2?1:0);ok.push(till595(()=>G.task.i===1));let s=G.task,ph=active316(car()).q.phase;pullUp316();for(let i=0;i<52;i++)taskTick(.05);let n=frame54(0);ok.push(till595(()=>!G.task));closeAll();let k='gems'+s.serial273,m=careOf(k);let cash=G.cash;[a,ph,n,!!G.task,G.stat.medical,!!m?.ambulance201,recordOf(k)?.name,cash>8500,reload54(),!!careOf(k),cash===G.cash,ok.every(Boolean)]''');assert t==[r[1],3,0,False,1,True,r[1],True,0,True,True,True],t
  print('PASS · interrupted pickup, shift reload, same patient to Mercy, one paid run and NPC admission')
 finally:a.close()
if __name__=='__main__':
 try:call();shift();assert not errors,errors
 finally:browser.close();pl.stop()
