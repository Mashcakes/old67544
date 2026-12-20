// Social plans use absolute city time. The other person keeps their own
// hours and has to be present; a calendar entry is not a teleport.
const outings={cafe:['Coffee',8,.75],park:['A walk',0,1],pier:['Sunset stroll',0,1],commons:['A bite at the Union',8,.75],diner:['Dinner',16,1],arcade:['Arcade night',10,1],stacks:['Study session',0,1],theater:['Movie night',15,1.5],court:['Pickup game',0,.75],cantina:['Dinner',16,1],vista:['Coffee',8,.75]};
function restorePlans(list,g){return arr(list).filter(m=>m&&g.house.includes(m.owner)&&own(g.people,m.id)&&m.id!==m.owner&&own(outings,m.place)).slice(-15).map(m=>({owner:m.owner,id:m.id,start:num(m.start,0,0,1e8),romantic:!!m.romantic,state:valid(m.state,['invited','going','missed','done','cancelled'],'invited'),place:m.place,line:text(m.line,'',172),reminded:!!m.reminded,delayed:!!m.delayed,arrived:!!m.arrived}))}
const planActive=m=>m.state==='invited'||m.state==='going';
const myPlans=()=>G.plans.filter(m=>m.owner===p.id&&planActive(m)).sort((a,b)=>a.start-b.start);
const duePlan=()=>G.plans.find(m=>m.owner===p.id&&m.state==='going'&&now()>=m.start-.8&&now()<m.start+1.5);
function presentPlan(){let m=duePlan();if(!m||p.ride||G.rideJob||G.heat||now()<m.start-.13)return null;let a=G.people[m.id];return !unavailable(a)&&(p.lot===m.place||!p.lot&&distanceToLot(p,L[m.place])<10)&&a.lot===p.lot&&dist(a,p)<16?m:null}
function meetingPlace(a){let m=G.plans.find(m=>m.id===a.id&&m.state==='going'&&now()>=m.start-.16&&now()<m.start+1.5);return m?.place||''}
function canAccept(m){return !G.plans.some(other=>other!==m&&other.state==='going'&&(m.owner===other.owner||m.id===other.id)&&Math.abs(other.start-m.start)<2)}
function openSlot(a,start){let d=DEF[a.id],h=mod(start,24),day=1+Math.floor(start/24);if(!d)return false;
 if(d.student)return !schoolDay(day)||h>=19.5||h+1<=8.25;
 return h>=d.end+.25||h+1.1<=d.start
}
function makeOffer(a,romantic=false){
 if(!knownActor(a)||myPlans().some(m=>m.id===a.id)||G.house.includes(a.id)||guarded(a)||unavailable(a))return null;
 const d=DEF[a.id],r=relation(a.id);if(romantic&&!interested(a,r,true))return null;
 let start=Math.ceil((now()+1.2)*2)/2;
 for(let i=0;i<96;i++,start+=.5){let h=mod(start,24);if(h<8||h>20.5||!openSlot(a,start)||!canAccept({owner:p.id,id:a.id,start}))continue;
  let options=d.student?romantic?['cafe','commons','pier']:['commons','stacks','arcade']:['cafe','park','diner'];
  if(a.f.likes.includes('Games'))options.push('arcade');if(a.f.likes.includes('Sports')&&!romantic&&G.weather!=='Rain')options.push('court');
  if(d.hang in outings)options.push(d.hang);
  if(h>=16&&romantic)options.push('theater','cantina','pier');if(a.purse<16)options=['park','pier'];
  options=options.filter(k=>serviceOpen(L[k],h)&&serviceOpen(L[k],h+1.5)&&h+1.5<=23&&!(k==='park'&&h>18||k==='court'&&h>19));if(!options.length)continue;
  const place=pick(options),l=L[place],today=Math.floor(start/24)===G.day-1;
  let intro=romantic?couple(r)?'Can we make it a date?':'I’d like to take you on a date.':place==='stacks'?'Want to study together?':place==='court'?'Up for a game?':'Want to hang out?';
  return {owner:p.id,id:a.id,start,place,state:'invited',romantic,line:intro+' '+l.n+', '+(today?'today':Math.floor(start/24)===G.day?'tomorrow':'day '+(1+Math.floor(start/24)))+' at '+clock(start)+'?'}
 }
 return null
}
function addOffer(m,accept=false){
 if(!m||!canAccept(m)||G.plans.some(x=>x.id===m.id&&planActive(x)))return;
 let a=G.people[m.id],r=relation(m.id);if(accept)m.state='going';
 G.plans=G.plans.filter(x=>planActive(x)||x.start>now()-72).slice(-14);G.plans.push(m);r.asked=m.start+8;r.nextHello=now()+3;
 msg(a.f.name,accept?'See you at '+L[m.place].n+' · '+dayStamp(m.start)+'!':m.line);hudTimer=0;
 if(!accept)toast(shortName(a)+' sent '+(m.romantic?'a date invitation':'an invitation')+' · Phone → Plans','var(--green)')
}
function cancelDates(a){for(let m of myPlans())if(m.romantic&&m.id===a.id)m.state='cancelled'}
function arrangeMeet(a){
 let r=relation(a.id);if(unavailable(a)||r.asked>now())return;
 let m=makeOffer(a,couple(r)&&interested(a,r,true));
 if(!m||r.tension>28||Math.random()>cl(.52+r.trust*.009-r.tension*.008,.1,.98)){r.asked=now()+8;toast('“I can’t make it today. Let’s try another time.”');redraw(true);return}
 addOffer(m);show('plans',{})
}
function planResponse(m,key){
 const a=G.people[m.id],r=relation(m.id);if(!a||!planActive(m))return;
 if(key==='accept'){
  if(!canAccept(m))return;m.state='going';msg(a.f.name,'See you at '+L[m.place].n+'!');toast('Added to your calendar','var(--green)');
 }else if(key==='delay'){
  if(m.delayed||!canAccept({...m,start:m.start+1})&&G.plans.some(x=>x!==m&&x.owner===m.owner&&x.state==='going'&&Math.abs(m.start+1-x.start)<2))return;
  if(!openSlot(a,m.start+1)||!serviceOpen(L[m.place],mod(m.start+2.5,24))){toast('“I can’t stay later. Can we do another day?”');return}
  m.start+=1;m.reminded=false;m.arrived=false;m.delayed=true;msg(a.f.name,'No problem. See you at '+clock(m.start)+'.');toast('Moved back one hour.')
 }else{
  if(m.state==='going'&&m.start<now()+.35){changeRel(a,-2);msg(a.f.name,'I was on my way, but thanks for letting me know.')}
  else msg(a.f.name,'No problem. Thanks for telling me.');m.state='cancelled';if(m.romantic&&key==='friends'){r.justFriends=true;r.attraction=r.love=0}r.asked=now()+24
 }
 syncNPCs();redraw();hudTimer=0
}
function doMeet(m){
 if(presentPlan()!==m||!canTravel()||G.task?.time){toast('Meet in person at '+L[m.place].n+'.');return}
 let a=G.people[m.id],r=relation(a.id),[title,cost,duration]=outings[m.place],date=m.romantic&&!r.justFriends&&compatible(p,a);
 if(cost&&!spend(cost,title+' with '+a.f.name))return;
 m.state='done';r.lastMeet=now()+duration;r.memories=(r.memories||0)+1;r.topic=title.toLowerCase()+' at '+L[m.place].n;r.nextHello=now()+8;r.asked=now()+12;
 if(date){r.dates++;wish('date')}
 a.purse=Math.max(0,a.purse-cost);let late=now()-m.start>1;
 changeRel(a,late?5:12,date?late?7:17:0);r.tension=cl(r.tension-(late?1:6),0,100);socialCost(duration,a);skill('social',.42);
 let memory=(date?'A date with ':'Met ')+a.f.name+' at '+L[m.place].n+'.';
 for(let b of [p,a]){stress(-9,b);changeNeed({social:42,fun:32,food:['diner','cantina','commons'].includes(m.place)?35:0},b);moodlet(date?'affectionate':'happy',b===p?memory:'Spent time with '+p.f.name+' at '+L[m.place].n+'.',8,57,b,true)}
 if(m.place==='stacks'){skill('logic',.42);if(G.uni)G.uni.prep=cl(G.uni.prep+14,0,100)}
 if(m.place==='court'){skill('body',.38);p.bio.load=cl(p.bio.load+9,0,100)}
 closeAll();forgetHello();a.visit=now()+duration+.28;advance(duration);syncNPCs();if(G.over)return;banner(date?'A good date':'Time together',memory,2300);msg(a.f.name,date?'I really liked spending time together. Want to do this again?':'Thanks for making the time. I needed that.')
}
function calendarStep(skipped=false){
 if(!G||!playing||G.over)return;
 for(let m of G.plans){if(!planActive(m))continue;
  let a=G.people[m.id],dt=m.start-now(),r=relation(m.id,m.owner),owner=G.people[m.owner];
  if(!a||a.dead||!owner||owner.dead||G.house.includes(a.id)){m.state='cancelled';continue}
  if(a.ward||a.down||a.bio.ill>4||m.romantic&&r.justFriends){m.state='cancelled';msg(a.f.name,'I can’t make it. Let’s catch up another day.');continue}
  if(dt< -1.5){
   if(m.state==='going'){r.trust=cl(r.trust-8,-100,100);r.missed=(r.missed||0)+1;r.tension=cl(r.tension+11,0,100);r.topic='missed';r.asked=now()+24;msg(a.f.name,'I waited at '+L[m.place].n+'. Is everything okay?');moodlet('sad',owner.f.name+' didn’t show up.',6,52,a,true);m.state='missed'}
   else m.state='cancelled';continue
  }
  if(m.state==='going'&&dt<=.7&&!m.reminded){m.reminded=true;if(owner===p)toast('Meet '+shortName(a)+' at '+L[m.place].n+' · '+clock(m.start),'var(--gold)')}
  if(m.state==='going'&&dt<=.15&&!m.arrived){m.arrived=true;a.visit=0;syncNPCs();r.nextHello=0;if(owner===p)msg(a.f.name,'I’m here at '+L[m.place].n+'. Come say hi!')}
 }
 if(!G.flags.approaches||!G.flags.socialEvents||p.f.pace==='quiet'||now()<G.socialNext||G.heat||G.h<8||G.h>21.3||myPlans().length>=2)return;
 G.socialNext=now()+rnd(3.5,7.5);
 const candidates=people().filter(a=>{if(a===p||unavailable(a)||G.house.includes(a.id)||a.id==='vance'||guarded(a)||!skipped&&nearby(a))return false;
  const r=G.rels[[a.id,p.id].sort().join(':')];return r?.met&&(r.love>=10||r.trust>=18)&&!(r.asked>now())&&r.tension<30&&now()-r.last>.4&&!myPlans().some(m=>m.id===a.id)
 });
 if(!candidates.length)return;
 candidates.sort((a,b)=>relation(b.id).love-relation(a.id).love||relation(b.id).trust-relation(a.id).trust);
 for(let a of candidates){let r=relation(a.id),date=interested(a,r,true)&&chemistry(a,r)>39&&(r.love>=10||couple(r)||r.trust>=32&&r.attraction>=4||r.trust>46&&Math.random()<.48);
  if(!date&&r.trust<18)continue;let m=makeOffer(a,date);if(m){addOffer(m);break}
 }
}
function planCard(m){
 let a=G.people[m.id],l=L[m.place],inv=m.state==='invited',at=presentPlan()===m,mins=Math.max(0,Math.ceil((m.start-now())*60)),[name,cost,duration]=outings[m.place];
 let buttons=inv?btn('Accept',()=>planResponse(m,'accept'),'primary',!canAccept(m),'check')+btn('Decline',()=>planResponse(m,'decline'))+(m.romantic&&!couple(relation(a.id))?btn('Friends only',()=>planResponse(m,'friends')):''):
  (at?btn('Meet now',()=>doMeet(m),'primary',!canTravel()||cost>G.cash||!!G.task?.time,'people'):btn('Map',()=>openMap(l.id),'primary',false,'map'))+
  (mins>0?btn('Wait '+(mins>=60?Math.floor(mins/60)+'h ':'')+(mins%60)+'m',()=>{let wait=()=>{forgetHello();advance(Math.max(0,m.start-now())+.001);syncNPCs();if(!G.over){if(current()?.id==='confirm')back();redraw()}};if(mins>120)confirmBox('Wait for '+shortName(a)+'?', 'Needs, bills and appointments continue while you wait.',wait,'Wait');else wait()},'',!canTravel()||!!p.ride||!!G.task?.time,'clock'):'')+
  (!m.delayed&&!at?btn('Running late',()=>planResponse(m,'delay')):'')+btn('Cancel',()=>planResponse(m,'cancel'),'bad');
 return `<div class="box plan-invite"><div class="between">${portrait(a)}<div class="grow"><strong>${esc(a.f.name)}</strong><br><small>${esc(l.n)} · ${dayStamp(m.start)}</small></div>${tag(m.romantic?'Date':inv?'Invite':'Going',m.romantic?'purple':'good')}</div><p>${inv?'“'+esc(m.line)+'”':at?'They’re here! Meet now to spend time together.':m.arrived?'Waiting for you at '+esc(l.n)+'.':name+' · Meet within 90 minutes of the start.'}</p><small>${Math.round(duration*60)} min · ${cost?money(cost)+' per person':'Free'}${inv&&!canAccept(m)?' · Scheduling conflict':''}</small><div class="actions">${buttons}</div></div>`
}
V.plans=()=>panel('Plans',days[mod(G.day-1,7)]+' · '+clock(G.h)+' · '+money(G.cash),`<div class="plan-intro">${select('When people approach',p.f.pace,socialPaces,v=>{p.f.pace=v;forgetHello();redraw(true)})}<p>${G.flags.approaches?'Interest, schedules and the way you respond shape future invitations.':'NPC greetings are off in Simulation settings.'}</p></div><div class="stack">${myPlans().map(planCard).join('')||'<div class="note">No plans yet. When you get to know people they may invite you out, or you can suggest meeting from Contacts.</div>'}</div><h3>Places to meet people</h3><div class="stack">${[['commons','Lunch and post-class catchups'],['sol','Music, dancing and late shifts'],['diner','Food and conversation'],['court','Pickup games']].map(([id,sub])=>tile('pin',L[id].n,sub,()=>openMap(id))).join('')}</div>`,btn('Back',back)+btn('Contacts',()=>show('contacts',{}),'primary',false,'people'),'narrow','calendar');
