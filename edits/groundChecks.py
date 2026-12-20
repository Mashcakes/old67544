"""Resident treatment and physical street perception on the normal save loader."""
from filmChecks import city,pl,browser,errors

def rx():
 a,q=city((770,571))
 try:
  x=q('''G.flags.traffic=G.flags.socialEvents=G.flags.motives=G.flags.autonomy=G.flags.biology=false;trafficTick(.05);visitAt(L.home);closeAll();let b=G.people.nia;Object.assign(b,{hp:84,purse:482});b.bio.injury=9;body120(b).parts[4].pain=40;beginCare(b,false,'injury');saveGame('counter320',true);
  window.rx320=()=>{const a=G.people.nia,r=recordOf(a),m=careOf(a);return [!!a.ward,!!a.inCare,m.stay,!!m.pack220,+(m.filled220||0).toFixed(4),+(m.progress||0).toFixed(3),m.chart319?.rx,r.receipts,m.cost,r.debt,a.purse,G.cash,m.aid]};let first=rx320();advance(.21);let e=reload54(),early=rx320();advance(1.67);let late=rx320(),k=reload54();[e,k,first,early,late,rx320()]''')
  assert x[:2]==[0,0] and x[2][:5]==x[3][:5]==[False,True,0,True,0] and x[2][6:]==x[3][6:],x
  b=x[4];assert b[:4]==[False,False,0,False] and b[4]>0 and b[5]>b[4] and b[6] and b[7]==b[8]==482-b[10] and b[7]>x[2][7] and b[9]==0 and b[-2:]==[8500,True] and b[6:]==x[5][6:],b
  normal=q("load54(store.json('counter320'));for(let n=0;n<94;n++)advance(.02);rx320()")
  assert normal[:5]==b[:5] and normal[6:]==b[6:] and abs(normal[5]-b[5])<.002,(normal,b)
  print('PASS · short visit, no ward, normal and skipped pickup, fitting, one private payment through reload')
 finally:a.close()

def patrol():
 a,q=city((880,576))
 try:
  layers=q('''closeAll();G.flags.traffic=true;G.flags.motives=G.flags.biology=G.flags.streetLife=false;G.weather='Clear';G.h=12;visitAt(L.home);closeAll();const e=edges88[0],a=expressPoint88(e,200),b=expressPoint88(e,184);window.driver321=G.cars[0];window.unit321=makeCar(92055,8,b.x,b.z,b.a,'#1d3b4f');Object.assign(driver321,a,{type:1,s:34,ai:false,own:true,removed:false,stored:false,hp:100});Object.assign(unit321,{s:17,ai:true,patrol:true,hp:100});G.cars=[driver321,unit321];Object.assign(p,coords(driver321),{ride:driver321.id});
  window.tick321=n=>{for(let j=0;j<n;j++){worldTime+=.05;observeDriving(driver321,.05,true,false)}return streetStops.length};
  window.scan321=()=>[aware(unit321,p,'',27),!!patrolObserver(driver321),observeCrime(driver321,1,{vehicle:driver321,officialOnly:true}).length];const ground=scan321(),no=tick321(80);unit321.deck88=driver321.deck88;const deck=scan321();unit321.a+=PI/2;const blind=scan321();unit321.a-=PI/2;const van=makeCar(92056,11,(b.x+a.x)/2,(b.z+a.z)/2,b.a,'#fff');van.deck88=a.deck88;G.cars.push(van);let blocked=scan321();G.cars.pop();let first=tick321(2);delete unit321.deck88;tick321(2);unit321.deck88=a.deck88;[ground,no,deck,blind,blocked,first,tick321(3),tick321(6),frame54(0)]''')
  assert layers==[[False,False,0],0,[True,True,1],[False,False,0],[False,False,0],0,0,1,0],layers
  other=q('''delete unit321.deck88;roadsideTick(.05);let n=0,c=0;for(const e of edges88)for(let t=40;t<e.span88-20;t+=7.42){let u=expressPoint88(e,t-14),b=expressPoint88(e,t);n++;if(eyes321({...u,type:8,s:12,deck88:0},{...b,type:1},27))c++}[streetStops.length,n,c,G.fines.length,gl.getError()]''')
  assert other[1]>300 and other[:1]+other[2:]==[0,0,0,0],other
  print('PASS · no cross-level observation in',other[1],'samples · field of view, obstruction, interrupted tracking and same-level stop')
 finally:a.close()

if __name__=='__main__':
 try:rx();patrol();assert not errors,errors
 finally:browser.close();pl.stop()
