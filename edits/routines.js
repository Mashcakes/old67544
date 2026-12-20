// The physical actor stays on a reachable tile. Sitting, reclining and reaching
// are local offsets used by the renderer, never saved as a collision position.
const residentSteps=new Map();
let finishingStep=false;
const defaultSeat=(f,a)=>f.gender!=='man'||!!a&&(needsCrutches(a)||G.preg?.parent===a.id&&!G.preg.adopt);
const seatedVisit=a=>a.f.bathroom==='sit'||a.f.bathroom!=='stand'&&defaultSeat(a.f,a);
const postureField=f=>select('Bathroom posture',f.bathroom||'auto',{auto:'Automatic · '+(defaultSeat(f,p?.f===f?p:null)?'seated':'standing'),sit:'Seated',stand:'Standing'},v=>{f.bathroom=v});
const actionDescription=f=>FURN[f.k][4]+(FURN[f.k][5]?' · '+spanLabel(FURN[f.k][5]):'');
const periodToday=a=>G.flags.biology&&a.f.cycle&&cyclePhase(a).stage===0&&!(G.preg?.parent===a.id&&!G.preg.adopt);
const routineGuest=()=>G.people[p.q[0]?.partner];
const washroomFixtures=[{k:'toilet',i:4,j:3,r:0,condition:100},{k:'sink',i:6,j:3,r:0,condition:100}];
const routineTimes={toilet:3.65,sink:2.35,soap:2.15,shower:4.25,shower2:4.4,bed:6.2,bed2:5.5,sofa:3.9,heatPack:3.5,ready:5.3,vanity:3.75,teeth:2.9,fridge:3.3,stove:4.35,meal:4.35,coffee:2.8,drink:2.2,washer:3.1,exercise:3.65,weights:4.3,bike:4.5,yoga:4.3,piano:3.7,duet:3.9,lesson:3.6,study:3.5,cinema:4.15,tv:3.5,plant:2.9,garden:2.9};
const venueActions={'A good meal':'meal','A quiet meal':'meal','Dorm breakfast':'fridge','Shared lunch':'meal','Grooming':'vanity','Clean clothes':'washer','Fresh and clean':'shower','Movie night':'cinema','A night at Velvet':'dance','A night at Rivet Hall':'dance','Dancing with strangers':'dance','A good jog':'jog','Group run':'jog','Strength training':'weights','Washing cars':'clean','Filed client reports':'desk'};
Object.assign(routineTimes,{stroll:4.4,sofaChat:4.1,gift:2.65});
const routineSpots={meal:['seat','booth','table'],exercise:['weights','yoga'],cinema:['sofa'],lesson:['lesson','lab','desk'],study:['lesson','desk','shelf','lab'],dance:['stage','disco'],tv:['sofa'],drink:['sink','bar'],heatPack:['sofa','bed','bed2'],pauseRest:['sofa','bed','bed2'],vanity:['stylist','vanity'],ready:['sink','vanity','mirror'],shower:['shower'],washer:['washer'],desk:['desk','case','mail','dispatch'],packUp:['pallet','bench'],clean:['bay']};
function stationAvailable(f){return f&&f.condition>0&&!(['county','station'].includes(p.lot)&&f.i>=7)}
function reserved(f){for(const q of residentSteps.values())if(q.station===f)return true;return false}
function closestFixture(types,a=p){
 if(!a.lot)return null;
 const score=f=>(reserved(f)?60:0)+(f.prop==='lesson'&&people().some(b=>b.lot===a.lot&&b.seated&&dist(b,furnPos(f))<1.12)?20:0)+dist(a,furnPos(f));
 return roomFurniture(a.lot).filter(f=>stationAvailable(f)&&types.includes(f.prop||f.k)).sort((x,y)=>score(x)-score(y))[0]||null
}
function routineOptions(f){
 if(f.k==='toilet')return postureField(p.f)+'<small>Includes washing up after use.</small>';
 let html='';
 if(['sink','vanity','mirror'].includes(f.k))html+=btn('Get ready · 12 min',()=>getReady(f),'fill',f.condition<=0,'spark');
 if(f.k==='sink')html+=btn('Brush teeth · 3 min',()=>getReady(f,true),'fill',f.condition<=0,'star')+btn('Drink water · 3 min',()=>drinkHere(f),'fill',f.condition<=0,'water');
 if(['sofa','bed','bed2'].includes(f.k)&&periodToday(p))html+=warmBreakButton(f);
 return html
}
function careShortcuts(){
 if(!p.lot||inFacility())return '';
 const wc=closestFixture(['toilet'])||p.lot!==homeId()&&hasAccess(L[p.lot])&&!roomFurniture().some(f=>f.k==='toilet'),groom=closestFixture(['sink','vanity']),seat=periodToday(p)&&closestFixture(routineSpots.heatPack);
 if(!wc&&!groom&&!seat)return '';
 return `<div class="actions care-quick">${wc?btn('Restroom',()=>restroom(L[p.lot]),'small',false,'water'):''}${groom?btn('Get ready',()=>getReady(groom),'small',false,'spark'):''}${seat?warmBreakButton(seat):''}</div>`
}
function warmBreakButton(f){return btn('Warm pack · 20 min',()=>perform('heatPack','Period comfort break',1/3,0,()=>{advance(1/3);stress(-8);changeNeed({comfort:26,energy:5});moodlet('calm','Rested with a warm pack.',2,36)},f),'small',f.condition<=0,'heart')}
function getReady(f,teeth=false){
 const h=teeth?.05:.2;
 perform(teeth?'teeth':'ready',teeth?'Brush teeth':'Get ready',h,0,()=>{advance(h);changeNeed(teeth?{hygiene:12}:{hygiene:29,comfort:10});if(!teeth){stress(-4);moodlet('confident','Took some time to get ready.',3,34)}},f)
}
function drinkHere(f=null){perform('drink','Drink water',.05,0,()=>simpleActivity('A drink of water',0,.05,{water:58,bladder:-8},'calm'),f)}
function restroom(l){
 const f=closestFixture(['toilet']);if(f)return queueFurn(roomFurniture().indexOf(f));
 if(p.lot===homeId()||p.lot&&roomFurniture().some(v=>v.k==='toilet'&&!v.prop&&v.condition<=0)){toast('A working toilet is needed.');return}
 if(!l||car()||!hasAccess(l)||!p.lot&&distanceToLot(p,l)>12)return toast('Move closer to an open restroom.');
 if(G.heat||scene?.target||G.accident)return toast('Finish the current incident first.');
 const q={kind:'toilet',index:-1,annex:true,option:'public',label:'Use bathroom',duration:7/60};
 q.done=()=>{changeNeed({bladder:100});advance(q.duration);washAfter(p,q)};
 prepareStep(q,washroomFixtures[0],p);startStep(q)
}
function washAfter(a,previous){
 if(a.lot!==previous.where||a.down||a.ward||a===p&&p.q[0]?.kind==='sink')return;
 const f=previous.annex?washroomFixtures[1]:closestFixture(['sink'],a);
 const q={kind:f?'sink':'soap',annex:previous.annex,label:'Wash hands',duration:2/60,option:'wash',auto:previous.auto,index:-1,need:'hygiene'};
 prepareStep(q,f,a);
 if(a!==p){if(!reserved(f)&&(!f||!p.q.some(v=>v.station===f)))residentSteps.set(a,q);return}
 q.done=()=>{advance(q.duration);changeNeed({hygiene:15});if(!q.auto)toast('Freshened up','var(--green)')};
 p.q.unshift(q)
}
function prepareStep(q,f,a){
 q.kind??=['repair','upgrade'].includes(q.option)?'packUp':f.k;
 if(q.kind==='tv')f=closestFixture(['sofa'],a)||f;
 if(q.kind==='pauseRest'&&f)q.kind=f.k;
 q.station=f;q.where=a.lot;q.elapsed=0;q.path=null;q.created=now();
 q.total=routineTimes[q.kind]||Math.max(2.65,q.total||0);
 return q
}
function startStep(q,auto=false){
 if(p.q.length>=6){toast('Action queue is full.');return}
 p.q.push(q);if(!auto)closeAll();walkTarget=null;hudTimer=0;
 if(p.q.length===1){handMotion=null;forgetHello();p.armed=false}
}
function perform(kind,label,duration,fee,run,f=null,partner=null){
 if(fee>G.cash){toast('You need '+money(fee)+'.');return}
 if(p.ride||inFacility()||surf.rescue||G.surrender||exchange||deciding())return toast('Finish your current activity first.');
 if(partner&&p.q.length||p.q.some(v=>v.option==='service'&&v.label===label))return toast('Finish the current action first.');
 const place=current()?.id==='place'?L[current().arg.id]:null;
 if(!partner&&!p.lot&&place?.entry&&serviceOpen(place)&&!G.heat&&distanceToLot(p,place)<=9)enterLot(place.id);
 if(kind==='sofaChat')f=closestFixture(['sofa']);
 if(!f)f=closestFixture(routineSpots[kind]||[kind]);
 const q={kind,label,duration,fee,index:-1,option:'service',done:run,partner:partner?.id,day:G.day};
 prepareStep(q,f,p);startStep(q)
}
function animateShift(style){
 const j=p.job;if(!j||!shiftReady(j))return;
 if(!p.lot)enterLot(j.id);
 const kind=style==='network'?'duet':({diner:'stove',studio:'easel',clinic:'study',paint:'packUp',depot:'packUp',post:'desk',club:'dance'})[j.id];
 perform(kind||'desk',careers[j.id][5][j.level]+' shift',4,0,()=>{if(!shiftReady(j)||p.job!==j)return toast('The shift is no longer available.');workShift(style)})
}
function togetherKind(place){
 if(place===homeId()&&closestFixture(['sofa']))return 'sofaChat';
 const t=L[place]?.template;
 return ['cafe','diner','commons'].includes(t)?'meal':t==='club'?'dance':t==='theater'?'cinema':t==='stacks'?'study':'duet'
}
function animateOuting(m,a,title,h,cost,cover){
 if(p.ride||a.lot!==p.lot||a.seated||!nearby(a,18))return false;
 const walk=!p.lot&&['park','ridge','pier','beach'].includes(m.place);
 perform(walk?'stroll':togetherKind(p.lot),title+' · '+shortName(a),h,cost*(cover?2:1),()=>doMeet(m,cover,true),null,a);return true
}
function socialRoutine(o,k,a,r){
 if(!nearby(a,12)||a.seated||unavailable(a))return toast('Meet up in person when you’re both free.');
 if(k==='date'&&declineRomance(a,r,k,o))return;
 const [label,h,fee]={hang:['Time together',1.5,0],teach:['Learn together',1,0],date:['Date',2,55],gift:['Give a gift',.25,0]}[k];
 guardTime(h,()=>perform(k==='gift'?'gift':k==='teach'?'duet':togetherKind(p.lot),label+' · '+shortName(a),h,fee,()=>{
  if(!nearby(a,12))return toast('Your companion had to leave.');
  show('talk',o);socialize(o,k)
 },null,a),'social:'+a.id)
}
function conversationGesture(a,k,v){
 const gesture=k==='gift'?'giving':k==='boundary'||k==='argue'?'boundary':k==='joke'&&v>0?'laugh':k==='comfort'||k==='listen'?'listen':'talk';
 p.a=angle(p,a);useHands(gesture,2.65);
 if(!a.seated&&!isSceneActor(a)&&!callerBusy(a)){a.a=angle(a,p);a.pause=a.reactUntil=worldTime+2.45;a.react=gesture==='laugh'?'laugh':gesture==='giving'?'reach':gesture==='listen'?'talk':'listen'}
}
function fixturePoint(f,u=0,v=0){const pos=furnPos(f),r=f.r*PI/2;return {x:pos.x+cos(r)*u-sin(r)*v,z:pos.z+sin(r)*u+cos(r)*v}}
// Prefer the working face of the fixture. Side access remains valid in older homes.
function routeStep(a,q,other=false){
 const f=q.station;
 if(other&&!f&&a.lot&&dist(a,p)>2.4)return roomPath(a,{k:'plant',r:0,i:Math.round(p.x/TILE+5),j:Math.round(p.z/TILE+3.5)});
 if(!f||q.annex)return [];
 if(!['bed','bed2','weights','yoga','bike','rug','stage','disco','wall','divider','plant'].includes(f.prop||f.k)){
  let face=(FURN[f.k][3]+1)*TILE/2;
  const offsets=FURN[f.k][2]===2?[-TILE/2,TILE/2]:[0];
  for(const side of (other?offsets.reverse():offsets)){const pt=fixturePoint(f,side,other&&q.kind==='meal'?-face:face);
   if(indoorBlocked(pt.x,pt.z,.28,a.lot))continue;
   const path=roomPath(a,f,{i:Math.round(pt.x/TILE+5),j:Math.round(pt.z/TILE+3.5)});
   if(path)return path
  }
 }
 return roomPath(a,f)
}
function walkStep(a,path,dt){
 if(!path?.length)return false;
 const t=path[0],d=dist(a,t),speed=(a===p?3.4:2.5)*(needsCrutches(a)?.59:1),v=Math.min(d,dt*speed);
 a.a=angle(a,t);a.x+=sin(a.a)*v;a.z-=cos(a.a)*v;if(d<.1||d<=v+.001)path.shift();
 if(a===p){runAnim=.79;walkPhase+=dt*9}else{a.ph=(a.ph||0)+dt*8;a.motion=.68}return true
}
// Only take a stroll when there is room for both people to walk together.
function strollHeading(a){
 const l=L[presentPlan()?.place];if(!l||dist(p,a)>2.5||needsCrutches(p)||needsCrutches(a))return null;
 const side=angle(p,a)+PI/2;
 for(const yaw of (l===L.pier?[PI/2]:[side,side+PI,side+.46,side-.46])){
  if([p,a].every(b=>{
   const to=localPoint({x:b.x,z:b.z,a:yaw},0,4.3);
   return dist(to,l)<9.7&&seaDistance(to)<0&&(!onPier(b)||onPier(to))&&footSegment(b,to,'',.4)
  }))return yaw
 }
 return null
}
function startAtStation(a,q,dt){
 if(q.path===null)q.path=routeStep(a,q);
 if(!q.path)return -1;
 const other=a===p&&routineGuest();
 if(other&&!q.otherPath)q.otherPath=routeStep(other,q,true)||[];
 if(other&&!p.lot&&!q.elapsed&&dist(p,other)>1.57&&footSegment(other,p)){
  q.approach=(q.approach||0)+dt;
  if(q.approach<8&&walkToward(other,p,dt,2.25,1.52))return 0
 }
 const moving=walkStep(a,q.path,dt),joining=other&&walkStep(other,q.otherPath,dt);
 if(!moving){if(a===p)runAnim=0;else a.motion=0}
 if(other&&!joining)other.motion=0;
 if(moving||joining)return 0;
 if(!q.elapsed){
  if(q.station&&!q.annex)a.a=angle(a,furnPos(q.station));else if(other){a.a=angle(a,other);other.a=angle(other,a)}
  if(q.kind==='stroll'&&(q.heading=strollHeading(other))===null)q.kind='duet';
  if(a===p){handMotion=null;hudTimer=0}
 }
 if(q.kind==='stroll'&&dt>0){
  const v=dt*.96*easeBody(Math.min(q.elapsed,q.total-q.elapsed)/.45);
  for(const b of [a,other])moveActor(b,sin(q.heading)*v,-cos(q.heading)*v)
 }
 q.elapsed=Math.min(q.total,q.elapsed+dt);return 1
}
function restIncrement(q,f,done){
 const part=q.duration*q.elapsed/q.total-(q.rested||0);if(part<.25&&!done||part<=0)return;
 const factor=part/q.duration*(1+f.upgrade*.22);
 for(const [key,v] of Object.entries(FURN[q.k][6]))changeNeed({[key]:v*factor});
 p.hp=Math.min(100,p.hp+part*2);p.bio.stamina=Math.min(100,p.bio.stamina+part*16);
 q.rested=(q.rested||0)+part;advance(part,p)
}
function queueTick(dt){
 const q=p.q[0];if(!q)return false;
 const f=q.index>=0?roomFurniture()[q.index]:q.station;
 const abort=reason=>{p.q.shift();hudTimer=0;if(reason)toast(reason);return false};
 if(q.where!==p.lot||q.index>=0&&f?.k!==q.k||q.station&&!q.annex&&!roomFurniture().includes(q.station))return abort('The room has changed.');
 if(f&&f.condition<=0&&!['upgrade','repair'].includes(q.option))return abort('This object needs repair.');
 if(q.partner&&(!routineGuest()||routineGuest().lot!==p.lot||unavailable(routineGuest())))return abort('Your companion had to leave.');
 if(q.annex&&(G.heat||scene?.target||G.accident)||q.kind==='lesson'&&(q.day!==G.day||!onCampus()))return abort();
 if(q.station&&(q.waiting=reserved(q.station))){runAnim=0;return true}
 const state=startAtStation(p,q,dt);
 if(state<0)return abort('No clear path to that object.');if(!state)return true;
 const done=q.elapsed>=q.total;
 if(q.option==='use'&&['bed','bed2','sofa'].includes(q.k))restIncrement(q,f,done);
 if(done&&p.q[0]===q&&!G.over){
  p.q.shift();hudTimer=0;
  if(q.fee>G.cash){toast('Not enough cash.');return true}
  const daily=q.label==='Filed client reports'?'tmp':q.label==='Strength training'?'strength_'+p.id:'';
  if(daily){if(G.cool[daily]===G.day)return true;G.cool[daily]=G.day}
  finishingStep=true;try{if(q.done)q.done();else finishFurn(q,f)}finally{finishingStep=false}
 }
 return true
}
function skipStep(){const q=p.q[0];if(q?.elapsed&& !ui.length){q.elapsed=q.total;queueTick(0);hudTimer=0}}
// Only animate visible, idle residents. Off-screen and elapsed-time simulation
// keep their existing needs rules, pay, appointments and schedules.
function settleNeed(a,n){
 a.need[n]=rnd(63,95);if(n!=='food')return;
 const meal=Math.round((DEF[a.id]?.student?7:9)*localPrice(a.where)),canPay=a.purse>=meal;
 if(canPay)a.purse-=meal;else{a.need.food=56;stress(3,a)}
 a.bio.nutrition=cl(a.bio.nutrition+(canPay?15:5),0,100)
}
function localNeed(a,n,dt){
 if(!a.lot||a.lot!==p.lot||a.seated||a.ride||a.down||a.dead||a.ward||isSceneActor(a)||callerBusy(a)||incoming?.a===a||a===routineGuest()||detained(a))return false;
 if(dt>.01){residentSteps.delete(a);return false}
 if(residentSteps.has(a))return residentSteps.get(a).need===n;
 const home=G.house.includes(a.id)&&a.lot===homeId();
 const options={bladder:['toilet'],hygiene:home?['shower','sink']:['sink'],water:['sink'],food:home?['fridge','table']:['seat','booth'],energy:home?['bed','bed2','sofa']:null,fun:['shelf','piano','arcade']}[n];
 if(!options)return false;
 const f=closestFixture(options,a);if(!f||reserved(f)||p.q.some(q=>q.station===f))return false;
 const q=prepareStep({need:n,kind:n==='water'?'drink':n==='food'&&f.k==='table'?'meal':f.k},f,a);a.target=null;residentSteps.set(a,q);return true
}
function advanceResidents(dt){
 for(const [a,q] of residentSteps){
  if(a===p||!a.lot||a.lot!==p.lot||a.lot!==q.where||now()-q.created>.65||a.down||a.ward||a.ride||a.dead||a.seated||detained(a)||callerBusy(a)||isSceneActor(a)||!G.flags.autonomy||q.station&&!roomFurniture().includes(q.station)){residentSteps.delete(a);continue}
  const level=startAtStation(a,q,dt);
  if(level<0||q.elapsed>=q.total){
   residentSteps.delete(a);a.motion=0;a.nextMove=worldTime+1;
   if(level>=0){
    if(q.need==='food'&&!G.house.includes(a.id))settleNeed(a,q.need);
    else a.need[q.need]=q.option==='wash'?Math.min(100,a.need[q.need]+15):93;
    if(q.kind==='toilet')washAfter(a,q)
   }
  }
 }
}
function stepLabel(q){
 if(q.waiting)return 'Waiting · '+q.label;
 if(!q.elapsed)return (q.station&&!q.annex?'Walking · ':'')+q.label;
 const v=q.elapsed/q.total;
 if(q.kind==='ready')return v<.31?'Wash face':v<.64?'Brush teeth':groomName(p.f);
 if(q.kind==='toilet'&&v>.79)return 'Flush';
 if(q.kind==='stove'&&v>.71&&q.index>=0)return 'Enjoy meal';
 if(q.kind==='shower'&&v>.8)return 'Dry off';
 if(q.rested)return 'Sleeping · '+spanLabel(q.duration-q.rested)+' left';
 return q.label
}
function renderQueue(){
 const q=p.q[0],el=$('queue'),active=!!q?.elapsed&&!inFacility()&&!G.heat&&!G.accident;
 $('hud').classList.toggle('performing',active);
 const html=p.q.map((v,i)=>`<button data-cancel="${i}" aria-label="Cancel ${esc(v.label)}" title="Cancel ${esc(v.label)}">${!i?ic(v.station?FURN[v.station.k][7]:'clock',15):''}<span>${esc(v.label)}</span> ×<i></i></button>`).join('')+(active?'<button data-finish title="Complete action · Space">Finish now '+ic('right',13)+'</button>':'');
 if(html!==el.queueHTML){el.innerHTML=html;el.queueHTML=html}
 if(q&&el.firstElementChild){
  const text=el.firstElementChild.querySelector('span'),label=stepLabel(q);
  if(text.textContent!==label)text.textContent=label;
  el.firstElementChild.lastElementChild.style.width=(q.elapsed/q.total*100)+'%'
 }
}
