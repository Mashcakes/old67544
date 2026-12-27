"""Run on the assembled game. Use the ambient traffic step, not a second steering model."""
from cityChecks349 import open_city,pl,browser,errors
import sys

ROAD='''G.h=13;G.weather='Clear';G.flags.traffic=G.flags.accidents=true;G.flags.streetLife=false;G.cars=[];walkers=[];crossers.clear();police=[];near136.length=0;
const roll541=rng(3537);Math.random=()=>roll541(0,1);
window.race541=(mode='',dt=.05,model=22,time=22,inspect=false)=>{
 const l=mode==='avenue'?roadLeg(-6,2,1):mode==='green'?roadLeg(8,-4,1):mode==='bend'?roadLeg(1,4,1):mode==='circle'?roadLeg(-7,-4,1):roadLeg(-4,-4,1);
 if(!l)throw Error(mode);G.cars=[];crossingLocks.clear();
 const slot=(id,k,t,offset,s,cruise,moving=true)=>{
  const q=lanePoint(l,t,offset),r=Object.assign(makeCar(id,k,q.x,q.z,q.a,'#f1ac4e'),{s,cruise,ai:moving,ix:l.I,iz:l.J,d:l.d});G.cars.push(r);return r
 };
 const bike=slot(91,model,['row','queue','left','signal','rider','circle'].includes(mode)?31:40,mode==='center'?travelLane:edge541(l,44),5,8);
 const car=mode==='avenue'?slot(57,0,14,5.39,10,13):mode==='rider'?slot(98,24,44,5.95,3.4,4):mode==='queue'?slot(59,0,29,3.25,9,13):['left','signal','circle','row'].includes(mode)?null:slot(59,0,16,travelLane,11,13);
 const block=['row','queue'].includes(mode)?slot(88,0,61,6.04,0,0,false):null;
 if(mode==='row'){slot(87,0,70,6,0,0,false);slot(86,5,81,5.96,0,0,false)}
 Object.assign(p,lanePoint(l,43,8.92),{lot:'',a:PI*.26});
 let peak=0,min=8,first=0,pass=0,merge=0,hit=0,stops=0,maxStep=0,cut=0,stop=0,middle=0,final=0,at=0,speed=0,maxSteer=0,green=0,close=100,signal=0,elapsed=0;
 const light=signalColor;signalColor=()=>mode==='signal'&&elapsed<20?0:2;
 try{for(let t=0;t<time;t+=dt){
  const old=coords(bike);elapsed=t;worldTime+=dt;trafficTick(dt);at=alongLeg(l,bike);const x=side541(l,bike,at),job=runs541.get(bike);
  if(mode==='left'&&job)job.out=roadLeg(l.I,l.J,0);
  if((mode==='row'||mode==='queue')&&job)job.out=roadLeg(l.I,l.J,l.d);
  if(at>46&&at<82){middle=x;peak=Math.max(peak,x);green+=Number(cycleZone152(bike));if(mode==='row'&&at>59)close=Math.min(close,6-x-CAR[model].w*.5-.5*CAR[0].w)}
  if(blinking(bike)<0&&!signal)signal=at;
  if(job?.pass&&!merge)merge=at;
  if(at>36&&at<84)min=Math.min(min,x);
  if(at>97&&at<109)final=x;
  if(at>108&&at<117)cut=x;
  if(car){if(car.s<.6)stops+=dt;if(!first&&alongLeg(l,car)>at)first=at;if(at>alongLeg(l,car)+3&&mode==='rider')pass++;if(mode==='avenue'&&blinking(car)<0)pass++}
  if(mode==='signal'&&elapsed<20)stop=Math.max(stop,at);
  for(const v of G.cars)if(v!==bike&&(overlap(boundsFor(bike),boundsFor(v))||v.hp<100))hit++;
  maxStep=Math.max(maxStep,dist(old,bike)/dt);maxSteer=Math.max(maxSteer,abs(bike.steer||0));speed=bike.s;
  if(!inspect&&mode!=='left'&&mode!=='circle'&&mode!=='signal'&&(at>109||car&&alongLeg(l,car)>109&&!block&&mode!=='rider'))break;
  if(approach541(bike)?.key!==l.key&&!bike.turnTo)break
 }}finally{signalColor=light}
 const answer={mode,dt,model,at,peak,min,first,pass,merge,hit,stops,maxStep,cut,stop,middle,final,speed,green,close,signal,hp:bike.hp,d:bike.d,inTurn:!!bike.turnTo,exited:approach541(bike)?.key!==l.key};
 return Object.fromEntries(Object.entries(answer).map(([k,v])=>[k,typeof v==='number'?+v.toFixed(3):v]))
};0'''

def run():
 pg,q=open_city()
 try:
  q(ROAD)
  each=q('''[.01667,.05,.08].flatMap(dt=>['center','green','bend','avenue','row','queue','rider','signal','left','circle'].map(m=>race541(m,dt,m==='rider'?26:22,33)))''')
  for r in each:
   if r['dt']==.05:print(r)
  for r in each:
   assert not r['hit'] and r['hp']==100 and r['maxStep']<=8.9,r
   if r['mode'] in ('center','green','bend','avenue'):
    assert r['middle']>5.1 and r['first'] and r['stops']<.21,r
   if r['mode']=='avenue':assert r['pass'],r
   if r['mode']=='green':assert r['green']>0,r
   if r['mode']=='row':assert r['merge'] and r['signal']<=r['merge'] and r['close']>.9 and r['final']>5.25,r
   if r['mode']=='queue':assert r['first']<r['merge'] and r['at']>98,r
   if r['mode']=='rider':assert r['pass'] and r['merge'],r
   if r['mode']=='left':assert r['d']==0 and 1<r['cut']<3 and not r['inTurn'],r
   if r['mode']=='signal':assert 116<r['stop']<121 and r['exited'] and not r['inTurn'],r
   if r['mode']=='circle':assert r['exited'] and not r['inTurn'],r
  v=q("[22,23,24,25,26].map(m=>race541('green',.05,m))")
  print('Rider speeds',[(r['model'],r['speed']) for r in v]);assert all(not r['hit'] and r['green'] and r['first'] for r in v)
  if '--shots' in sys.argv:
   for key,duration in [('green',2.1),('row',3.1),('left',15.8)]:
    print(q('''let r=race541('%s',.05,22,%s,true),c=G.cars[0];Object.assign(p,localPoint(c,4.2,-3.8),{a:c.a-.6});camYaw=p.a;camMode=0;camPitch=.26;camZoom=1.17;camHold=5;$('banner').style.opacity=0;[r.at,frame54(0)]'''%(key,duration)))
    pg.screenshot(path='.tmp/qa45/'+key+'.png')
  print('PASS · real traffic, three timesteps, five light models, clearance, passing, signals and crossing')
 finally:pg.close()

if __name__=='__main__':
 try:run();assert not errors,errors
 finally:browser.close();pl.stop()
