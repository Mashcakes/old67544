"""Y is a physical street hail, F boards, payment only on accepting a quote."""
from filmChecks import city,browser,pl,errors

def run():
 a,q=city((390,844),True)
 try:
  data=q('''window.seat77=()=>{let n=0;while(exchange&&n++<360){worldTime+=.05;stepExchange(.05)}return n};let c=G.cars.find(v=>v.type===9&&v.stand);window.standid=c.id;Object.assign(p,boardingSpot71(c,1));hailTaxi(c);const n=seat77();[n>16,p.ride===c.id,!!G.rideJob?.seated77,current()?.id,G.cash,currentHands(),!!exchange,gl.getError()]''')
  assert data==[True,True,True,'rides',8500,'',False,0],data
  data=q('''closeAll();let ok=reload54(),j=G.rideJob;handleKey('x');let n=seat77();[ok,!!j.seated77,!p.ride,!G.rideJob,G.cash,G.cars.find(c=>c.id===standid).stand,n>17]''')
  assert data==[0,True,True,True,8500,True,True],data
  print('PASS · parked cab, board before fare, reload, get out at same stand')
  data=q('''const e=roadLeg(2,3,1),c=G.cars.find(w=>w.type===9&&w.ai&&!w.removed);Object.assign(c,lanePoint(e,27,3.25),{ai:true,s:7.5,turnTo:null,returnNav:null,stand:false,serviceRide:false,ix:3,iz:3,d:1});Object.assign(p,coords(lanePoint(e,32,9.55)));G.cars.filter(b=>b!==c&&!b.own&&dist(c,b)<36).forEach(b=>b.removed=true);handleKey('y');let j=G.rideJob;worldTime+=.04;trafficTick(.04);rideTick(.04);drawWorld();updateHUD();[currentHands(),j?.state,j?.carId===c.id,j?.fare,dist(j.pickup,p)<31,blinking(c),gl.getError()]''')
  assert data==['wave','dispatch',True,0,True,1,0],data
  data=q('''let j=G.rideJob,n=0;while(j.state!=='waiting'&&n++<250){worldTime+=.06;trafficTick(.06);rideTick(.06)}let ok=halt61(tripCar());handleKey('f');seat77();[ok,n<250,p.ride===j.carId,current()?.id,G.cash,currentHands()]''')
  assert data==[True,True,True,'rides',8500,''],data
  data=q('''let id=p.ride;selectDestination(current().arg,L.cafe);let o=current().arg,m=quote(o.l,'taxi');requestTrip(o);requestTrip(o);[G.rideJob.state,!G.rideJob.street77,8500-G.cash===m,!!ridePaths61.get(G.rideJob),reload54(),p.ride===id,8500-G.cash===m]''')
  assert data==['riding',True,True,True,0,True,True],data
  print('PASS · visible taxi, same lane wave and pull-in, one fare and trip reload')
  assert not errors,errors
 finally:a.close()

if __name__=='__main__':
 try:run()
 finally:browser.close();pl.stop()