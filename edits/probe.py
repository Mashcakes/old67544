from check import *
p=openGame((1120,740),debug=True)
def q(s):return sim(p,s)
def run():
 print(q("[places.length,wardrobe.length,glReady]"));q("startWorld(newState(profile(),'free',opt.flags));rate=1;show('pause');0")
 print(q('[entrances.length,blocks.length,places.filter(l=>!l.entry).map(l=>l.id),G.cars.length,G.people.me.f.name, Object.keys(L).length,entrances.filter(l=>!roomPlans[l.template]).map(l=>l.id)]'))
 print('open all lots',q("(()=>{let bad=[];for(let l of entrances){if(l.template==='home')continue;let fs=roomFurniture(l.id);if(solid(l.entry.x,l.entry.z,.31)||indoorBlocked(door.x,door.z,.3,l.id))bad.push(l.n);for(let f of fs){let [w,d]=furnSize(f);if(f.i+w>11||f.j+d>8)bad.push('outside'+l.n)}}return bad.slice(0,14)})()"))
 print('contacts',q('G.cars.filter(c=>!c.removed&&blockedAt(c,c.x,c.z,c.a)).length'))
 print('prompts',q('prompts().map(a=>a[1])'))
 for id in ['outfit','college','diner','bank','dealer','home','market','salon','clinic','office','club','library']:
  u=q("(()=>{let l=L['"+id+"'];if(p.lot)exitLot();Object.assign(p,coords(l));p.ride=0;enterLot(l.id);if(p.lot!==l.id)return 'failed enter';drawWorld();updateHUD();show('pause');return [p.lot,guests.length]})()")
  if id in ['outfit','college','diner']:
   q('closeAll();rate=0;0');snap(p,id,200,True);q("show('pause');0")
  print(u,end=' ')
 print('\nrides')
 q("closeAll();exitLot();p.ride=0;Object.assign(p,SPAWN);rate=0;0")
 for l in ['outfit','college','home','cafe','clinic','shelter','office']:
  t=q('''(()=>{rate=0;requestTrip({l:L.'''+l+''',type:'share',source:{}});let c=tripCar();let res=[Math.round(dist(c,p))];for(let i=0;i<2400&&G.rideJob?.state==='dispatch';i++)simulate(.05);res.push([G.rideJob?.state,Math.round(worldTime),Math.round(dist(c,p))]);if(G.rideJob?.state!=='waiting')return res;startExchange(c,'board');for(let i=0;i<500&&exchange;i++)simulate(.05);res.push([G.rideJob?.state,Math.round(tripDistance()),G.rideJob?.route.length]);if(G.rideJob?.state!=='riding')return res;hurryRide();for(let i=0;i<2900&&G.rideJob;i++)simulate(.05);res.push([G.rideJob?.state,p.ride,Math.round(dist(p,L.'''+l+''')),Math.round(worldTime)]);if(G.rideJob){res.push([G.rideJob?.route.slice(0,2),Math.round(c.x),Math.round(c.z),Math.round(c.a*100)/100,Math.round(c.s)]);skipRide()}return res})()''')
  print(l,t,flush=True)
 print('police test')
 print(q('''(()=>{Object.assign(p,SPAWN);G.rideJob=null;let c=G.cars[0];sitIn(c);let hist=[];changeHeat(2,'Test');let before=G.stat.arrests;for(let i=0;i<600&&G.heat;i++){simulate(.05);if(i%60===0)hist.push([i/20,police[0]?.duty,police[0]?Math.round(dist(police[0],p)):null,G.officers[0]?Math.round(dist(G.officers[0],p)):null,p.ride,exchange?.kind])};return [hist,G.stat.arrests-before]})()'''))
 print('errors',errors)
if __name__=='__main__':
 try:run()
 finally:browser.close();pl.stop()
