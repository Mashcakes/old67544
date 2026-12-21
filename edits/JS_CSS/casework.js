// Findings apply once, to one existing balance. A petition is not a payment;
// accepting a ticket closes the right to challenge it in this fictional city.
const pendingRuling=f=>!!(f?.ticket?.filed&&!f.paid&&!f.ticket.answered);
const canChallenge=f=>!!(f&&G.fines.includes(f)&&!f.paid&&!f.late&&f.due>=G.day&&!f.ticket?.answered&&!pendingRuling(f));
const nameOfCourt=f=>f.ticket?.kind==='parking'?'Parking & Transit':'Palmera Traffic Court';
const advocateName=()=>currentLawyer()?firmTypes[currentLawyer().office][0]:'Public defender';
const justiceLink=()=>tile('scales','County Justice Center','Written challenges, payment relief & reentry',()=>show('municipal',{id:'courtClerk'}));
function filingData(t){
 return {at:num(t.at),entered:num(t.entered),deadline:num(t.deadline),paidAt:num(t.paidAt),verified:t.verified==null?null:!!t.verified,reason:text(t.reason,'',54),filed:num(t.filed),motion:valid(t.motion,['record','circumstances'],''),advice:text(t.advice,'',50),outcome:text(t.outcome,'',112),closed:num(t.closed)}
}
function finePayments(f){
 if(pendingRuling(f))return '';
 const submit=n=>{if(!f.ticket||f.ticket.answered)return payFine(f,n);const v=Math.min(n,G.cash,f.amount);
  confirmBox('Accept '+(f.ticket.kind==='parking'?'the notice?':'the citation?'),'Pay '+money(v)+' in cash. The first payment ends your review rights.'+(f.ticket.marks?' One driving point will be recorded.':' No driving points.'),()=>{back();payFine(f,v)},'Accept & pay')};
 return (f.amount>25&&G.cash>25?btn('Pay $25',()=>submit(25),'small'):'')+btn('Pay '+money(Math.min(f.amount,G.cash)||f.amount),()=>submit(f.amount),'small',!G.cash)
}
function retainerMeeting(l,fine,label){
 return {category:'counsel',title:label,speaker:l.n,motions:['duet','notes','speaking'],parts:['Introductions','Read the terms','Sign papers'],detail:fine?'What should we check before requesting more time?':'What would you like to discuss first?',choice:fine?['The paperwork','Payment dates']:['Court procedure','What it costs'],replies:fine?['Your balance stays the same.','I’ll send you the new deadline.']:['We’ll go over your options before any hearing.','The retainer covers one court order, not the fine.']}
}
function lawyerReview(f){
 const t=f?.ticket,l=L[p.lot];if(!t||!canChallenge(f)||t.advice||!lawOffice())return;
 const advisor=currentLawyer();if(!advisor||advisor.office!==p.lot)return toast('Visit the office representing you.');
 if(G.h+.5>l.hours[1])return toast('Return with at least 30 minutes before closing.');
 const parking=t.kind==='parking',v={category:'counsel',speaker:l.n,title:'Review documents',seconds:9,parts:['Review the file','Compare notes','Prepare statement'],motions:['notes','duet','notes'],detail:parking?'We have your arrival time and the parking notice. Which should I check first?':'Let’s prepare your statement. Which part should we look at?',choice:[parking?'Meter history':'Patrol report','Payment options'],replies:[parking?'We can compare your receipt with the posted hours.':'The court will compare the report with your vehicle record.','If there’s a balance, I’ll request extra time.']};
 guardTime(.5,()=>livedStep('notes','Review documents',.5,0,closestFixture(['counter','desk']),v,()=>{
  if(!canChallenge(f)||l.id!==p.lot||t.advice)return;
  t.advice=l.n;const grace=firmTypes[l.id][2];if(!f.extension){f.due+=grace;f.extension=true}
  const line=parking?'Visit Parking & Transit to request a review.':'You can attend traffic court or file at the Justice Center.';
  stress(-12);skill('logic',.22);msg(l.n,f.name+' · statement prepared. '+line+' Respond by day '+f.due+'.');recordCase('Statement',f.name,'Reviewed with '+l.n);saveTimer=39;banner('Statement prepared','Respond by day '+f.due)
 }))
}
function adviceLink(f){
 const t=f.ticket,a=currentLawyer();if(t.advice)return `<p class="good">Statement prepared · ${esc(t.advice)}</p>`;
 if(!canChallenge(f)||!a)return '';
 const here=lawOffice()&&p.lot===a.office;
 return tile('file',here?'Prepare a statement':'Consult your lawyer',L[a.office].n+' · 30 min, included · one deadline extension',()=>here?lawyerReview(f):openMap(a.office),'',!!p.q.length)
}
function lawMatters(bills){
 const open=bills.filter(f=>['moving','parking'].includes(f.ticket?.kind)&&canChallenge(f));
 return (open.length?`<h3>Current matters</h3><div class="stack">${open.map(f=>tile('file',esc(f.name),'Review by day '+f.due+' · '+(f.ticket.advice?'Statement ready':currentLawyer()?'Prepare a statement':'View your options'),()=>show('trafficHearing',{f}))).join('')}</div>`:'')+justiceLink()
}
function trialQueue(){
 const items=G.fines.filter(f=>!f.paid&&f.ticket?.kind==='moving');
 return `<h3>Traffic hearings</h3><div class="stack">${items.map(f=>tile('scales',esc(f.name),pendingRuling(f)?'Decision '+dayStamp(f.ticket.filed):!canChallenge(f)?'View decision':'Contest in person · 30 min',()=>show('trafficHearing',{f}))).join('')||'<p>No outstanding moving tickets.</p>'}${justiceLink()}</div>`
}
function hearingReceipts(){
 const done=G.fines.filter(f=>f.paid&&f.ticket?.outcome).slice(-6).reverse();
 if(!done.length)return '';
 return `<details class="note park-rules"><summary>Review results · ${done.length}</summary>${done.map(f=>`<p>${esc(f.name)} · ${esc(f.ticket.outcome)}</p>`).join('')}</details>`
}
function noticeFacts(f){
 const t=f.ticket,parking=t.kind==='parking';
 let html=`<div class="bureau-head"><small>${nameOfCourt(f)} · ${parking?'P':'#'}${t.id}</small><strong>${esc(f.name)}</strong><p>${esc(t.area)} · ${parking?'Vehicle #'+t.car:esc(t.officer)}</p></div>`;
 if(t.at)html+=timeFact('Issued',dayStamp(t.at));
 if(parking){html+=timeFact('Parked',dayStamp(t.entered))+timeFact('Restrictions apply',dayStamp(t.deadline));if(t.paidAt)html+=timeFact('Meter receipt',dayStamp(t.paidAt))}
 else if(f.name==='Excess speed')html+=timeFact('Recorded / posted',t.speed+' / '+t.limit+' km/h');
 return html+timeFact('Balance',money(f.amount))+timeFact(pendingRuling(f)?'Decision due':f.late?'Past due':'Respond by',pendingRuling(f)?dayStamp(t.filed):'Day '+f.due)
}
function citationView(o){
 const f=o.f,t=f.ticket,parking=t.kind==='parking',fix=!['moving','parking'].includes(t.kind),atBench=p.lot==='benchHall'&&counterOpen(L.benchHall);
 let h=noticeFacts(f);
 if(t.outcome)h+=`<div class="note">${esc(t.outcome)}</div>`;
 else if(pendingRuling(f))h+='<p class="note">Filed with the clerk. Payment and late fees are paused while the judge reads your statement. Look for a decision in Messages.</p>';
 else if(f.paid||t.answered)h+=`<p>${f.paid?'Settled.':f.late?'Deadline passed.':t.reviewed?'Upheld.':'Accepted.'} ${t.marks?'The driving point was recorded.':'No driving points.'}</p>`;
 else if(fix)h+='<p>Renew at Motor Vehicles before payment or the due date to have this correction dismissed.</p>'+btn('Motor Vehicles',()=>openMap('motorOffice'),'fill',false,'pin');
 else if(parking){const here=inGovernment('parkingDept');h+='<p>Parking is a civil matter with no driving points. You can ask Parking & Transit to check your receipt or consider a first meter mistake. Payment ends the review period.</p>'+btn(here?'Request review · 30 min':'Find Parking & Transit',()=>here?runChallenge(f,'parking'):openMap('parkingDept'),'primary fill',!!p.q.length,here?'file':'pin')}
 else{
  const clerk=inGovernment('courtClerk');
  h+=`<p>Pay to accept one driving point, or ask for a ruling before the deadline. You can attend a hearing or submit a written statement. You don’t need a lawyer to contest a ticket.</p><div class="stack">${btn(atBench?'Attend hearing · 30 min':'Find courthouse',()=>atBench?runChallenge(f,'hearing'):openMap('benchHall'),'primary fill',!!p.q.length,atBench?'scales':'pin')}${btn(clerk?'File written challenge · 30 min':'Find Justice Center',()=>clerk?runChallenge(f,'written'):openMap('courtClerk'),'fill',!!p.q.length,clerk?'file':'pin')}</div>`
 }
 if(!f.paid&&!pendingRuling(f))h+='<div class="actions">'+finePayments(f)+'</div>';
 if(!fix)h+=`<div class="stack minor-stack">${adviceLink(f)}${lawLink()}${parking?'':justiceLink()}</div>`;
 return panel(parking?'Parking review':'Citation review',money(G.cash)+' cash · '+G.points+' driving points',h,btn('Back',back,'fill'),'narrow',parking?'car':'scales')
}
function runChallenge(f,route){
 const t=f.ticket,parking=route==='parking',written=route==='written',id=parking?'parkingDept':written?'courtClerk':'benchHall';
 if(!canChallenge(f)||t.kind!==(parking?'parking':'moving')||p.lot!==id||!counterOpen(L[id]))return;
 if(G.h+.51>L[id].hours[1])return toast('Allow 30 minutes before closing.');
 const label=parking?'Parking review':written?'Written challenge':'Traffic hearing',v={category:'hearing',speaker:parking?'Parking officer':written?'Court clerk':'Traffic judge',title:label,seconds:9.8,parts:['Check in','Present your case',written?'File statement':'Ruling'],motions:['notes','speaking','notes'],detail:parking?'Which part of this notice should we review?':written?'What should the judge consider in your statement?':'You have the floor. What would you like the court to consider?',choice:[parking?'Compare receipts':'Review the report',parking?'First-time leniency':'My circumstances'],replies:[parking?'I’ll compare the payment and notice times.':'We’ll check the report and registration.',parking?'Let me review your meter history.':'If upheld, we’ll consider additional time to pay.']};
 guardTime(.5,()=>livedStep('notes',label,.5,0,closestFixture(['case','counter','desk']),v,()=>{
  if(p.lot!==id||!canChallenge(f))return;
  t.motion=v.answer===1?'circumstances':'record';
  if(written){t.filed=now()+24;G.municipal.filing=true;f.due=Math.max(f.due,G.day+3);recordCase('Filed',f.name,'Decision due '+dayStamp(t.filed));msg('Court clerk','Statement accepted · '+f.name+'. The decision is due '+dayStamp(t.filed)+'.');banner('Challenge filed','Watch Messages · '+dayStamp(t.filed))}
  else ruleOnTicket(f,true);saveTimer=39
 }))
}
function ruleOnTicket(f,present=false){
 const t=f.ticket;if(f.paid||t.answered)return;
 const parking=t.kind==='parking',e=parking?null:G.local.log.find(a=>a.id===t.id);
 const valid=parking?t.verified&&t.at+.0001>=t.deadline+1/6&&(!t.paidAt||t.reason!=='Expired meter'||t.at>t.paidAt):
  (e?e.known&&e.carId===t.car&&e.statements.some(s=>s.unit&&s.filed&&!s.failed):t.verified)&&(f.name!=='Excess speed'||t.speed>t.limit);
 const courtesy=parking&&valid&&t.reason==='Expired meter'&&t.motion==='circumstances'&&!G.cool.firstMeter&&t.at-t.deadline<=1;
 t.reviewed=true;t.filed=0;t.closed=now();
 if(!valid||courtesy){
  if(courtesy)G.cool.firstMeter=G.day;f.paid=true;f.amount=0;t.answered=true;
  t.outcome=courtesy?'First meter overstay · waived':'Dismissed · insufficient record'
 }else{
  recordPoints(f);const days=t.motion==='circumstances'?5:2;f.due=Math.max(f.due,G.day+days);
  t.outcome='Upheld · '+money(f.amount)+' due day '+f.due+' · '+(parking?'no points':'one driving point')
 }
 const title=nameOfCourt(f);recordCase(title,f.name,t.outcome);msg(title,f.name+' · '+t.outcome+'.');if(present)banner('Review complete',t.outcome,3700)
}
function reviewClock(v){
 v.filing=false;for(const f of G.fines)if(pendingRuling(f)){if(f.ticket.filed<=now()+.00001)ruleOnTicket(f);else v.filing=true}
}
function counselDesk(d){
 if(!['holding','court','prison'].includes(d.stage))return '';
 const done=d.stage==='prison'?d.clinic:d.prep;
 if(done)return '<p class="note">'+(d.stage==='prison'?'Reentry appointment filed · visit the Justice Center after release.':d.prep==='record'?'Your statement is ready. Counsel has reviewed the record with you.':'Financial circumstances filed · three additional days to pay any court order.')+'</p>';
 const enough=d.stage==='court'||d.until>now()+.56;
 return `<div class="stack">${tile('scales',d.stage==='prison'?'Reentry legal clinic':'Meet with counsel',enough?(d.stage==='prison'?'Review release paperwork':advocateName())+' · 30 min · free':'Transfer coming up',()=>meetCounsel(d),'',!enough||!!p.q.length)}</div>`
}
function meetCounsel(d){
 if(courtFor(p)!==d||p.q.length||!['court','prison','holding'].includes(d.stage))return;
 const prison=d.stage==='prison',stage=d.stage;if((prison?d.clinic:d.prep)||stage!=='court'&&d.until-now()<.56)return;
 const label=prison?'Reentry legal clinic':'Private consultation',v={category:'counsel',custody:prison,title:label,speaker:prison?'Legal aid':advocateName(),parts:['Meet privately','Your priorities','Next steps'],motions:['duet','notes','speaking'],detail:prison?'What’s your biggest concern on release?':'You can tell your side in court. What would you like help with first?',choice:prison?['Finding work','Housing']:['Review testimony','Paying the order'],replies:prison?['The Justice Center can arrange employment coaching.','Housing Services can review unpaid bills.']:['You can ask the judge to review the record before ruling.','I’ll file for three extra days if there’s a fee.']};
 livedStep('duet',label,.5,0,prison?closestFixture(['case']):null,v,()=>{
  if(d!==courtFor(p)||d.stage!==stage)return;
  if(prison){d.clinic=G.day;msg('Legal aid','After release, visit '+(v.answer===1?'Housing Services for rent support.':'the County Justice Center for job support.'))}
  else{d.prep=v.answer===1?'relief':'record';d.advocate=advocateName();if(d.prep==='record')skill('logic',.23)}
  stress(-13);recordCase('Counsel',d.charge,prison?'Release plan reviewed':d.prep==='record'?'Statement prepared':'Payment request filed');saveTimer=38;show('facility')
 })
}
