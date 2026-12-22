// Harbor Mutual · the same signed account is reached from apps, calls or Rover.
const unread359=()=>G?.harbor358?.claims.filter(e=>e.state==='incident'||e.state==='offer'||e.state==='notice'&&e.receipt).length||0;
const web359=()=>ui.some(v=>v.id==='internet'&&here84(v.arg).site==='insurance');
const pc359=()=>!!workspace83()||!!current()?.arg?.pc;
const tabs359=[['policies','Policies','shield'],['quote','Quotes','file'],['claims','Claims','check'],['help','Contact','phone']];
const draft359=()=>{const a=G.harbor358?.draft;return a?.owner===p.id&&a.expires>now()?a:null};
function open359(tab='policies'){
 if(!pc359()&&!appOn('Insurance')&&!web359()){
  visitNet43('insurance');
  if(current()?.id!=='internet'||tab==='policies')return
 }
 show('insurance359',{tab,pc:pc359()})
}
function select359(ref,details={}){
 if(!pc359()&&!appOn('Insurance')&&!web359()){
  visitNet43('insurance');if(current()?.id!=='internet')return
 }
 if(ref==='health')return show('benefits359',{pc:pc359()});
 const a=policy358(ref);
 if(a)return show('card359',{id:a.id,pc:pc359()});
 show('quote359',{ref,pc:pc359(),...details})
}
function insuranceLink359(ref=''){
 const a=policy358(ref),b=medical358(),h=ref==='health';
 return tile('shield',h?'Health insurance':'Insurance',h?b?'Member card and benefits':'Compare Harbor Health plans':a?'Policy '+ref358('HM',a.id)+' · claims':ref?'Car insurance · check coverage':'Harbor Mutual · quotes and claims',()=>ref?select359(ref):open359())
}
function assist359(){
 const was=G.cover,cost=premium(),terms='Motor cover discounts eligible repairs and recovery on household vehicles. No liability or ticket coverage. Repair claims use the remaining bill only. The rate depends on driving points. Cash is collected each midnight until cancellation or nonpayment.';
 confirmBox(was?'Cancel motor cover?':'Activate motor cover?',was?'Your discount ends now. No refund. Your separate Harbor Mutual policies will not change.':money(cost)+' now. '+terms,()=>{
  if(was!==G.cover||premium()!==cost)return back();
  if(was){G.cover=false;endDoc358('assist','motor','Canceled')}
  else if(spend(cost,'Motor cover')){G.cover=true;G.premium=cost;write358('assist','motor','Motor cover','Palmera Trust',cost,terms,0,bankingOffice()?'paper':'Bank')}
  saveTimer=39;back()
 },was?'End discount':'Sign · '+money(cost))
}
function connect359(o){
 const u=client305(o);if(power305(u)||link230(u)==='Offline')return false;
 if(!u.pc)useCharge(u,.075);return true
}
function screen359(o,title,body,nav='',archive=false){
 const u=client305(o),issue=power305(u);if(issue)return issue;
 const offline=link230(u)==='Offline';
 if(offline&&!archive)return frame305(u,'harbor359 form317',bar317(u,title)+`<div class="scroll305"><div class="page352"><article class="block352"><h3>Computer offline</h3><p>Connect to refresh your policies or send a claim. Your saved agreements are still available offline.</p>${btn352('Try again',()=>redraw(),'primary352')}${btn352('Computer settings',()=>show('system83',{pc:true}))}</article></div></div>`);
 const context=offline?'Offline · saved copies':web359()?'harbor.cap · Member center':'';
 const hint=context?`<small class="channel359">${ic(offline?'file':'shield',13)} ${context}</small>`:'';
 return frame305(u,(archive?'terms360':'harbor359')+' form317',bar317(u,title)+`<div class="scroll305"><div class="page352">${hint}${body}</div></div>`+nav)
}
const block359=(title,body,extra='')=>`<article class="block352 ${extra}">${title?`<h3>${title}</h3>`:''}${body}</article>`;
const rows359=s=>`<div class="rows353">${s}</div>`;
const row359=(icon,title,sub,run,amount='')=>`<button class="listing353 ${icon}" ${action(run)}><i>${ic(icon,18)}</i><span><b>${esc(title)}</b><small>${esc(sub)}</small></span>${amount?`<b class="price353">${esc(amount)}</b>`:''}${ic('right',17)}</button>`;
const option359=(label,active,change,sub='')=>`<button class="tick359" type="button" aria-pressed="${!!active}" ${action(change)}><i>${active?ic('check',16):''}</i><span>${esc(label)}${sub?`<small>${esc(sub)}</small>`:''}</span></button>`;
const issue359=why=>why?`<p class="warn352">${esc(why)}</p>`:'';
const tier359=(items,k,fn)=>`<div class="choices352">${items.map(([key,label])=>`<button aria-pressed="${key===k}" ${action(()=>fn(key))}>${label}</button>`).join('')}</div>`;
function light359(){
 return `<svg viewBox="0 0 192 138" aria-hidden="true"><circle cx="132" cy="61" r="48" fill="#ffcb73"/><path fill="#fab367" d="M85 71h94c-12 54-77 49-94 0z"/><path fill="#69b7de" d="M2 89q31-18 78 1t112-5v54H0z"/><path fill="#3787c1" d="M25 114q32-33 77-13t90 1v37H21z"/><path fill="#124b83" d="M15 138q46-41 88-26t89 9v18z"/><path fill="#0e3766" d="m47 115 18-12 47-7 23 14 47 3 10 17v10H26z"/><path fill="#fff7e2" d="m79 45 16-1 9 58-34 5z"/><path fill="#c0dbe9" d="m79 45 8-1-5 61-12 2z"/><path fill="#ed6a44" d="m77 58 20-6 2 12-24 8zM73 87l28-9 2 12-32 10z"/><path fill="#18395b" d="M73 41h27v6H73zm4-12h19v14H77zm-4 0 13-11 14 11zM85 13h2v6h-2z"/><path fill="#ffe88a" d="M81 31h11v8H81z"/><path fill="#fff6c2" opacity=".46" d="M80 32 6 20v35l74-17z"/><path d="M113 24q6 0 8 5 4-4 9-2m15 13q6-1 8 4 4-5 9-4" fill="none" stroke="#22405c" stroke-width="2.4" stroke-linecap="round"/><path stroke="#c8ecff" stroke-width="2" d="M130 96h24m-39 5h15m26 14h26m-126 7h13m0 4h25"/></svg>`
}
function banner359(s,t){return `<header class="harborHero359"><div><small>${ic('shield',14)} HARBOR MUTUAL</small><h2>${esc(s)}</h2><p>${esc(t)}</p></div>${light359()}</header>`}
function active359(o){
 const list=G.harbor358?.policies.filter(a=>policy358(a.ref)===a)||[],b=medical358(),n=list.length+Number(!!b),draft=draft359(),pending=unread359();
 const name=p.f.name.trim().split(' ')[0];
 let h=banner359('Hi, '+name,n?n+' active '+(n===1?'policy':'policies'):'Member services');
 if(pending)h+=btn352(pending+' claim'+(pending>1?'s':'')+' to review',()=>switch359(o,'claims'),'primary352',false,'check');
 if(draft)h+=block359('Saved quote',row359('file',asset358(draft.ref)?.name||'Quote',money(draft.total)+' · saved until '+dayStamp(draft.expires),()=>select359(draft.ref,{plus:draft.plus,work:draft.work,auto:draft.auto})));
 let cards=list.map(a=>row359(lines358[a.kind][1],label358(a),a.name+' · '+(a.auto?'Renews ':'Ends ')+short227(a.until),()=>select359(a.ref))).join('');
 if(b)cards+=row359('care',plans120[b.tier][0],p.f.name+' · Ends '+dayStamp(b.until),()=>select359('health'));
 h+=block359('Your coverage',(cards?rows359(cards):'<p>No active policies. Compare coverage for yourself, your car, your home or a business you run.</p>')+btn352('Get a quote',()=>switch359(o,'quote'),'primary352',false,'plus'));
 const urgent=needsCare359();
 h+=block359('Quick links',rows359(row359('care',b?'Medical statement':'Health insurance',urgent?'See how your care costs could change':'Compare costs and benefits',()=>select359('health'))+row359('car','Motor cover',G.cover?'Active · '+money(premium())+' / day':'Roadside and repair discount',assist359)+row359('file','Agreements','Review signed terms and receipts',()=>papers360())));
 return h+`<small class="fine359">${esc(dateLabel237(G.day,client305(o),true))} · Palmera City<br>Policy terms and rates are part of the simulation.</small>`
}
const needsCare359=()=>!!(G.flags.biology&&(p.bio.ill>1||p.bio.sore>12||p.bio.injury>2||careOf(p)||recordOf(p)?.body120?.parts.some(q=>q.loss||q.pain>1)));
const onRoad359=()=>['courier','rider','transit'].includes(p.f.background)||!!G.task?.partner351||p.job?.id==='post'||!!G.run351?.log.some(e=>e.owner===p.id);
function quotes359(){
 const items=assets358(),list=items.map(x=>{
  const a=policy358(x.ref),[name,icon]=lines358[x.kind];return row359(icon,name+' · '+x.name,a?'View current policy':x.kind==='auto'?'Collision or water damage':x.kind==='shop'?'Equipment breakdown':'Appliance fire',()=>select359(x.ref),a?'Active':'From '+money(quote358(x).total))
 }).join('');
 const b=medical358();
 return banner359('Get a quote','Compare seven-day plans')+block359('Household & work',rows359(list+(!items.some(x=>x.kind==='shop')?row359('job','Business insurance','Open a counter in Properties to qualify',()=>open353(null,'shop')):'')))+block359('Individual care',rows359(row359('care',p.f.name,b?plans120[b.tier][0]:'Two health plans',()=>select359('health'),b?'Active':'From '+money(plans120[1][1]))))+`<small class="fine359">Prices include the issue fee. A quote doesn’t start coverage or charge your account.</small>`
}
function switch359(o,k){o.tab=k;o.offset317=0;redraw()}
V.insurance359=o=>{
 const tab=o.tab||'policies',bar=simpleTabs352(tabs359,tab,k=>switch359(o,k),'Harbor Mutual');
 return screen359(o,'Insurance',tab==='quote'?quotes359():tab==='help'?contacts359():tab==='claims'?claims359():active359(o),bar)
};
function saveQuote359(q,o){
 const h=harbor358();h.draft={owner:p.id,ref:q.ref,plus:q.plus,work:q.work,auto:!!o.auto,total:q.total,expires:now()+24};h.check=0;saveTimer=39;
 toast('Saved for one day · final rate checked at signing');redraw(true)
}
function quotePrice359(q){
 return line352('Base premium',money(q.base))+(q.risk?line352(q.kind==='auto'?'Driving points':q.kind==='shop'?'Staffed positions':'Alarm test',amount352(q.risk)):'')+(q.upgrade?line352('Plus benefits',money(q.upgrade)):'')+(q.work?line352('Paid trips',money(6)):'')+(q.history?line352('Recent claims',money(q.history)):'')+line352('One-time issue fee',money(q.fee))+`<div class="total359">${line352('Due today',money(q.total))}</div>`
}
V.quote359=o=>{
 const x=asset358(o.ref);if(!x)return screen359(o,'Quote',block359('Unavailable','<p>This item is no longer in your household.</p>'));
 const a=policy358(x.ref);if(a)return V.card359({...o,id:a.id});
 const why=issue358(x),kind=x.kind,auto=kind==='auto',q=quote358(x,o.plus,o.work),estimate=auto?86:kind==='home'?29:72;
 const choices=tier359([[false,'Essential'],[true,'Plus']],q.plus,k=>{o.plus=k;redraw(true)});
 const desc=auto?Math.floor(x.car.hp)+'% condition · '+G.points+' driving points':kind==='home'?(G.fire289?.alarm>G.day?'Alarm discount applied':'Test your smoke alarm for a discount'):x.v.quality+'% condition · '+x.v.team+' scheduled';
 const context=auto&&onRoad359()?'For Vylo and other paid driving':auto?'Include rides and deliveries':'';
 const sample=Math.min(q.limit,Math.max(0,estimate-q.deduct));
 const h=block359(esc(x.name),`<p>${desc}</p>`+choices+line352('Deductible per loss',money(q.deduct))+line352('Term limit',money(q.limit))+(auto?option359('Paid trips · +$6',o.work,()=>{o.work=!o.work;redraw(true)},context):'')+`<p>${scope358(q)}</p><div class="tip359">For a covered ${money(estimate)} bill, Harbor pays ${money(sample)} and you pay ${money(estimate-sample)} if your full limit is available.</div>`)+block359('Price breakdown',quotePrice359(q)+option359('Renew automatically',o.auto,()=>{o.auto=!o.auto;redraw(true)},'Optional · next rate, no issue fee')+issue359(why)+btn352('Review agreement',()=>show('review359',{q,pc:pc359(),auto:!!o.auto,owner:p.id}),'primary352',!!why,'file')+btn352(draft359()?.ref===q.ref?'Update saved quote':'Save quote',()=>saveQuote359(q,o))+(why.includes('license')?btn352('Review credentials',()=>show('credentials',{focus:'D'})):'')+(kind==='home'&&!(G.fire289?.alarm>G.day)?btn352('Fire prevention',()=>show('station288')):''));
 return screen359(o,lines358[kind][0]+' quote',h)
};
function planDetail359(t){
 const [,cost,ded,share]=plans120[t];return `Pay ${money(cost)} cash now. Your first ${money(ded)} of eligible bills goes to the deductible. Harbor then pays ${Math.round(share*100)}%. Your share stops at ${money(cap358[t])}, excluding premiums. Covers new Mercy care, rehabilitation and eligible prescriptions. No retail, cosmetic services or past bills. No refund or automatic renewal.`
}
V.benefits359=o=>{
 const b=medical358(),r=recordOf(p),level=b?.tier||o.tier||1,[name,cost,ded,share]=plans120[level];
 let h='';
 if(b){
  h=proof359('Member card',name,p.f.name,'HH · '+p.id.toUpperCase(),dayStamp(b.until))+block359('Benefits used',line352('Deductible left',money(b.deduct))+line352('Out of pocket',money(b.oop358||0)+' / '+money(cap358[level]))+line352('Plan share',Math.round(share*100)+'%')+`<p>${planDetail359(level).replace(/^Pay .+? now\. /,'')}</p>`+btn352('View agreement',()=>papers360('medical',p.id)));
 }else{
  const gross=o.sample??(needsCare359()?600:180);
  const rows=[1,2].map(t=>{const [n,c,d]=plans120[t],m=benefit358({tier:t,deduct:d,until:now()+1},gross);return line352(n,money(c)+' + '+money(m.cost)+' = '+money(c+m.cost))}).join('');
  h=block359('Your care estimate',`<p>${needsCare359()?'Allow for follow-up care. ':''}Choose a sample bill. Compare seven days of premiums plus your share of care.</p>`+tier359([50,180,600].map(v=>[v,money(v)]),gross,v=>{o.sample=v;redraw(true)})+rows+line352('Self-pay',money(gross)))+block359('Choose a plan',tier359([[1,'Basic'],[2,'Plus']],level,k=>{o.tier=k;redraw(true)})+line352('Premium',money(cost))+line352('Deductible',money(ded))+line352('Plan share',Math.round(share*100)+'%')+line352('Member maximum',money(cap358[level]))+btn352('Review '+name,()=>show('review359',{med:level,owner:p.id,pc:pc359()}),'primary352'))
 }
 const claims=r?.body120?.claims||[];
 h+=block359('Medical statement',(claims.map(m=>`<details><summary>${esc(m.label)}<b>${money(m.gross-m.paid)}</b></summary><p>${dayStamp(m.at)} · ${m.tier358?plans120[m.tier358][0]:'Visit'}</p>${line352('Billed',money(m.gross))}${line352('To deductible',money(m.ded358||0))}${line352('Plan paid',money(m.paid))}${line352('Your share',money(m.gross-m.paid))}</details>`).join('')||'<p>Eligible bills are sent here automatically after care. You don’t need to file a second claim.</p>')+line352('Outstanding balance',money(r?.debt||0))+btn352('Medical bills',()=>show('health',{tab:'bill'}),'',false,'care'));
 return screen359(o,'Harbor Health',h)
};
function signed359(o){
 if(!o.consent||o.owner!==p.id||signIssue358()||!connect359(o))return redraw(true);
 let next;
 if(o.med){
  const b=body120(p),[name,fee]=plans120[o.med];if(medical358()||!spend(fee,name))return redraw();
  issueHealth358(o.med,b,'Insurance');next={med:true}
 }else{
  const a=bindPolicy358(o.q,o.auto);if(!a)return redraw();next={id:a.id}
 }
 o.consent=false;
 const prev=ui.at(-2);if(prev&&['quote359','benefits359'].includes(prev.id))ui.pop();
 replace(next.med?'benefits359':'card359',{...next,pc:o.pc})
}
V.review359=o=>{
 const med=o.med,x=!med&&asset358(o.q.ref),cost=med?plans120[med][1]:o.q.total,title=med?plans120[med][0]:label358(o.q),end=med?now()+168:(G.day+6)*24;
 const u=client305(o),why=(p.id!==o.owner?'Switch back to the applicant.':med?medical358()?'Already covered.':signIssue358():issue358(x))||((med?G.cash:G.bank+G.cash)<cost?'Insufficient '+(med?'cash':'funds')+'.':'');
 const term=med?planDetail359(med):declaration358({...o.q,auto:o.auto});
 const verify=med?'Health profile':x?.car?'License and registration':x?.v?'Counter agreement':'Household address';
 const h=block359(title,`<small>POLICY DECLARATIONS · PALMERA CITY</small><div class="sep352">${line352('Named insured',esc(p.f.name))}${line352('Starts','On signing')}${line352('Ends',dayStamp(end))}</div><p>${esc(term)}</p>`+line352('Verification',verify)+line352(med?'Cash':'Savings + cash',money(G.cash+(med?0:G.bank)))+`<div class="total359">${line352('Due now',money(cost))}</div>`,'paper359')+block359('Electronic signature',`<small>${esc(receiptMethod358('Insurance'))}</small>`+option359('I agree to the terms and charges',o.consent,()=>{o.consent=!o.consent;redraw(true)},o.auto?'Includes recurring payments':'One payment only')+(o.consent?`<div class="signature359">${esc(p.f.name)}</div>`:'')+issue359(why)+btn352('Sign & pay '+money(cost),()=>signed359(o),'primary352',!!why||!o.consent,'check')+`<small>${esc(dateLabel237(G.day,u,true))} · ${time170(u)}</small>`);
 return screen359(o,'Review & sign',h)
};
function proof359(tag,title,name,number,end){
 return `<article class="proof359"><header>${ic('shield',19)} Harbor Mutual <small>${esc(tag)}</small></header><h2>${esc(title)}</h2><p>${esc(name)}</p><footer><b>${esc(number)}</b><span>Until ${esc(end)}</span></footer></article>`
}
function change359(a,cancel){
 const auto=!a.auto,live=quote358(asset358(a.ref),a.plus,a.work,true,a.owner),plan=cancel?'Ends now. '+money(refund358(a))+' goes back to savings. Your open claims keep their original terms.':auto?'Allow a debit every seven city days. Next estimate '+money(live?.total||a.premium)+' at the current rate, savings first, then cash.':'No more charges. Protection ends at midnight on '+short227(a.until)+'.';
 confirmBox(cancel?'Cancel policy?':auto?'Turn on renewal?':'Turn off renewal?',plan,()=>{
  if(policy358(a.ref)!==a||signIssue358())return back();
  if(cancel)closeRisk358(a.ref,true);
  else{
   a.auto=auto;write358('policy',a.id,'Renewal change · '+ref358('HM',a.id),'Harbor Mutual',0,plan,(a.until-1)*24,'Insurance');
   msg('Harbor Mutual',a.name+' · '+plan)
  }
  saveTimer=39;back()
 },cancel?'Cancel policy':'Confirm')
}
V.card359=o=>{
 const a=get358(o.id);if(!a)return screen359(o,'Proof of insurance','<p>Archived. See Agreements for signed copies.</p>');
 const live=policy358(a.ref)===a,renewal=quote358(asset358(a.ref),a.plus,a.work,true,a.owner),why=p.id===a.owner?signIssue358():'Only the policyholder can change these terms.';
 let h=proof359(live?'Active':a.state,label358(a),a.name,ref358('HM',a.id),dayStamp((a.until-1)*24));
 h+=block359('Policy details',line352('Policyholder',esc(G.people[a.owner].f.name))+line352('Effective',dayStamp(a.at))+line352('Paid',money(a.premium+a.fee))+line352('Deductible',money(a.deduct))+line352('Remaining limit',money(a.limit-a.spent))+`<p>${scope358(a)}</p>`+btn352('View agreement',()=>papers360('policy',a.id),'',false,'file')+btn352('Claims',()=>open359('claims'),'primary352',false,'shield'));
 if(live)h+=block359('Renewal',line352('Automatic payment',a.auto?'On':'Off')+line352('Next estimate',renewal?money(renewal.total):'Unavailable')+`<p>${a.auto?'Savings first, then cash. Coverage lapses if payment fails.':'Coverage will end unless you turn on renewal.'}</p>`+issue359(why)+btn352(a.auto?'Turn off renewal':'Turn on renewal',()=>change359(a,false),'',!!why)+btn352('Cancel policy',()=>change359(a,true),'negative352',!!why));
 else h+=block359('Closed',line352('Status',esc(a.state))+line352('Refund',money(a.refund))+btn352('Compare coverage',()=>open359('quote')));
 return screen359(o,'Insurance card',h)
};
function claims359(){
 const claims=G.harbor358?.claims||[],pending=claims.filter(e=>!['self','paid','denied','expired'].includes(e.state)||canAppeal358(e)),other=claims.filter(e=>!pending.includes(e));
 const rows=events=>rows359(events.map(e=>row359(lines358[e.kind][1],e.cause,dayStamp(e.at)+' · '+(e.state==='notice'&&e.receipt?'Ready to submit':cases358[e.state]),()=>show('loss359',{id:e.id,pc:pc359()}),e.payout?money(e.payout):'')).join(''));
 return banner359('Claims','Repair & medical benefits')+block359('Open incidents',pending.length?rows(pending):'<p>Nothing to file. New vehicle damage, appliance fires and business equipment failures appear here.</p>')+block359('How to file','<ol class="steps359"><li>Get to safety. Contact emergency services first if needed.</li><li>Open the incident and report it within 48 hours.</li><li>Complete the repair and send the attached receipt within seven days of the loss.</li><li>Review the decision and accept a settlement into savings.</li></ol>'+btn352('Contact an adjuster',()=>show('agent359',{topic:1,pc:pc359()}),'',false,'phone'))+(other.length?block359('Closed & self-pay',rows(other)):'')+btn352('Medical claims & visits',()=>select359('health'),'primary352',false,'care')
}
function repairAdvice359(e){
 const x=asset358(e.ref);
 if(e.kind==='auto')return `<p>Pay for repairs at Tessa Respray or a service bay. Roadside recovery also sends a receipt. A DIY kit has no bill.</p>`+btn352('Map · Tessa Respray',()=>openMap('paint'),'',false,'pin');
 if(e.kind==='shop')return `<p>Service failed equipment from your counter’s till in the Plan tab. Preventive work isn’t eligible.</p>`+(x?btn352('Business desk',()=>show('office352',{id:x.l.id,tab:'plan'})):'');
 return '<p>Once Station 4 clears the home, select the damaged appliance and repair it with spare parts. A parts receipt is attached automatically.</p>'+btn352('Map · home',()=>openMap(e.ref.split(':')[1]),'',false,'home')
}
V.loss359=o=>{
 const e=G.harbor358?.claims.find(x=>x.id===o.id);if(!e)return screen359(o,'Claim','<p>Closed record.</p>');
 const a=get358(e.policy),state=e.state,go=act=>{if(connect359(o)&&caseAction358(e,act)){o.agree=false;o.offset317=0}redraw()};
 let h=block359(esc(e.cause),`<p>${esc(e.name)}</p>`+line352('Status',state==='notice'&&e.receipt?'Ready to submit':cases358[state])+line352('When',dayStamp(e.at))+line352('Where',esc(e.where))+line352('Weather',esc(e.weather))+line352('Policy',a?ref358('HM',a.id):'None at loss')+(a?line352('Deductible',money(a.deduct)):'')+(e.exclude?issue359(e.exclude):''));
 let next='';
 if(state==='incident')next=`<p>Report by ${dayStamp(e.by)}. We will use the city’s record above. You may repair first or send the receipt later.</p>`+option359('I confirm the incident details',o.agree,()=>{o.agree=!o.agree;redraw(true)})+btn352('Report loss',()=>go('report'),'primary352',!o.agree);
 if(state==='self')next='<p>No active policy when this happened. New coverage cannot be backdated.</p>'+btn352('Compare plans',()=>open359('quote'));
 if(state==='notice')next=`<p>Send by ${dayStamp(e.by)}. Your assigned adjuster is Jordan Hill.</p>`+(e.receipt?btn352('Submit receipt',()=>go('submit'),'primary352',false,'file'):repairAdvice359(e));
 if(state==='review')next=line352('Decision by',dayStamp(e.due))+'<p>Jordan Hill is checking coverage and expenses. We’ll send a message when the review is complete.</p>';
 if(e.note)next+=`<p>${esc(e.note)}</p>`;
 if(state==='expired'&&now()<=e.closed+24)next+=`<p>One late review with a paid receipt is allowed until ${dayStamp(e.closed+24)}.</p>`+(canAppeal358(e)?btn352('Request late review',()=>go('appeal'),'primary352'):repairAdvice359(e));
 if(state==='offer')next+=line352('Your share',money(e.bill-e.payout))+btn352('Accept '+money(e.payout)+' to savings',()=>go('accept'),'primary352',false,'money');
 if(state==='paid')next+=line352('Deposited',money(e.payout))+line352('Settled',dayStamp(e.closed));
 if(e.receipt)h+=block359('Repair receipt',line352('Source',esc(e.receipt))+line352('Allocated bill',money(e.bill))+(e.payout?line352('Covered',money(e.payout)):''));
 h+=block359(cases358[state],next)+btn352('Contact Jordan Hill',()=>show('agent359',{topic:1,pc:pc359()}),'',false,'phone');
 return screen359(o,ref358('CL',e.id),h)
};
function contacts359(){
 const call=G.harbor358?.call;
 const list=['Rates, renewals and coverage','Loss reports and settlements','Care costs and benefits'].map((n,i)=>row359(i===2?'care':i?'file':'user',agent358(i),n,()=>show('agent359',{topic:i,pc:pc359()}))).join('');
 return banner359('Member care','Mon–Sat · 9 AM to 6 PM')+(call?block359('Callback scheduled',line352(agent358(call.topic).split(' · ')[0],dayStamp(call.due))):'')+block359('Your service team',rows359(list))+block359('Other ways to reach us',rows359(row359('search','harbor.cap','Open the insurance website',()=>visitNet43('insurance',pc359()))+row359('pin','Palmera Trust','Find your nearest branch',()=>mapLayerGo('banks'))+row359('care','Mercy General','Open the medical center map',()=>openMap('clinic'))))
}
V.agent359=o=>{
 const i=o.topic||0,[name,role]=agent358(i).split(' · '),h=G.harbor358,booked=h?.call,due=deskTime358(.15+(G.weather==='Rain'?.18:0)),u=handUnit(),offline=u.data.found121>now()||u.data.charge<1,why=offline?'A working phone is needed.':!safeHere219()?'Stop safely before requesting a call.':'';
 const words=i===2?'I can explain what you owe after a visit. We use your remaining deductible first, then apply your plan share.':i?'We use the policy in force at the time of the loss. File first, then send the receipt. Your claim stays open if the policy ends.':onRoad359()?'Taking paid trips? Choose the work endorsement before accepting a job. The basic policy excludes commercial use.':'Compare the amount you would pay after a loss, not just the cost of the policy.';
 let body=block359(name,`<span class="flag352">${role} · 555-014${i}</span><p>“${words}”</p>`+btn352(i===1?'Review claims':i?'See benefits':'Compare quotes',()=>i===2?select359('health'):open359(i?'claims':'quote'),'primary352'));
 body+=block359('Call desk',booked?line352('Callback',dayStamp(booked.due))+`<p>${esc(agent358(booked.topic))} will leave a message.</p>`+btn352('Cancel callback',()=>{h.call=null;saveTimer=39;redraw(true)}):line352('Earliest callback',dayStamp(due))+'<p>Monday–Saturday, 9 AM–6 PM. No call fee. Look in Messages for the reply.</p>'+issue359(why)+btn352('Request callback',()=>{callback358(i);redraw(true)},'',!!why,'phone'));
 return screen359(o,role,body)
};
function website359(o,route,go){
 const menu={auto:['Auto','Collision, water damage and paid trips'],health:['Health','Compare benefits and medical costs'],contents:['Contents','Fire protection for your household'],business:['Business','Equipment and counter service'],claims:['Claims','File, track or settle a loss'],members:['Member center','Policies, agreements and contacts']};
 const start=k=>btn(k,()=>go(''),'small',false,'back');
 if(!route)return `<div class="landing359"><b>Coverage in Palmera</b><p>Compare plans or manage a policy here. No download required.</p>${light359()}</div>`+Object.entries(menu).map(([k,[title,sub]],i)=>tile(['car','care','home','job','file','shield'][i],title,sub,()=>go(k))).join('')+(!o.pc&&!appOn('Insurance')?btn('Get Insurance from '+phoneMarket(),()=>launchDownload('Insurance'),'fill'):'');
 if(!own(menu,route))return start('Harbor home');
 let h=`<h3>${menu[route][0]}</h3>`;
 if(route==='health')h+=[1,2].map(t=>`<p><b>${plans120[t][0]}</b> · ${money(plans120[t][1])}<br>${money(plans120[t][2])} deductible · ${Math.round(plans120[t][3]*100)}% covered after</p>`).join('')+btn('Estimate my costs',()=>select359('health'),'primary');
 else if(route==='claims')h+='<p>File within 48 hours. Keep the repair receipt. Your adjuster will send a decision in Messages. Medical claims are automatic.</p>'+btn('Open claims center',()=>open359('claims'),'primary');
 else if(route==='members')h+=tile('shield','My policies','Cards and renewals',()=>open359())+tile('file','Agreements','Review signed copies',()=>papers360())+tile('phone','Contact us','Claims, agents and member services',()=>open359('help'));
 else{
  const k=route==='contents'?'home':route==='business'?'shop':'auto',all=assets358().filter(x=>x.kind===k);
  h+=[false,true].map(plus=>{const t=terms358(k,plus);return timeFact(plus?'Plus':'Essential',money(t.deduct)+' deductible · '+money(t.limit)+' limit')}).join('')+`<p>${scope358({kind:k,plus:false})}</p>`;
  if(k==='auto')h+='<p>Water damage requires Plus. Add paid trips for $6 before driving for work.</p>';
  h+=all.map(x=>tile(lines358[k][1],esc(x.name),policy358(x.ref)?'View insurance card':'Start a quote',()=>select359(x.ref))).join('')||`<p>No ${k==='shop'?'operating counter':'eligible vehicle'} in your household.</p>`
 }
 return h+start('Harbor home')
}
