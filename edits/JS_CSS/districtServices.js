const deskQuestions={
 civicHall:['A resident has moved. How can we help with their records?','Check both addresses','Walk through the form','The new record matches.','They have a copy to take home.'],
 publicWorks:['The community center is expecting supplies. What comes first?','Count the delivery','Clear space together','The totals match the list.','The delivery team can get through.'],
 courtClerk:['A visitor has trouble understanding a hearing notice.','Explain the date','Offer an interpreter','They’ve marked the calendar.','Language support will be ready.'],
 vitalRecords:['The family spotted an error in a name.','Check the register','Confirm the spelling','You found the original entry.','They have the corrected copy.'],
 parkingDept:['A driver has paid but the meter is flashing.','Check the receipt','Request a repair','Their parking is still valid.','Maintenance has marked the meter out of service.'],
 laborOffice:['An employee is overwhelmed after returning from leave.','Plan shorter shifts','Discuss support','The new schedule has been agreed.','They’ll meet their advisor on Friday.'],
 motorOffice:['A new driver needs help completing a renewal.','Check the document list','Explain the process','The application is complete.','The driver has a clear next step.'],
 housingDesk:['A family is unsure about their bill.','Compare the receipts','Discuss payment options','The corrected figure is lower.','They have a manageable payment plan.'],
 communityCare:['A visitor would like a private conversation.','Find a quiet room','Offer an appointment','The counselor is ready.','They chose a time that works for them.'],
 commerceHall:['Two proposals have the same price. What should we compare?','Delivery dates','Local hiring','The order will arrive on time.','Both teams are hiring locally.'],
 recreation:['How can we make the class more accessible?','Adapt the activity','Ask participants','The group found a gentler pace.','Everyone got to suggest an alternative.'],
 benefits:['Demand for lunches has risen.','Compare kitchen stock','Coordinate volunteers','There’s enough for the afternoon.','The waiting line is shorter.']
};
function districtCounter(l,offer,once){
 const id=l.id,a=residentCard(),book=parkingBook(),funds=G.bank+G.cash,j=p.job,open=inGovernment(id),unpaid=G.fines.filter(f=>!f.paid);
 if(id==='parkingDept'){
  const mobility=G.house.some(k=>needsCrutches(G.people[k]));
  offer('car','Seven-day parking pass','Covers standard meters for your household','notes',.25,26,()=>{book.permit=G.day+6;return 'Meter pass · day '+book.permit},permitOn()?'Valid through day '+book.permit:'');
  offer('care','Temporary placard','Seven days of accessible parking with a mobility referral','notes',.25,0,()=>{book.placard=G.day+6;return 'Placard · day '+book.placard},hasPlacard()?'Valid through day '+book.placard:!mobility?'Mobility aid required':'');
  offer('car','Weekly transit pass','City bus travel · seven days','notes',.25,22,()=>{G.pass=G.day+7;return 'Bus pass active'},G.pass>G.day?'Active through day '+(G.pass-1):'');
  const notices=unpaid.filter(f=>f.ticket?.kind==='parking');
  return tile('pin','Public parking','Availability, curb colors and meter hours',()=>show('parking'))+`<h3>Parking notices · ${notices.length}</h3>`+(notices.map(f=>tile('file',esc(f.name),money(f.amount)+' · '+(canChallenge(f)?'Request a review':'View notice'),()=>show('trafficHearing',{f}))).join('')||'<p>No unpaid parking notices.</p>')
 }
 if(id==='vitalRecords'){
  for(const c of G.children){
   const name=esc(c.name),i=G.children.indexOf(c);
   if(!c.registered)offer('file','Register '+name,childStage(c)+' · file a household certificate','notes',.5,0,()=>{c.registered=G.day;msg(l.n,c.name+' · certificate VR-'+G.seed+'-'+(i+1)+' is ready. View the registration in Household → Family.');return 'Certificate filed'},!a.card?'Resident ID needed':'');
   else if(c.age<8)offer('baby','Early years grant · '+name,'One $85 payment to savings for families below $600','notes',.5,0,()=>{if(c.grant||G.cash+G.bank>=600)return 'Income check not met';c.grant=G.day;bankChange(85,'Early years · '+c.name);return 'Grant deposited'},c.grant?'Paid day '+c.grant:funds>=600?'Over income limit':'')
  }
  once('people','records','Family records appointment','Organize household documents and family contacts','notes',.5,()=>{skill('parenting',.24);stress(-6);return 'Records reviewed'});
  return (!a.card?tile('file','Get a resident ID','Required to register a child',()=>show('municipal',{id:'civicHall'})):'')+tile('baby','Household & family',G.children.length?G.children.filter(c=>c.registered).length+' of '+G.children.length+' certificates on file':'Birth, adoption & family planning',()=>show('house',{tab:'family'}))
 }
 if(id==='laborOffice'){
  const k=j?careers[j.id][1]:'social',sick=!!careOf(p)||p.bio.ill>0||p.bio.injury>0||p.bio.stress>=75;
  once('book','reskill','Job training',SKILLS[k]+' · '+(j?'your current occupation':'interview practice'),'study',1.5,()=>{skill(k,.62);changeNeed({energy:-8});return SKILLS[k]+' practice complete'});
  once('people','mentor','Career mentoring','Next shift performance bonus','speaking',.75,()=>{residentCard().plan=G.day+6;skill('social',.17);return 'Reference valid for seven days'});
  once('heart','debrief','Workplace support','Talk about burnout and recovery','speaking',.5,()=>{stress(-17);p.bio.battery=cl(p.bio.battery+15,0,100);return 'Support visit complete'});
  if(j)offer('care','Document sick leave','Excuse today’s absence without pay · once each week','notes',.5,0,()=>{j.last=G.day;G.cool['sick_'+p.id]=G.day+7;stress(-10);return 'Today’s shift excused'},!schoolDay()||j.last===G.day||familyLeave(p,G.day)?'No shift due today':!sick?'Illness, injury or high stress required':G.cool['sick_'+p.id]>G.day?'Already used this week':'');
  return tile('job','Employment listings','Pay, schedules and leave',()=>show('work',{tab:'jobs'}))+tile('shield','Confidential support','Discuss a workplace concern',()=>show('support'))
 }
 const filings=unpaid.filter(f=>f.ticket?.kind==='moving'&&canChallenge(f));
 const eligible=unpaid.filter(f=>!f.assisted&&!pendingRuling(f)&&f.ticket?.kind!=='parking'&&(!f.ticket||f.ticket.answered)&&!f.civil);
 for(const f of eligible){
  const n=Math.floor(f.amount*.35);
  offer('money','Payment relief · '+esc(f.name),money(n)+' reduction and seven days to pay · below $350','notes',.5,0,()=>{
   if(f.paid||f.assisted||G.bank+G.cash>=350)return 'Not eligible';f.assisted=true;f.amount-=n;f.due=Math.max(G.day,f.due)+7;f.late=false;
   recordCase('Payment relief',f.name,money(f.amount)+' left · day '+f.due);return 'New balance · '+money(f.amount)
  },funds>=350?'Over income limit':'')
 }
 const d=G.civic.cases.findLast(d=>d.key===personalId()&&d.released&&d.fee);
 if(d)offer('people','Reentry appointment','Advice, a work reference and support after release','speaking',.75,0,()=>{G.cool['entry_'+d.id]=G.day;a.plan=G.day+7;compliance(3);stress(-15);return 'Reentry plan active'},G.cool['entry_'+d.id]?'Completed':'');
 return `<h3>Written challenges</h3>`+(filings.map(f=>tile('file',esc(f.name),open?'File a statement · 30 min':'Review options',()=>show('trafficHearing',{f}))).join('')||'<p>No moving tickets awaiting a response. Accepted balances may qualify for payment relief.</p>')+tile('file','Fines & reviews','Parking is handled separately at Parking & Transit.',()=>show('reports',{tab:'account'}))+lawLink()+tile('scales','Court register','Your cases and hearings',()=>show('docket',{filter:'mine'}))
}
