"""Use the town's rigs, record IDs and real dispatch guide, not a stub."""
from cityChecks349 import open_city,pl,browser,errors
import sys

def run(mobile):
 pg,q=open_city(mobile)
 def shot(name):
  if '--shots' in sys.argv:pg.wait_for_timeout(190);pg.screenshot(path='.tmp/qa47/'+name+str(mobile)+'.png')
 try:
  first=q('''G.flags.autonomy=G.flags.streetLife=G.flags.biology=G.flags.weather=false;let l=L.clinic;Object.assign(p,freeFoot({x:l.x+2,z:l.z+17}),{lot:'',a:0});camMode=0;camYaw=p.a;camPitch=.24;camZoom=1.32;camHold=8;$('toast').innerHTML='';$('banner').classList.remove('show');window.fleetState=()=>fleet557().map(c=>{let t=teams557.get(c);return [c.id,c.unit557,t.faces.map(f=>f.name),state557(c),t.crew.every(a=>actorFor(personKey(a))===a&&recordOf(a)?.dayJob===a.role),+dist(c,t.dock.here).toFixed(3)]});[fleetState(),frame54(0)]''');print('Depot',first);shot('depot');assert len(first[0])==3 and not first[1] and all(v[3:]==['Ready',True,0] for v in first[0]),first
  a=q('''const c=fleet557()[0];c.hp=0;let b=fleet557()[1];b.stolen=true;let x=placeVehicle(11,L.clinic);p.bio.injury=12;let size=G.cars.length,ids=fleet557().map(c=>c.id);dispatch201(p,'injury');rate=0;let old=[x.id,G.cars.length===size,pending557.has(personalId()),!!myCall201(),!!p.down,!!p.ward,frame54(0)];let err=reload54();[old,err,ids,fleetState(),pending557.has(personalId())]''');print('Unavailable',a);assert a[0][1:]==[True,True,False,False,False,0] and a[1]==0 and [v[0] for v in a[3]]==a[2] and a[4],a
  r=q('''let c=fleet557()[0];c.hp=100;let old=coords(c);check557=0;simulate(.05);const v=myCall201();[v?.c===c,!!v&&dist(c,old)<.05,c.id,v?.crew.map(f=>f.name),v?.inbound.length,v?.trip.length,pending557.size,frame54(0)]''');print('Assignment',r);assert r[:2]==[True,True] and r[3]==first[0][0][2] and r[-2:]==[0,0],r
  # Check the first pose before the helper's usual 50 ms of travel.
  r=q('''let v=myCall201(),i=0,peak=0;while(i++<140&&v.q.at<10){let x=coords(v.c);simulate(.05);peak=Math.max(peak,dist(v.c,x))}let at=v.q.at,old=coords(v.c);saveGame('testStudio',true);startWorld(readState(store.json('testStudio')),true);closeAll();rate=0;v=myCall201();[peak,at,frame54(0),dist(old,v.c),fleetState(),v.q.at-at]''');print('Outbound',r);assert r[0]<.45 and r[1]>4 and not r[2] and r[3]<.05 and r[-1]==0,r
  r=q('''let v=myCall201(),n=0;while(v&&myCall201()&&n++<8000){worldTime+=.05;rescueTick201(.05,false)}let a=[v.q.phase,v.wait,v.q.at,+dist(v.c,v.dock.here).toFixed(3),v.c.id,v.r.visits,!!v.r.care?.ambulance201,fleetState(),gl.getError()];a''');print('Return',r);assert r[0]==5 and r[3]==0 and r[4]==first[0][0][0] and r[5:7]==[1,True] and not r[-1],r
  z=q('''let err=reload54();show('debug',{tab:'dispatch557',menu371:false});[err,fit349(),fleetState(),gl.getError()]''');shot('roster');assert z[0:2]==[0,0] and len(z[2])==3 and not z[-1],z
  print('PASS ·',mobile,'one roster, loaned and disabled, queue, actual departure, saved driver, original vehicle back at Mercy')
 finally:pg.close()
if __name__=='__main__':
 try:run(False);run(True);assert not errors,errors
 finally:browser.close();pl.stop()
