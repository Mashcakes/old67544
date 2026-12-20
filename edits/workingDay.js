// On-site shifts use a sequence of ordinary walkable workstations. A canceled
// step earns nothing. Simulate accounts only for time not yet worked.
const counterTasks={
 diner:[['fridge','Check ingredients','packUp','The produce bin is almost empty.','Restock','Trim the menu','Plenty for the lunch rush.','The smaller menu is ready.'],['stove','Cook an order','stove','A regular asks about an ingredient.','Check the recipe','Ask the chef','You can answer with confidence.','The chef suggests a substitution.'],['booth','Serve the table','speaking','A late order is holding up the table.','Update the guest','Ask for help','The guest appreciates the update.','The last order arrives.']],
 depot:[['desk','Read the manifest','notes','A pallet has two different labels.','Check the invoice','Ask dispatch','You match it to the invoice.','Dispatch confirms the shipment.'],['pallet','Stage deliveries','parcel','A large shipment has arrived.','Sort by route','Sort by size','The next truck is ready.','You clear space on the floor.'],['counter','Hand over freight','notes','A driver asks for proof of delivery.','Print a receipt','Send a copy','The driver signs your copy.','The confirmation arrives.']],
 shop:[['counter','Open the floor','speaking','There’s a line at opening.','Greet everyone','Call a coworker','Customers know where to wait.','Another register opens.'],['desk','Review a request','notes','A visitor needs more time.','Work through it','Set a follow-up','You resolve their question.','They leave with an appointment.'],['counter','Close your station','notes','The next shift arrives early.','Give a briefing','Share your notes','The team is up to date.','The handoff goes smoothly.']],
 repair:[['counter','Intake','notes','A visitor is unsure about the estimate.','Explain the work','Offer options','They understand the quote.','They choose a lower-cost plan.'],['tools','Service bench','garageWork','A part is on back order.','Check local stock','Update the client','A nearby store has it.','They choose a later pickup.'],['bay','Final check','garageWork','The customer arrives early.','Review the checks','Ask for a second look','The inspection is complete.','The crew signs off.']]
};
function shiftMini(type){
 const l=current()?.id==='place'?L[current().arg.id]:L[p.lot];if(!l||!['warehouse','depot','diner'].includes(l.template)||!serviceOpen(l))return toast('Visit the workplace during open hours.');
 const title=type==='depot'?'Cargo shift':'Kitchen rush';
 show('floorWork',{site:l.id,type,title})
}
function floorReady(l,h){return !!l&&serviceOpen(l)&&serviceOpen(l,G.h+h-.001)&&!p.q.length&&!car()&&!G.rideJob&&!G.heat&&!inFacility()&&!G.surrender&&!deciding()&&(p.lot===l.id||!p.lot&&distanceToLot(p,l)<9)}
V.floorWork=o=>{
 const l=L[o.site],tasks=counterTasks[o.type],ready=floorReady(l,2);
 return panel(o.title,l.n+' · 2 hours',`<div class="note">${o.type==='diner'?'Help the kitchen through the lunch rush.':'Join the team at the loading dock.'} Complete all three tasks for base pay and a skill bonus.</div>${tasks.map((t,i)=>`<div class="listrow"><b>0${i+1} · ${t[1]}</b>${tag('40 min')}</div>`).join('')}<p>${ready?'Follow the prompts with E or R. Move to cancel. Simulate lets your character handle the rest.':'Go to the workplace with two hours left before closing.'}</p>`,btn('Simulate',()=>beginFloor(l,o.type,true),'grow',!ready,'clock')+btn('Start shift',()=>beginFloor(l,o.type,false),'primary grow',!ready,'job'),'narrow','job')
};
function floorCareer(j){
 if(j!==p.job||!shiftReady(j))return;
 const l=L[j.id],type=l.template==='diner'?'diner':['warehouse','depot'].includes(l.template)?'depot':['workshop','paint'].includes(l.template)?'repair':'shop';
 beginFloor(l,type,false,j)
}
function beginFloor(l,type,fast,career=null){
 const total=career?4:2;
 const begin=()=>{
  if(!floorReady(l,total)||career&&!shiftReady(career))return toast('Not enough time for a shift.');
  if(!p.lot)enterLot(l.id);if(p.lot!==l.id)return;
  const tasks=counterTasks[type].map(t=>t.slice()),d=career&&careers[career.id],k=d?d[1]:type==='depot'?'body':'cooking';
  if(career&&type==='shop'){
   const script=deskQuestions[l.id]||shiftDialogs[k]||shiftDialogs.social;
   const [spot,pose]=l.storefront?.tech?['terminal','desk']:l.storefront?.stock?['demo','viewArt']:l.agency?['desk',l.agency[1]]:k==='art'?['easel','sketch']:k==='cleaning'?['washer','parcel']:['desk','notes'];
   tasks[1]=[spot,d[5][career.level],pose,...script];tasks[2][0]='shelf';
  }
  const state={site:l.id,day:G.day,career,k,tasks,total,type,index:0,team:0,time:0,done:false};
  if(fast){closeAll();advance(total);endFloor(state)}else floorStep(state)
 };
 if(career)begin();else guardTime(total,begin)
}
function floorStep(s){
 const [target,title,motion,detail,yes,no,first,second]=s.tasks[s.index],f=closestFixture([target])||closestFixture(s.index===0?['counter','case','till','desk']:s.index===2?['shelf','desk','mail','counter']:['pallet','terminal','desk','counter','art']);
 const v={category:'shift',title,series:s,speaker:L[s.site].n+' · '+(s.index+1)+'/3',parts:['Start · '+title,title,'Finish · '+title],motions:[motion,motion,'notes'],choice:[yes,no],replies:[first,second],detail,seconds:7.6};
 livedStep(motion,title,s.total/3,0,f,v,()=>{
  if(!validFloor(s))return;
  s.time+=s.total/3;s.team+=v.answer===1?1:0;s.index++;
  if(s.index===3)endFloor(s);else floorStep(s)
 })
}
function validFloor(s){return !s.done&&!G.over&&p.lot===s.site&&!G.heat&&(!s.career||p.job===s.career&&s.career.last!==s.day)}
function finishSeries(q){
 const s=q.live.series;if(!validFloor(s)||q!==p.q[0])return;
 p.q.shift();hudTimer=0;advance(Math.max(0,s.total-s.time-(q.live.passed||0)));endFloor(s)
}
function endFloor(s){
 if(!validFloor(s))return;s.done=true;
 if(s.career){workShift('normal',{job:s.career,day:s.day,answer:s.index?s.team>=2?1:0:null});return}
 const dock=s.type==='depot',score=cl(Math.round((s.index+s.team)*.42+readiness()*.009+skillTier(p,s.k)*.49),0,3),title=dock?'Cargo shift':'Kitchen rush';
 const v=((dock?120:95)+score*(dock?44:36))*shiftMultiplier(s.k)*(dock&&trait('dockhand')?1.2:1),paid=pay(v,title);
 G.stat.shifts++;if(dock){wish('shift');if(trait('dockhand'))compliance(2)}
 skill(s.k,.46+score*.12);changeNeed({energy:-10,hygiene:-8,fun:-5});if(s.team){skill('social',.06*s.team);changeNeed({social:s.team*5})}
 banner('Shift complete',title+' · +'+money(paid));if(score===3)badge('Perfect shift');saveTimer=39
}
function fishMini(){
 if(p.ride||p.lot||distanceToLot(p,L.pier)>13||p.q.length||!canPlayOutside())return toast('Head to the pier on foot.');
 guardTime(.8,()=>{
  const v={category:'angling',outdoors:true,title:'Pier fishing',speaker:'At the rail',seconds:11,parts:['Watch the water','Wait for a bite','Reel in'],motions:['viewArt','fishing','fishing'],detail:'A ripple passes under the pier. Where do you cast?',choice:['Along the pilings','Into open water'],replies:['The water is quiet under the pier.','The current carries your line out.']};
  livedStep('fishing','Pier fishing',.8,0,null,v,()=>{
   const hit=cl(Math.floor(Math.random()*2.5+skillTier(p,'body')*.21+(v.answer===0&&G.weather!=='Rain'||v.answer===1&&G.weather==='Rain'?.54:0)),0,3);
   skill('body',.18);changeNeed({fun:25,comfort:10});if(hit){addItem('fish',hit);G.stat.fish+=hit;wish('fish');banner('Fresh catch',hit+' fish · extras go on home shelves')}else banner('It got away','Try again at the pier')
  })
 })
}