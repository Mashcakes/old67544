// Direction in the same horizontal frame as the traffic and foot contacts.
// The eastern and southern coasts meet at a corner. A pier is dry, but
// people on the pier can hear the water below. Streets past the dune can't.
function coast459(q){
 if(!q||q.lot||seaward(q)<sandLine-3.8)return 0;
 const bank=shoreAt(alongCoast(q),eastSide(q)),gap=bank-seaward(q);
 return easeBody(cl((18-gap)/16,0,1))
}
function shorePan459(q){return (eastSide(q)?cos(camYaw):sin(camYaw))*.71}
function bank459(q){
 if(!q||q.lot||q.x<head126-6.4||q.x>461||abs(q.z-center(0))>24)return 0;
 const distance=abs(q.z-riverZ87(q.x))-width126(q.x);
 return cl(1-Math.max(0,distance)/7.8,0,1)*(q.deck88?.31:1)
}
function tap459(a,q){
 if(!p.lot||a.lot!==p.lot||!q?.station||!q.flow331||q.annex||q.waiting||!q.elapsed||q.station.condition<=0||!q.total)return;
 const u=q.elapsed/q.total;
 if(!q.flow331.windows.some(([i,j])=>i<=u&&u<j))return;
 const s=position458(furnPos(q.station));if(s.gain<.012)return;
 const bath=q.kind==='shower2',spray=q.kind==='shower',flush=q.kind==='toilet';
 return {freq:(bath?918:flush?511:spray?2930:1930)*s.high,volume:s.gain*(spray?.073:bath?.114:flush?.083:.064),pan:s.pan}
}
function fixture459(a,q,kind){
 if(!ctx||!G||!p||!playing||!rate||watching||document.hidden||opt.muted||!opt.volume||a.lot!==p.lot||q.annex||live134()||liveMatch()||isBroadcast43())return;
 const cloth=kind==='cloth',f=cloth||!q.station?a:furnPos(q.station);
 const s=position458(f,f===p),gain=s.gain*(cloth?opt.steps221:opt.city221);
 if(gain<.005)return;
 const kit=kitFor221(),pan=s.pan,noise=(hz,v,d,t=0,end=0)=>brush221(hz*(end?1:s.high),gain*v,d,pan,s.lag+t,end);
 kit.reflect442=!!p.lot;
 try{
  if(cloth){
   if(a===p)rustle221(gain*1.46,pan,0);
   else noise(1164,.067,.168)
  }else if(kind==='flush'){
   noise(1935,.108,.074);noise(203,.073,.219,.014,84);
   noise(329,.158,.59,.046);noise(862,.131,.69,.115);noise(88,.039,.28,.3,126)
  }else{
   const hz=kind==='jar'?873:kind==='on'?2110:1425;
   noise(hz,.118,.074);noise(hz*.36,.038,.097,.012,hz*.18);
   if(kind==='off')noise(402,.091,.143,.035)
  }
 }finally{kit.reflect442=false}
}
let air119=null;
function reset459(){
 if(!air119)return;
 dispose439(air119);air119=null
}
function environment119(active,T){
 const tour=!playing&&!opt.classic&&!ui.length&&!reel.hold&&!sport196(reel.shot)&&reel.town?.people?.me;
 const live=!!((active&&playing&&rate&&p&&G&&!isBroadcast43()&&!liveMatch()||tour)&&!opt.muted&&opt.volume&&opt.city221&&!document.hidden);
 if(!live){
  if(air119&&!air119.hush){air119.hush=T+.81;fade439(air119.out.gain,0,T,.014)}
  if(air119&&T>=air119.hush)reset459();return
 }
 const loc=tour||p,trip=!tour&&live134(),room=!tour&&!trip&&loc.lot;
 const outdoors=!trip&&!room,coast=outdoors?coast459(loc):0,river=outdoors?bank459(loc):0;
 const rain=outdoors&&!tour?airMix72()[2]:0;
 // Never reuse a stale swimming pose after a warp, vehicle pickup or load.
 const depth=outdoors&&!tour&&!loc.ride&&surf?.depth>0&&swimmingDepth(loc)>.02?surf.depth:0;
 const current=trip?'travel':room|| (depth?'submerged':coast?'beach':river?'river':'street');
 let a=air119;
 if(!a){
  if(!room&&!coast&&!river&&!rain&&!depth&&!trip)return;
  a=air119=group439();a.wave=tone439(a,.86,0,.359);a.wash=tone439(a,.63,0,1.387);
  a.valve=tone439(a,.78,0,.857);a.other=tone439(a,.72,0,1.943);a.bubble=0;a.railNext=T
 }
 const changed=a.hush||current!==a.place||a.owner!==loc;
 if(!changed&&T<a.next)return;
 a.owner=loc;a.place=current;a.next=T+(room?.028:.055);a.hush=0;
 fade439(a.out.gain,opt.city221*(tour?.56:dialogue||utter133?.56:1),T,.02);
 const tap=(layer,s)=>aim439(layer,T,s?.freq||1800,s?.volume||0,s?.pan||0,.016);
 tap(a.valve,room&&tap459(p,p.q?.[0]));
 let strongest;
 if(room)for(const [b,q] of residentSteps){
  if(b===p||b.dead||b.gone)continue;
  const other=tap459(b,q);if(other&&(!strongest||strongest.volume<other.volume))strongest=other
 }
 tap(a.other,strongest);
 if(trip){
  const h=trip.hops[trip.i],rail=lines134[h.key].rail,v=glide134(leg134(h),sec134()-departed134(h)),speed=cl(v.speed/17,0,1);
  const level=rail?trip.platform?.44:1:.83;
  aim439(a.wave,T,(rail?115:77)+speed*76,level*(.063+speed*.21),0);
  aim439(a.wash,T,457+speed*327,level*(.012+.041*speed),0);
  if(rail&&speed>.1&&T>a.railNext){a.railNext=T+.915/(.38+speed);noise(.101,.047*opt.city221,532);note(146,79,.087,'triangle',.05*opt.city221)}
  return
 }
 const c=!tour&&car(),doors=c&&!isOpenRide(c)?camMode===1?.13:.41:1;
 const wash=.5+.5*sin(worldTime*1.16+sin(worldTime*.52));
 const surfPan=coast?shorePan459(loc):river?Math.sign(riverZ87(loc.x)-loc.z)*sin(camYaw)*.68:0;
 const breaking=coast*(.084+.098*wash),flow=river*.035,low=Math.max(breaking,flow);
 const lag=changed?.018:.082;
 aim439(a.wave,T,depth?113:coast?207+wash*142:467,depth?.101:doors*low,depth?0:surfPan,lag);
 aim439(a.wash,T,rain>.13?2970:river&&!coast?1781:1491+wash*847,depth?0:doors*(rain*.029+river*.024+coast*(.014+.038*wash)),surfPan*.73,lag);
 if(depth>.66&&T>a.bubble){a.bubble=T+1.47+.27*sin(T*8);noise(.53,.051*opt.city221,644);note(262,373,.17,'sine',.026*opt.city221);note(342,536,.19,'sine',.013*opt.city221,.07)}
 // Silence after leaving an emitter doesn't need to keep four nodes running.
 if(!room&&!coast&&!river&&!rain&&!depth){a.empty??=T;if(T-a.empty>.46)reset459()}else a.empty=null
}
