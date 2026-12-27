"""Run the real vehicle, stop, save, HUD interaction and dispatch code."""
from cityChecks349 import open_city,pl,browser,errors
import sys
ROAD='''window.road547=(speed=8,role='beat')=>{
 startWorld(newState(profile({name:'Robin West'}),'free',{...opt.flags,traffic:true,streetLife:false,rent:false,motives:false,accidents:true,approaches:false},false,875));closeAll();rate=0;G.h=13;G.weather='Clear';
 let c=G.cars.find(c=>c.own),u=makeCar(601,8,0,0,PI/2,'#2a3952');const l=roadLeg(-6,2,1);
 G.cars=[c,u];Object.assign(c,lanePoint(l,25),{s:0});sitIn(c);closeAll();Object.assign(u,lanePoint(l,30.24),{ai:role!=='park',patrol:role!=='park',ix:-5,iz:2,d:1,cruise:10,s:0});driverOf(u);Object.assign(p,coords(c));
 window.hit547=()=>{c.s=speed;resolveHit(c,{nx:-1,nz:0,other:u},speed);c.s=u.s=0};hit547();return [!!playerStop(),u.driverLine,G.heat,G.local.log.map(e=>[e.kind,e.review,e.known]),G.fines.length,frame54(0)]
};window.step547=(phase,n=480)=>{let s=playerStop();while(s&&s.phase!==phase&&n-->0)simulate(.05);return [s?.phase,s?.event.status,s?.unit.id,s?.event.known,s?.warning,frame54(0)]};0'''

def run(touch):
 pg,q=open_city(touch)
 def shot(n):
  if '--shots' in sys.argv:pg.wait_for_timeout(220);pg.screenshot(path='.tmp/qa46/'+n+str(touch)+'.png')
 try:
  q(ROAD)
  small=q('road547(1.5)');print('Caution',small);assert small[0]==False and small[1].startswith('Watch') and not any(small[2:])
  r=q("worldTime+=2;hit547();step547('papers')");print('Repeat',r);assert r[0]=='papers' and r[2:4]==[601,True]
  r=q("handleKey('e');step547('receipt')");assert r[4] and not r[5],r
  r=q('road547(8)');print('Rear contact',r);assert r[0] and not r[2] and r[3]==[['Municipal vehicle damage',None,False]] and r[4:]==[0,0],r
  r=q("step547('papers')");assert r[0]=='papers' and r[3] and not r[5],r;shot('papers')
  r=q("let err=reload54(),s=playerStop();[err,s?.phase,s?.unit.id,stopCaption(s)[1],s?.event.statements[0].filed]");print('Load',r);assert r[:3]==[0,'papers',601] and 'crash' in r[3] and r[4]
  r=q("handleKey('e');let r=step547('receipt');handleKey('e');[r,G.fines.map(f=>f.name),!!playerStop(),G.heat]");assert not r[0][4] and r[1].count('Municipal vehicle damage')==1 and not any(r[2:]),r
  r=q('''road547(0);const u=G.cars[1];stepOut284(car(),sideSpot(u,-1));let evt=prompts().find(a=>a[0]==='f');handleKey('f');[evt?.[1],current()?.id]''');assert r[1]=='confirm' and r[0].startswith('Try patrol'),r;shot('door')
  b=pg.locator('#panel').get_by_role('button',name='Try the door',exact=True);b.tap() if touch else b.click()
  r=q("[!!car(),G.heat,police.map(u=>u.id),G.officers.map(o=>o.unit),G.local.log.map(e=>e.kind),frame54(0)]");print('Officer',r);assert r==[False,3,[601],[601],['Attempted carjacking of a patrol car'],0],r
  r=q('''road547(0);let u=G.cars[1];stepOut284(car(),sideSpot(u));G.cars.pop();prepareUnit(u);police=[u];sendOfficer(u);[nearestCar()===u,prompts().some(v=>v[0]==='f'&&v[1].startsWith('Take'))]''');assert all(r),r
  assert not q("show('debug',{tab:'patrol547'});fit349()")
  print('PASS ·',touch,'traffic response and HUD door')
 finally:pg.close()
if __name__=='__main__':
 try:run(False);run(True);assert not errors,errors
 finally:browser.close();pl.stop()
