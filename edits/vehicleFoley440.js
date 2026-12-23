// One metal strike per contact. Subsequent cues are for actual parts:
// a lens breaking, a valve leaking, or an airbag that really deployed.
let shop440=null,inside440=null,outside440=null;
const impacts440=new WeakMap(),noiseGate440=new WeakMap();
function reset440(){
 dispose439(inside440);dispose439(outside440);
 inside440=outside440=shop440=null
}
function target440(personal){
 const out=personal?(inside440??=group439()):(outside440??=group439());
 const volume=personal?opt.vehicle439:opt.city221;
 if(out.next<0){out.out.gain.value=volume;out.next=volume}
 else if(out.next!==volume){fade439(out.out.gain,volume,ctx.currentTime,.012);out.next=volume}
 return out.out
}
function cue440(k,c,info={}){
 if(!ctx||!c||opt.muted||!opt.volume||document.hidden||!p||!G||(!playing&&!watching))return;
 if(watching&&(opt.classic||reel.hold||sport196(reel.shot)||ui.length))return;
 if(!watching&&(isBroadcast43()||liveMatch()||live134()))return;
 const {hit,side=0}=info,near=car(),contact=k==='impact'||k==='lens'||k==='graze'||k==='leak';
 const personal=!watching&&(c===near||near&&(hit?.other===near||hit?.first435===near.id)||exchange?.c===c||k==='park'||k==='pump');
 if(!(personal?opt.vehicle439:opt.city221))return;
 const pos=hit?.point435||c,ear=outside(),range=personal?0:dist(pos,ear);
 if(range>48||!personal&&p.lot&&range>18)return;
 if(k==='impact'&&hit){if(impacts440.get(hit)===worldTime)return;impacts440.set(hit,worldTime)}
 const v=info.speed||0,now=ctx.currentTime;
 if(k==='graze'||k==='horn'){
  const id=k==='horn'?'horn':'metal',gate=noiseGate440.get(c)||{};
  if(gate[id]>now)return;gate[id]=now+(id==='horn'?.19:.235);noiseGate440.set(c,gate)
 }
 const cabin=personal&&camMode===1&&!isOpenRide(c),far=p.lot?.21:!personal&&near?.41:1;
 const volume=personal?1:far*cl(1-range/48,0,1)/(1+.006*range*range)*(watching?.72:1);
 const point=personal&&contact&&hit?.point435?sin(angle(near||p,pos)-camYaw):side;
 const pan=personal?point*.57:sin(angle(ear,pos)-camYaw)*.85;
 const out=target440(personal),r=kitFor221().random;
 const tone=(f,g,len,delay=0,end=0,offset=0,q=.83)=>brush221(f,g*volume,len,pan+offset,delay,end,q,out);
 const big=trail44(c)||CAR[c.type].h>1.86,ev=electric(c),bike=isOpenRide(c),pitch=big?.802:bike?1.33:1;
 if(k==='start'){
  if(footPowered(c)){tone(2770,.058,.13,.005);return}
  tone(1721,.108,.063,.042);tone(289,.073,.137,.071,104);
  if(!c.hp||!c.fuel||c.flooded)return;
  if(ev){tone(1046,.044,.34,.091,1046);tone(1569,.027,.412,.192,1569);return}
  for(let j=0;j<3;j++){
   const u=j*.065+.116;tone(670+j*96,.118,.093,u);tone(67*pitch,.069,.105,u,89*pitch)
  }
  tone(131*pitch,.085,.338,.246,67*pitch);tone(249,.25,.354,.21)
 }else if(k==='off'){
  tone(895,.115,.102);tone((ev?224:87)*pitch,.064,.35,.014,ev?145:32);tone(375,.112,.14,.232)
 }else if(k==='park'){
  tone(613,.077,.122,.012);tone(1376,.074,.121,.063)
 }else if(k==='clip'||k==='release'||k==='select'){
  const lock=k==='clip',lever=k==='select';
  tone(lever?572:2280,.132,.071);tone(lever?325:1150,.172,.084,.028);
  tone(lever?208:lock?512:763,lever?.059:.037,.091,.026,lever?91:287);
  if(!lock&&!lever)tone(1865,.073,.319,.073,0,-.25)
 }else if(k==='open'||k==='close'){
  const shut=k==='close';
  tone((shut?618:1914)*pitch,.241,.108);tone((shut?169:289)*pitch,shut?.117:.052,.23,.018,shut?54:131);
  tone(shut?283:705,.179,.226,.025);tone(2657,shut?.103:.152,.081,.048);
  if(!shut&&CAR[c.type].used)tone(547,.021,.31,.155,739)
 }else if(k==='horn'){
  if(footPowered(c)||[25,26].includes(c.type)){
   tone(3180,.24,.053);tone(2053,.064,.647,.014,2044);tone(3053,.034,.58,.018,3053);return
  }
  const f=(big?271:bike?439:359)+(c.type%5)*8;
  for(const base of [f,f*1.221]){
   tone(base,.085,.382,0,base*.996);tone(base*2,.038,.387,.011,base*1.99);
   tone(base*3,.021,.324,.017,base*2.986)
  }
  tone(1300,.078,.061);tone(403,.105,.094,.362)
 }else if(k==='impact'){
  const strength=cl((Math.max(v,(hit?.speed440||v)*.76)-2.3)/24,.06,1);
  const broad=cl((hit?.point435?.width||.2)/.91,0,1);
  const mass=cl(Math.sqrt(1640/mass385(c)),.67,1.63);
  const gain=.21+.79*Math.sqrt(strength),edge=hit?.yard372||hit?.environment;
  tone((137-32*broad)*mass,.192*gain,.211+strength*.113,.004,39*mass);
  tone(237*mass,.41*gain,.264+strength*.11);
  tone(edge?1103:723,.272*gain,.201,.014,0,-.12);
  for(let j=0;j<1+Math.floor(strength*3);j++){
   const t=.018+j*r(.035,.061),f=r(384,1228)*mass;
   tone(f,gain*r(.103,.23),.121,t,0,r(-.26,.26),1.81);
   tone(f*.58,.041*gain,.14,t,f*.36)
  }
  if(strength>.23)tone(352,.167*gain,.28,.227,0,-pan*1.4);
  if(strength>.48&&!cabin)tone(766,.084*gain,.314,.38,0,r(-.36,.36))
 }else if(k==='graze'){
  tone(867,.123,.276);tone(r(1540,2386),.077,.151,.061);tone(249,.043,.136,.028,142)
 }else if(k==='lens'){
  tone(2991,.218,.14,.029);
  for(let i=0;i<6;i++){
   const f=r(2377,7137),at=.053+r(.021,.094)*i;
   tone(f,r(.014,.038),r(.085,.183),at,f*.89,r(-.34,.34))
  }
 }else if(k==='bag'){
  tone(1347,.31,.095,.012);tone(201,.257,.203,.038);tone(3177,.156,.429,.068)
 }else if(k==='leak'||k==='pump'){
  const lamp=k==='pump';tone(1380,.139,.071,lamp?0:.102);
  tone(3218,lamp?.116:.076,lamp?.519:.737,lamp?.049:.154);
  if(lamp)tone(573,.179,.127,.525)
 }
}
function moving440(r,road,voice,d,cabin,reset,t){
 const {c,spec:s}=r,pan=road.side*.53;
 const scale=cabin?1:.64,dt=worldTime-r.geo;
 const distMoved=Number.isFinite(r.x)?Math.hypot(c.x-r.x,c.z-r.z):0;
 r.x=c.x;r.z=c.z;
 const hit=(f,g,len,p=0,delay=0,end=0,q=.82)=>brush221(f,g,len,p,delay,end,q,r.out);
 if(reset||dt<0||dt>.58||distMoved>13){r.wipe=null;r.speed440=road.v;return}
 if(!s.open&&voice.running&&road.rain>.1){
  const mode=c.build?.wipers||'auto',cycle=blade439(mode,worldTime);
  const pass=mode==='off'?-1:cycle<.458?0:cycle<.919?1:-1;
  if(pass!==r.wipe&&pass>=0&&r.wipe!=null){
   const a=pass?1:-1;
   hit(pass?712:878,scale*.087,.368,-a*.36);
   hit(pass?1081:1381,scale*.058,.287,a*.31,.131);
   hit(197,scale*.037,.081,-a*.31,0,101)
  }
  r.wipe=pass
 }else r.wipe=null;
 if(r.speed440>1.45&&road.v<.48&&s.heavy&&c.braking&&t>(r.hissAt||0)){
  hit(2114,.073,.354,.28);hit(292,.114,.144,.21,.173);r.hissAt=t+1.22
 }
 r.speed440=road.v;
 if(distMoved<.0001||road.v<.16)return;
 // Flats, bent links and loose fascia use distance, not a metronome. A
 // stalled vehicle cannot keep rattling at the last measured road speed.
 const pulse=(k,period,gap)=>{
  const m=(r[k]||0)+distMoved;r[k]=mod(m,period);
  if(m<period||t<r[k+'Next'])return false;r[k+'Next']=t+gap;return true
 };
 if((road.flat>.04||road.bend>.15)&&pulse('lug',TAU*(s.r-.067*road.flat),.084)){
  const n=(road.flat+.62*road.bend)*cl(road.v*.52,.28,1);
  hit(122,.067*n,.14,pan,0,53);hit(427,.173*n,.128,pan,.017);
  if(road.bend>.26)hit(1488,.064*n,.092,pan,.048)
 }
 const joint=road.surface==='deck'||road.surface==='planks';
 if(joint&&pulse('join',road.surface==='deck'?17.5:1.712,.16)){
  hit(104,.044,.153,-.18,0,56);hit(668,.092,.14,-.21);
  const axle=(s.open?1.4:layout434(c).base)/road.v;
  if(axle<.19)hit(328,.092,.142,.18,axle)
 }
 if((road.rough||road.wet>.58)&&pulse('grit',road.rough?1.379:4.3,.143)){
  const p=kitFor221().random(-.66,.66);hit(road.rough?1578:2276,.079*cl(road.v/7,0,1),road.rough?.114:.247,p)
 }
 if((c.panels290?.[0]>16||c.panels290?.[1]>16)&&pulse('snag',road.rough?1.953:7.21,.221)){
  hit(749,.073,.176,.22);hit(554,.023,.094,.17,.041,353)
 }
 if(s.manual&&pulse('spoke',1.19,.098))hit(3027,.048,.045,.21)
}
function tool440(active,t){
 if(inside440&&inside440.next!==opt.vehicle439)target440(true);
 if(outside440&&outside440.next!==opt.city221)target440(false);
 const q=active&&playing&&rate&&p?.q?.[0];
 if(!q||!q.elapsed||!q.live||q.kind!=='garageWork'||opt.muted||!opt.volume||!opt.vehicle439||document.hidden){shop440=null;return}
 if(shop440?.q!==q)shop440={q,beat:-1,next:t};
 const n=Math.floor(q.elapsed/q.total*9);
 if(shop440.beat===n||shop440.next>t)return;
 shop440.beat=n;shop440.next=t+.16;
 const r=kitFor221().random,group=target440(true),pan=r(-.33,.33);
 if(n<3){brush221(817,.091,.207,pan,0,0,.81,group);return}
 const w=n>6?2:q.live.work437?5:4;
 for(let j=0;j<w;j++)brush221(r(986,2109),.144/(1+j*.123),.048,pan,j*.048,0,1.81,group);
 brush221(352,.039,.125,pan,w*.048,129,.81,group)
}