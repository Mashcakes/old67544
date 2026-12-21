// Nurse line → local exam → pharmacy. A quote never starts a course,
// grants a mobility aid or moves money. The pharmacy settles separately.
const clinic220=()=>!!(L[p.lot]?.template==='clinic'&&counterOpen(L[p.lot])&&!inFacility());
const rxItem220=entry=>!!(entry[3]||entry[4]);
const chargeable220=m=>planItems(m).filter(row=>!m.pack220||!rxItem220(row));
const gross220=items=>items.reduce((sum,[,n,price])=>sum+n*price,0);
const pickCost220=m=>rate120(recordOf(p)?.body120,gross220(planItems(m).filter(rxItem220)));
const window220=()=>!inFacility()&&atPharmacy();
function access220(){return canTravel()&&!p.ride&&!p.q.length&&!p.armed&&!scene?.target&&!G.over}
function readVisit220(m,v){
 m.zone220=int(v.zone220,-1,-1,5);m.loan220=!!v.loan220;m.pack220=num(v.pack220,0,0,1e8);m.filled220=num(v.filled220,0,0,m.total);
 m.alert220=!!v.alert220;m.surgery220=!!v.surgery220;m.review220=!!v.review220;m.roundVisit220=int(v.roundVisit220,0,0,1e8);
 if(m.pack220)m.aid=false
}
function careRoute220(hospital=false){
 if(hospital)return L.clinic;
 const origin=outside();let best=L.clinic;
 for(const l of entrances)if(l.template==='clinic'&&serviceOpen(l)&&!ownerKey(l)&&dist(l,origin)<dist(best,origin))best=l;
 return best
}
function siteTile220(l,label){return tile('pin',label||l.n,usDistance44(dist(l.entry||l,outside()))+' · '+hoursLabel(l),()=>openMap(l.id))}
function symptoms220(quote){
 const i=wardRegion202(p),ache=i>=0?areas120[i]+' discomfort':quote.injury>=1?'Pain & soreness':'';
 const note=[ache,quote.ill>0?'Feeling unwell':''].filter(Boolean).join(' · ');
 return quote.kind==='checkup'?'No symptoms reported':note||'Not feeling well'
}
function nurse220(){
 if(!access220()||careOf(p)||clinic220())return;
 const a=p,r=recordOf(a),u=handUnit(),q=makeCarePlan(a),l=careRoute220(q.stay>0);
 if(q.stay)return request201();
 if(u.data.found121>now()||u.data.charge<1)return toast('A charged phone is needed for a nurse call.');
 const data={category:'call',title:'Nurse line',speaker:'Mercy nurse',remote:true,parts:['Calling Mercy','Discuss symptoms','Visit options'],motions:['speaking','notes','speaking'],seconds:8.3,lines:['Mercy nurse line. How are you feeling?',symptoms220(q)+'.','We can arrange an in-person visit.'],detail:'What would you like to discuss?',choice:['Clinic hours','My symptoms'],replies:['I’ll send you the closest open clinic.','We’ll need to see you in person to assess that.']};
 guardTime(1/6,()=>livedStep('peerCall','Mercy nurse line',1/6,0,null,data,()=>{
  if(G.over||p!==a||careOf(a))return;
  useCharge(u,.45);r.triage220=now()+12;saveTimer=38;
  msg('Mercy nurse','We’ve saved your intake for 12 hours. Check in at '+l.n+' or any open clinic. Exams and prescriptions are handled in person.');
  show('health',{tab:'plan'})
 }))
}
function timing220(q){
 const fast=recordOf(p)?.triage220>now(),peopleWaiting=guests.filter(a=>!a.gone&&a.role!=='Staff').length;
 const wait=q.stay?0:Math.max(2,Math.min(26,6+peopleWaiting*2+(busyHour()?5:0))-(fast?8:0));
 const exam=q.stay?17:q.grade===2?34:q.kind==='checkup'?21:24;
 return {wait,exam,h:(wait+exam)/60}
}
function seekCare(){
 if(!access220()||careOf(p))return toast('Finish your activity first.');
 const q=makeCarePlan(p);
 if(q.stay&&p.lot!=='clinic')return request201();
 if(!clinic220())return nurse220();
 if(q.kind==='checkup'&&recordOf(p).checked===G.day)return;
 const {wait,exam,h}=timing220(q),l=L[p.lot];
 if(l.hours?.[1]<24&&G.h+h+.08>=l.hours[1])return toast('Not enough time before closing. Mercy General is open all day.');
 const estimate=rate120(recordOf(p).body120,gross220(planItems(q).filter(v=>q.stay||!rxItem220(v))));
 const copy=(wait?wait+' min wait · ':'')+exam+' min assessment. Estimated share: '+money(estimate.cost)+'. '+(q.stay?'Includes observation at Mercy.':q.kind==='checkup'?'The clinician will review your health.':'Pay for any supplies only when you collect them.')+' Any unpaid amount stays on your account.';
 confirmBox(q.stay?'Urgent assessment?':'Check in at '+l.n+'?',copy,()=>guardTime(h,()=>consultationScene(q,h)), 'Check in')
}
function intake220(q,r,blocked){
 const local=clinic220(),urgent=q.stay&&p.lot!=='clinic',file=r.triage220>now(),check=q.kind==='checkup',l=careRoute220(q.stay);
 const labels=urgent?['Request ambulance','Mercy EMS · transfer to hospital']:local?[check?'Wellness check':'Check in for exam',L[p.lot].n+' · '+spanLabel(timing220(q).h)]:['Call the nurse line','10 min · no charge · intake only'];
 let body=civicHero('care',local?L[p.lot].n:'Health · symptoms',symptoms220(q),urgent?'Urgent assessment available':file?'Intake saved until '+dayStamp(r.triage220):local?'Walk-in appointments':'No active treatment','clinic');
 body+=`<div class="stack">${tile(urgent?'phone':local?'care':'phone',labels[0],labels[1],seekCare,'',blocked||check&&r.checked===G.day||!urgent&&!local&&file)}${local&&!urgent?'':siteTile220(l)}${!local&&l!==L.clinic?siteTile220(L.clinic,'Mercy General · 24h'):''}</div>`;
 return body+`<p>${blocked?'Finish your activity and stop on foot first. ':''}${check&&r.checked===G.day?'Wellness check completed today.':local?'You can check in even if you can’t pay in full.':'A call saves intake time. Visit a clinic for an examination, equipment or a prescription.'}</p>`
}
function admit220(a,m,r,legacy){
 if(legacy)return;
 m.zone220=wardRegion202(a);
 const limb=m.zone220>=2&&r.body120?.parts[m.zone220];
 m.review220=!!(limb&&m.grade===3&&limb.pain>=74&&!limb.loss&&m.stay);
 if(a!==p)return;
 delete r.triage220;
 if(m.aid){m.loan220=true;m.aid=false}
 if(!m.stay&&m.kind!=='checkup'){
  const minutes=11+4*m.grade+Math.min(14,guests.length*2);
  m.pack220=now()+minutes/60;Object.assign(m,rate120(r.body120,gross220(chargeable220(m))))
 }
}
function billExtra220(m,charge,title){
 const r=recordOf(p);claim120(body120(p),charge,title);
 for(const k of ['gross120','insured120','deduct120','cost'])m[k]=(m[k]||0)+charge[k];
 r.bill=m;r.receipts=(r.receipts||0)+charge.cost;r.debt=(r.debt||0)+charge.cost;
 const paid=payHealth(personalId(),charge.cost);saveTimer=38;
 msg('Mercy General',title+' · '+money(charge.cost)+' billed, '+money(paid)+' paid.'+(r.debt?' Balance: '+money(r.debt)+'.':''))
}
function fill220(m){
 if(!m?.pack220||m!==careOf(p)||!access220()||!window220()||m.loan220&&!clinic220())return;
 const here=p.lot,delay=Math.max(0,m.pack220-now()),h=delay+(m.loan220?14:5)/60;
 if(L[here].hours?.[1]<24&&G.h+h+.08>=L[here].hours[1])return toast('Not enough time before closing. Mercy General is open all day.');
 const data={category:'service',title:'Pharmacy pickup',speaker:'Pharmacy desk',parts:[delay?'Preparing supplies':'Check prescription','Review items',m.loan220?'Mobility fitting':'Collect order'],motions:['notes','speaking','packUp'],seconds:delay?8.75:6.3,lines:[delay?'Your order is in our queue.':'I have your prescription here.','This is the list from your visit.',m.loan220?'We’ll check the fit before you leave.':'Your order is ready to take home.']};
 const cost=pickCost220(m).cost;
 confirmBox('Collect supplies?',L[here].n+' · '+spanLabel(h)+' · '+money(cost)+' after coverage. '+(m.loan220?'Includes a crutch fitting. ':'')+'Any unpaid amount stays on your account.',()=>guardTime(h,()=>{
  if(!window220()||m!==careOf(p)||!m.pack220)return;
  livedStep('notes','Pharmacy pickup',h,0,closestFixture(['counter','desk','supply']),data,()=>{
   if(m!==careOf(p)||!m.pack220||p.lot!==here||now()+.001<m.pack220)return;
   const charge=pickCost220(m);m.pack220=0;m.filled220=m.progress;m.aid=m.loan220;
   billExtra220(m,charge,'Pharmacy pickup');saveGame(AUTO,true);show('health',{tab:'plan'})
  })
 }),'Collect')
}
function pending220(m){
 const ready=m.pack220<=now(),local=window220()&&(!m.loan220||clinic220()),n=money(pickCost220(m).cost),cost=m.loan220?'Clinic pickup & fitting':'Collect at any open pharmacy';
 const list=planItems(m).filter(rxItem220).map(([label,qty])=>timeFact(label,qty+' reserved')).join('');
 const button=local?btn(ready?'Collect prescription':'Wait & collect',()=>fill220(m),'primary fill',!access220(),'bag'):btn(m.loan220?'Find clinic':'Find pharmacy',()=>openMap(m.loan220?'clinic':serviceOpen(L.chemist)?'chemist':'clinic'),'fill',false,'pin');
 return civicHero('care',m.site,careTitle(m),m.zone220>=0?areas120[m.zone220]+' · examined':'Exam complete','clinic')+`<div class="box packet220"><small>PHARMACY · ${ready?'READY':'IN PREPARATION'}</small><b>${ready?'Ready for pickup':dayStamp(m.pack220)}</b>${list}${timeFact('Due on pickup',n)}${button}<p>${cost}. Rest helps, but recovery is slower until you collect your supplies.</p></div>`+bar('Recovery',m.progress*100/m.total,'var(--green)')
}
function wardExtra220(m){
 const i=m.zone220,where=i>=0?areas120[i]:'';
 if(!m.review220&&!where)return '';
 const needs=m.review220&&!m.surgery220,open=m.stay>=2.1&&(m.round202||0)>=2&&!m.walk202;
 const note=m.surgery220?'Surgical repair complete · rehabilitation at Mercy.':needs?m.stay<2.1?'Continue recovery with the rehab team.':(m.round202||0)<2?'Join the imaging review to discuss surgical care.':m.walk202?'Return to bed for a consultation.':'You can also continue with routine care.':'Follow-up available through Body map.';
 return `<div class="box packet220"><small>WARD 3 · CARE NOTES</small><b>${esc(where||careTitle(m))}</b><p>${note}</p>${needs&&open?btn('Surgical consultation',()=>surgical220(m),'fill',!!p.q.length,'care'):''}</div>`
}
function surgical220(m){
 const eligible=()=>m===careOf(p)&&onWard202()&&m.review220&&!m.surgery220&&!m.walk202&&!p.q.length&&m.stay>=2.1;
 if(!eligible())return;
 const a=p,b=body120(p),region=b.parts[m.zone220];if(!region||region.loss)return;
 const name=areas120[m.zone220],quote=rate120(b,260);
 confirmBox('Surgical care · '+name,'Optional repair · 2 hours in the ward, then additional observation. Estimated share: '+money(quote.cost)+'. This may ease discomfort. Recovery and rehabilitation still take time.',()=>{
  if(!eligible())return;
  const data={title:'Surgical care',category:'service',speaker:'Surgical team',seconds:14,parts:['Consent & preparation','In surgery','Recovery room'],motions:['speaking','rest','notes'],lines:['We’ll stay with you through recovery.','The team is taking care of you.','You’ll need some more time here for observation.']};
  livedStep('rest','Surgical care',2,0,null,data,()=>{
   if(a!==p||careOf(a)!==m||m.surgery220||region.loss)return;
   m.surgery220=true;m.stay=Math.max(4,m.stay+2);region.pain=Math.max(0,region.pain*.61);p.bio.stamina=cl(p.bio.stamina-21,0,100);
   billExtra220(m,rate120(b,260),name+' · surgical care');changeNeed({energy:-19,comfort:8});saveGame(AUTO,true);show('facility')
  })
 },'Consent & proceed')
}
function canVisit220(a){
 if(a===p||!knownActor(a)||a.dead||!a.ward||a.lot!=='clinic'||!careOf(a)?.stay||detained(a)||recordOf(a)?.rescue201)return false;
 const r=relation(a.id);return !!(r.met&&!r.muted&&!a.noContact&&!silenced(a)&&!(r.giveSpace>now()))
}
function visitBtn220(a){
 if(!canVisit220(a))return '';
 const m=careOf(a),local=p.lot==='clinic',open=G.h>=10&&G.h<=19.66,available=m.stay>.43&&m.roundVisit220!==G.day,allowed=available&&open&&access220();
 const sub=m.roundVisit220===G.day?'Visited today':!available?'Discharge in progress':!open?'Visiting hours · 10:00–20:00':!local?'Visit at Mercy General':'Bedside visit · 20 min';
 return tile('people',esc(a.f.name),sub,()=>local?visit220(a):openMap('clinic'),'',local?!allowed:!available)
}
function visits220(){
 const items=people().filter(canVisit220).map(visitBtn220).join('');
 return items?'<h3>Visiting · Mercy General</h3><div class="stack">'+items+'</div>':''
}
function visit220(a){
 if(!canVisit220(a)||p.lot!=='clinic'||!access220()||G.h<10||G.h>19.66)return;
 const m=careOf(a);if(m.stay<=.43||m.roundVisit220===G.day)return;
 const v={category:'solo',title:'Bedside visit',speaker:a.f.name,seconds:9.4,parts:['Check in','A little company','Say goodbye'],motions:['notes','speaking','wave'],detail:'I’m pretty tired, but I’m glad you’re here.',choice:['Sit together','Ask about home'],replies:['Can we stay like this a little longer?','I miss my own bed. And a proper cup of coffee.'],guest220:personKey(a)};
 const cot=roomFurniture().filter(f=>f.prop==='cot').reverse()[0];
 guardTime(1/3,()=>livedStep('duet','Visit '+shortName(a),1/3,0,cot,v,()=>{
  if(careOf(a)!==m||!canVisit220(a))return;m.roundVisit220=G.day;
  stress(-9,a);changeNeed({comfort:12,social:15},a);changeNeed({social:10});changeRel(a,4);
  logMemory('Visited '+a.f.name+' at Mercy General.','calm');saveTimer=38;toast('Visit complete. Time to rest.')
 }))
}
function spread220(a){
 const q=freeFoot(a);if(a.prom||a.field)return q;
 // Walkers returning from a prior shift may share its final sidewalk pixel.
 const around=walkers.filter(b=>b!==a&&!b.dead&&!b.ride&&!b.lot&&!b.gone&&!b.ward&&!b.inCare&&!b.inCustody&&dist(b,q)<11);
 const axis=a.horizontal?'x':'z';
 for(const dx of [0,1.13,-1.13,2.26,-2.26,3.39,-3.39,4.52,-4.52,5.65,-5.65,6.78,-6.78,7.91,-7.91]){
  const v={...q,[axis]:q[axis]+dx};if(around.every(b=>dist(b,v)>.93)&&canStand(v,.35))return v
 }
 return q
}
