// A single contour drives the sea mesh, GPS coastline, swimming, and wheel
// contact. The positive edges meet at the point; negative edges are inland.
const WATER_EDGE=450,OUTER_LIMIT=507,SWIM_LINE=15,RESCUE_ZONE=30;
const shoreAt=t=>WATER_EDGE+(1.5*sin(t*.055)+.9*cos(t*.142)+.52*sin(t*.39))*cl((426-t)/36,0,1);
const seaward=q=>Math.max(q.x,q.z),alongCoast=q=>Math.min(q.x,q.z),eastSide=q=>q.x>=q.z;
const onPier=q=>q.x>437&&q.x<=472.5&&abs(q.z-L.pier.z)<=2.61;
const toSea=(east,t,n)=>east?{x:n,z:t}:{x:t,z:n};
const swimSites=['beach','bluffs','breakers'];
function initShoreSites(){
 spot('breakers','South Break Beach',6,8,0,0,'life','B','Public swimming · shoreline trail',true);
 spot('boathouse','The Bathhouse',8,3,0,0,'shop','S','Surf wear · lockers · hot showers',true);
 spot('beacon','Lantern Point',8,8,0,0,'life','L','Lighthouse · coastal views',true);
 for(let l of [L.beach,L.bluffs,L.pier]){l.x=441;l.coast=true}
 Object.assign(L.breakers,{z:441,coast:true});Object.assign(L.beacon,{x:442,z:437.4,v:-1,coast:true,desc:'Lighthouse gallery · Westgate fieldwork'});shopHours.beacon=[9,19];
 Object.assign(L.boathouse,{x:397,z:L.beach.z-10,template:'boathouse',coast:true});shopHours.boathouse=[6,21];
 L.beach.desc='Lifeguard station · ocean swimming';L.bluffs.desc='Surf lessons · ocean swimming';L.pier.desc='Fishing · waterfront stroll';
}
initShoreSites();
function districtCoast(x,z){
 let q={x,z};if(seaward(q)>446&&seaDistance(q)>0)return 'Palmera Bay';
 if(x>430||z>430)return x>430&&z<road(0)?'Coral Bluffs':'Palmera Beach';return ''
}
function seaDistance(q){
 if(!q||q.lot||seaward(q)<420||onPier(q))return -40;
 return seaward(q)-shoreAt(alongCoast(q))
}
function coastMap(ctx,scale,big){
 ctx.save();
 for(let east of [true,false]){
  let pt=(u,r)=>toSea(east,u,shoreAt(u)+r),draw=(q,first=false)=>first?ctx.moveTo(q.x,q.z):ctx.lineTo(q.x,q.z);
  for(let [outer,col] of [[99,'#1f5064'],[28,'#27687a'],[15,'#31888d'],[6,'#60a9a1'],[0,'#cfb88b']]){
   ctx.fillStyle=col;ctx.beginPath();draw(toSea(east,WORLD_MIN,432),true);draw(pt(WORLD_MIN,outer));
   for(let t=WORLD_MIN;t<429;t+=6)draw(pt(t,outer));draw({x:450+outer,z:450+outer});draw({x:432,z:432});ctx.closePath();ctx.fill()
  }
  if(!big||scale>1.3){ctx.beginPath();for(let t=WORLD_MIN;t<=429;t+=4)draw(pt(t,SWIM_LINE),t===WORLD_MIN);ctx.lineTo(465,465);ctx.strokeStyle='#fbd887';ctx.setLineDash([2.1,6.9]);ctx.lineWidth=big?1.45:.7;ctx.stroke();ctx.setLineDash([])}
  ctx.save();if(east)ctx.transform(0,1,1,0,0,0);
  ctx.fillStyle='#233443';ctx.fillRect(WORLD_MIN,WORLD_MIN,1310,3.5);
  for(let i=EDGE;i<=9;i++){const x=road(i);ctx.fillStyle='#e58e4c';ctx.fillRect(x-8,WORLD_MIN,16,4.3);if(!big||scale>1){ctx.fillStyle='#fae9bb';for(let n=-2;n<=2;n++)ctx.fillRect(x+3*n,WORLD_MIN,1.25,4.3)}}
  ctx.restore()
 }
 ctx.fillStyle='#846248';ctx.fillRect(437,L.pier.z-3,36,6);ctx.fillStyle='#f3ca78';ctx.beginPath();ctx.arc(442,442,3,0,TAU);ctx.fill();ctx.restore()
}
let coastLabels=[];
function coastCaptions(ctx,X){
 coastLabels=[];let w=ctx.canvas.width;
 ctx.save();ctx.font='bold 24px Inter, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
 for(let l of places.filter(l=>l.coast)){
  let [x,y]=X(l.x,l.z);if(x<0||y<0||x>w||y>w)continue;
  let n=l===L.bluffs?'Coral Bluffs':l===L.breakers?'South Break':l.n;
  let width=Math.round(ctx.measureText(n).width)+33,side=l===L.boathouse||l===L.beacon?-1:1;
  if(x+side*(width+40)>w||x+side*(width+40)<0)side*=-1;
  let cx=cl(x+side*(width/2+34),width/2+6,w-width/2-6),cy=cl(y,29,w-29);
  for(let prev of coastLabels)if(abs(prev.x-cx)<(prev.width+width)*.5+8&&abs(prev.y-cy)<51)cy=cl(prev.y+(prev.y<y?53:-53),29,w-29);
  let active=mapPick===l;ctx.strokeStyle=active?'#ffb779':'#edf7ec';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+side*13,y);ctx.lineTo(cx,cy);ctx.stroke();
  ctx.beginPath();ctx.roundRect(cx-width/2,cy-21,width,42,9);ctx.fillStyle=active?'#ffbd82':'#162235';ctx.fill();ctx.stroke();
  ctx.fillStyle=active?'#202331':'#fff8ed';ctx.fillText(n,cx,cy+1);coastLabels.push({l,x:cx,y:cy,width});
 }
 ctx.restore()
}
function coastalView(l){
 if(!l?.coast)return;
 p.a=camYaw=l.id==='breakers'||l.id==='beacon'?PI:l.id==='boathouse'?0:PI/2;
 if(l.id==='beach'||l.id==='bluffs'||l.id==='breakers')camYaw+=.13;
 camPitch=.16;camHold=3;
}
function coastInfo(){
 let rough=G.weather==='Rain',late=G.h<8||G.h>=18;
 return {rough,late,air:tempNow(),water:Math.round(21+sin(G.day*.36)*1.3+sin((G.h-10)*PI/12)*1.7),title:rough?'Rough surf':late?'Off duty':'Lifeguards on duty'}
}
function coastNote(){const s=coastInfo();return `<div class="coast-card"><svg viewBox="0 0 130 88" aria-hidden="true"><circle cx="79" cy="35" r="24" fill="#ffce86"/><path d="M0 54Q24 49 51 52T130 52V88H0" fill="#266476"/><path d="M0 73Q42 62 68 72T130 68V88H0" fill="#318c92"/><path d="M16 51L39 14V50H16M42 50V30L54 50Z" fill="#ffeac1"/><path d="M12 53H56L51 60H20Z" fill="#ff864d"/><path d="M68 62Q82 57 96 61M23 65H46M30 68H53M86 68H103" fill="none" stroke="#fab784" stroke-width="2"/><path d="M82 78Q91 65 108 61Q100 70 107 78" fill="#112b43"/><path d="M70 78Q85 75 93 78T129 76" fill="none" stroke="#b5eacb" stroke-width="2"/></svg><div><small>PALMERA COAST</small><b>${s.title}</b><span>${s.air}° air &nbsp; · &nbsp; ${s.water}° water</span></div></div><p class="surf-warning">${ic('water',17)} Stay inside the yellow buoys. Sharks patrol deeper water.</p>`}
function beachBrief(){return `<h2>Life on the coast</h2><p>Find the Coast tab on the map. Walk into the turquoise water at Palmera Beach, Coral Bluffs or South Break. Swim with the movement controls. Use the Swim ashore prompt to turn back. Avoid the deep water beyond the yellow buoys. Rough conditions, fatigue, cold and injury increase the risk of needing a rescue.</p><p>The Bathhouse, across the beach road, has hot showers, lockers and athletic clothing. Training with Grace improves your technique. Dry off at a shower or let the sun dry your clothes. The lifeguard stands are staffed 08:00–18:00 in fair weather.</p><h2>Roads & recovery</h2><p>Construction closes the north and west roads. Watch for the striped barriers. Sand reduces traction and salt water can flood an engine. Use Vehicles to request a tow. A damaged vehicle costs nothing until you choose a service.</p>`}
function shoreActions(l){
 const info=coastInfo(),beach=swimSites.includes(l.id),locked=!!(p.ride||G.heat||G.rideJob||G.task?.time),noSwim=locked||p.hp<30||p.bio.stamina<16;
 let body=coastNote()+'<div class="stack">';
 if(l.id==='boathouse'){
  if(p.lot==='boathouse'&&serviceOpen(l))body+=tile('shirt','Surf wear','Rash guards, board shorts & wetsuits',()=>openLook(40))+tile('water','Hot shower & towel','Free · 23 min · warm up',()=>{let i=roomFurniture().findIndex(f=>f.k==='shower');queueFurn(i)})+tile('bag','Beach supplies','Water, snacks & fruit',()=>show('shop',{id:l.id,branch:l.id}));
  return body+'</div>'
 }
 if(l===L.beacon&&p.lot===l.id&&serviceOpen(l)){
  const done=G.cool.coastSurvey===G.day;
  body+=tile('book','Lighthouse gallery','Explore the historic lantern · 20 min',lanternTour,'',locked)+tile('job',done?'Survey submitted':'Westgate coastal survey','Record water conditions · 1h · $42'+(G.uni&&!G.uni.grad?' · course prep':''),fieldSurvey,'',locked||done||G.h>18)
 }
 if(beach){
  let coach=G.people.grace,lesson=l.id==='bluffs'&&coach&&coach!==p&&coach.where==='bluffs'&&!unavailable(coach);
  body+=tile('water','Go swimming','Walk in and swim · '+Math.round(p.bio.stamina)+'% stamina',()=>enterSurf(l),'',noSwim);
  const guard=shoreGuard(l.id);
  if(guard)body+=tile('people',esc(guard.f.name),'Lifeguard on duty · talk',()=>show('talk',{id:guard.id,tab:'chat'}),'',locked);
  if(lesson)body+=tile('people','Lesson with '+esc(coach.f.name),'$18 · 45 min · improve swim technique',()=>swimLesson(coach),'',locked||info.rough||info.late||G.cash<18||p.bio.swim>=99||G.cool.lesson===G.day);
  body+=tile('sun','Rest under a parasol','30 min · cool off and regain stamina',()=>simpleActivity('A break in the shade',0,.5,{comfort:26,fun:14,energy:9},'calm','',()=>{p.bio.stamina=Math.min(100,p.bio.stamina+24);p.bio.exposure=Math.max(0,p.bio.exposure-20);p.bio.wet=cl(p.bio.wet-35,0,100)}),'',locked);
  body+=tile('job',G.cool.coastWork===G.day?'Cleanup complete today':'Join the beach cleanup','1 hour · $32 · community work',()=>shoreCleanup(l),'',locked||G.cool.coastWork===G.day||info.rough||G.h<8||G.h>=18);
  if(l===L.beach)body+=tile('shirt','The Bathhouse','Showers and surf wear · across the road',()=>openMap('boathouse'))
 }
 if(l===L.beacon||l===L.pier)body+=tile('sun','Watch the boats','20 minutes · a little peace and quiet',()=>simpleActivity('The boats in Palmera Bay',0,.33,{fun:17,comfort:20},'calm','',()=>{stress(-8);p.bio.battery=cl(p.bio.battery+16,0,100)}),'',locked);
 return body+'</div>'
}
function lanternTour(){
 if(p.lot!=='beacon'||!serviceOpen(L.beacon)||G.heat)return;
 simpleActivity('A tour of the old light',0,1/3,{fun:16,social:9},'inspired','logic',()=>{logMemory('The keeper showed me how the old glass lens casts a beam across Palmera Bay.','inspired');toast('From up here you can see all the way to Coral Bluffs.')})
}
function fieldSurvey(){
 if(p.lot!=='beacon'||!serviceOpen(L.beacon)||G.h>18||G.heat||G.cool.coastSurvey===G.day){toast('One survey per day. Start between 09:00 and 18:00.');return}
 const s=coastInfo(),u=G.uni;G.cool.coastSurvey=G.day;
 closeAll();advance(1);skill('logic',.43);changeNeed({fun:10,energy:-7});pay(42,'Westgate · field survey');
 if(u&&!u.grad){u.prep=cl(u.prep+12,0,100);u.standing=cl(u.standing+2,0,100)}
 moodlet('focused','Logged a '+s.water+'°C sea temperature for Westgate at Lantern Point.',5,46,p,true);
 banner('Survey submitted','+$42 · '+s.water+'°C water'+(u&&!u.grad?' · course preparation improved':''))
}
function shoreGuard(id){let a=G.people['guard'+id];return a&&a!==p&&!unavailable(a)&&!a.lot&&a.where===id&&dist(a,L[id])<19&&isOnDuty(a)?a:null}
function coastalClothing(a){
 const d=DEF[a.id];if(!d||!d.guard&&a.id!=='grace'||a.where!==d.work||!isOnDuty(a))return a.f;
 return {...a.f,look:d.guard?a.f.gender==='man'?30:31:32,pal:{...a.f.pal,shirt:d.guard?'#e2473b':'#265674',pants:d.guard?'#1c4160':'#1c364e',accent:'#ffce5a'}}
}
function swimLesson(a){
 if(!spend(18,'Group swimming lesson'))return;
 G.cool.lesson=G.day;let b=p.bio;b.swim=cl(b.swim+14,0,100);b.load=cl(b.load+14,0,100);b.wet=84;skill('body',.41);changeNeed({social:16,fun:18,water:-6,energy:-10});changeRel(a,5);relation(a.id).met=true;a.purse+=18;
 closeAll();advance(.75);banner('Swimming lesson','Technique · '+Math.round(b.swim)+' / 100');moodlet('confident','Practiced my strokes with '+shortName(a)+'.',4,48,p,true)
}
function shoreCleanup(l){
 G.cool.coastWork=G.day;let group=people().filter(a=>a!==p&&a.where===l.id&&!unavailable(a)).slice(0,4);
 for(let b of group){changeRel(b,4);relation(b.id).met=true;relation(b.id).memories++}
 simpleActivity('Beach cleanup',0,1,{social:group.length?24:6,fun:9,energy:-10,hygiene:-12},'happy','cleaning',()=>{pay(32,'Beach cleanup');G.rep=cl(G.rep+2,-100,100);if(!G.parole.free)compliance(2);logMemory('Cleared litter at '+l.n+(group.length?' with '+group.map(shortName).join(', '):'')+'.','happy')})
}
function surfRack(){
 tr();for(let i=0;i<4;i++){
  let x=2.43+i*.78,c=['#ea8261','#48748c','#f1bb59','#69bcb7'][i];oval(x,1.25,-4.81,.349,1.23,.088,c,9);box(x,.13,-4.715,.035,2.21,.023,'#fff2d9');box(x,1.53,-4.71,.64,.147,.023,'#ede4cf');box(x,1.78,-4.71,.57,.09,.023,'#243f57');
 }box(3.58,.32,-4.62,3.57,.15,.12,'#855433');box(3.58,1.15,-4.62,3.57,.12,.12,'#855433');
 for(let i of [-1,1])box(3.58+i*1.71,0,-4.62,.127,1.38,.13,'#8b644d');tr()
}