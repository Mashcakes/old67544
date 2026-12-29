"""Road-level collisions. Sweep actual vehicle hulls, no forced hit calls."""
from cityChecks349 import open_city,browser,pl,errors
import sys
setup='''window.rideTest512=(type=22,occupied=true,role='driver',v=17.8816,cross=false,guard=true,damage=true)=>{
 let r=rng(164);Math.random=()=>r(0,1);startWorld(newState(profile({name:'Lane',age:31}),'free',{...opt.flags,traffic:false,weather:false,autonomy:false,motives:false,rent:false,streetLife:false},false,164));rate=0;closeAll();G.flags.accidents=damage;G.h=12;G.weather='Clear';trafficTick(.05);near136.length=0;walkers=[];
 const rider=role==='rider',rear=role==='rear',h=G.cars.find(q=>q.own);G.cars=[h];Object.assign(h,lanePoint(roadLeg(-6,2,1),31),{s:0,type:0,hp:100,service:100,fuel:100,own:!rider&&!rear,ai:rider||rear});
 let spot=localPoint(h,0,rear?-3.8:4.1),b=makeCar(nextCarId(),type,spot.x,spot.z,h.a+(cross?Math.PI*.5:0),'#e3a234',rider||rear);Object.assign(b,{ai:occupied&&!b.own,s:0,vacant:!occupied});G.cars.push(b);
 if(occupied)bindCitizen(b);const key=personKey(b),name=driverOf(b).name;bindCitizen(h);
 sitIn(rider||rear?b:h);closeAll();h.s=rear?0:v;b.s=rear?v:cross?2.1:occupied?Math.min(v*.3,3):0;controlsFor(car()).secure=guard;
 let high=0,hit=0,m=rear?b:h,pre=coords(h),snap,after;const full=[];
 for(let i=0;i<38;i++){
  worldTime+=.05;slide512(.05);if(!m.laid512){let a=coords(m);if(moveVehicle(m,sin(m.a)*m.s*.05,-cos(m.a)*m.s*.05))hit++;high=Math.max(dist(a,m),high)}
  if(!snap&&b.laid512)snap=[h.s,b.hp,p.hp,!!car(),!!G.accident,!!actorFor(key)?.down,!!rising512(p)];
  if(i===4||i===16||i===36)full.push(frame54(0))
 }
 const a=actorFor(key);window.cycleKey=key;window.cycleID=b.id;
 return [snap,hit,+dist(pre,h).toFixed(2),+h.s.toFixed(2),+high.toFixed(2),b.hp,!!b.laid512,!!occupiedCar(b),!!a?.f&&name===a.f.name,a?.hp,p.hp,!!car(),p.ride,!!G.accident,full,sliding512.size,gl.getError()]
};0'''

def run(report=False):
 pg,q=open_city();q(setup)
 for args in ['22','23,true,"driver",17.8816,true','26','22,false','22,true,"rider"','22,true,"rider",17.8816,false,false','23,true,"rear",9','22,true,"driver",17.8816,false,true,false','22,true,"driver",1.6','24','25']:
  a=q('rideTest512('+args+')');print(args,a,flush=True)
  if not report:
   assert not a[-1] and not any(a[-3]) and not a[-2],a
   if ',1.6' in args:assert not a[6] and a[7] and a[5]==100
   else:
    assert a[6] and not a[7] and a[5]<98 and a[1]==1
    if 'rear' not in args:assert a[2]>27 and a[3]>15 and a[4]<.91
    if 'rider' in args or 'rear' in args:assert not a[11] and not a[12] and a[10]<100 and a[0][6]
    elif args=='22,false':assert not a[13] and a[11]
    else:assert a[8] and a[9]<90 and a[10]>94 and a[11] and a[13]
  if args=='22,true,"rider"':protected=a[10]
  if not report and args=='22,true,"rider",17.8816,false,false':assert a[10]<protected
  if args=='22':
   # Save a separate stopped run within 20 m. The speed trial deliberately
   # leaves the scene and must not restore a caller standing at the curb.
   q(setup.replace('i<38','i<11'))
   saved=q('''rideTest512();car().s=0;Object.assign(p,coords(car()));let k=cycleKey,id=cycleID,name=actorFor(k).f.name,a=reload54(),b=G.cars.find(c=>c.id===id),w=actorFor(k);let keep=[a,!!b?.laid512,b?.hp,w?.f.name===name,!!w?.down,!!G.accident,walkers.filter(a=>personKey(a)===k).length,gl.getError()];if(G.accident)reportCrash();const queued=pending557.has(k)&&!recordOf(k)?.rescue201;let n=0;while(!recordOf(k)?.rescue201&&n++<900)simulate(.05);[keep,queued&&!!recordOf(k)?.rescue201,!!G.accident,frame54(0)]''');print('save, 911',saved,flush=True)
   q(setup)
   if not report:assert saved[0][:2]==[0,True] and saved[0][3:]==[True,True,True,1,0] and saved[1:]==[True,False,0],saved
 assert not errors,errors
 pg.close()
if __name__=='__main__':
 try:run('--report' in sys.argv)
 finally:browser.close();pl.stop()
