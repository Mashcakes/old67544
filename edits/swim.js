let surf=null;
function resetSurf(){surf={deep:false,wet:false,fin:null,warning:false,returning:false,rescue:null,laps:0,position:null}}
const swimming=()=>p&&!p.lot&&!p.ride&&seaDistance(p)>5.9;
const inSurf=()=>p&&!p.lot&&!p.ride&&seaDistance(p)>.08;
const inSalt=c=>!!c&&(c.flooded||seaDistance(c)>.04);
const wetClothes=f=>[30,31,32].includes(f.look);
const waterDrop=(d,f)=>cl(d*.194,0,1.21)*f.height;
const vehicleDrop=c=>c.showroom?0:cl(seaDistance(c)*.166,0,.96);
function enterSurf(l){
 if(car()||p.lot||distanceToLot(p,l)>10)return;
 closeAll();coastalView(l);walkTarget=toSea(eastSide(l),alongCoast(l),shoreAt(alongCoast(l))+8);camPitch=.21;camHold=3;hudTimer=0
}
function swimmerSpeed(d,sprint){
 let b=p.bio,ability=(b.fitness*.002+b.swim*.0024+p.skills.body*.008+(trait('athlete')?.12:0));
 return mix(2.97,(sprint?2.21:1.58)*(1+ability)*(wetClothes(p.f)?1.05:.94)*(G.weather==='Rain'?.77:1)*cl(1-b.injury*.025,.52,1),cl(d/6,0,1))
}
function rideHome(hurt,cause){
 if(surf.rescue)return;
 let b=p.bio,east=eastSide(p),t=Math.min(443,alongCoast(p));
 if(abs(t-L.pier.z)<3.75&&east)t=L.pier.z+Math.sign(t-L.pier.z||1)*4.2;
 const distress=hurt?'Shark encounter':cause==='exhausted'?'Out of stamina':'Strong current';
 if(hurt){let damage=Math.round(rnd(17,25));p.hp=Math.max(0,p.hp-damage);b.injury=Math.max(b.injury,8);stress(20);shake=opt.shake?.51:0;Sound.play('crash')}
 else stress(10);
 const site=swimSites.find(id=>dist(p,L[id])<62),{rough,late}=coastInfo(),guard=site&&!rough&&!late?shoreGuard(site):null,responder=guard?'Lifeguard':'Bay patrol';
 surf.returning=false;surf.rescue={q:freeFoot(toSea(east,t,444.5)),elapsed:0,responder,guard:guard?.id,distress,hurt};
 moodlet('worried',distress+' in Palmera Bay.',5,63,p,true);walkTarget=null;resetKeys();camMode=0;
 banner(distress,responder+' rescue · returning ashore',2060);hudTimer=0
}
function rescueTick(dt){
 let e=surf.rescue;if(p.ride||p.lot){resetSurf();return}
 e.elapsed+=dt;let a=angle(p,e.q),d=dist(p,e.q);camYaw+=ad(camYaw,a)*dt*1.5;camPitch=mix(camPitch,.31,dt*1.7);p.a=a;
 if(e.elapsed>.62){let v=Math.min(d,(4+Math.min(8,e.elapsed*3))*dt);p.x+=sin(a)*v;p.z-=cos(a)*v}
 if(d<1||seaDistance(p)<.16||e.elapsed>6.8){Object.assign(p,freeFoot(e.q));p.bio.stamina=Math.max(24,p.bio.stamina);let {distress,hurt,responder}=e,a=G.people[e.guard];resetSurf();advance(.19);
  if(a&&!unavailable(a)&&isOnDuty(a)){Object.assign(a,freeFoot(localPoint(p,1.72,0)));a.a=angle(a,p);a.motion=0;a.pause=worldTime+6;a.target=null;a.react='talk';a.reactUntil=worldTime+5;a.shout='Are you okay?';relation(a.id).met=true;msg(a.f.name,'Take it easy after that swim. If you’re hurt, get checked at Mercy General.')}
  recordCase('Water rescue',a?.f.name||responder,distress);toast(hurt?'Safe on shore. Rest or visit Mercy General for treatment.':'Safe on shore. Rest before swimming again.');hudTimer=0}
}
function oceanStep(dt){
 if(p.lot||p.ride||exchange){if(surf.wet||surf.returning||surf.fin||surf.rescue)resetSurf();return}
 let d=seaDistance(p),b=p.bio;
 if(d<=0){if(surf.wet||surf.returning){if(surf.laps>8){wish('exercise');moodlet('energized','Swam in Palmera Bay.',3,39,p,true)}if(surf.returning)walkTarget=null;resetSurf();hudTimer=0}return}
 if(surf.rescue)return;
 if(!surf.wet){surf.wet=true;hudTimer=0;toast('Yellow buoys mark the swimming area.','var(--gold)')}
 jump=jumpV=0;b.wet=cl(b.wet+dt*cl(d*14,7,70),0,100);
 if(d<5.9){surf.deep=false;return}
 if(!surf.deep){surf.deep=true;hudTimer=0}
 const moving=surf.position&&dist(p,surf.position)>.005,rough=G.weather==='Rain';surf.position=coords(p);
 const effort=(moving?(key.shift?3.4:1.86):1.12)*(rough?1.45:1)*(1.15-b.swim*.004)*(wetClothes(p.f)?.9:1.12);
 b.stamina=cl(b.stamina-effort*dt,0,100);
 if(moving){surf.laps+=dt;b.swim=cl(b.swim+dt*.075,0,100);skill('body',dt*.004)}
 if(G.flags.biology){b.load=cl(b.load+dt*effort*.32,0,100);b.exposure=cl(b.exposure+dt*(rough?1.2:.46)*(p.f.look===32?.35:1),0,100)}
 if(G.flags.motives){p.need.energy=cl(p.need.energy-effort*dt*.083,0,100);p.need.fun=cl(p.need.fun+dt*.73,0,100)}
 if(b.stamina<=.05){rideHome(false,'exhausted');return}
 if(d<SWIM_LINE-.5){surf.warning=false;surf.fin=null;return}
 if(!surf.warning){surf.warning=true;Sound.play('alert');toast('Beyond the buoys · shark activity. Turn back!','var(--red)');hudTimer=0}
 if(d>SWIM_LINE+1.9||surf.fin){
  if(!surf.fin){let east=eastSide(p),t=alongCoast(p);let q=toSea(east,t+4.5,shoreAt(t)+27.5);surf.fin={...q,a:angle(q,p)}}
  let k=surf.fin,A=angle(k,p);k.a+=ad(k.a,A)*Math.min(1,dt*3.6);
  let speed=d<SWIM_LINE?1.7:3.63;k.x+=sin(k.a)*speed*dt;k.z-=cos(k.a)*speed*dt;
  if(dist(k,p)<1.75&&d>=SWIM_LINE){rideHome(true);return}
 }
 if(d>=RESCUE_ZONE)rideHome(false,'current')
}
function coastHints(){
 if(p.lot||G.rideJob||exchange)return '';
 if(car()?.flooded)return 'Flooded engine · Exit or request a tow';
 if(surf.rescue)return surf.rescue.responder+' bringing you ashore';
 if(swimming())return (surf.warning?'Shark activity · Return to shore':surf.returning?'Swimming back to shore':'Swimming · '+Math.ceil(SWIM_LINE-seaDistance(p))+' m inside the buoys')+' · '+Math.round(p.bio.stamina)+'% stamina';
 if(inSurf())return 'Shallows · Swim inside the yellow buoys';
 if(seaward(p)>=433&&!onPier(p))return car()?'Soft sand · Keep clear of salt water':'Waterfront · Sharks beyond the yellow buoys';
 if(alongCoast(p)<WORLD_MIN+25)return 'Roadworks · Follow the diversion along the perimeter';
 return ''
}
function swimControls(){
 if(surf.rescue)return [];
 return [['e',surf.returning?'Stop swim assist':'Swim ashore',()=>{surf.returning=!surf.returning;walkTarget=null;hudTimer=0}]]
}
function directSwim(){
 let t=Math.min(444,alongCoast(p));if(eastSide(p)&&abs(t-L.pier.z)<3.5)t=L.pier.z+(t<L.pier.z?-3.51:3.51);
 walkTarget=toSea(eastSide(p),t,445);camYaw+=ad(camYaw,angle(p,walkTarget))*.094;camPitch=.235
}
function saltStep(c,dt){
 let d=seaDistance(c);if(d<=0)return;
 const current=abs(c.s);c.s*=Math.exp(-dt*(.84+cl(d*.39,.2,2.8)));
 if(c.flooded){if(abs(c.s)<.1)c.s=0;return}
 if(d>.42){c.service=cl(c.service-dt*d*1.22,0,100);c.hp=cl(c.hp-dt*d*1.6,0,100);c.salt=cl((c.salt||0)+dt*d,0,100)}
 let depth=d*.166;
 if(depth>.48+(CAR[c.type].h-1.25)*.27||c.salt>11){
  c.flooded=true;c.hp=cl(c.hp-29-current*.85,0,100);c.service=cl(c.service-24,0,100);c.s*=.36;stress(9);Sound.play('crash');
  toast('Salt water stalled the engine. Request recovery or step out.','var(--gold)');logMemory('The '+CAR[c.type].n+' flooded in Palmera Bay.','worried');hudTimer=0
 }
}
const towCost=c=>Math.ceil((c.flooded?118:85)*(c.own&&G.cover?.4:1));
function callRecovery(c){
 if(G.heat||G.rideJob||exchange||c.removed||c.ai||c.response||abs(c.s)>.6||p.lot||inSurf()||G.task?.time||p.ride&&c!==car()){toast('Stop on land or in the vehicle before requesting assistance.');return}
 let fee=towCost(c),flooded=inSalt(c),wait=flooded?.84:.42;
 if(G.cash<fee){toast('Not enough cash. You can return for the vehicle later.');return}
 confirmBox(flooded?'Recover this vehicle?':'Call roadside help?',(flooded?'Tow to the coastal road, drain the engine and repair the vehicle.':'Send a mechanic to repair and refuel the vehicle.')+' '+money(fee)+' · '+Math.round(wait*60)+' minutes'+(c.own&&G.cover?' · motor cover applied.':'.'),()=>{
  let spot;if(flooded){let east=eastSide(c);spot=parkingSpot(c,toSea(east,Math.min(416,alongCoast(c)),434.65),east?PI:PI/2);if(!spot||seaDistance(spot)>0){toast('The waterfront pickup is blocked. Try again shortly.');return}}
  if(!spend(fee,'Vehicle recovery'))return;closeAll();
  if(spot)Object.assign(c,spot);Object.assign(c,{flooded:false,salt:0,hp:100,fuel:100,service:100,s:0});
  if(car()===c){Object.assign(p,coords(c));p.a=camYaw=c.a}
  advance(wait);banner(flooded?'Vehicle recovered':'Back on the road',CAR[c.type].n+' · '+money(fee));hudTimer=0
 },'Confirm · '+money(fee))
}
function dryClothing(a,h,sleep){
 const b=a.bio;if(!b.wet)return;
 if(!a.lot&&!a.ride&&seaDistance(a)>.01)return;
 let dry=wetClothes(a.f)?2.16:1;
 b.wet=cl(b.wet-h*dry*(sleep?135:a.lot||a.ride?55:G.weather==='Rain'?7:tempNow()>25?60:28),0,100);
 if(b.wet>46&&G.flags.motives){a.need.comfort=cl(a.need.comfort-h*(dry>1?.83:3.74),0,100);if(tempNow()<22)b.exposure=cl(b.exposure+16*h,0,100)}
}