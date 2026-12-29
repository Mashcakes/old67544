"""Build 43: actual transmission, driver controls, spatial traffic and road surfaces."""
import sys
from pedalChecks508 import setup,open_city,pl,browser,errors

QA='''window.shiftTest532=(i,selector,dt)=>{
 const d=start39(i,'normal',false,14),c=car(),old=moveVehicle;d.gear=selector;
 const gears=[],pull=[],held=[];moveVehicle=()=>null;
 try{for(let j=0;j<36/dt;j++){
  const n=j*dt;worldTime+=dt;if(n<12)c.s=14;
  drive(c,dt,n<9?+(n%.9<.5):1,0);
  const out=n<9?gears:n<12?pull:held;
  if(out.at(-1)!==d.gearNum)out.push(d.gearNum);
  if(!(d.gearNum>=1&&d.gearNum<=top508(c))||!Number.isFinite(c.s+revs469(c,d)))throw Error('invalid ratio')
 }}finally{moveVehicle=old}
 const last=gearText(c);c.s=0;shiftDrive(c,'park');shiftDrive(c,'drive');return [i,selector,dt,gears,pull,held,last,gearText(c)]
};window.slideTest532=(i,brake,steer=1)=>{
 const c=car(),d=start39(i,'normal',false,18),old=moveVehicle;moveVehicle=()=>null;let angle=0,slip=0,after=0,speed=0;
 try{for(let j=0;j<26;j++){
  key[' ']=brake===1&&j<11;worldTime+=.05;drive(c,.05,j>=11?0:brake===2?-1:1,j>=11?-steer:steer);
  if(j===10){angle=d.yaw532;slip=c.slip;speed=c.s}
  if(j===18)after=c.slip
 }}finally{moveVehicle=old;key[' ']=false}
 return [i,brake,angle,slip,after,speed].map(v=>+v.toFixed(4))
};window.signalTest533=(id,cancel='')=>{
 const d=start39(0,'normal',false,8),c=car();G.rideJob=null;c.hazards=false;setTurn(c,0);G.pin=null;lane286=null;
 pinLocation(L[id]);closeAll();const path=course286().path,q=path.turns[0];
 const at=(s,v=8)=>{Object.assign(c,roadSample(path,s),{s:v});Object.assign(p,coords(c));worldTime+=.05;drive(c,.05,0,0);return blinking(c)};
 const a=at(q.start-47),b=at(q.start-24);
 if(cancel==='pin')G.pin=null;if(cancel==='manual')handleKey(q.side<0?',':'.');if(cancel==='hazards')driveKey(';');if(cancel==='reverse')d.gear='reverse';
 worldTime+=17;const wait=at(q.start-21,0),inTurn=at(q.start+1),done=at(q.end+2);G.pin=null;c.hazards=false;
 return [id,cancel,q.side,a,b,wait,inTurn,done,!!roadTrip(),c.hp]
};window.passTest534=(id=57,offset=5.39,other='',dt=.05,speed=10)=>{
 const local=other==='local',l=local?roadLeg(-4,-4,1):roadLeg(-6,2,1),a=lanePoint(l,20,local?3.25:id%3?1.94:5.39),b=lanePoint(l,62,offset);
 const c=Object.assign(makeCar(id,0,a.x,a.z,a.a,'#aaaaff'),{ai:true,d:1,ix:l.I,iz:l.J,cruise:speed,s:Math.min(9,speed),stall:0,stopFor:0});
 const ov=car(),parked=makeCar(95,0,b.x,b.z,b.a,'#555555');G.cars=[ov,c,parked];Object.assign(ov,lanePoint(l,25,-6),{s:0});Object.assign(p,coords(ov));
 if(other==='occupied')parked.stand=true;
 if(other==='blocked'){const e=lanePoint(l,50,1.94);G.cars.push(makeCar(96,0,e.x,e.z,e.a,'#4a3c26'))}
 let slow=99,signal=0,start=0,pass=0,hit=0,arrive=0;
 for(let t=0;t<8.8;t+=dt){worldTime+=dt;trafficTick(dt);const at=alongLeg(l,c);
  if(!signal&&blinking(c)){signal=blinking(c);start=at}
  if(at>58&&at<65){pass=acrossLeg(l,c);arrive=c.s}
  slow=Math.min(slow,c.s);if(c.hp<100||overlap(boundsFor(c),boundsFor(parked)))hit++;
  if(at>86)break
 }
 return [id,offset,other,dt,speed,slow,signal,start,pass,alongLeg(l,c),hit,arrive].map(x=>typeof x==='number'?+x.toFixed(3):x)
};window.roadTest535=(where,v,dt=.025,i=0)=>{
 const c=car();start39(i,'normal',false,v);const l=where==='bridge'?roadLeg(-6,0,2):where==='ramp'?belt88[1]:roadLeg(-4,-4,1);
 let top=0,lowest=1,att=0,landing=0,travel=0,peak=0;
 contact535.delete(c);
 for(let t=12;t<126;t+=v*dt){
  const q=lanePoint(l,t);Object.assign(c,q,{s:v,deck88:q.deck88||0});settle535(c,dt);const state=support535(c);if(!state)continue;
  lowest=Math.min(lowest,state.load);peak=Math.max(peak,state.height);travel=Math.max(travel,abs(state.rise));top=Math.max(top,state.air);att+=Number(state.air>.003);landing=Math.max(landing,state.compression);
  if(!Number.isFinite(state.load+state.grade+state.rise+state.height+state.dx+state.dz+vehicleDrop(c)))throw Error('invalid contact')
 }
 return [where,v,dt,top,lowest,travel,att,peak,landing,support535(c)?.air||0].map(v=>typeof v==='number'?+v.toFixed(5):v)
};window.frame43=(i,j,k,m=2,v=1.8)=>{let c=car(),l=roadLeg(i,j,1);start39(0,'normal',false,0);Object.assign(c,lanePoint(l,k),{s:0,a:l.a});Object.assign(p,coords(c));camMode=m;camZoom=v;camYaw=m?0:PI/2;$('banner').style.opacity=0;settle535(c,.05);return frame54(0)};0'''

