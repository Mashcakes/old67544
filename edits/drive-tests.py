from check import *
p=openGame((960,660),debug=True)
def q(t):return sim(p,t)
q('startWorld(newState(profile(),"free",opt.flags));rate=0;G.flags.biology=false;G.flags.motives=false;G.cash=1e5;0')
dests=['college','home','outfit','office','taxi','diner','market','dealer','outfit','club','harbor','library','park','cafe','bank','salon','motel','shelter','clinic','union','beach','service','library','office','depot','outfit','paint','office','north','college']
for i,l in enumerate(dests):
 r=q('''(()=>{let start=worldTime;requestTrip({source:{},type:'%s',l:L.%s});let j=G.rideJob,c=tripCar();if(!c)return ['FAILED REQUEST',p.ride,G.heat];let t=0,didBoard=false;function tick(){let dt=.08;worldTime+=dt;t++;if(exchange)stepExchange(dt);trafficTick(dt);rideTick(dt)}
 for(let i=0;i<680&&j.state==='dispatch';i++)tick();let wait=worldTime-start;
 if(j.state==='waiting'){startExchange(c,'board');for(let i=0;i<480&&exchange;i++)tick();didBoard=j.state==='riding'}let boarded=worldTime-start;
 let failures=0,stopped=0,peak=0,origin=coords(c);for(let i=0;i<2450&&G.rideJob?.state==='riding';i++){
 if(i===17)hurryRide();tick();if(dist(c,origin)>6){origin=coords(c);stopped=0}else stopped++;peak=Math.max(peak,stopped);if(stopped>295){failures++;break}}
 let a=[Math.round(wait),Math.round(boarded-wait),Math.round(worldTime-start),Math.round(peak*.08)];if(G.rideJob){let near=G.cars.filter(v=>!v.removed&&v!==c&&dist(c,v)<8).map(v=>[v.type,Math.round(dist(v,c)),Math.round(v.s)]);a.push('DELAY',j.state,Math.round(dist(c,j.dest)),Math.round(c.x),Math.round(c.z),Math.round(c.a*10)/10,near);endExchange();if(j.state==='riding')skipRide();else{cancelRide();visitAt(j.dest)}}return a})()'''%('taxi' if i%3==1 else 'share',l));print(l,r,flush=True)
print('traffic moving',q('[G.cars.filter(v=>v.ai&&v.s>1).length,G.cars.filter(v=>v.ai).length]'))
browser.close();pl.stop()
