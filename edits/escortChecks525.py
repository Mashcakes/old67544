"""Build 42: keep both walkers during booking. Save while leaving and walking."""
from encounterChecks523 import BOOT, UNIT, ROOM, CHECKS, open_city, pl, browser, errors

ESCORT='''window.exit525=(room='diner',side=1,save='',dt=.05,trace=false)=>{
 let [lot,id,unit]=address522(room,side,[5,3]);let tick=0,logs=[];
 while(!heard523()&&G.heat&&tick++<700)simulate(dt);
 const first=G.officers[0];if(!first)return [room,'missing officer'];
 const name=first.f.name;hands523();tick=0;
 while(!inFacility()&&G.heat&&tick++<180)simulate(dt);
 let d=courtFor(p),t=tripsToStation.get(d?.id);if(!t)return [room,'no booking'];
 let onFoot=first===t.staff384&&p.lot===room,walk=0,inside=0,missing=0,bad=0,dupes=0,saved=false,load=0,max=0,min=99;
 for(tick=0;tick<1050&&t.approach384;tick++){
  const a=t.staff384,u=t.c,l=p.lot,b=coords(p),old=a&&coords(a);
  if(!a||a.unit!==unit||a.f.name!==name||l!==a.lot||!u.vacant||u.id!==unit||p.ride)missing++;
  if(G.cars.filter(c=>c.id===unit||c.booking===d.id).length!==1||G.officers.length||police.length||G.civic.cases.filter(z=>z.event===id).length!==1||G.fines.length)dupes++;
  if(l)inside++;else walk++;
  if(trace&&tick%40===0&&logs.length<14)logs.push([tick,l,p.x.toFixed(1),p.z.toFixed(1),a?.x.toFixed(1),a?.z.toFixed(1),a&&dist(a,u).toFixed(1),dist(p,u).toFixed(1),runAnim.toFixed(2)]);
  if(!saved&&((save==='door'&&l&&dist(p,door)<2.3)||(save==='street'&&!l&&dist(p,u)<.53*dist(L[room].entry,u))||save==='board'&&t.load525)){
   let e=frame54(0);load=reload54()||e;saved=true;d=courtFor(p);t=tripsToStation.get(d?.id);if(!t||!t.approach384)break;
  }
  simulate(dt);
  if(!a||!t.approach384||saved&&a!==t.staff384||p.lot!==l)continue;
  let da=dist(a,old),dp=dist(p,b);max=Math.max(max,da/dt,dp/dt);min=Math.min(min,dist(a,p));
  if(l&&(indoorBlocked(a.x,a.z,.28,l)||indoorBlocked(p.x,p.z,.28,l)))bad++;
 }
 return [onFoot,inside,walk,missing,bad,dupes,!!saved,load,t?.c.id===unit&&!t?.c.vacant&&p.ride===unit&&!!t.driver&&!t.staff384,frame54(0),+max.toFixed(2),+min.toFixed(2),logs]
};0'''

def run():
 pg,q=open_city()
 try:
  for s in (BOOT,UNIT,ROOM,CHECKS,ESCORT):q(s)
  bad=[]
  for room in ['diner','dealer','library','bank','station','clinic']:
   for side in [1,-1]:
    a=q('exit525(\''+room+'\','+str(side)+',\'\',.05,true)');print(room,side,a[:12],flush=True)
    if not (a[0] and a[1]>10 and a[2]>20 and not any(a[3:8]) and a[8] and not a[9] and a[10]<2.8 and a[11]>.58):bad.append([room,side,a])
  for mode in ['door','street','board']:
   a=q("exit525('diner',1,'"+mode+"',.05,true)");print(mode,a[:12],flush=True)
   if not (a[6] and a[8] and not any(a[3:6]+a[9:10]+a[7:8])):bad.append([mode,a])
  assert not bad,bad[:2]
  print('PASS · officer, driver, both walkers and one case through doorway and reloads')
  case=q('''let a=exit525('diner',1,'door'),d=courtFor(p),i=0;while(d.stage==='transit'&&i++<4000)simulate(.05);
  const result=[d.stage,G.stat.arrests,G.civic.cases.length,G.fines.length];fastFacility();result.push(d.stage);
  if(d.stage==='court')finishHearing(d,'mitigate');result.concat(d.stage,G.civic.cases.length,frame54(0))''')
  assert case[:5]==['holding',1,1,0,'court'] and case[5] in ('closed','prison') and case[6:]==[1,0],case
  care=q('''order523(-8);outcome523();let i=0;while(!p.ride&&i++<390)simulate(.05);let r=recordOf(G.people.nia);
  [G.stat.arrests,!!p.ride,G.fines.length,r.visits,r.care?.kind,frame54(0)]''')
  assert care==[1,True,0,1,'injury',0],care
  clear=q('''order523(9,true);let a=outcome523();[a[0].at(-1),G.heat,!!courtFor(p),G.fines.length,frame54(0)]''')
  assert clear==['clear',0,False,0,0],clear
  print('PASS · station, one hearing, separate care, unconfirmed ID released',case,care,clear)
 finally:pg.close()

if __name__=='__main__':
 try:run();assert not errors,errors
 finally:browser.close();pl.stop()
