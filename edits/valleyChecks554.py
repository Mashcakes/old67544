"""Pin and exact position after the complete fleet restore, including an imported save."""
from cityChecks349 import open_city,pl,browser,errors

def test():
 pg,q=open_city()
 try:
  print('Routes',q('''[spine553.length,spine553.at(-1).s,G.cars.length]'''))
  results=q('''let rows=[];G.flags.autonomy=false;let id=G.cars.find(v=>v.own).id;
  for(let x of [COURT553,spine553[3],spine553[30],spine553.at(-5),spine553.at(-18),lanePoint(roadLeg(-2,1,1),48,3.3)])for(let seated of [false,true]){
   let c=G.cars.find(v=>v.id===id);Object.assign(p,coords(x),{a:x.a||0,lot:'',ride:seated?id:0});G.pin={...COURT553};
   Object.assign(c,coords(seated?x:COURT553),{a:seated?x.a||0:0,hp:100,s:0,stored:false,removed:false,ai:false});if(!seated)c.z+=7;
   const a=coords(p),b=coords(c);saveGame('test554',true);let r=store.json('test554');let g=readState(r),read=dist(a,g.people.me);startWorld(g,true);closeAll();rate=0;let z=frame54(0),d=G.cars.find(v=>v.id===id);
   rows.push([seated,read,dist(p,a),dist(b,d),seated===(d===car()),G.pin?dist(COURT553,G.pin):-1,z,gl.getError()]);
  }rows''');print('Restore',results);assert all(max(a[1:4])<.01 and a[4:] == [True,0,0,0] for a in results),results
  older=q('''let c=car();p.ride=0;Object.assign(p,coords(L.home.entry));saveGame('sample554',true);let r=store.json('sample554');r.street94=false;r.cars.find(v=>v.id===c.id).x=road(EDGE)-38;r.cars.find(v=>v.id===c.id).z=road(3);r.pin={x:road(EDGE)-38,z:road(3),id:''};let g=readState(r);startWorld(g,true);rate=0;closeAll();[G.cars.find(v=>v.id===c.id).x>=road(EDGE),!G.pin,dist(p,L.home.entry),frame54(0)]''');assert older[:2]==[True,True] and older[2]<.01 and not older[3],older
  print('PASS · both gates, court, known city street, pin, previous migration outside valley')
 finally:pg.close()

if __name__=='__main__':
 try:test();assert not errors,errors
 finally:browser.close();pl.stop()
