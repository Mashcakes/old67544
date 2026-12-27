"""Same pedal trace, both selectors. Advance the real lane under the tires;
a stationary chassis on an incline is not a moving load test."""
from voiceChecks540 import sound_city,pl,browser,errors

TEST='''window.pull573=(type,mph,slope,full,gear,dt,tick)=>{
 const c=car(),d=start39(type,'normal',false,mph/2.236936),old=moveVehicle,road=belt88[1];
 let n=slope===1?15:slope===-1?420:219;
 const point=()=>Object.assign(c,expressPoint88(road,n));point();contact535.delete(c);d.gear=gear;
 delete c.cargo;const empty=hold468(c,c.s);storageFor(c);if(empty!==hold468(c,c.s))throw Error('unopened bin');
 if(full){c.cargo=readCargo(c,{trunk:{water:cargoLimit(c,'trunk')}});if(empty>=hold468(c,c.s))throw Error('full bin')}
 const trace=[],shifts=[];let x=d.gearNum,at=0,high=0,grade=0,air=0,cut=0,brakes=0,early=0;
 try{
  moveVehicle=()=>{n+=c.s*dt;point()};
  for(let j=0;j*dt<3.28;j++){
   const t=j*dt;worldTime+=dt;const gas=t<.28?.21:t<.76?0:t<2.44?.82:.22;
   drive(c,dt,gas,0);const a=support535(c),r=60*revs469(c,d,pedals439.get(c)?.open||0),g=d.gearNum;
   if(c.braking)brakes++;if(a){grade=Math.max(grade,slope*a.grade);air=Math.max(air,a.air)}
   if(!Number.isFinite(c.s+r)||gearText(c)!=='D'+g||abs(g-x)>1)throw Error('shift gap');
   if(g!==x){if(at&&t-at<.4)early++;shifts.push([round39(t),g,round39(c.s*2.236936)]);at=t;x=g}
   if(tick&&tick(t,g))cut++;high=Math.max(high,r);
   trace.push([g,round39(c.s),Math.round(r)])
  }
 }finally{moveVehicle=old}
 return {type,mph,full,slope,high,grade,air,brakes,shifts,early,cut,trace}
};
window.check573=()=>{
 let n=0,frames=0,events=0,high=0,air=0,seen=[],maxdiff=0;
 for(const dt of [.025,.04,.08])for(const type of [3,30])for(const mph of [45,55,70]){
  const out=[];
  for(const full of [false,true])for(const grade of [1,0,-1]){
   const a=pull573(type,mph,grade,full,'auto',dt),b=pull573(type,mph,grade,full,'drive',dt);
   if(JSON.stringify(a.trace)!==JSON.stringify(b.trace)||a.early||a.brakes||a.high>plant469(car()).red*61||grade&&a.grade<.096)throw Error('timing '+JSON.stringify([type,mph,dt,full,grade,a.early,a.shifts,a.grade,a.trace[0],b.trace[0]]));
   n+=2;frames+=2*a.trace.length;events+=2*a.shifts.length;high=Math.max(high,a.high);air=Math.max(air,a.air);
   out.push(a.trace.at(-1)[1]);if(dt===.04&&mph===55&&!full)seen.push([type,grade,a.shifts,round39(out.at(-1)*2.236936)])
  }
  if(out[0]>=out[1]||out[1]>=out[2]||out[3]>=out[4]||out[4]>=out[5])throw Error('no grade response '+out);
  for(let i=0;i<3;i++){maxdiff=Math.max(maxdiff,out[i]-out[i+3]);if(out[i]<=out[i+3])throw Error('payload '+out)}
 }
 return [n,frames,events,Math.round(high),round39(air),maxdiff,seen]
};
window.hear573=async(i,g,full,selector)=>{
 const run=await bounce540(3.36,`pull573(${i},55,${g},${full},'${selector}',.04,(t,k)=>{
  stampAt(t);motor439(c,t,true);return motorRack439?.gear!==k
 })`,24000);
 return [run.trace.cut,run.read(.58,.75)[0],...run.read(1.3,2.43).slice(0,2)]
};0'''

def run():
 pg,q=sound_city();pg.set_default_timeout(61000)
 try:
  q(TEST);a=q('check573()');print('Grade',a);assert a[0]==216 and a[2]>216 and a[4]<.08,a
  arr=[]
  for i in [3,30]:
   for g in [0,1,-1]:
    for full in ['true','false']:
     for gear in ['auto','drive']:
      x=q(f"hear573({i},{g},{full},'{gear}')");arr.append(x)
      assert x[0]==0 and x[1]>.00005 and .0002<x[2]<x[3]<.65,x
  print('Voice',len(arr),min(a[1] for a in arr),max(a[3] for a in arr));print('PASS · grade, cargo, timing, selectors and rendered sound')
 finally:pg.close()
if __name__=='__main__':
 try:run();assert not errors,errors
 finally:browser.close();pl.stop()
