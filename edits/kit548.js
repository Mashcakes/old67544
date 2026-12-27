// Fictional game equipment. Tuning here is for the city clock and health
// scale. The cards are not a specification for real weapons or permits.
const parts548={
 prism:{cap:12,delay:1.82,pace:.34,impact:29,reach:23,fee:23,col:'#425260',voice:1},
 halo:{cap:6,delay:2.68,pace:.71,impact:36,reach:22,fee:19,col:'#8e9ba5',voice:.78,wheel:true},
 marl:{cap:5,delay:3.12,pace:1.09,impact:40,reach:18,fee:24,col:'#966443',voice:.62,long:true},
 ridge:{cap:5,delay:2.47,pace:1.24,impact:38,reach:35,fee:29,col:'#55624b',voice:1.22,long:true},
 ghost:{cap:8,delay:2.13,pace:.46,impact:26,reach:19,fee:22,col:'#4e5157',voice:1.12}
};
let reloading548=null;
function readKit548(o){
 const kit={};for(const [k,d] of Object.entries(parts548)){
  const v=o?.[k];if(!v)continue;
  kit[k]={left:int(v.left,0,0,d.cap),reserve:int(v.reserve,0,0,d.cap*5),wear:num(v.wear,100,0,100)}
 }return kit
}
function item548(k){const {cap}=parts548[k];return (locker().kit548??={})[k]??={left:cap,reserve:cap,wear:100}}
const busy548=()=>reloading548?.owner===p&&reloading548.g===G&&reloading548.k===armedWeapon()?reloading548:null;
function ammo548(){
 const k=armedWeapon();if(!parts548[k])return ' · H';const t=item548(k);
 return busy548()?' · Reloading':` · ${t.left} / ${t.reserve}`
}
function rack548(k,shop){
 const d=parts548[k];if(!d)return '';
 const owned=gearCount(k),t=owned&&item548(k),name=d.wheel?'Cylinder':k==='marl'?'Tube':'Magazine';
 if(!t)return `<p>${name} · ${d.cap} rounds plus one refill</p>`;
 const ok=gearAvailable(k),open=retailHere(),n=cl(Math.min(d.cap,d.cap*5-t.reserve),0,d.cap),fee=Math.ceil(d.fee*n/d.cap),service=Math.ceil((100-t.wear)*.58);
 const buy=clean=>{
  if(!retailHere()||!gearAvailable(k)||!gearCount(k)||item548(k)!==t||clean&&!service||!clean&&(!n||t.reserve+n>d.cap*5))return;
  if(!spend(clean?service:fee,clean?'Outfitter service':'Ammunition'))return;
  if(clean)t.wear=100;else t.reserve+=n;saveTimer=38;hudTimer=0;redraw(true)
 };
 return `<section class="kit548"><div class="between"><b>${name} · ${t.left}/${d.cap}</b><small>${t.reserve} spare</small></div><div class="round548">${Array.from({length:d.cap},(_,i)=>`<i${i<t.left?' class="in548"':''}></i>`).join('')}</div><small>${t.wear<2?'Service required':Math.floor(t.wear)+'% condition'}${open?'':' · Resupply at an outfitter'}</small><div class="flex">${!shop?btn('Reload',()=>reload548(k),'small',!ok||!t.reserve||t.left===d.cap||!!busy548()||inFacility()||G.surrender):''}${shop||open?btn(n?'+'+n+' rounds · '+money(fee):'Full reserve',()=>buy(false),'small',!open||!n||!ok||G.cash<fee)+btn('Service'+(service?' · '+money(service):''),()=>buy(true),'small',!service||!open||!ok||G.cash<service):''}</div></section>`
}
function reload548(k){
 if(busy548()||G.surrender||held339()||!gearAvailable(k)||exchange||inFacility()||G.rideJob||swimming()||p.q.length||p.down)return;
 const d=parts548[k],t=item548(k);if(!t.reserve||t.left===d.cap)return;
 if(car()&&d.long)return toast('Step out first.');
 if(ui.length)closeAll();locker().choice=k;p.armed=true;
 reloading548={owner:p,g:G,k,t,end:worldTime+d.delay};Sound.play('rack548');hudTimer=0
}
function tick548(){
 const r=busy548();if(!r||r.t!==item548(r.k)||p.down||p.ward||G.surrender||exchange||p.q.length){reloading548=null;hudTimer=0;return}
 if(worldTime<r.end)return;
 const t=r.t,n=Math.min(t.reserve,parts548[r.k].cap-t.left);t.reserve-=n;t.left+=n;
 reloading548=null;hudTimer=0;saveTimer=38;Sound.play('rack548')
}
function fire548(k){
 if(busy548()||p.q.length)return false;
 const t=item548(k),d=parts548[k];
 if(car()&&d.long){toast('Step out first.');return false}
 if(t.wear<2){toast('Needs service at an outfitter.');return false}
 if(!t.left){if(t.reserve)reload548(k);else{Sound.play('dry548');toast('Out of ammunition.')}return false}
 t.left--;t.wear=cl(t.wear-(d.long?.82:.52),0,100);hudTimer=0;saveTimer=38;
 if(opt.shake&&!matchMedia('(prefers-reduced-motion: reduce)').matches)shake=Math.max(shake||0,d.long?.12:.062);
 return true
}
function target548(k,point=null){
 const d=parts548[k];if(!d)return nearestAhead(2.4,point);
 const hit=nearestAhead(d.reach,point);
 if(!hit||p.lot)return hit;
 // Don't let a shot aimed through a vehicle select the resident beyond it.
 if(!samePlane321(p,hit.a))return null;
 const origin=car();for(let i=.46;i<hit.d-.22;i+=.48){
  const c=footCar(mix(p.x,hit.a.x,i/hit.d),mix(p.z,hit.a.z,i/hit.d),.03,origin);
  if(c===true)return null;
  if(c&&c!==hit.a)return {kind:'car',a:c,d:i};if(c===hit.a)break
 }return hit
}
function vehicle548(c){
 const notes=observeCrime(p,2,{vehicle:car(),driver:occupiedCar(c)?c:null});
 if(c.type===8&&occupiedCar(c)&&!c.stolen&&eyes321(c,p,23)&&!notes.some(n=>n.radio===c.id))notes.push({id:'driver'+c.id,name:driverOf(c).name,unit:true,radio:c.id,call:true,...view510(c,p,car(),false,false,'')});
 changeHeat(c.type===8?3:2,'Firearm damage to a vehicle',{statements:notes})
}
function heard548(){
 // Hearing a sound can prompt shelter. It cannot identify a suspect.
 for(const a of [...people(),...(p.lot?guests:walkers)]){
  if(a===p||a.unit||a.ride||a.ward||a.seated||a.dead||a.down||a.gone||sceneLot(a)!==p.lot||dist(a,p)>26||callerBusy(a)||speakingWith(a))continue;
  a.pause=worldTime+.55;a.react='hands';a.reactUntil=worldTime+1;a.flee=worldTime+5.2;
  if(a.bio)a.bio.stress=cl(a.bio.stress+9,0,100)
 }
}
function hold548(k,side,elbow,hand,h){
 const d=parts548[k],long=d.long,reload=busy548(),kick=cl(1-(worldTime-(p.lastMove??-5))/.25,0,1)**2;
 const x=.086,y=h+(reload?-.2:long?.003:-.042)+kick*.076,z=reload?-.235:long?-.29:-.483+kick*.09;
 hand[0]=side>0?x:x-.069;hand[1]=side>0?y:y-.025;hand[2]=z-(side<0&&long?.272:0);
 elbow[0]=side*.31;elbow[1]=h-.237;elbow[2]=side<0&&long?-.354:-.195;
 if(side<0)return;
 const steel='#252d35',length=long?.617:.207;
 box(x,y+.068,z-length*.34,.054,.072,length,d.col);
 box(x,y-.007,z,.047,.142,.065,steel);
 if(long){box(x,y+.048,z+.142,.076,.093,.23,d.col);box(x,y+.081,z-.472,.034,.04,.433,steel);box(x,y+.025,z-.26,.068,.058,.217,d.col)}
 else if(d.wheel)box(x,y+.063,z-.048,.087,.084,.061,steel);
 if(kick>.81&&!reload)oval(x,y+.08,z-(long?.709:.187),.046,.044,.076,'#ffe9ac',5,true)
}
function kitDebug548(o,{quick}){
 const f=locker();let body=group371('City permits','Changes are personal to the current resident.',action371(quick('Issue 28-day license',()=>{f.tier=2;f.until=now()+672},'file'),quick('Expire license',()=>{f.until=now();f.tier=0;loadoutKey()},'clock')));
 for(const [k,d] of Object.entries(parts548)){
  const own=gearCount(k)>0,t=own&&item548(k);
  if(!own&&k==='ghost')continue;
  body+=group371(moves[k].name,own?d.cap+' capacity · '+(gearAvailable(k)?'Available':'License required'):'Not in kit',own?pack371(t,[['left','Loaded',d.cap],['reserve','Spare',d.cap*5],['wear','Condition']])+action371(quick('Restock',()=>{t.left=d.cap;t.reserve=d.cap*5;t.wear=100},'box')):action371(quick('Add to kit',()=>{f.stock[k]=1;item548(k)},'plus')))
 }return body
}
