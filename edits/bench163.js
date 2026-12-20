// Traffic court uses the same case number and actual reports as the ticket.
// No random verdicts and no second charge on returning to the clerk.
const recordsLink163=()=>tile('file','Citation records','Request a copy of an officer’s report or meter log',()=>show('files163'));
V.files163=()=>{
 const all=G.fines.filter(f=>['moving','parking'].includes(f.ticket?.kind)).slice(-24).reverse();
 return panel('Traffic records','Central Police Station',all.length?'<div class="stack">'+all.map(f=>tile('file',esc(f.name),esc(f.ticket.area)+' · '+dayStamp(f.ticket.at),()=>show('trafficHearing',{f}),tag(f.ticket.copy163?'On file':'View'))).join('')+'</div>':'<p>No citations on file.</p>',btn('Back',back),'narrow','file')
};
function proof163(f){
 const t=f.ticket,e=G.local.log.find(a=>a.id===t.id);
 return {unit:e?e.known&&e.statements.some(s=>s.unit&&s.filed&&!s.failed):t.verified,match:!e||e.carId===t.car,speed:f.name==='Excess speed'&&t.speed<=t.limit}
}
function findings163(f){
 const t=f.ticket,b=proof163(f);
 if(!b.match)return 'Vehicle ID does not match the incident report.';
 if(!b.unit)return 'No signed officer statement in the record.';
 if(b.speed)return 'The recorded speed does not exceed the posted limit.';
 return t.plea163==='identity'?'The vehicle and citation numbers match the signed report.':t.plea163==='report'?'The signed report supports the citation.':t.plea163==='extension'?'Extra time granted on the payment deadline.':t.plea163==='passed'?'The course certificate satisfies the point requirement.':'The course window closed without a certificate.'
}
function packet163(f){
 const t=f.ticket,parking=t.kind==='parking';
 if(t.copy163||t.reviewed){
  const b=proof163(f),fields=parking?timeFact('Meter record',t.verified?'Certified':'Not verified')+timeFact('Grace period','10 minutes'):timeFact('Vehicle on report',b.match?'Matches #'+t.car:'Mismatch')+timeFact('Officer statement',b.unit?'Signed and filed':'Not on file');
  return '<div class="box"><h3>Exhibits · '+(parking?'P':'#')+t.id+'</h3>'+fields+(t.reviewed&&!parking&&t.plea163?'<p>'+findings163(f)+'</p>':'')+'</div>'
 }
 if(!canChallenge(f))return '';
 const here=releaseSite163()||inGovernment('courtClerk')||p.lot==='benchHall'&&counterOpen(L.benchHall);
 return tile('file',here?'Request file copy':'View evidence at the station',parking?'Certified meter log · 10 min · free':'Vehicle ID & signed statement · 10 min · free',()=>{
  if(!here)return openMap('station');
  guardTime(1/6,()=>livedStep('notes','Request case file',1/6,0,closestFixture(['counter','desk']),{category:'service',speaker:'Records clerk',parts:['Identify citation','Check records','Collect copy'],motions:['notes','listen','notes']},()=>{
   if(!G.fines.includes(f))return;t.copy163=true;saveTimer=38;msg('Records clerk','Case '+t.id+' · copy filed with your notice.');show('trafficHearing',{f})
  }))
 },'',!!p.q.length)
}
const classOpen163=t=>t.kind==='moving'&&t.marks===1&&(!t.holder||t.holder===p.id)&&!G.points&&!(G.cool.school163>G.day)&&!G.fines.some(f=>f.ticket?.plea163==='study');
function hearing163(v,n){
 const f=v.hearing163,t=f.ticket,offer=classOpen163(t),speed=f.name==='Excess speed';
 v.first163=n;v.answer=null;v.next163=.69;v.idle=0;
 v.parts=['Check in',n?'Mitigation':'Exhibits','Closing statement'];
 v.detail=n?(offer?'Your record is clear. Do you want three days to complete traffic school instead of a point? The balance still applies.':'I can consider more time to pay or hear a challenge to the record.'):t.copy163?'You have the file. Which exhibit should we address?':'I have the incident record here. Which finding are you challenging?';
 v.choice=n?[offer?'Traffic school':'Review the report','More time to pay']:['Vehicle ID',speed?'Speed & signed report':'Officer statement'];
 v.issues163=n?[offer?'class':'report','extension']:['identity','report'];
 v.replies=n?[offer?'I’ll check eligibility before I rule.':'Let’s read the statement.','I’ll consider your payment deadline.']:['I’ll compare both vehicle IDs.','I’ll read the signed findings into the record.']
}
function grant163(f){
 const t=f.ticket;t.plea163='study';t.filed=now()+72;G.municipal.filing=true;G.cool.school163=G.day+14;f.due=Math.max(f.due,G.day+5);
 const note='Complete traffic school at Motor Vehicles before '+dayStamp(t.filed)+' to avoid one point. Your balance remains due.';
 recordCase('Deferred',f.name,note);msg('Traffic court',note);banner('Traffic school granted','Open the citation at Motor Vehicles.',3500);saveTimer=38
}
function classCard163(f){
 const t=f.ticket,here=inGovernment('motorOffice');
 return tile('book',here?'Start traffic school':'Find Motor Vehicles','One hour · pass before '+dayStamp(t.filed)+' to avoid a point. Fine still applies.',()=>{
  if(!here)return openMap('motorOffice');
  if(G.h+1>L.motorOffice.hours[1]||now()+1>=t.filed)return toast('Allow an hour before closing and the court deadline.');
  const v={category:'hearing',speaker:'Course instructor',parts:['Read a crossing','Right of way','Review'],motions:['notes','listen','notes'],detail:'Your signal is green. Someone is still crossing the street you’re turning into. What do you do?',choice:['Turn in front of them','Wait until clear'],replies:['Green doesn’t override a crosswalk.','Right. Check the entire crossing before turning.']};
  guardTime(1,()=>livedStep('notes','Traffic school',1,0,closestFixture(['desk','counter']),v,()=>{
   if(!pendingRuling(f)||t.plea163!=='study')return;
   if(v.answer!==1)return toast('Review right of way. You can retry before the deadline.');
   t.plea163='passed';t.marks=0;skill('drive',.23);ruleOnTicket(f,true);saveTimer=38
  }))
 },'',!!p.q.length)
}