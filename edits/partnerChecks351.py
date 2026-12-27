"""Real menus and simulated curb arrivals; the browser bridge exists only in check.py."""
from cityChecks349 import open_city,browser,pl,errors
import sys

SETUP='''
window.mount351=()=>{const c=G.cars.find(c=>c.id===G.task.ride);sitIn(c);taskTick(.05);return [G.task.i,car()===c]};
window.stop351=()=>{const c=car(),s=stepGoal();c.km+=dist(c,s)/1000;Object.assign(c,{x:s.x,z:s.z,s:0,a:s.a});Object.assign(p,coords(c));taskTick(.05);return [G.task.i,whyStop351(G.task),frame54()]};
window.get351=kind=>{const c=car()||G.cars[0];let v=offers351(c).find(v=>v.kind===kind);take351(v,c);return G.task?.partner351?.seed===v?.seed&&!!G.task};
Object.assign(residentCard(),{license:33});
'''

def drive(mobile):
 page,q=open_city(mobile);panel=page.locator('#panel');page.set_default_timeout(8000)
 def hit(label):
  b=panel.get_by_role('button',name=label,exact=True).first
  if mobile:b.tap()
  else:b.click()
 def shot(n):
  if '--shots' in sys.argv:page.wait_for_timeout(320);page.screenshot(path='.tmp/'+n+('T' if mobile else '')+'.png')
 try:
  assert q(SETUP+'''openRides();[current().id,fit349()]''')==['rides',0];hit('Drive');shot('offers351')
  x=q('''const c=G.cars[0],o=offers351(c),a=o.map(v=>[v.kind,v.seed,v.base]);return351:{[o.map(t=>t.kind),JSON.stringify(a)===JSON.stringify(offers351(c).map(v=>[v.kind,v.seed,v.base])),issue351('ride',c),fit349(),Math.max(...o.map(v=>v.eta))<45]}''');assert x==[['meal','parcel','ride'],True,'Passenger endorsement required.',0,True],x
  hit('View credentials');assert q('current().id')=='credentials';q('back()');hit('Earnings');assert panel.get_by_text('Recent trips').is_visible();hit('Offers')
  b=panel.locator('article').first.get_by_role('button',name='Accept',exact=False);b.tap() if mobile else b.click()
  x=q('''const seed=G.task.partner351.seed,g=reload54(),m=mount351(),why=whyStop351(G.task);nextStep();return351:{[g,m,!!why,stop351(),G.task.partner351.seed===seed,cityRate63()===cityMinutes105(1)/60,G.task.i]}''');assert x==[0,[1,True],True,[1,'',0],True,True,1],x
  x=q('''let t=G.task,c=car();c.s=1;transfer351(t,true);c.s=0;let name=prompts().find(v=>v[1]==='Pick up');name[2]();[t.i,fit349(),number351(t.partner351)]''');assert x[0:2]==[1,0],x
  shot('ticket351');buttons=panel.locator('.actions351').first.get_by_role('button');good='Collect #'+x[2];bad=next(s for s in buttons.all_inner_texts() if s!=good);hit(bad);assert q('[G.task.i,G.task.partner351.miss]')==[1,1]
  hit(good);x=q('''let t=G.task,n=t.partner351.seed;transfer351(t,true,1);let g=reload54();[g,G.task.partner351.seed===n,G.task.i,stop351(),G.task.partner351.miss,frame54()]''');assert x==[0,True,2,[2,'',0],1,0],x
  q('open351()');hit('Itinerary');assert q('current().id')=='route273';q('back()');panel.locator('.actions351').first.get_by_role('button').first.click()
  x=q('''let r=driverLog351()[0],amt=G.cash,check=reload54();[G.stat.deliveries,G.stat.work,r.stars,r.meters>0,amt===8500+r.paid,check,driverLog351().length,!!G.task,G.cash===amt]''');assert x==[1,1,4,True,True,0,1,False,True],x
  x=q('''residentCard().endorsements.push('P');let ok=get351('ride'),s=stop351();transfer351(G.task,true);const f=passenger351(car()),e=reload54();let same=f.name===passenger351(car()).name;let out=stop351();car().hp-=12;advance(1);let t=G.task;transfer351(t,true);let amt=G.cash;transfer351(t,true);[ok,s,e,same,out,G.stat.fares,driverLog351()[0].stars,driverLog351()[0].tip,G.cash===amt,reload54(),car()&&!!passenger351(car())]''');assert x==[True,[0,'',0],0,True,[1,'',0],1,2,0,True,0,False],x
  x=q('''let ok=get351('parcel'),c=G.cash;stop351();transfer351(G.task,true);cancelTask();let before=driverLog351().length;open351('earn');[ok,G.cash===c,!G.task,before,driverLog351()[0].paid,driverLog351()[0].stars,fit349(),frame54()]''');assert x==[True,True,True,3,0,2,0,0],x;shot('week351')
  x=q('''closeAll();handUnit().data.charge=0;let why=issue351('meal',car());handUnit().data.charge=70;const c=car();let v=offers351(c)[0];advance(.6);take351(v,c);let expired=!G.task;get351('ride');saveGame('invalidTrip',true);let raw=store.json('invalidTrip');raw.task.partner351.pick.x=1e6;let a=readState(raw);delete raw.run351;delete raw.task;let b=readState(raw);[!!why,expired,!a.task,b.run351.log.length,frame54()]''');assert x==[True,True,True,0,0],x
  print('PASS ·', 'touch' if mobile else 'desktop','· stable offers, credentials, expiry, curb and ticket checks, GPS, passenger continuity, 3 trip types, ratings, late, damage, cancel, reload and malformed save')
 finally:page.close()

if __name__=='__main__':
 try:drive(True);drive(False);assert not errors,errors
 finally:browser.close();pl.stop()
