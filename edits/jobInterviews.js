// One dated roster for the hiring board, individual workplace and interviewer.
// No random re-roll on reopening a panel, saving, or returning to the venue.
const vacancySeed=id=>[...id].reduce((n,c)=>(Math.imul(n,31)+c.charCodeAt(0))>>>0,G.seed);
function vacantToday(id,day=G.day){return mod(vacancySeed(id)+day,7)<3}
function gigAvailable(id){return !['diner','depot','post','clinic','taxi'].includes(id)||p.job?.id===id||mod(vacancySeed(id)+G.day,4)!==0}
const interviewHere=id=>insideOpen(L[id])&&!p.q.length&&serviceOpen(L[id],mod(G.h+.499,24));
function jobFile(id){return residentCard().hiring[id]||{}}
function jobOffer(id){const r=jobFile(id);return r.expires>=now()?r:null}
function onboardNeeds(id){
 const a=residentCard(),docs=[];if(!a.card)docs.push('Resident ID');if(!a.social)docs.push('Social Security card');
 if(id==='post'&&!qualified('D'))docs.push('Class D license');
 if(id==='drivingSchool'&&!qualified('D'))docs.push('Class D license');
 if(id==='mesaCasino'&&p.f.age<21)docs.push('Age 21+');return docs
}
function boardTime(id){
 const l=L[id],d=careers[id],f=jobFile(id);
 for(let n=0;n<=8;n++){
  const day=G.day+n;if(!vacantToday(id,day)||f.retry>day)continue;
  const start=Math.max(d[2],l.hours[0]),finish=Math.min(d[3],l.hours[1]>l.hours[0]?l.hours[1]:24);
  if(n===0&&G.h>finish-.5)continue;
  return {start,finish,at:(day-1)*24+start,day}
 }return null
}
function vacancyTile(id){
 const d=careers[id],l=L[id],offer=jobOffer(id);
 if(p.job?.id===id)return tile('clock',shiftReady(p.job)?'Clock in for work':'My shift',d[5][p.job.level]+' · '+clock(d[2])+'–'+clock(lastClockIn(id)),()=>show('shift'));
 const at=boardTime(id),available=at?.day===G.day;
 const pitch=offer?'Offer · sign by '+dayStamp(offer.expires):!available?'Next intake · '+(at?dayStamp(at.at):'Check back later'):'Interviews '+clock(at.start)+'–'+clock(at.finish);
 return tile('job',d[5][0],l.n+' · '+money(Math.round(d[4]*degreeRate(d[1])))+' / shift<br>'+pitch,()=>publicApplication(id),tag(offer?'Offer':available?'Apply':'Later',offer?'good':available?'gold':''))
}
function careerBoard(o){
 const ids=Object.keys(careers),offered=ids.filter(jobOffer),sector=o.sector||'all',matches=ids.filter(id=>p.job?.id!==id&&!jobOffer(id)&&(sector==='all'||!!L[id].agency===(sector==='public')));
 const slots=new Map(matches.map(k=>[k,boardTime(k)?.at??Infinity]));
 const active=matches.filter(k=>slots.get(k)<G.day*24),later=matches.filter(k=>!active.includes(k)).sort((a,b)=>slots.get(a)-slots.get(b));
 const wanted=active.some(k=>interviewHere(k));if(wanted)active.sort((a,b)=>Number(interviewHere(b))-Number(interviewHere(a)));
 return (p.job?jobInfo():'')+(offered.length?'<h3>Job offers</h3><div class="stack">'+offered.map(vacancyTile).join('')+'</div>':'')+`<div class="between board-head"><h3>Hiring now</h3>${tag('Day '+G.day+' · '+active.length+' openings','good')}</div><p>Interview at the workplace. Bring your ID and Social Security card to accept an offer.</p>${!residentCard().social||!residentCard().card?walletLink():''}${tabs({all:'All jobs',public:'Government',private:'Private'},sector,v=>{o.sector=v;redraw(true)})}<div class="stack vacancy-list">${active.map(vacancyTile).join('')||'<p>No open positions today.</p>'}</div><details class="note park-rules"><summary>Future openings · ${later.length}</summary><div class="stack">${later.map(vacancyTile).join('')}</div></details>`
}
function publicApplication(id){
 if(!careers[id]||!L[id])return;if(p.job?.id===id)return show('shift');
 show('hiring',{id})
}
function canInterview(id){const t=boardTime(id);return t&&t.at<=now()&&t.day===G.day&&G.h+.5<=t.finish+.00001&&p.job?.id!==id&&interviewHere(id)&&!jobOffer(id)&&!G.heat&&!inFacility()}
V.hiring=({id})=>{
 const l=L[id],d=careers[id],r=jobFile(id),offer=jobOffer(id),needs=onboardNeeds(id),t=boardTime(id),here=p.lot===id&&insideOpen(l);
 const blocked=t?.day!==G.day,open=canInterview(id);
 const timing=t?dayStamp(t.at)+'–'+clock(t.finish):'No upcoming appointments';
 const wait=t&&t.at>now()+.00001&&!offer?btn('Wait for interviews',()=>waitForTime(t.at-now(),{label:l.n+' interviews',key:'interview',l}),'grow',!canWaitHere(),'clock'):'';
 let html=`<div class="job-letter"><small>${l.agency?'Public service':'Private employer'} · ${d[0]}</small><strong>${d[5][0]}</strong><span>${esc(l.n)} · ${district(l.x,l.z)}</span><div>${tag(money(Math.round(d[4]*degreeRate(d[1])))+' / shift','good')}${tag(SKILLS[d[1]])}</div></div>`;
 html+=`<p>Weekdays · four hours on site. Start between ${clock(Math.max(d[2],l.hours[0]))} and ${clock(lastClockIn(id))}.</p>`;
 if(offer)html+=`<div class="note"><b>Offer valid until ${dayStamp(offer.expires)}</b><p>${r.merit>=14?'Strong interview. We’ll start your performance review with extra credit.':'We’d like to offer you the position.'} Sign at the workplace. Your current position stays yours until you accept.</p></div>`;
 else html+=`<h3>${blocked?r.retry>G.day?'Reapply later':'Next interview window':'On-site interview'}</h3><p>${r.retry>G.day?'Practice '+SKILLS[d[1]]+' or meet a workforce coach before reapplying. ':''}${timing} · 30 minutes. ${!open&&!blocked?'Arrive at least 30 minutes before the desk closes.':''}</p>`;
 html+=needs.length?`<p class="gold">To sign: ${needs.join(' · ')}</p>`+walletLink():`<p class="good">Employment documents ready.</p>`;
 html+=`<div class="actions">${!here?btn('Map',()=>openMap(id),'grow',false,'map')+(!p.lot&&serviceOpen(l)&&distanceToLot(p,l)<9?btn('Enter',()=>enterLot(id),'grow',!!p.ride,'right'):rideButton(l)):''}${wait}</div>`;
 if(offer)html+=btn('Decline offer',()=>{r.expires=0;r.retry=G.day+1;redraw()},'fill small');
 return panel(offer?'Job offer':'Hiring desk',esc(l.n)+' · '+clock(G.h),html,btn('Back',back)+btn(offer?'Accept offer':'Start interview',()=>offer?signOffer(id):startInterview(id),'primary grow',offer?!here||!!needs.length||!!p.q.length:!open,'job'),'narrow','job')
};
const interviewCases={
 logic:['Two entries disagree. How do you handle the file?','Check the source','Choose the latest'],
 drive:['A late pickup would push the route past closing.','Rush the last stop','Call dispatch'],
 social:['A customer says their reservation is missing.','Listen and verify','Send them away'],
 body:['One more load is due but your teammate needs a break.','Push through it','Reassign the load'],
 cleaning:['You spot a spill in a busy aisle.','Secure the area','Finish the shelves'],
 mechanic:['A repair record is missing a final check.','Sign it anyway','Repeat the check'],
 parenting:['Two children are arguing over a game.','Help them take turns','Ignore them'],
 art:['A client wants a very different direction.','Redo everything','Agree on a sketch'],
 cooking:['Someone asks about an ingredient you’re unsure of.','Check the recipe','Make a guess']
};
function interviewScript(id){
 const k=careers[id][1],[detail,a,b]=interviewCases[k]||interviewCases.social,correct=['drive','body','mechanic','art'].includes(k)?1:0;
 const flip=mod(G.day+vacancySeed(id),2),yes=flip?1-correct:correct;
 return {seconds:11.8,category:'service',title:'Interview',parts:['Introduce yourself','On the job','Discuss the role'],speaker:'Hiring manager · '+L[id].n,detail,choice:flip?[b,a]:[a,b],yes,replies:[0,1].map(i=>i===yes?'Good. You thought about the people involved.':'We expect a little more care in that situation.')}
}
function startInterview(id){
 if(!canInterview(id))return redraw();
 const l=L[id],k=careers[id][1];
 citySession(id,'Job interview','speaking',.5,0,s=>{
  if(s.answer==null)return 'Interview incomplete';
  const c=residentCard(),merit=Math.round((s.answer===s.yes?12:1)+p.skills[k]*1.85+p.skills.social*.46+(readiness()-55)*.08+(c.plan>=G.day?5:0)+(G.uni?.grad?3:0));
  const pass=merit>=8,record=c.hiring[id]={merit:cl(merit,0,30),expires:pass?now()+72:0,retry:pass?0:G.day+2};
  const result=pass?'Job offer · '+careers[id][5][0]:'Interview feedback';
  msg(l.n,pass?'We’d like you to join the team. Sign by '+dayStamp(record.expires)+' with your documents at our workplace.':'We selected another candidate. Practice '+SKILLS[k]+' and try again from day '+record.retry+'.');
  logMemory(result+' · '+l.n,pass?'confident':'tense');skill('social',.19);show('hiring',{id});return result
 },true)
}
function signOffer(id){
 const sign=()=>{
  const f=jobOffer(id);if(!f||!insideOpen(L[id])||onboardNeeds(id).length||p.q.length)return;
  const d=careers[id],l=L[id];
  livedStep('notes','Sign employment papers',.1,0,closestFixture(['counter','till','desk']),{category:'service',title:l.n,parts:['Review terms','Sign forms','Meet the team'],seconds:4.5},()=>{
   if(!jobOffer(id)||onboardNeeds(id).length||!insideOpen(l))return toast('The offer is no longer available.');
   p.job={id,level:0,perf:cl(10+f.merit,10,40),last:G.h>lastClockIn(id)?G.day:0,days:0,vac:1,miss:0};delete residentCard().hiring[id];
   logMemory('Hired at '+l.n,'confident');msg(l.n,'Welcome, '+d[5][0]+'. Work four hours on weekdays. See Work for your shift.');saveTimer=38;show('shift')
  })
 };
 if(p.job)confirmBox('Switch careers?','Signing replaces your current job and rank.',()=>{back();sign()},'Sign');else sign()
}
