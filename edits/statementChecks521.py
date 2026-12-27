"""One incident, two sight lines. A radio dispatch isn't a civilian statement."""
from cityChecks349 import open_city, browser, pl, errors
from contactChecks515 import BOOT

UNIT='''window.unit521=(where,yaw=0)=>{
 const v=makeCar(nextCarId(),8,where.x,where.z,yaw,'#2a3952');
 Object.assign(v,{stand:true,patrol:true});G.cars.push(v);driverOf(v);return v
};
window.meet521=(range=9,side=0)=>{
 scene515(.6,1.1);const u=unit521({x:p.x+side,z:p.z+range},range<0?PI:0);
 arcadeAction();for(let i=0;i<6;i++)simulate(.05);toggleHolster();
 const e=G.local.log[0];return [u.id,e.id,e.victimKey]
};
window.capture521=()=>{const e=G.local.log[0],b=G.local.bolos[0],v=e?.statements.find(s=>s.id==='nia');
 return [!!e?.reported,!!e?.follow521,!!v?.filed,!!v?.failed,!!e?.known,!!b?.person,G.local.bolos.length,G.heat,G.stat.crimes||0,G.local.log.length,G.fines.length,G.points,police[0]?.id||0,gl.getError()]};
window.run521=n=>{while(n-->0&&!inFacility()&&G&&!ui.length)simulate(.05);return capture521()};0'''


def statements():
 pg,q=open_city()
 try:
  q(BOOT);q(UNIT)
  for d in (5,9,18,19,24,-8):
   for save in (False,True):
    a=q('''let d='''+str(d)+''';let b=meet521(d),s=capture521(),view=G.local.log[0]?.statements.map(v=>[v.unit,v.person,v.outfit,v.call,v.filed]);
    if('''+str(save).lower()+''')reload54();let x=capture521(),end=run521(120);
    [b,s,view,x,end,G.local.log[0]?.status,G.stat.arrests,frame54(0)]''')
    print(d,'reload' if save else 'live',a[1],a[4],a[5],flush=True)
    assert a[0][2]=='rnia' and a[1]==a[3] and not a[7],a
    # Positive z puts the unit behind the subject. Even at 5 m its
    # officer sees clothing; only the opposing approach here sees a face.
    if d>0:assert a[1][1] and not a[1][2] and not a[1][4] and a[2][0][1] is False,a
    else:assert a[1][4] and a[2][0][1] is True and not a[1][1],a
    assert a[4][:12]==[True,False,d>0,False,True,True,1,1,1,1,0,0] and a[4][12:]==[a[0][0],0],a
  for dist in (9,24):
   v=q('''meet521('''+str(dist)+''');let a=G.people.nia;a.down=true;a.groundUntil=worldTime+90;a.recover=now()+12;let y=run521(2);let x=run521(220);[y,x,G.stat.arrests,G.local.log[0].status]''')
   print('Interrupted caller',dist,v,flush=True);assert v[0][3] and not v[0][2] and not any(v[1][4:6]+v[1][7:9]) and not v[2],v
  no=q('''scene515();let u=unit521({x:p.x,z:p.z+12});let bus=makeCar(nextCarId(),18,p.x,p.z+6,0,'#412322');G.cars.push(bus);let before=eyes321(u,p,30);
   arcadeAction();run521(7);let e=G.local.log[0];let sight=[before,e.statements.some(s=>s.unit),e.pending,!!G.heat];let a=G.people.nia;a.down=true;a.groundUntil=worldTime+60;a.recover=now()+2;
   run521(150);[sight,!!e.reported,e.status,G.stat.arrests,G.heat,G.local.bolos.length,frame54(0)]''')
  assert no==[[False,False,True,False],False,'No completed call',0,0,0,0],no
  lost=q('''meet521(-8);let u=police[0];updateSearch(.05);const t=G.local.trail,found=freshContact(),at=coords(t);
   G.cars.push(makeCar(nextCarId(),18,p.x,p.z-4,PI/2,'#313533'));p.x+=2;
   for(let n=0;n<40;n++){worldTime+=.05;updateSearch(.05)}let y=[found,!!freshContact(),dist(t,at),!!t.break510,dist(t,p)>1.5];let save=reload54();[y,save,G.heat,G.local.trail?.break510,dist(G.local.trail,at),gl.getError()]''')
  assert lost==[[True,False,0,True,True],0,1,True,0,0],lost
  keep=q('''scene515();changeHeat(2,'Reported assault',{self:true});let id=G.local.trail.id;changeHeat(1,'Public disturbance',{statements:[{unit:true,id:'unit2',outfit:true,call:true}]});
  [G.local.bolos.length,G.local.trail.id===id,G.local.trail.person===p.id,G.stat.crimes,frame54(0)]''');assert keep==[2,True,True,1,0],keep
  print('PASS · separate accounts, one report/crime, reload, interruption, no sight through a coach, last fix, no weaker overwrite')
 finally:pg.close()

if __name__=='__main__':
 try:statements();assert not errors,errors
 finally:browser.close();pl.stop()
