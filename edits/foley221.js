// Small, distance-panned acoustic events. Each envelope has a finite life.
// Never allocate a noise buffer per foot, vehicle, drum or spectator.
let kit221=null;
function reset221(){
 if(!kit221)return;
 const mix=kit221.out;mix.gain.setTargetAtTime(0,ctx.currentTime,.013);
 setTimeout(()=>mix.disconnect(),100);kit221=null
}
function kitFor221(){
 if(kit221)return kit221;
 const seed=rng(2589832),random=rng((G?.seed||935)*133+219),buffer=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*2.6),ctx.sampleRate);
 const raw=buffer.getChannelData(0);for(let i=0;i<raw.length;i++)raw[i]=seed(-1,1);
 const out=ctx.createGain();out.gain.value=.91;out.connect(master);
 kit221={buffer,out,random,left:false,stepAt:-1,uiAt:-1,sceneAt:-1,passAt:0,peopleAt:0,drumAt:0,weatherAt:0};
 return kit221
}
function brush221(freq,gain,span,pan=0,delay=0,pitch=0,q=.82){
 if(gain<.00012||!Number.isFinite(gain+span+freq+pan+delay+pitch)||!kit221)return;
 const {out,buffer,random:r}=kit221,t=ctx.currentTime+delay,end=t+span;
 const env=ctx.createGain(),src=pitch?ctx.createOscillator():ctx.createBufferSource();
 if(!pitch){
  const eq=ctx.createBiquadFilter();eq.type='bandpass';eq.frequency.value=freq;eq.Q.value=q;
  src.buffer=buffer;src.connect(eq);eq.connect(env)
 }else{
  src.type='sine';src.frequency.setValueAtTime(freq,t);src.frequency.exponentialRampToValueAtTime(pitch,end);src.connect(env)
 }
 // Short impacts have a fast attack. Swells have a broader shoulder.
 const up=span>.33?span*.3:Math.min(span*.092,.008);
 env.gain.setValueAtTime(.000001,t);env.gain.linearRampToValueAtTime(gain,t+up);
 if(span>.33)env.gain.linearRampToValueAtTime(gain*.68,t+span*.62);
 env.gain.exponentialRampToValueAtTime(.000001,end);
 if(ctx.createStereoPanner&&abs(pan)>.01){const stereo=ctx.createStereoPanner();stereo.pan.value=cl(pan,-.89,.89);env.connect(stereo);stereo.connect(out)}else env.connect(out);
 if(pitch)src.start(t);else src.start(t,r(0,.74));src.stop(end+.012)
}
function floorSound221(){
 if(p.lot){
  if(inBay212())return 'concrete';
  const i=Math.floor(p.x/TILE+COLS/2),j=Math.floor(p.z/TILE+ROWS/2),fs=roomFurniture();
  if(fs.some(f=>{if(f.k!=='rug')return false;const [w,d]=furnSize(f);return i>=f.i&&i<f.i+w&&j>=f.j&&j<f.j+d}))return 'carpet';
  const v=G.room.tiles[i+j*COLS],k=p.lot===homeId()?(v>=0?v:G.room.floor):L[p.lot]?.room199?.[1];
  if(k!=null)return k===2||k===5?'tile':k>=6?'carpet':'planks';
  return ['loft','home','residence','library','cafe'].includes(L[p.lot]?.template)?'planks':'tile'
 }
 if(onPier(p))return 'planks';
 if(swimmingDepth(p)>.055)return 'water';
 if(seaward(p)>sandLine)return 'sand';
 if(wood127(p))return 'earth';
 const l=homeLot();if(l.apron&&abs(p.x-l.bounds.x)<l.bounds.w*.5&&abs(p.z-l.apron.front)<l.apron.len){
  if(abs(p.x-l.bounds.x)<1.1||abs(p.x-l.apron.x)<l.apron.width216*.5)return 'concrete'
 }
 const axis=(x,z,v)=>{const i=street(x),j=idx(z);return abs(x-road(i)-shift94(run94(v?i:j,v?j:i,v),z-road(j)))};
 const lane=Math.min(axis(p.x,p.z,true),axis(p.z,p.x,false));
 if(lane<7.3)return 'asphalt';if(lane<10.3||bayFor(p))return 'concrete';
 return zoneCode(idx(p.x),idx(p.z))==='R'||zoneCode(idx(p.x),idx(p.z))==='P'?'grass':'concrete'
}
const contact221={
 // heel resonance, sole texture, degree of reflection, tail length
 planks:[143,691,.93,.185],tile:[282,2062,1.13,.108],concrete:[125,1250,.88,.121],asphalt:[92,880,.66,.157],
 carpet:[84,402,.15,.106],grass:[71,2341,.11,.198],earth:[92,694,.23,.19],sand:[65,1230,.08,.21],water:[119,1490,.16,.28]
};
const cloth221={wool:[697,.038],silk:[3282,.045],denim:[1640,.077],poly:[2065,.06],leather:[1103,.079],shell:[3287,.09],linen:[1289,.062],rayon:[2192,.049],cotton:[1028,.041]};
function rustle221(volume,pan,delay){
 const [f,w]=cloth221[layer182(p).fabric],r=kit221.random;
 const mix=volume*w*(1-.003*(p.bio.wet||0));
 brush221(f*r(.82,1.18),mix,r(.155,.262),pan,delay,0,1.07);
 if(volume>1.08)brush221(f*.69,mix*.72,.209,-pan,delay+.064)
}
function stride221(soft){
 if(!p||p.ride||!playing||!rate||!opt.steps221||isBroadcast43())return;
 const kit=kitFor221(),r=kit.random,t=ctx.currentTime;
 if(t-kit.stepAt<.112)return;kit.stepAt=t;kit.left=!kit.left;
 const pan=(kit.left?-1:1)*r(.075,.156),ground=floorSound221(),[tone,grit,bounce,len]=contact221[ground];
 const sole=p.f.shoes,hard=sole===1||sole>=6,heel=heelGain(p.f)>2,boot=sole===3||sole===10;
 const speed=cl(runAnim,.48,1),scale=opt.steps221*(soft?.33:.68+speed*.52)*r(.88,1.05)*(boot?1.15:sole===4?.81:1);
 const pitch=r(.926,1.07),wet=ground==='water'||!p.lot&&air182().street>.12;
 brush221(tone*pitch,scale*(.028+bounce*.033),len,pan,0,tone*(boot?.38:.55));
 brush221(grit*pitch,scale*(.129-bounce*.033),len*1.1,pan,.018,0,.61);
 if(hard||boot)brush221((heel?2745:boot?856:1661)*pitch,.154*bounce*scale,.068,pan);
 if(bounce>.4&&p.lot)brush221(grit*.77,.035*scale*bounce,.147,-pan,.047);
 if(wet)brush221(1570*pitch,scale*(ground==='water'?.18:.068),.254,pan,.047,0,.58);
 if(needsCrutches(p)&&kit.left)brush221(1580*pitch,scale*.117,.117,-pan,.126);
 rustle221(scale*.84,-pan,r(.042,.089))
}
function cue221(k){
 if(!ctx||opt.muted||!opt.volume||document.hidden)return true;
 const kit=kitFor221(),r=kit.random,t=ctx.currentTime;
 if(k==='soft52'||k==='step'){stride221(k==='soft52');return true}
 if(k==='cloth123'&&p){rustle221(opt.steps221*2.22,.12,0);return true}
 if(['click','move','select221','tap221','cash','bad','alert'].includes(k)){
  if((t-kit.uiAt<.043&&!['cash','bad','alert'].includes(k))||!opt.ui221)return true;
  kit.uiAt=t;const g=opt.ui221,root=k==='tap221'?909:k==='move'?493:662;
  if(k==='cash'){
   for(const [i,n] of [659,988].entries())brush221(n,g*.076,.263,0,i*.063,n)
  }else if(k==='alert'||k==='bad'){
   const a=k==='bad'?263:741;brush221(a,g*.092,.28,0,0,a*.875);brush221(a*.75,g*.081,.25,0,.088,a*.74)
  }else{
   brush221(root*r(.97,1.025),g*(k==='move'?.028:.046),.072,0,0,root*.64);
   brush221(root*2.76,g*.059,.055);
   if(k==='select221')brush221(840,g*.039,.109,0,.042,980)
  }return true
 }
 const vol=opt.city221;
 if(k==='switch217'||k==='jar123'||k==='tap123'){
  const f=k==='switch217'?2300:k==='jar123'?872:3370;
  brush221(f*r(.91,1.07),vol*.23,.059);brush221(f*.56,vol*.19,.072,0,.028);brush221(f*.325,vol*.06,.096,0,.031,f*.166)
 }else if(k==='place221'||k==='enter221'||k==='garage221'||k==='latch130'||k==='shut130'){
  const heavy=k==='garage221'||k==='shut130',stroke=k==='enter221'||k==='latch130';
  brush221(stroke?1575:534,vol*.195,.137,-.08);brush221(heavy?103:175,vol*.099,.222,0,.043,65);
  brush221(heavy?260:584,vol*.142,.247,.12,.057);
  if(heavy||stroke)brush221(1583,vol*.094,.074,.14,.162)
 }else if(k==='finish221'){
  brush221(889,.061*vol,.266,.09,0,889);brush221(1186,.049*vol,.246,.09,.143,1186)
 }else if(k==='action'||k==='swing'||k==='crash'||k==='shot'){
  const big=k==='crash'||k==='shot',v=(big?.34:.16)*r(.87,1.04);
  brush221(big?324:903,v,.25);brush221(r(1256,2660),v*.59,big?.214:.142,.16,.023);
  if(k!=='swing')brush221(r(91,156),v*.43,big?.267:.143,0,.012,48);
  if(big)brush221(620,v*.49,.257,-.119,p?.lot?.058:.114)
 }else return false;
 return true
}
function scene221(active,t){
 if(!active||!rate||!G||!p||watching||!opt.city221||opt.muted||!opt.volume||document.hidden||live134())return;
 const kit=kitFor221();if(t<kit.sceneAt)return;kit.sceneAt=t+.185;
 const r=kit.random,m=isBroadcast43(),stadium=!!liveMatch(),inside=!!p.lot;
 const level=opt.city221*(utter133||dialogue?.53:1)*(p.ride?.39:1);
 // Relative to the listener, even while turning in first person.
 const pan=a=>cl(sin(angle(p,a)-camYaw),-.87,.87);
 if(m){
  if(m.filming||m.spot208||m.news100||m.paused191)return;
  if(!m.lines&&[4,5].includes(m.id)&&t>kit.peopleAt){
   kit.peopleAt=t+r(2.6,5.41);brush221(r(497,827),level*.046,1.31,-.59);brush221(1255,level*.026,1.54,.59,.177)
  }return
 }
 if(!inside&&!stadium&&t>kit.passAt){
  let best=0,near;
  for(const c of G.cars){if(c.removed||c.id===p.ride||abs(c.s)<1.8||abs(c.x-p.x)>38||abs(c.z-p.z)>38)continue;
   const gain=cl(abs(c.s)/12,.28,1)*cl(1-dist(c,p)/38,0,1);
   if(gain>best){near=c;best=gain}
  }
  kit.passAt=t+r(.48,1.13);
  if(near){
   const a=pan(near),speed=abs(near.s),g=level*best;
   const point={x:near.x+sin(near.a)*near.s*.53,z:near.z-cos(near.a)*near.s*.53};
   brush221(238+speed*16,g*.081,.94,a,0,0,.63);brush221(air182().street>.36?1471:832,g*.04,1.05,pan(point),.23,0,.73)
  }
 }
 if(t>kit.peopleAt){
  let peopleCount=0,dir=0;
  for(const a of inside?guests:walkers){
   if(a.gone||a.dead||a.down||a.ride||abs(a.x-p.x)>14||abs(a.z-p.z)>14)continue;
   const gain=cl(1-dist(a,p)/14,0,1);peopleCount+=gain;dir+=gain*pan(a)
  }
  const crowd=stadium?1:Math.min(1,peopleCount*.159),mid=dir/Math.max(1,peopleCount);
  if(crowd>.13)for(let i=0;i<3;i++)brush221([341,638,1044][i]*r(.83,1.23),level*crowd*(i===0?.068:.035),r(.814,1.38),mid+r(-.43,.43),.17*i,0,1.71);
  kit.peopleAt=t+r(1.57,3.58)*(stadium?.61:1)
 }
 if(inside&&t>kit.drumAt){
  kit.drumAt=t+.74;
  for(const id of G.house){
   const v=load184(G.people[id]);if(!v?.left||v.place!==p.lot||stop184(v))continue;
   const f=machineAt184(v);if(!f)continue;
   const pos=furnPos(f),phase=phase184(v),g=level*cl(1-dist(p,pos)/11,0,1),a=pan(pos);
   const spinning=phase==='Spinning',motor=spinning?105:v.mode==='dry'?72:57;
   brush221(motor,g*(spinning?.037:.023),1.22,a,0,motor*1.042);
   brush221(phase==='Filling'||phase==='Rinsing'?1311:347,g*.071,1.07,a);
   if(!spinning)brush221(181,g*.113,.192,a,r(.14,.48));break
  }
 }
 if(!inside&&!p.ride&&G.h>5&&G.h<18&&G.weather!=='Rain'&&t>kit.weatherAt){
  kit.weatherAt=t+r(7.9,19.7);const ground=floorSound221();
  if(ground==='grass'||ground==='earth'){
   const f=r(1720,2593),side=r(-.82,.82);brush221(f,level*.022,.23,side,0,f*1.35);brush221(f*1.21,level*.018,.177,side,.142,f*.92)
  }
 }
}
