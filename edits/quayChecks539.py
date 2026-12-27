"""Use the actual Quay bends, tires, collision sweep, chase lens and lap gates."""
import sys
from balanceChecks538 import setup,open_city,pl,browser,errors

Q='''window.cross44=(vel=14,turn=.7,time=.3,k=.25,gas=.75,r=.3,ticks=80,side=-1,z=8,n=30,mode='sport',dt=.05)=>{
 const c=car(),d=start39(n,mode,false,vel);Object.assign(c,trialPoint(z));if(side>0)Object.assign(c,trialPoint(-z),{a:-PI/2});
 Object.assign(p,coords(c));camYaw=c.a;camMode=0;camHold=0;camPitch=.19;shot95=null;
 let rec=[],peak=0,worst=0,b=0;rubber539.length=vapor539.length=0;
 try{for(let j=0;j<ticks;j++){
  let t=j*dt;key[' ']=t>=time&&t<time+r;worldTime+=dt;drive(c,dt,gas,t<turn?side:-k*side);
  worst=Math.max(worst,trialError(c));peak=Math.max(peak,abs(c.slip));
  if(j%10===9)rec.push([t,c.x-L.quayCourse.x,c.z-L.quayCourse.z,trialError(c),c.s,c.slip,c.a,camYaw,rubber539.length,vapor539.length].map(round39));
  if(c.hp<100||c.s<1)b++
 }}finally{key[' ']=false}
 return [c.hp,round39(worst),round39(peak),b,rec,round39(c.s),rubber539.length,vapor539.length]
};
window.stripe539=(sign=1,type=30)=>{
 const c=car();start39(type,'normal',false);Object.assign(c,trialPoint(0),{a:PI/2*sign});Object.assign(p,coords(c));
 G.h=13;G.weather='Clear';camMode=0;camYaw=c.a;camHold=0;shot95=null;motorRun=null;closeAll();frame54(0);
 return [trialReason(),G.h,checkCurb(c).reason,frame54(0)]
};
window.lap539=(dir,dt=.05)=>{
 const c=car();let t=0,at=0,off=0,miss=0,steps=0;
 while(motorRun&&t<85){
  let lead=at,best=100;
  for(let i=-3;i<=12;i++){let a=at+.21*i,d=dist(c,trialPoint(a*dir));if(d<best){best=d;lead=a}}
  at=lead;const error=ad(c.a,angle(c,trialPoint((at+7.2)*dir))),steer=cl(.5*error/Math.max(.32,1-abs(c.s)*.039),-1,1);
  worldTime+=dt;drive(c,dt,cl((9.7-c.s)*.6,0,.8),steer);trialTick(dt);if(motorRun)steps=Math.max(steps,motorRun.next);if(c.hp<100)miss++;off=Math.max(off,trialError(c));t+=dt
 }return [round39(at),round39(t),round39(off),miss,steps,!!G.cool['quay1_'+p.id],frame54(0)]
};$('banner').style.opacity=0;$('toast').replaceChildren();0'''

def run(mobile):
 pg,q=open_city(mobile)
 try:
  q(setup);q(Q)
  # The starting profile's license is randomized. Exercise both states.
  eligible=q('''const card=residentCard();card.license=0;let first=stripe539()[0];
   Object.assign(card,{license:G.day+3,suspended:0,revoked:false});[first,trialReason()]''')
  assert eligible==['A valid license is required.',''],eligible
  if not mobile:
   trace=q('''let c=car(),n=0,bad=[];for(let i of [0,4,16,30,35]){c.type=i;for(let s=-4;s<=4;s++)for(let j=0;j<trialMeters;j+=.35){let v=trialPoint(j,s),h=blockedAt(c,v.x,v.z,v.a,[],true,0);n++;if(h)bad.push([i,j,s])}}[n,bad.slice(0,5),gl.getError()]''');print('Tarmac',trace);assert not trace[1] and not trace[2]
  bends=q('''[.01667,.05,.08].flatMap(t=>[-1,1].map(dir=>{
   const a=cross44(15,.8,.25,.11,.62,.25,Math.round(2.15/t),dir,15,30,'sport',t);
   return [t,dir,...a.slice(0,4),...a.slice(5),abs(car().slip),frame54(0)]}))''')
  print('Bends',bends)
  assert all(r[2]==100 and r[3]<1.7 and .35<r[4]<.52 and not r[5] and r[6]>13 and 15<r[7]<=300 and 10<r[8]<=54 and r[9]<.04 and not r[10] for r in bends)
  # 564: yaw follows the drift, the driver's chosen lens no longer widens.
  lens=q('''let a=cross44(15,.8,.25,.11,.62,.25,22,-1,15);[frame54(0),CAM.focal,camYaw-car().a,glReady]''');assert not lens[0] and lens[1]==1.77 and lens[2]>.2 and lens[3],lens
  if '--shots' in sys.argv:pg.screenshot(path=f'.tmp/qa44/chase-{mobile}.png')
  clear=q('''opt.autocam=false;worldTime+=34;frame54(0);let a=[CAM.focal,rubber539.length,vapor539.length];opt.autocam=true;
  G.weather='Rain';cross44(15,.8,.25,.11,.62,.25,22,-1,15);[...a,rubber539.length,vapor539.length,frame54(0)]''');assert clear==[1.77,0,0,0,0,0],clear
  pg.emulate_media(reduced_motion='reduce');pg.wait_for_timeout(150)
  still=q('''G.weather='Clear';cross44(15,.8,.25,.11,.62,.25,22,-1,15);[frame54(0),CAM.focal,vapor539.length]''');assert still==[0,1.77,0],still
  pg.emulate_media(reduced_motion='no-preference');pg.wait_for_timeout(150)
  for dir in [-1,1]:
   start=q(f'stripe539({dir})');print('Stripe',start);assert not start[0] and not start[-1],start
   a=q("show('stint',{});[fit349(),$('panel').innerText.includes('Corner practice')]");assert a==[0,True],a
   btn=pg.get_by_role('button',name='Start trial',exact=True);btn.tap() if mobile else btn.click()
   v=q(f'lap539({dir})');print('Lap',dir,v);assert v[0]>187 and v[2]<4 and v[3:]==[0,14,True,0],v
  print('PASS · timed laps through real gates',mobile)
 finally:pg.close()

if __name__=='__main__':
 try:
  for m in (False,True):run(m)
  assert not errors,errors
 finally:browser.close();pl.stop()
