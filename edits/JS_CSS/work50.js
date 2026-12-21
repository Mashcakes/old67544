const styles50={normal:'Regular',learn:'Training',hard:'Extra effort',network:'Networking',floor:'On the floor',team:'Autonomous',leave:'Paid leave',sick:'Sick leave',miss:'Absent'};
function readWork50(x){
 const slips=arr(x?.slips).filter(t=>t?.day>0&&own(careers,t.id)&&own(styles50,t.style)).slice(-24).map(t=>({id:t.id,day:int(t.day),hours:num(t.hours,4,0,8),pay:int(t.pay,0,0,50000),extra:int(t.extra,0,0,4000),up:!!t.up,style:t.style,grade:int(t.grade,0,0,3)}));
 const off=int(x?.off);return {slips,team:int(x?.team,32,0,100),load:num(x?.load,0,0,100),off:off>0&&mod(off-1,7)<5?off:0,practice:int(x?.practice),last:text(x?.last,'',156),review:int(x?.review),mentorDay:int(x?.mentorDay)}
}
function startContract50(a){const b=a.workbook;b.off=b.review=b.practice=0;b.team=32;b.last=''}
const saturday50=d=>d-mod(d-1,7)+5;
const swapOn50=(a,d)=>!!a.workbook?.off&&saturday50(a.workbook.off)===d;
const workDue50=(a,d)=>a.workbook?.off!==d&&(schoolDay(d)||swapOn50(a,d));
const carryingShift50=(a,d)=>a.q?.some(q=>q.live?.day===d&&q.live.job===a.job||q.live?.series?.day===d&&q.live.series.career===a.job);
const hardLimit50=()=>p.workbook.load>=77||G.flags.biology&&(p.bio.stress>84||p.bio.injury>7||p.bio.ill>4)||G.flags.motives&&p.need.energy<18;
function recoverWork50(a,old){
 const b=a.workbook;if(!b)return;
 if(b.off&&saturday50(b.off)<=old)b.off=0;
 b.load=cl(b.load-(a.job?.last===old?9:25)-Math.min(10,a.bio.sleep||0)*.94,0,100)
}
function workSlip50(a,style,pay,hours,extra=0,day=G.day,up=false,grade=0){
 if(!a.job)return;const b=a.workbook;
 if(b.slips.some(t=>t.day===day&&t.id===a.job.id))return;
 b.slips.push({day,id:a.job.id,style,pay,extra,hours,up,grade});if(b.slips.length>24)b.slips.shift();
 b.load=cl(b.load+(style==='hard'?44:style==='leave'||style==='sick'?-21:style==='miss'?5:style==='learn'?12:19),0,100);
 if(style==='miss'){b.team=Math.max(0,b.team-10);b.last='You missed the last shift. Talk to your lead or plan cover before the next one.'}
 if(style==='leave'||style==='sick')b.last='Your absence was approved. Your next shift is on the calendar.';saveTimer=38
}
function resumeBoost50(id){return Math.min(5,p.workbook.slips.filter(t=>t.hours>0&&careers[t.id][1]===careers[id][1]).length)}
// Store task props alongside their actual furniture anchors. A call can
// balance quality and time; a busy day favors different calls than training.
const departments50={
 airwave:['Live bulletin','desk','desk','stereo','speaking','The first guest is running late.','Cue a short feature','Bring in the cohost','The feature fills the gap.','The host takes a local call.'],
 liveHall:['Soundcheck','speakers','notes','piano','duet','The singer can’t hear the piano.','Pause for a check','Ask the band to test','The mix is clean.','They play a chorus together.'],
 cafe:['Morning orders','coffeemaker','stir','counter','speaking','A customer gets the wrong milk.','Recheck the ticket','Ask for a fresh order','The new cup is labeled.','The barista remakes the drink.'],
 library:['Circulation desk','shelf','notes','desk','desk','A student needs a book that’s checked out.','Search other branches','Offer a reading group','A nearby copy is available.','The group shares a reference copy.'],
 gym:['Class setup','bike','notes','yoga','exercise','A class is full and a walk-in arrives.','Check cancellations','Set up a second group','A space opens up.','The other instructor joins you.'],
 theater:['First screening','tv','notes','counter','speaking','A captioned screening has the wrong listing.','Verify the schedule','Call the projectionist','The listing is updated.','The correct file is loaded.'],
 post:['Outgoing mail','shelf','parcel','counter','notes','Two packages need the same signature.','Check the tracking IDs','Flag them for the driver','The slips are paired.','The driver signs for both.'],
 clinic:['Patients arriving','desk','desk','counter','speaking','A family needs a language interpreter.','Check the booking','Request an interpreter','They booked one in advance.','A colleague connects the family.'],
 club:['Club opening','stereo','notes','disco','dance','The DJ is stuck in traffic.','Queue the house mix','Ask the opener to stay','The transition is seamless.','The crowd gets another song.']
};
const briefs50=[
 ['Quality review','accuracy','A discrepancy came up yesterday.','Check yesterday’s notes','Ask a teammate','You catch an old mistake.','The team flags a second issue.','A form still has a blank field.','Verify it now','Arrange a follow-up','The details check out.','A colleague takes the case.'],
 ['New team member','teamwork','It’s a new hire’s first shift.','Write a checklist','Introduce the team','They have a clear list.','The new hire feels welcome.','The trainee wants feedback.','Leave written notes','Do a quick debrief','They have a record to read.','You agree on next steps.'],
 ['Busy shift','a quick handoff','A rush starts before setup is complete.','Prepare your station','Divide the queue','Your first order goes smoothly.','Two people work the line.','The next shift is waiting.','Finish the last item','Brief your relief','No loose ends remain.','They pick up where you left off.'],
 ['Training day','sharing skills','A coworker is learning your job.','Review the handbook','Pair up for a demo','They spot a useful rule.','They learn by watching.','A small mistake keeps recurring.','Show the correct step','Leave it for tomorrow','The trainee gets it right.','There’s time to revisit it.']
];
function careerBrief50(id,day=G.day){
 const k=mod(vacancySeed(id)+day,briefs50.length),d=briefs50[k],m=departments50[id];
 return {label:d[0],focus:d[1],task:m?.[0]||careers[id][0],script:d,key:k,targets:[[0,0,0],[1,1,1],[1,0,1],[1,1,0]][k]}
}
const briefBonus50=j=>Math.round(careers[j.id][4]*(1+j.level*.5)*.16);
function lead50(id){return people().find(a=>a!==p&&DEF[a.id]?.work===id&&!a.ward&&!a.noContact&&!G.house.includes(a.id)&&!detained(a)&&!guarded(a)&&!relation(a.id).muted&&!(relation(a.id).giveSpace>now()))}
function staffTasks50(s){
 const b=careerBrief50(s.site),d=b.script,m=departments50[s.site];s.brief=b;s.calls=[];
 if(m){s.tasks[0][0]=m[1];s.tasks[0][2]=m[2];s.tasks[1]=[m[3],m[0],m[4],...m.slice(5)]}
 if(s.type==='shop'||m){s.tasks[0][1]=b.label;s.tasks[0].splice(3,5,...d.slice(2,7));s.tasks[2][1]='Shift handoff';s.tasks[2].splice(3,5,...d.slice(7))}
 const lead=lead50(s.site);if(lead&&lead.lot===p.lot)s.tasks[0][3]=shortName(lead)+': '+s.tasks[0][3]
}
function shiftResult50(j,style,live){
 const b=p.workbook,s=live?.floor,grade=s?s.calls.reduce((n,ans,i)=>n+Number(ans===s.brief.targets[i]),0):0;
 const help=b.practice===G.day,bonus=s&&s.calls.length===3?Math.round(briefBonus50(j)*grade/3):0;
 return {grade,bonus,growth:grade*2+(help?5:0)+(b.team>=65?3:0)-Math.max(0,b.load-42)*.22}
}
function finishWork50(j,style,live,result,paid,up){
 const b=p.workbook,s=live?.floor,grade=result.grade,day=live?.day??G.day,team=style==='network'||s?.team>=2||live?.answer===1;
 workSlip50(p,s?'floor':style,paid,4,result.bonus,day,up,grade);b.team=cl(b.team+(team?7:2)+grade-(style==='hard'?3:0),0,100);
 const lead=team&&lead50(j.id);if(lead){const r=relation(lead.id);r.trust=cl(r.trust+(style==='network'?6:2),-100,100);r.respect=cl((r.respect||20)+2,0,100)}
 if(style==='learn'||grade===3)skill(careers[j.id][1],.16);
 b.last=(s?.calls.length===3?`${s.brief.label} · ${grade}/3 priorities met. `:team?'Good handoff. ':'Shift covered. ')+(b.load>=65?'You’re putting in long hours. Consider a rest day.':team?lead?shortName(lead)+' appreciated the help.':'The team noticed your support.':grade===3?'Strong work on the brief.':'Work with a colleague to build team trust.');
 if(j.days%3===0||up){b.review=day;msg(L[j.id].n,'Review · '+b.last+' Team trust: '+b.team+'%.')}
 if(b.load>74)moodlet('tired','Work is starting to follow me home.',7,39);else if(grade===3)moodlet('confident','We nailed the brief today.',5,41)
}
function briefCard50(j){
 const b=p.workbook,t=careerBrief50(j.id),days=shiftSlot(j),brief=j.last===G.day||!workDue50(p,G.day)?'Next shift':t.label;
 return `<div class="brief50"><div class="between"><b>${brief}</b>${btn('Pay & hours',()=>show('work',{tab:'record'}),'small')}</div><p>${brief===t.label?t.task+' · Prioritize '+t.focus+'. Up to '+money(briefBonus50(j))+' extra on the floor.':days?dayStamp(days.from)+' · '+L[j.id].n:'See your calendar.'}</p>${hardLimit50()?'<small class="gold">Rest before taking on extra effort.</small>':''}</div>`
}
function swapDay50(a=p){
 const j=a.job,b=a.workbook;if(!j||b.off||L[j.id].agency||detained(a))return 0;
 for(let d=G.day;d<saturday50(G.day);d++)if(d!==j.last&&(d!==G.day||G.h<careers[j.id][2])&&!familyLeave(a,d)&&!familyLeave(a,saturday50(d)))return d;
 return 0
}
function requestSwap50(day){
 if(day!==swapDay50()||p.q.length)return;const next=saturday50(day),j=p.job;
 confirmBox('Swap a shift?','Take day '+day+' off and work Saturday, day '+next+', instead. Attendance moves with your shift.',()=>{
  if(day!==swapDay50()||p.job!==j)return back();p.workbook.off=day;saveTimer=38;msg(L[j.id].n,'Shift swap confirmed. We’ll see you on Saturday, day '+next+'.');back();redraw(true)
 },'Confirm swap')
}
function canCoach50(j){return j===p.job&&p.lot===j.id&&floorReady(L[j.id],.5)&&p.workbook.mentorDay!==G.day&&!G.access?.forced&&G.h<=23.46}
function shadow50(j){
 if(!canCoach50(j))return;const b=p.workbook,sk=careers[j.id][1],lead=lead50(j.id),v={category:'shift',title:'Coaching',speaker:lead&&lead.lot===p.lot?shortName(lead):'Shift lead',parts:['Check in','One-on-one','Next steps'],motions:['speaking','notes','speaking'],detail:'What would make your next shift easier?',choice:['Practice my role','Plan my workload'],replies:['Let’s walk through it together.','We’ll share the next rush.'],seconds:9};
 guardTime(.5,()=>livedStep('notes','Meet with your lead',.5,0,closestFixture(['counter','desk']),v,()=>{
  if(p.job!==j||b.mentorDay===G.day)return;b.mentorDay=G.day;const next=shiftSlot();b.practice=next?forDay(next.from):G.day;b.team=Math.min(100,b.team+4);
  if(v.answer===0)skill(sk,.42);else{stress(-9);b.load=Math.max(0,b.load-15)}
  b.last='Coaching complete. +5 performance on day '+b.practice+'.';toast(b.last);saveTimer=38
 }))
}
function workRecord50(){
 const b=p.workbook,j=p.job,first=G.day-mod(G.day-1,7),recent=b.slips.filter(t=>t.day>=first),sum=k=>recent.reduce((a,t)=>a+t[k],0),off=swapDay50();
 let body=`<div class="job-letter"><small>${esc(p.f.name)} · Week ${1+(first-1)/7}</small><strong>${money(sum('pay'))} earned</strong><span>${sum('hours')} hours worked · includes ${money(sum('extra'))} in task bonuses</span></div>`;
 if(j){
  let days='';for(let i=0;i<7;i++){let d=first+i,t=b.slips.find(v=>v.day===d),due=workDue50(p,d);days+=`<div class="${d===G.day?'current':''}"><span>${['M','T','W','T','F','S','S'][i]}</span><b>${d}</b><small>${t?t.style==='miss'?'Miss':t.hours?'Paid':'Off':familyLeave(p,d)||!due||d<j.last?'Off':d===j.last?'Done':swapOn50(p,d)?'Swap':'4h'}</small></div>`}
  body+=`<h3>${L[j.id].n}</h3><div class="rota50">${days}</div><div class="actions">${btn('My shift',()=>show('shift'),'grow',false,'job')}${btn('Calendar',()=>show('calendar'),'grow',false,'clock')}</div>`;
  if(b.off)body+='<p>Cover approved: day '+b.off+' off, day '+saturday50(b.off)+' on.</p>';else if(off)body+=btn('Swap day '+off+' for Saturday',()=>requestSwap50(off),'small fill',!!p.q.length);
  body+=`<div class="box">${bar('Team trust',b.team,'var(--green)')}${bar('Work strain',b.load,b.load>70?'var(--red)':'var(--gold)')}<p>${esc(b.last||'Build rapport by sharing work, coaching and meeting priorities.')}</p>${btn('Meet with your lead · 30 min',()=>shadow50(j),'fill',!canCoach50(j),'chat')}<small>${b.mentorDay===G.day?'Coaching complete today.':'On site · before or after a shift. Once daily.'}</small></div>`
 }
 body+='<h3>Pay history</h3>'+[...b.slips].reverse().map(t=>`<div class="listrow"><div><b>${L[t.id].n}</b><br><small>Day ${t.day} · ${styles50[t.style]}${t.hours?' · '+t.hours+'h':''}${t.up?' · Promoted':''}${t.extra?' · '+money(t.extra)+' bonus':''}</small></div>${tag(money(t.pay),t.pay?'good':'')}</div>`).join('');
 return body+(b.slips.length?'':'<p>Your completed shifts and leave will show up here. Side jobs and recording income are in Bank.</p>')
}
