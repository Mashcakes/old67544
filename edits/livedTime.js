// Split time across the animation. Only the queue's completion callback can
// pay a wage, spend money, or grant credit. Cancelled time is not rewound.
function livedStep(kind,label,h,fee,f,data,finish){
 if(p.q.length||p.ride||G.surrender||exchange||G.heat||!p.lot&&!data.remote)return toast('Finish your current activity first.');
 if(G.cash<fee)return toast('You need '+money(fee)+'.');
 if(data.category==='service'||data.category==='hearing')data.staff=guests.find(a=>!a.gone&&a.role==='Staff');
 const q={kind,label,duration:h,fee,index:-1,option:'service',day:G.day,live:data,done:finish};
 prepareStep(q,f,p);q.total=data.seconds||cl(4.65+h*2.1,5.4,14);startStep(q)
}
function liveLabel(q){const v=q.live;return (v.parts?.[Math.min(2,Math.floor(q.elapsed/q.total*3))]||q.label)+(v.advance===false?'':' · '+spanLabel(Math.max(0,q.duration-(v.passed||0)))+' left')}
function livePose(q){const l=q.live;if(!l)return q.kind;if(l.remote)return 'peerCall';if(l.ask&&!q.partner)return 'duet';return l.motions?.[Math.min(2,Math.floor(q.elapsed/q.total*3))]||q.kind}
function liveFacing(q){const v=q.live;return v?.actor?.lot===p.lot?v.actor:v?.staff||v?.pos}
function sceneFocus(q,m){
 const b=liveFacing(q);
 return b&&dist(m,b)<4.8?{x:mix(m.x,b.x,.4),z:mix(m.z,b.z,.4)}:m
}
function liveProgress(q,dt){
 const v=q.live,progress=q.elapsed/q.total;
 if(v.choice&&v.answer==null&&progress>=.41&&progress<1){
  q.elapsed=.41*q.total;v.idle=(v.idle||0)+dt;if(!v.ask){v.ask=true;hudTimer=0;resetKeys()}return
 }
 if(v.ask&&progress>=1){v.ask=false;hudTimer=0}
 if(v.advance!==false){
  const target=Math.min(v.cap??q.duration,q.duration*progress),part=target-(v.passed||0);
  if(part>.08||progress===1&&part>0){v.passed=target;advance(part,v.sleep?p:null);hudTimer=0}
 }
}
const liveQuestion=()=>p?.q[0]?.live?.ask;
function replyInScene(n){
 const q=p.q[0],v=q?.live;if(!v?.ask)return;v.answer=n;v.ask=false;v.reacted=q.elapsed;hudTimer=0;
 if(v.chapter&&v.answer===1&&q.kind==='dance')v.motions=['speaking','duet','duet'];
}
function sharedMoment(a,v){
 if(v?.answer==null)return;
 const r=relation(a.id);if(r.muted||r.giveSpace>now()||a.noContact)return;
 const positive=v.answer===v.match;changeRel(a,positive?4:1);if(positive){stress(-5,a);r.memories++;moodlet('happy','Felt heard during our time together.',4,33,a,true)}
 if(positive&&v.answer===1&&v.interest&&!r.known.includes(v.interest))r.known.push(v.interest)
}
function responseActionsLive(){return p.q[0].live.choice.map((s,i)=>[i?'r':'e',s,()=>replyInScene(i)])}
function consultationScene(quote){
 const clinic=L[p.lot]?.template==='clinic'&&counterOpen(L[p.lot]);
 const data={category:clinic?'service':'call',remote:!clinic,title:careTitle(quote),speaker:clinic?quote.site:'Mercy telehealth',parts:['Check in','Consultation','Next steps'],motions:['notes','speaking','notes'],seconds:8.8,
  detail:'Before we finish, is there something you want to go over?',choice:['Talk about stress','Review costs'],replies:['You can also talk to someone at Public Health, free of charge.','Your visit is '+money(quote.cost)+'. You can pay the remaining balance later.']};
 if(quote.stay){delete data.choice;data.lines=['We’re arranging a place at Mercy General.','Let’s check your details.','Your room is ready.']}
 livedStep(clinic?'notes':'peerCall',data.title,.5,0,clinic?closestFixture(['counter','desk','chart']):null,data,()=>{
  if(G.over||careOf(p))return;
  const check=makeCarePlan(p);
  if(check.kind!==quote.kind||check.cost!==quote.cost){toast('Your assessment has changed. Please review the updated estimate.');return show('health',{tab:'plan'})}
  beginCare(p);if(data.answer===0)stress(-7);saveGame(AUTO,true);
  if(!G.over)show(inFacility()?'facility':'health',{tab:data.answer===1?'bill':'plan'})
 })
}
function conversationScene(q,a,meeting){
 const r=relation(a.id),drained=a.bio.stress>54||a.bio.battery<34||r.tension>26,interest=a.f.likes.find(k=>p.f.likes.includes(k))||a.f.likes[0]||'Music',quiet=drained||a.f.personality[1]<5;
 if(r.muted||r.giveSpace>now()||a.noContact)return;
 q.live={category:'company',meeting:meeting===true?null:meeting,title:q.label,parts:['Settle in','Catch up','Time together'],speaker:shortName(a),interest,
  detail:drained?'It’s been a lot lately. Could we take things slowly?':quiet?'I like that we can sit together without filling every silence.':'I’ve been getting into '+interest.toLowerCase()+'. Want to hear about it?',
  choice:['Give them room','Ask about '+interest.toLowerCase()],match:quiet?0:1,replies:quiet?['Thanks for understanding.','Maybe later, when I have a bit more energy.']:['Okay, let’s just enjoy the moment.','Yes! There’s so much I want to show you.']};q.total=Math.max(q.total,9.4);
 const finish=q.done;q.done=()=>finish(q.live)
}
function lastClockIn(id){const [open,close]=L[id].hours||[0,24];return Math.min(careers[id][3],close>open?close-4:20,20)}
const shiftFits=j=>G.h<=lastClockIn(j.id);
const shiftDialogs={
 logic:['The totals don’t match. Can you take a look?','Check the entries','Ask for a review','I found the duplicate. Thanks.','Another pair of eyes helped.'],
 body:['We have a new starter on the floor.','Show the routine','Check the equipment','They’re ready to join in.','Everything’s ready for the group.'],
 parenting:['A family is looking for childcare support.','Listen to their needs','Find a referral','They appreciate having a say.','We have an appointment for them.'],
 mechanic:['Can we get this repair signed off today?','Do a final check','Review it together','Everything checks out.','The checklist is complete.'],
 cooking:['An order has a special request.','Speak to the guest','Check the order slip','They’re happy with the change.','The kitchen got the updated order.'],
 drive:['Our next delivery is behind schedule.','Call the customer','Update the route','They can take a later delivery.','The route is back on track.'],
 art:['The client changed the brief.','Ask for details','Sketch another idea','That clears up the brief.','The client likes the new direction.'],
 cleaning:['The waiting room needs attention.','Reset the room','Replenish supplies','It feels much more welcoming.','We have enough for tomorrow.'],
 social:['There’s a long wait at reception.','Explain the delay','Open another desk','Thanks for hearing them out.','The queue is moving again.']
};
function startWorkScene(j,motion,style){
 const d=careers[j.id],skillName=d[1],label=d[5][j.level],script=shiftDialogs[skillName];
 const key=style==='network'?'speaking':motion,station=closestFixture(routineSpots[key]||[key])||closestFixture(['counter','desk','case','till']);
 const live={category:'shift',title:label,job:j,day:G.day,speaker:'Coworker · '+L[j.id].n,parts:['Clock in',label,'Hand over the shift'],motions:['notes',key,key==='desk'?'speaking':'notes'],choice:script.slice(1,3),replies:script.slice(3),detail:script[0]};
 livedStep(motion,label+' shift',4,0,station,live,()=>{if(p.job===j&&j.last!==live.day)workShift(style,live)})
}
function shiftOutcome(live){const f=residentCard(),bonus=f.plan>=G.day?6:0;if(bonus)f.plan=0;
 if(live.answer==null)return bonus;
 const team=live.answer===1,k=careers[live.job.id][1];skill(team?'social':k,.2);changeNeed(team?{social:12}:{fun:4});
 moodlet(team?'happy':'focused',team?'We worked through it as a team.':'Got a difficult task sorted.',3,29);return bonus+3+skillTier(p,team?'social':k)
}
function staffScene(l,upgrade,cost,finish){
 if(p.q.length)return toast('Finish your current activity first.');
 const label=upgrade?'Improve the premises':'Review with staff',action=upgrade?'garageWork':'notes';
 const data={category:'shift',speaker:'Manager · '+l.n,title:label,parts:['Walk the floor',label,'Check the results'],motions:['speaking',action,'notes']};
 if(!upgrade)Object.assign(data,{seconds:9,detail:'Lunch breaks have been getting cut short. How can we make time?',choice:['Stagger the rota','Cover the counter'],replies:['That gives everyone a full break.','Thanks for stepping in.']});
 guardTime(1,()=>livedStep(action,label,1,cost,closestFixture(['counter','desk','till','tools']),data,()=>finish(data)))
}
function extraProject(id){
 const j=p.job;if(!j||j.id!==id||p.lot!==id)return;
 const data={category:'shift',title:'Extra project',speaker:'Shift lead',lines:['Let’s go over the handoff.','Thanks for staying to help.','That’s everything for tonight.'],motions:['speaking','notes','parcel']};
 guardTime(2,()=>livedStep('notes','Extra project',2,0,closestFixture(['desk','counter']),data,()=>{
  if(p.job!==j)return;pay(130,'Extra project');stress(12);j.perf=cl(j.perf+15,0,100);moodlet('confident','I stepped up for the team.',4,35);banner('Extra project','+$130')
 }))
}
function liveCaption(q){
 const v=q.live;if(!q.elapsed)return null;const u=q.elapsed/q.total,reply=v.reacted!=null&&q.elapsed-v.reacted<2.65;
 if(v.choice&&!v.ask&&!reply)return null;
 const text=v.ask?v.detail:reply?v.replies[v.answer]:v.lines?.[Math.min(2,Math.floor(u*3))];
 return text?[v.speaker||v.title,text,v.ask?responseActionsLive():[]]:null
}
function renderStreetCaption(){
 const el=$('street-caption'),q=p.q[0],s=playerStop(),caption=s?stopCaption(s):q?.live?liveCaption(q):null;
 if(!caption){el.hidden=true;el.last='';return}
 const [name,line,actions]=caption,key=name+line+actions.map(r=>r[1]).join('|');if(el.last===key&&!el.hidden)return;
 el.hidden=false;el.last=key;el.className=s?'signal-caption':'';
 el.innerHTML=`<div class="scene-words"><small>${esc(name)}</small><b>${esc(line)}</b></div>`+(actions.length?`<div class="cue-choices">${actions.map(([k,t])=>`<button data-respond="${k}"><kbd>${k.toUpperCase()}</kbd>${esc(t)}</button>`).join('')}</div>`:'');
 for(const b of el.querySelectorAll('button'))b.onclick=()=>{handleKey(b.dataset.respond);hudTimer=0}
}
function drawLiveCompanion(){
 const q=p.q[0],v=q?.live;if(!q?.elapsed||!v||!p.lot||q.partner||v.sleep||v.staff||v.actor?.lot===p.lot)return;
 if(!v.actor&&v.category!=='chapter'&&v.category!=='hearing'&&v.category!=='shift'&&v.category!=='unit')return;
 const pos=v.pos??=visitorSpot(q),f=v.actor?.f||v.helper;
 if(!pos||!f)return;
 const act=v.ask||q.elapsed/q.total<.3?'talk':q.kind==='dance'?'dance':v.reacted&&q.elapsed-v.reacted<2?'wave':q.elapsed/q.total>.91?'wave':'';
 humanoid(f,pos.x,pos.z,angle(pos,p),0,0,0,1,act)
}
function visitorSpot(q){
 const v=q.live;
 if(v.actor&&v.actor.lot===p.lot)return null;
 if(!v.actor){
  const l=L[p.lot],chapter=housesOfWestgate[v.chapter],g=chapter&&v.chapter!=='commons'?(chapterRule(v.chapter)==='Women'?'woman':'man'):(G.day+G.seed)%2?'woman':'man';v.helper=profile({gender:g,hair:g==='woman'?14:10,look:chapter?39:l?.agency?34:16,shades:false,pal:{shirt:chapter?.[6]||l?.col||'#406494',pants:'#333548',hair:'#342733',skin:swatches.skin[3]}})
 }
 for(const da of [1.21,-1.21,1.7,-1.7,2.48]){const pos=localPoint({...p,a:p.a+da},0,1.59);if(!indoorBlocked(pos.x,pos.z,.34)&&![...people(),...guests].some(a=>a!==p&&(a.lot===p.lot||a.role)&&dist(a,pos)<.61))return pos}
 return null
}
