// A car inside the shop is removed from street traffic, not from its driver.
// No second occupant, display-only driver or duplicate set of keys.
const atLift734=()=>!!(p?.lot&&p.ride&&car()?.bay710);
const shopKeys734=c=>!needs700(c)||has652('car',c.id);
const shopTab734=id=>units716[id]?.tab||(id==='paint'?'paint':'service');
const reversing734=c=>roll710?.c===c&&(roll710.phase==='out'||roll710.phase==='apron');
const speed734=c=>speedNumber((roll710?.c===c?roll710.speed||0:abs(c.s))*3.6);
function glance734(c){
 if(!reversing734(c))return 0;
 const s=roll710;
 return .81*(s.phase==='out'?easeBody(portion(s.t,.22,1.08)):1-easeBody(portion(s.t,.71,1.55)))
}
function stop734(c){
 Object.assign(p,{x:c.x,z:c.z,a:c.a,ride:c.id});
 Object.assign(controlsFor(c),{gear:'park',off:true,speed:0,reverse:0,hold:0});
 c.braking=false;c.s=0;setTurn(c,0);runAnim=0;shot95=boom108=null;walkTarget=null;hudTimer=0
}
function controls734(c){
 const id=c.bay710.id,open=serviceOpen(L[id]);
 return [['e',open?(id==='paint'?'Customize':'Service'):'Service desk',()=>open?open658(c,shopTab734(id)):show('reception701',{id})],['f','Get out',()=>leaveCar(true)],['r','Drive out',()=>depart710(c)],['g','Reception',()=>show('reception701',{id})]]
}
function door734(c,enter,j=null){
 if(exchange||rolling710()||!here710(c)||c.order702||!!p.ride===enter||p.ride&&car()!==c)return;
 const d=CAR[c.type],open=isOpenRide(c),z=c.z+(open?0:glass62(c).cabZ);
 // The narrow aisle between the driver's door and the lift post is in
 // room coordinates. A street-space test here can hit a completely unrelated wall.
 let target;
 for(const n of [.415,.64,.25,.82]){
  const q={x:c.x-d.w*.5-.64,z:z+n};
  if(!canStand(q,.33,p.lot))continue;
  if(enter&&dist(p,q)>.38){const line=toFloor314(p,q,true);if(!line?.length||dist(line.at(-1),q)>.33)continue}
  target=q;break
 }
 if(!target)return toast('Clear a path to the driver’s door.');
 closeAll();doorway157();bay658=null;p.path=null;
 if(open&&!enter){stepOut284(c,target);if(j)accept702(c,j);return}
 startExchange(c,enter?'board':'drop',null,-1,true,target);
 if(!exchange)return;
 if(j)exchange.drop702=j;
 if(!enter){
  const u=controlsFor(c);if(u.secure)Sound.cue440('release',c,{side:-1});u.secure=false
 }
 if(!rate)rate=1
}
function stand734(c,pt){
 p.ride=0;Object.assign(p,pt);p.path=null;p.a=angle(p,c);camYaw=p.a;camPitch=.27;camHold=2;
 shot95=boom108=null;setTurn(c,0);ready729(c,now());saveTimer=39;hudTimer=0
}
function collect734(c){
 if(!here710(c)||c.order702||p.ride||!access700(c))return toast('Check the vehicle and your keys.');
 sitIn(c);if(car()===c)depart710(c)
}
function move734(s,z){
 // The wheel rig reads travelled distance. Keep the temporary speed out of
 // the road physics and the save, especially when changing coordinate spaces.
 const c=s.c;s.speed=s.t?abs(c.z-z)/s.dt:0;
 c.z=z;Object.assign(p,{x:c.x,z:c.z,a:c.a})
}
function sill734(s){
 const {c,id,lane}=s;
 if(!access700(c)||sealed289(id)||!size710(c)||onShift159()){roll710=null;return toast('Check the shop and your keys before pulling in.')}
 // Keep the ride intact through the same doorway used on foot. Only take
 // the car off the street once the room has accepted the crossing.
 s.phase='in';s.t=0;enterLot(id);
 if(p.lot!==id){roll710=null;return}
 delete parkingBook().parked[c.id];delete c.apron729;park710(c,id,lane,p.id);ready729(c,now());
 s.stop=c.z;c.braking=false;move734(s,s.stop+rollOffset710(s));
 $('banner').classList.remove('show');hudTimer=0;saveTimer=39
}
function clear734(c,q){
 const hit=a=>a!==p&&!a.ride&&!a.lot&&!a.gone&&!a.dead&&inCarBounds(q,a.x,a.z,.37);
 return !blockedAt(c,q.x,q.z,q.a)&&!people().some(hit)&&!walkers.some(hit)&&!G.officers.some(hit)
}
function driveway734(c){
 const {id,lane}=c.bay710,b=L[id].bay701,d=b.doors[lane-1],half=CAR[c.type].l*.5;
 // Reserve a contiguous path. Never jump past a vehicle blocking the sill.
 let spot;
 for(const gap of [.39,.91,1.48,2.05,2.65,3.25]){
  const q={x:d.x,z:d.z+b.face*(half+gap),a:b.yaw,type:c.type};
  if(!clear734(c,q))break;
  if(gap>=1.48)spot=q
 }
 return spot
}
function street734(s){
 const {c,id,door:d}=s,b=L[id].bay701,target=driveway734(c);
 if(!target||!access700(c)||onShift159()){
  move734(s,s.stop);roll710=null;stop734(c);return toast('Pickup paused. Check the driveway and your keys.')
 }
 // Continue backing out, nose still facing the bay. Do not teleport, turn
 // through 180 degrees or run the normal boarding/ignition sequence twice.
 const start=d.z+b.face*(CAR[c.type].l*.5+.39);
 exitLot(target);if(p.lot){move734(s,s.stop);roll710=null;stop734(c);return}
 delete c.bay710;Object.assign(c,target,{z:start,s:0,slip:0,removed:false,stored:false,door:0});
 Object.assign(s,{phase:'apron',t:0,from:start,to:target.z});move734(s,start);
 camMode=s.view;camYaw=c.a;camPitch=.236;hudTimer=0
}
function apron734(s){
 const {c,t}=s,u=cl(t/1.64,0,1);move734(s,mix(s.from,s.to,u*(2-u)));
 s.door.open=1-easeBody(portion(t,.21,1.62));c.braking=u>.55;
 if(u<1)return;
 roll710=null;doorway157();camYaw=c.a;camPitch=.236;camHold=1.8;
 Object.assign(controlsFor(c),{gear:'auto',reverse:0,off:false,speed:0});setTurn(c,0);saveTimer=39;hudTimer=0
}
function bayLens734(c,turn){
 const d=CAR[c.type];
 if(turn){
  if(turn.walk&&dist(p,c)>3.45)return follow710();
  const aim={x:c.x-d.w*.42,y:Math.max(.93,d.h*.5),z:c.z+.25};
  return camera(aim,2.37,.228,5.27,cl(W/H*1.88,.76,1.67))
 }
 if(camMode===1&&!isOpenRide(c))return seatCamera62(c,camYaw);
 if(camMode>=2)return follow710();
 camera({x:c.x,y:Math.max(.83,d.h*.54),z:c.z},camYaw,cl(camPitch,.11,.72),Math.max(5.54,4.41+d.l*.5)*camZoom,cl(W/H*1.77,.65,1.67))
}
