const topics396={theft:'Theft',damage:'Property damage',fraud:'Fraud',lost:'Lost property',other:'Other incident',statement:'Incident statement'};
function read396(v,t){
 if(v.kind!=='report')return {};
 const event=int(v.event);return {event,topic:event?'statement':own(topics396,v.topic)&&v.topic!=='statement'?v.topic:'other',occur:num(v.occur,t,Math.max(0,t-168),t)}
}
const seen396=e=>!!e&&!e.player&&!e.playerReport&&!e.resolved&&!e.returned&&e.at<=now()&&now()-e.at<=24&&(e.target===p.id||e.witnessed&&e.saw396===p.id&&e.actorKey);
const pending396=()=>G.local.log.filter(seen396).reverse();
const allowed396=e=>seen396(e)&&safeHere219()&&e!==scene?.event;
const nearby396=()=>{const v=contact219();return !!(v.crash||v.person||v.self||witnessPrompt()||nearFire289())};
const policeLink396=c=>row393('shield','Police reports',pending396().length?'Recent incident · Review & report':'Report a crime or check a case',()=>go393(c,'police'));
const policeRow396=c=>box393('',policeLink396(c));
function emergency396(c){
 const ready=c.kiosk||phone361();
 const phone=()=>c.kiosk?show('intercom396',{counter396:true}):phone219('Emergency');
 return ready?row393('phone',c.kiosk?'911 · Help phone':'911 · Emergency SOS',nearby396()?'View nearby emergencies':'In progress, injuries or immediate danger',phone,'','warn393'):para393('For emergencies use a working phone or the City Hall help phone. This form is not monitored for emergencies.')
}
V.intercom396=o=>panel('Emergency help phone','City Hall · service terminal',kiosk393()?emergency219(o):'<p>Return to the terminal.</p>',btn('End session',back,'fill'),'narrow intercom396','phone');
function begin396(c,e=null){
 if(e&&!allowed396(e))return redraw();
 const loc=e?{x:e.x,z:e.z,n:e.area,id:''}:point394(c.s.loc||here394());
 const d={kind:'report',topic:e?'statement':'theft',event:e?.id||0,loc,note:'',notify:true,occur:e?.at??now(),safe:false};
 go393(c,'new',{draft:d,picker:false,issue:''})
}
function safety396(c){
 const reports=mine395().filter(r=>r.kind==='report'),current=pending396(),d=c.s.draft;
 const links=current.map(e=>{
  const active=e===scene?.event;
  return active?row393('phone',e.kind,'Incident still active · Contact dispatch',()=>c.kiosk?show('intercom396',{counter396:true}):phone361()?phone219('Emergency'):toast('Use a working phone or the City Hall help phone.'),'','warn393'):row393('file',e.kind,when393(e.at)+' · '+e.area,()=>safeHere219()?begin396(c,e):toast('Stop safely and finish your activity first.'),e.reported?'Statement':'Report')
 }).join('');
 return `<h2>Police reports</h2>`+box393('',emergency396(c))+`<div class="spread393"><div>`+(links?box393('Recent incidents',links):'')+box393('Non-emergency', (d?.kind==='report'?row393('file','Continue draft',title395(d),()=>go393(c,'new')):'')+row393('plus','Report a crime','Past incident or lost property',()=>begin396(c))+row393('map','Safety map','Public incidents · last 24 hours',()=>locate394(c,c.s.loc||here394(),'safety'))+row393('scales','Fines & reports','Police desk, hearings and traffic cases',()=>show('reports',{tab:'local'})))+`</div><div>`+box393('My reports',reports.map(r=>linkTicket395(c,r)).join('')||`<div class="pad393">${para393('No online reports yet. A copy of your submission and its status will appear here.')}</div>`)+box393('In person',row393('shield',L.station.n,'Open in Maps',()=>openMap('station')))+`</div></div>`
}
function record396(c,d){
 const fail=issue=>{go393(c,'new',{issue});return false};
 if(!safeHere219())return fail('Stop safely and finish your activity before filing.');
 if(!d.safe||text(d.note).length<16||!own(topics396,d.topic)||d.occur>now())return fail('Check your statement and confirm this is not an emergency.');
 if(!d.event)return true;
 const e=G.local.log.find(t=>t.id===d.event);
 if(!allowed396(e))return fail('This incident is no longer open for a statement. Check Fines & reports.');
 if(e.target===p.id)priorIncident(e,true);
 else{
  // A delayed witness statement records only what the scene already allowed
  // the witness to observe. A written description never identifies a suspect.
  e.playerReport=true;G.local.reported++;
  e.statements.push({id:p.id,name:p.f.name,call:true,filed:true,person:false,vehicle:!!e.carId,unit:false});
  if(!e.reported){for(const v of e.statements)if(v.id!==p.id)callingPose(v,false);queueReport(e)}
  else if(e.citation&&!e.review)reviewOtherDriver(e,e.statements.filter(v=>v.filed&&!v.failed));
  recordCase('Statement',e.kind,'Written witness statement received')
 }
 return !!e.playerReport
}
function compose396(c,d){
 const s=c.s,review=c.page==='review',evt=d.event&&G.local.log.find(e=>e.id===d.event),r=duplicate395(d);
 const header=textBtn393('Police reports',()=>go393(c,'police'),'back','plain393')+`<h2>${review?'Review report':d.event?'Give a statement':'Report a crime'}</h2>`;
 const discard=()=>go393(c,'police',{draft:null,issue:'',picker:false});
 if(d.event&&!allowed396(evt))return header+para393('This event cannot take a new statement right now. Active incidents go through emergency dispatch.')+box393('',emergency396(c))+textBtn393('Discard',discard);
 const subject=d.event?evt.kind+' · #'+evt.id:title395(d);
 if(review){
  if(r)return header+box393('Already submitted',linkTicket395(c,r))+textBtn393('Discard duplicate',discard);
  return header+box393(subject,pinCard395(d.loc)+`<div class="pad393"><strong>${when393(d.occur)}</strong><p class="words395">${esc(d.note)}</p>${photo395(c,d,false)}${para393('Reported by '+p.f.name+' · '+(d.notify?'Message updates on':'Check status in My reports'))}</div>`)+para393('This sends a copy to the Palmera Police records desk, not a request for immediate response.')+`<div class="actions395">${textBtn393('File report',()=>submit395(c,d),'check','fill393')+textBtn393('Edit',()=>go393(c,'new'))}</div>`
 }
 const at=now(),options=[...new Set([d.occur,at,...[.5,1,2,4,8,12,24,48,72,96,120,144,168].filter(n=>n<=at).map(n=>at-n)])].sort((a,b)=>b-a);
 const field=(label,rows,fn)=>`<label class="field396">${label}<select aria-label="${label}" ${change(fn)}>${rows}</select></label>`;
 const details=d.event?box393(subject,pinCard395(d.loc)+`<div class="pad393">${when393(d.occur)} · ${evt.target===p.id?'Affected resident':'Witness'}</div>`):`<div class="spread393"><div>${field('Incident type',Object.keys(topics396).filter(k=>k!=='statement').map(k=>`<option value="${k}" ${k===d.topic?'selected':''}>${topics396[k]}</option>`).join(''),v=>d.topic=v)}</div><div>${field('Approximate time',options.map(t=>`<option value="${t}" ${d.occur===t?'selected':''}>${when393(t)}</option>`).join(''),v=>d.occur=+v)}</div></div>`+box393('Location',row393('pin',d.loc.n,place395(d.loc),()=>go393(c,'map',{loc:d.loc,cx:d.loc.x,cz:d.loc.z,layer:'safety',zoom:3.4,select395:true}),'Change'));
 const next=()=>{
  const issue=!pin395(d.loc)?'Choose a location in Palmera.':text(d.note).length<16?'Describe what happened in at least 16 characters.':!d.safe?'Confirm there is no immediate danger or injury.':'';
  go393(c,issue?'new':'review',{issue,picker:false})
 };
 return header+para393('For an incident that has ended. If anyone is in danger, use Emergency SOS instead.')+details+note395(d.note,'What happened?',v=>d.note=v)+photo395(c,d,true)+`<button class="notice395" role="checkbox" aria-checked="${d.safe}" ${action(()=>{d.safe=!d.safe;redraw()})}>No immediate danger or injury<i></i></button><button class="notice395" role="switch" aria-checked="${d.notify}" ${action(()=>{d.notify=!d.notify;redraw()})}>Send updates to Messages<i></i></button>`+(s.issue?`<p class="error395" role="alert">${esc(s.issue)}</p>`:'')+`<div class="actions395">${textBtn393('Review report',next,'right','fill393')+textBtn393('Discard',discard)}</div>`
}
function case396(c,r){
 if(r.kind!=='report')return '';
 const e=r.event&&G.local.log.find(v=>v.id===r.event&&v.playerReport);
 return box393('Incident · '+when393(r.occur),row393('shield',e?'Case #'+e.id+' · '+e.kind:'Police records',e?e.status:'View my reports',()=>go393(c,'police')))
}
function marks396(){
 // Aggregate public calls by block, never show a private address or a name.
 const groups=new Map();
 for(const e of G.local.log){
  if(e.pending||!e.reported||e.at<now()-24||e.at>now()||!pin395(e))continue;
  const i=idx(e.x),j=idx(e.z),id=i*64+j;
  if(!groups.has(id))groups.set(id,{l:{x:center(i),z:center(j),n:district(center(i),center(j))},on:true,symbol:'✓',rows:[]});
  const g=groups.get(id);g.rows.unshift(e);if(!e.resolved)g.on=false
 }
 return [...groups.values()]
}
function public396(c,q){
 const near=marks396().sort((a,b)=>dist(a.l,q)-dist(b.l,q)).filter(v=>dist(v.l,q)<330).flatMap(v=>v.rows).slice(0,5);
 return policeLink396(c)+(near.length?near.map(v=>`<div class="pad393 event396"><strong>${esc(v.kind)}</strong><small>${esc(v.area)} · ${when393(v.at)} · ${v.resolved?'Closed':'Open'}</small></div>`).join(''):`<div class="pad393">${para393('No recent public reports within '+usDistance44(330)+'.')}</div>`)
}