// Vylo pickup rules, after the services it parodies. A ride has a four-digit
// PIN the driver asks for at the door. Cancelling is free while the driver
// has barely set off, costs a small fee once they are most of the way, and
// more once they are at the kerb. A driver who is kept waiting says so, and
// after five minutes leaves and charges a no-show fee. Lifts from friends
// and taxis are not Vylo rides and are untouched.
const vylo492=j=>!!j&&j.type!=='taxi'&&j.type!=='lift'&&!j.street77&&j.fare>0;
function pin492(j){
 let n=G.seed>>>0;for(const ch of String(j.driver)+j.carId+':'+Math.round(j.fare*100))n=(Math.imul(n^ch.charCodeAt(0),16777619))>>>0;
 return String(1000+n%9000)
}
function cancelFee492(j){
 if(!vylo492(j)||j.state==='riding')return 0;
 if(j.state==='waiting')return Math.min(5,j.fare);
 const c=tripCar(),d=c&&j.pickup?dist(c,j.pickup):0;
 j.far492=Math.max(j.far492||0,d);
 return d<Math.max(90,j.far492*.4)?Math.min(3,j.fare):0
}
function wait492(){
 const j=G.rideJob;if(!vylo492(j)||j.state!=='waiting'||exchange){if(j&&j.state!=='waiting')delete j.here492;return}
 j.here492??=worldTime;const t=worldTime-j.here492,first=String(j.driver).split(' ')[0];
 if(t>=180&&!j.nudge492){j.nudge492=true;msg('Vylo',first+': I’m at the pickup. I can wait two more minutes.');toast('Vylo · '+first+' can wait two more minutes','var(--gold)')}
 if(t>=300){
  const fee=Math.min(5,j.fare),back=j.fare-fee;closeTrip();saveTimer=38;if(back>0)refund105(j,back);
  msg('Vylo','Your driver waited five minutes and left. No-show fee '+money(fee)+(back>0?' · '+money(back)+' refunded.':'.'));toast('Vylo · driver left · no-show fee '+money(fee),'var(--red)')
 }
}
