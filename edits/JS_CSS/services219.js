const supervised219=()=>!!G&&!G.parole.free&&(G.mode==='parole'||G.mode==='hard');
const due219=()=>supervised219()&&G.parole.last!==G.day&&!excusedToday();
const phone219=app151=>show('phone',{app151});
const urgentLink219=()=>tile('phone','Emergency SOS','911 · Police, ambulance & collisions',()=>phone219('Emergency'));
const safeHere219=()=>!inFacility()&&!p.q.length&&!p.armed&&!G.surrender&&Math.abs(car()?.s||0)<1.4;
function cityFile219(){
 const closed=G.released&&G.mode!=='free';
 return panel('City record',esc(p.f.name)+' · Palmera County',`<div class="stats">${stat('Driving points',G.points)}${stat('Open fines',G.fines.filter(f=>!f.paid).length)}</div>${closed?'<div class="note">Case closed. No reporting required.</div>':''}${pendingReview()}${accountPanel()}${bulletinsView()}${caseHistory()}<div class="stack">${lawLink()}${tile('scales','Court','Hearings and case history',()=>show('docket'))}</div>`+(G.heat?btn('Surrender to authorities',()=>confirmBox('End pursuit?','Your case will be reviewed by the court.',()=>{closeAll();G.surrender=true;if(car())car().s=0;toast('Waiting for an officer to approach.')},'Surrender'),'bad fill'):''),btn('Close',back,'fill'),'narrow','file')
}
const link219=(icon,label,detail,fn,tone='')=>`<button class="callRow219 ${tone}" ${action(fn)}><i>${ic(icon,19)}</i><span>${esc(label)}<small>${esc(detail)}</small></span><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.65"><path d="m6 3 5 5-5 5"/></svg></button>`;
function caseLink219(o){
 const r=G.parole,on=supervised219(),u=handUnit(),due=due219(),n=Math.min(7,r.checks),closed=G.released&&G.mode!=='free';
 const days7=Array.from({length:7},(_,i)=>{const day=Math.max(1,G.day-6)+i,t=r.history.find(v=>v.day===day),today=day===G.day,ok=r.last===day||t?.ok;
  return `<span class="${today?'today219':''}">${day}<strong>${ok?'✓':today&&excusedToday()||t?.excused?'–':t?'×':'·'}</strong></span>`}).join('');
 return `<section class="civic219"><div class="legal219"><small>PALMERA COUNTY</small><strong>${esc((on?main():p).f.name)}</strong><p>${on?(due?'Check in by midnight':r.last===G.day?'Checked in today':'Excused today'):(closed?'Case closed · no appointments':'No active case')}</p>${on?`<div class="days219">${days7}</div><p>${n} of 7 check-ins · ${Math.round(r.value)}% standing</p>`:''}</div>
 <div class="calls219">${on?link219('pin','Reporting office',hoursLabel(L.office)+' · 24h terminal',()=>openMap('office')):''}${link219('file',on?'View supervision file':'City record',on?'Requirements, strikes & history':'Fines, notices & case history',()=>show('file'))}${link219('scales','Court','Cases and hearing dates',()=>show('docket'))}${link219('phone','Legal services',currentLawyer()?firmTypes[currentLawyer().office][0]:'Speak to legal aid',()=>show('legal'))}</div>
 ${on?'<p>Reporting is in person. This app is managed by the county until your final check-in and release.</p>':u.data.apps.includes('Parole')?`<button class="unlink219" ${action(()=>removeProgram(u,'Parole'))}>Remove CaseLink</button>`:''}</section>`
}
function contact219(){
 const local=a=>a&&a!==p&&!a.gone&&!a.dead&&a.down&&!a.ward&&!a.inCare&&!a.unit&&!detained(a)&&!recordOf(a)?.rescue201&&p.lot===(a.lot||'')&&dist(p,a)<24;
 const person=[...people(),...walkers,...guests].filter(local).sort((a,b)=>dist(p,a)-dist(p,b))[0];
 const crime=witnessPrompt()?scene.event:G.local.log.findLast(e=>!e.player&&!e.playerReport&&!e.resolved&&!e.returned&&(e.target===p.id&&now()<=e.at+24||e.witnessed&&e.actorKey&&e.carId&&!p.lot&&dist(p,e)<37&&now()-e.at<.85));
 const self=p.lot!=='clinic'&&(p.hp<48||p.bio.injury>=9||p.bio.ill>25||!!makeCarePlan(p).stay);
 const van=[...runs201.values()].find(v=>v.q.phase<3&&dist(v.q,outside())<32);
 return {crime,person,self,van,crash:G.accident&&!G.accident.reported?G.accident:null}
}
function endCall219(o){o.dial219=false;delete o.answer219;redraw();hudTimer=0}
function statement219(e){
 if(!e||e!==contact219().crime||!safeHere219())return;
 if(e===scene?.event&&witnessPrompt())reportScene();
 else if(e.target===p.id)priorIncident(e);
 else{
  e.playerReport=true;G.local.reported++;
  e.statements.push({id:p.id,name:p.f.name,person:false,vehicle:true,call:true,filed:true,unit:false});
  if(!e.reported){for(const s of e.statements)if(s.id!==p.id)callingPose(s,false);queueReport(e)}
  else if(e.citation&&!e.review)reviewOtherDriver(e,e.statements.filter(s=>s.filed&&!s.failed));
  recordCase('Statement',e.kind,'Witness call recorded')
 }
 saveTimer=38;useHands('dial',3.5);closeAll();msg('Palmera dispatch','Statement filed · #'+e.id+'. Follow the case in Fines & reports.');toast('Statement received · #'+e.id,'var(--green)')
}
function emergency219(o){
 const {crime,person,self,van,crash}=contact219(),q=outside(),l=L[p.lot]||L[findLocation(q)],here=(p.lot?'':'Near ')+l.n,ready=safeHere219();
 const linked=o.dial219,aid=currentLawyer(),intro=linked?'What’s happening?':'Emergency services';
 const locate=`<div class="where219">${ic('pin',20)}<span><small>${esc(district(q.x,q.z))} · Palmera</small>${esc(here)}</span></div>`;
 const dial=()=>{o.dial219=true;useHands('dial',3.2);useCharge(handUnit(),.14);Sound.play('dial219');redraw();hudTimer=0};
 const number=`<button class="dial219 ${linked?'hang219':''}" ${action(linked?()=>endCall219(o):dial)}><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 2.7C2.7 3.5 2 5 2.7 7.8c1.8 6.5 7 11.7 13.5 13.5 2.8.7 4.3 0 5.1-2.3l.5-2.3c.1-.7-.3-1.2-.9-1.5l-4-1.4c-.5-.2-1.2 0-1.6.4l-1.6 1.7A15 15 0 0 1 8 10.3l1.8-1.6c.4-.4.6-1.1.4-1.6l-1.4-4c-.3-.6-.8-1-1.5-.9Z"/></svg> ${linked?'End call':'Call 911'}</button>`;
 const items=[];
 if(crash)items.push(link219('car','Report collision','Police & EMS · '+crash.who,()=>{if(!safeHere219()||G.accident!==crash)return;closeAll();reportCrash()},'red219'));
 if(self)items.push(link219('care','Ambulance for me',ready&&!p.ride&&canTravel()?'Mercy EMS · emergency assessment':'Stop and exit the vehicle to request transport',()=>{if(!p.ride&&canTravel()&&contact219().self)request201();else toast('Stop in a safe place on foot before transfer.')},'red219'));
 if(person&&!crash)items.push(link219('care','Send an ambulance',person.f.name+' · nearby',()=>{if(contact219().person!==person)return redraw();assistInjury219(person);closeAll();toast('Dispatch has the location.');saveTimer=38},'red219'));
 if(crime)items.push(link219('shield',crime.reported?'Add police statement':'Call police',crime.kind+' · '+crime.area,()=>statement219(crime),'blue219'));
 if(van)items.push(link219('care',stages201[van.q.phase],status201(van),closeAll,'red219'));
 const police=G.local.log.findLast(e=>e.playerReport&&e.at>now()-24);
 const policeInfo=police?'#'+police.id+' · '+police.status:'Police reports & open cases';
 const lines=link219('shield','Police desk',policeInfo,()=>show('reports',{tab:'local'}),'blue219')+link219('care','Mercy General','Non-emergency care',()=>show('health',{tab:'plan'}),'green219')+link219('scales',aid?firmTypes[aid.office][0]:'Legal aid','Call for advice',callLaw219,'blue219')+link219('user','Safety contacts','Check-ins & community support',()=>show('support'));
 const urgent=linked?`<div class="calls219">${!ready?'<p>Stop and finish your current action before reporting.</p>':items.length?items.join(''):'<p>No injury or reportable incident nearby. For a previous incident, use the police desk.</p>'}</div>${number}`:number;
 return `<section class="civic219 sos219"><div class="line219">${linked?'<span class="pulse219"></span> 911 · CONNECTED':'PALMERA DISPATCH'}</div><h2>${intro}</h2>${locate}${urgent}${!linked&&items.length?`<div class="waiting219">${van?esc(status201(van)):'Incident nearby · call to report'}</div>`:''}<h4>Other services</h4><div class="calls219">${lines}</div><p>Calls are within Palmera City only.</p></section>`
}
function assistInjury219(a){
 if(!a||a===p||!a.down||a.dead||a.inCare||a.ward||a.unit||detained(a)||!personKey(a))return;
 dispatch201(a,'injury')
}
function askHelp219(e,victim){
 if(!victim?.down||e.statements.some(s=>s.call))return;
 const near=e.statements.find(s=>{const a=callerFor(s);return a&&!a.dead&&!a.down&&!callerBusy(a)});
 if(near)near.call=true
}
function fileImpact219(crash){
 const e=G.local.log.find(x=>x.id===crash.event&&x.player===p.id);
 if(!e){if(crash.fatal)changeHeat(2,'Fatal road collision',{self:true});return}
 if(e.victimKey)assistInjury219(actorFor(e.victimKey));
 if(!e.statements.some(s=>s.id==='self'))e.statements.push({id:'self',name:p.f.name,person:true,vehicle:true,unit:false,call:true,filed:true});
 e.playerReport=true;e.known=true;
 if(!e.reported){e.pending=true;dispatchReport(e)}
 saveTimer=38
}
function callTile219(){return tile('phone','Call for legal advice',currentLawyer()?firmTypes[currentLawyer().office][0]:'Free · Willow Legal Aid',callLaw219)}
function callLaw219(){
 const u=handUnit(),a=currentLawyer(),firm=a?.office||'advocates',name=firmTypes[firm][0];
 if(!safeHere219()||p.ride||!canTravel())return toast('Finish your activity and call from a safe place on foot.');
 const unpaid=G.fines.find(f=>!f.paid),review=G.local.log.findLast(e=>e.player===p.id&&e.review),topic=review?'About incident #'+review.id:unpaid?'About the outstanding fine':'About representation';
 const advice=review?'The incident is under review. Follow notices in your city record.':unpaid?'Bring the fine to our office to discuss payment deadlines.':'A public defender is available at court. Representation is arranged in person.';
 const v={title:'Legal advice',speaker:name,category:'call',remote:true,seconds:8.6,parts:['Connected','Your question','Follow-up'],motions:['speaking','notes','speaking'],detail:'How can we help today?',choice:[topic,'Office hours'],replies:[advice,'I’ll send our office hours and location.']};
 guardTime(1/6,()=>livedStep('peerCall',name,1/6,0,null,v,()=>{useCharge(u,.32);stress(-3);msg(name,(v.answer===1?'':advice+' ')+L[firm].n+' · '+hoursLabel(L[firm]));saveTimer=38;show('legal')}))
}
function counsel219(d){
 if(d.advocate)return;
 const r=recordOf(d.key);if(!r)return;
 const retain=d.level>=2&&r.restraint>.56&&cashOn(d.key)>=firmTypes.lyle[1]*2;
 if(retain)civilSpend(d.key,firmTypes.lyle[1]);
 d.advocate=retain?firmTypes.lyle[0]:'Public defender';
 d.prep=d.basis<=2||r.restraint<.42?'record':'relief'
}
function responsible219(c,b,old,nv,otherV,hit,speed){
 if(hit.environment||speed<=3.7)return null;
 const v=abs(old),w=abs(b?.s||0),a=Math.max(0,-nv*old),d=Math.max(0,otherV);
 if(!b||w<1.1)return v>=3.2&&a>1.6?c:null;
 if(v<1.1)return w>=3.2&&d>1.6?b:null;
 // A rear-end contact is not a two-driver citation. At a crossing,
 // comparable closing speeds are inconclusive without a clear lead.
 const along=cos(c.a-b.a)*Math.sign(old*b.s);
 if(along>.84&&Math.max(v,w)>3.2)return a>d?c:b;
 if(v>=3.2&&a>Math.max(1.6,d*1.22))return c;
 if(w>=3.2&&d>Math.max(1.6,a*1.22))return b;
 return null
}