def run():
 pg,q=open_city()
 try:
  q(setup);q(QA)
  if '--shots' in sys.argv:
   for name,coord in [('entrance','-9,7,15'),('other','-9,-7,45'),('approach','-4,-4,50,0,1'),('hump','-4,-4,67,2,.66')]:
    assert not q(f'frame43({coord})');pg.screenshot(path=f'.tmp/qa43/{name}.png')
  ratios=q('''CAR.flatMap((_,i)=>{start39(i,'normal',false,14);if(stick508(car())||top508(car())<2)return [];return ['auto','drive'].flatMap(g=>[.01667,.05,.08].map(t=>shiftTest532(i,g,t)))})''');print('Ratios',len(ratios),ratios[:2]);bad=[a for a in ratios if len(a[3])>2 or min(a[4])>=max(a[3]) or a[5][-1]<=2 or a[7]!='D1'];assert not bad,bad[:3]
  slide=q('''[0,4,5,13].flatMap(i=>[0,1,2].map(b=>slideTest532(i,b)))''');print('Slide',slide)
  for m in range(0,12,3):
   a,b,c=slide[m:m+3];assert b[3]>a[3] and b[3]>c[3] and abs(b[4])<b[3] and a[5]>b[5]>c[5],b
  nav=q('''['addr931','library'].flatMap(id=>['','manual','pin','reverse','hazards'].map(k=>signalTest533(id,k)))''');print('GPS',nav)
  for a in nav:
   assert a[3:]==[0,a[2],0 if a[1] else a[2],0 if a[1] else a[2],0,False,100],a
  section=q('''let c=car(),hits=[],samples=0;for(let k of [-7,7])for(let dir of [1,3])for(let type of [0,4,5,11,18]){c.type=type;let l=roadLeg(EDGE+Number(dir===3),k,dir);for(let n=10;n<120;n+=.5){let b=lanePoint(l,n);samples++;if(blockedAt(c,b.x,b.z,b.a,[],true,0)){hits.push([l.key,type,n]);break}}}c.type=0;[samples,hits,gl.getError()]''');print('County Line',section);assert section==[4400,[],0],section
  traffic=q('''G.flags.traffic=true;G.flags.streetLife=false;walkers=[];crossers.clear();police=[];[.01667,.05,.08].flatMap(t=>[passTest534(57,5.39,'',t),passTest534(59,1.94,'',t),passTest534(57,6.03,'',t,14),passTest534(57,5.39,'occupied',t),passTest534(57,5.39,'blocked',t),passTest534(58,6.03,'',t),passTest534(59,4.95,'local',t)])''');print('Traffic',traffic[7:14]);
  for a in traffic:
   assert not a[10],a
   if a[2]=='occupied':assert a[6] and a[5]>3,a
   elif a[2]=='blocked':assert a[9]<86,a
   elif a[2]=='local':assert 3<a[5]<=6 and a[8]<2.05 and a[9]>73,a
   elif a[0]==58:assert not a[6] and a[5]>7,a
   else:assert a[5]>5 and a[6]==(-1 if a[0]==57 else 1) and a[7]<44 and abs(a[1]-a[8])>2.65 and a[9]>84,a
  road=q('''[.01667,.05,.08].flatMap(t=>['ramp','bridge','local'].flatMap(k=>[5.8,22,47].map(v=>roadTest535(k,v,t))))''');print('Surfaces',road[9:18]);
  for a in road:
   assert a[7]>.02 and a[3]<.47 and not a[-1],a
   if a[1]==5.8:assert a[3]<.002,a
   if a[1]==47:assert a[3]>.0001 and a[4]<.7,a
  print('PASS · steering, gears, route lamps, four service lanes, traffic gaps and road loads')
 finally:pg.close()

if __name__=='__main__':
 try:run();assert not errors,errors
 finally:browser.close();pl.stop()
