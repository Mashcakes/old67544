"""City Hall map and saved 311 pins on both sides of the old grid."""
from cityChecks349 import open_city,pl,browser,errors

def run(touch):
 pg,q=open_city(touch);panel=pg.locator('#panel');pg.set_default_timeout(44000)
 def hit(t,exact=False):
  b=panel.get_by_role('button',name=t,exact=exact).first
  if touch:b.tap()
  else:b.click()
 try:
  a=q('''if(p.lot)exitLot();closeAll();G.flags.motives=G.flags.biology=G.flags.rent=G.flags.approaches=false;rate=0;
  handUnit().data.apps.push('Government');Object.assign(p,coords(COURT553),{ride:0});open394(homeLot(),'requests');let n=0,bad=0;
  const ctx=document.createElement('canvas').getContext('2d');
  for(const q of [...marks553,...spine553,L.civicHall])for(const water of [true,false]){const y=supply164(q,water);if(!pin395(q)||!ctx.isPointInPath(cell394(y),q.x,q.z))bad++;n++}
  for(let t=-32;t<=560;t+=.75){const z=NORTH553+t,x=westLimit553(z);if(!pin395({x:x+.2,z})||pin395({x:x-.2,z}))bad++;n++}
  [n,bad,!!$('drawing394'),fit349(),frame54(0)]''');assert a[0]>1300 and a[1:]==[0,True,0,0],a
  hit('My location');hit('Zoom in');assert q("current().arg.civic393.loc.n")== 'Juniper Motor Court'
  hit('Show entire city');assert q('''const s=current().arg.civic393,c=$('drawing394'),m=draw394(c,s);[WEST553,sandLine].every(x=>abs((x-m.x)*m.r)<c.width*.5)''')
  for name in ['Coyote Bend','Juniper Cut','Juniper Motor Court']:
   pg.locator('#lookup394').fill(name);hit(name);assert q('current().arg.civic393.loc.n')==name
  hit('Report here');hit('Pothole');pg.get_by_label('Description',exact=True).fill('The driveway at Juniper Motor Court.');hit('Review request');hit('Submit request')
  v=q("closeAll();const e=reload54(),r=mine395()[0];[e,r.kind,r.loc.n,dist(r.loc,COURT553),pins395().length,frame54()]");assert v==[0,'street','Juniper Motor Court',0,1,0],v
  print('PASS',touch,a,v)
 finally:pg.close()
if __name__=='__main__':
 try:run(False);run(True);assert not errors,errors
 finally:browser.close();pl.stop()
