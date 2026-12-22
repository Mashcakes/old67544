// Consults are an optional intake, not prepayment or agreement to a procedure.
const fields367={
 rehab:['Rehabilitation','Movement, fittings & physical therapy','body','Dr. Nora Briggs','Review your body map. Select a region to see available rehabilitation and devices. Harbor benefits may apply.'],
 mind:['Counseling & wellness','Private check-ins and day visits','heart','Devon Garcia, LCSW','A private conversation lasts 30 minutes. The wellness suite is voluntary. Both are free.'],
 plastic:['Plastic surgery','Face & chest contour consultations','user','Dr. Alicia Reed','Preview changes before deciding. Face contour is $3,950 with a week between procedures. Chest contour is $5,100 with two weeks of recovery. Changes can affect clothing fit.'],
 skin:['Skin & laser care','Hair removal and course progress','spark','Dr. Uma Shah','Laser sessions cost $128 for the face or $210 for the body. Review growth and prior sessions before choosing a course.'],
 speech:['Speech & voice','Therapy and register consultation','chat','Dana Wu, SLP','A therapy visit costs $180. A separate register procedure costs $2,850. Recovery can affect performance.']
};
const tabs367=[['home','Summary','heart'],['services','Specialists','care'],['file','Records','file']];
function restore367(g,raw){
 const out={};for(const id of g.house){const q=raw?.[id];if(!q)continue;
 const next=q.at>=24*(g.day-2)&&q.at<=24*(g.day+7)&&Number.isFinite(q.at)&&own(fields367,q.area);
 out[id]={at:next?q.at:0,area:next?q.area:'',sent:!!q.sent,log:arr(q.log).filter(t=>t&&typeof t.who==='string'&&Number.isFinite(t.at)&&t.at>=0&&t.at<=g.day*24).slice(0,8).map(t=>({who:text(t.who,'Mercy',48),note:text(t.note,'',100),at:t.at,cost:int(t.cost,0,0,10000)}))}
 }return out
}
const file367=()=>((G.visit367??={})[p.id]??={log:[],at:0,area:''});
const visit367=()=>{const q=G.visit367?.[p.id];return q?.at&&q.at+.5>now()?q:null};
const visitLabel367=q=>fields367[q.area][0]+' · '+dayStamp(q.at);
function receipt367(who,cost=0,note='Paid at Mercy General'){
 const r=file367();r.log.unshift({who,cost,note,at:now()});r.log.length=Math.min(r.log.length,8);saveTimer=39;hudTimer=0
}
function clock367(){
 for(const id of G.house){const q=G.visit367[id];if(!q?.at)continue;
  if(now()>=q.at+.5){const name=fields367[q.area][0];q.at=0;if(id===p.id){receipt367(name,0,'Missed visit · no charge');msg('Mercy Health','Your consultation window ended. You can schedule another visit in Health.')}}
  else if(!q.sent&&id===p.id&&now()>=q.at-.5){q.sent=true;msg('Mercy Health',visitLabel367(q)+'. Check in at Mercy General within 30 minutes of your visit.');hudTimer=0;saveTimer=39}
 }
}
function diary367(day,add){
 const q=visit367();if(!q||forDay(q.at)!==day)return;
 const h=q.at%24;add('mercy367',fields367[q.area][0],'care',h,h+.5,'Mercy General · '+fields367[q.area][3],()=>specialists367(q.area),'clinic','due')
}
const device367=o=>!o.desk&&client305(o);
const online367=o=>o.desk||(!power305(client305(o))&&link230(client305(o))!=='Offline');
function specialists367(area=''){
 const desk=mercy96()&&!workspace83()&&current()?.id!=='phone'&&current()?.id!=='mercy367';show('mercy367',{tab:'services',area,desk,pc:!!workspace83()})
}
function hours367(area){
 const list=[],index=Object.keys(fields367).indexOf(area);
 for(let d=G.day;d<G.day+7&&list.length<4;d++){
  if(mod(d-1,7)>=5||closed297(L.clinic,d))continue;
  for(const h of [9+index*.5,14+index*.5]){
   const at=(d-1)*24+h;if(at<now()+1/3||G.house.some(id=>G.visit367?.[id]?.at===at&&G.visit367[id].area===area))continue;
   list.push(at)
  }
 }return list.slice(0,3)
}
function reserve367(o,area,at){
 if(!own(fields367,area)||visit367()||!hours367(area).includes(at)||!online367(o)||o.desk&&!mercy96())return toast('Choose an available appointment.');
 Object.assign(file367(),{at,area,sent:false});if(!o.desk)useCharge(client305(o),.08);
 saveTimer=39;hudTimer=0;msg('Mercy Health',visitLabel367(visit367())+' at Mercy General. Your consultation is on your calendar. No procedure was booked.');redraw()
}
function consult367(){
 const q=visit367(),a=p;if(!q||now()<q.at||!atClinic120()||!mercy96()||careOf(p)||makeCarePlan(p).stay)return;
 const area=q.area,slot=q.at,[name,,,doctor,info]=fields367[area];
 guardTime(1/3,()=>{
  const counter=closestFixture(['counter','desk','cot']);if(!counter||!mercy96()||visit367()?.at!==slot)return toast('Please check in at reception.');
  perform('notes','Consultation · '+name,1/3,0,()=>{
   if(p!==a||!mercy96()||q.at!==slot||G.access?.forced)return;
   q.at=0;advance(1/3);receipt367(name,0,doctor+' · consultation');msg('Mercy Health',doctor+': '+info);
   if(!G.over&&!careOf(p))specialists367(area)
  },counter)
 })
}
function desk367(){
 const q=visit367(),m=careOf(p);return `<div class="stack">${tile('care',m?'Current treatment':'Medical appointment',m?treatmentLabel(m):'Walk-in exam · treatment & billing',()=>show('health'))}${consultLink96()}${q&&q.at<=now()?tile('calendar','Check in for consultation',fields367[q.area][3]+' · 20 min',consult367,'',!atClinic120()||!!m||!!makeCarePlan(p).stay):''}</div>`
}
function visitBox367(o,q){
 const here=mercy96(),ready=here&&now()>=q.at,who=fields367[q.area][3],slot=q.at;
 return `<article class="block352 next367"><small>Upcoming consultation</small><h3>${visitLabel367(q)}</h3><p>${who} · Mercy General<br>Check in by ${usClock44(q.at%24+.5)} · 20 min</p><div class="commands352">${!here?btn352('Directions',()=>openMap('clinic'),'primary352',false,'pin'):btn352(ready?'Check in':'Not open yet',consult367,'primary352',!ready||!atClinic120()||!!careOf(p)||!!makeCarePlan(p).stay)}${btn352('Cancel visit',()=>confirmBox('Cancel consultation?',visitLabel367(q)+' at Mercy General. There is no fee.',()=>{if(visit367()===q&&q.at===slot){q.at=0;receipt367(fields367[q.area][0],0,'Canceled · no charge')}back()},'Cancel visit'),'negative352',!online367(o))}</div></article>`
}
function next367(area){
 if(area==='rehab')return show('health',{tab:'regions'});
 if(area==='mind')return show('support202');
 if(!mercy96()||!atClinic120()||careOf(p)||makeCarePlan(p).stay)return toast('Please check in with Mercy General first.');
 if(area==='speech')return show('therapy132');
 show('care96',{laser367:area==='skin',plastic367:area==='plastic'})
}
function department367(o,area){
 const [name,sub,icon,doctor,info]=fields367[area],q=visit367(),near=mercy96(),remote=area==='rehab'||area==='mind';
 const hours=hours367(area),online=online367(o),blocked=!!careOf(p)||!!makeCarePlan(p).stay;
 const options=hours.map(at=>btn352(short227(forDay(at))+' · '+usClock44(at%24),()=>reserve367(o,area,at),'',!online)).join('');
 const details=remote?'':`<p>Elective services are self-pay. Review fees and recovery before agreeing.</p>`;
 const label=area==='rehab'?'Open body map':area==='mind'?'Talk to a counselor':near?area==='speech'?'Voice clinic':area==='skin'?'Laser course':'Plastic surgeon':'Directions to Mercy';
 return `<article class="block352"><small>${doctor}</small><h3>${name}</h3><p>${sub}</p><p>${info}</p>${details}${btn352(label,()=>remote||near?next367(area):openMap('clinic'),'primary352',near&&!remote&&(blocked||!atClinic120()),!near&&!remote?'map':icon)}${blocked&&near?'<p>Finish your current treatment before elective care.</p>':''}</article>`+(q?visitBox367(o,q):`<article class="block352"><h3>Schedule a consultation</h3><p>Optional · 20 min · no charge<br>Mercy General · In person. Pick a time to reserve it on your calendar.</p>${online?`<div class="commands352">${options||'No openings this week.'}</div>`:'<small>Reconnect to reserve a time.</small>'}</article>`)
}
const mark367=`<svg viewBox="0 0 136 130" aria-hidden="true"><circle cx="93" cy="56" r="68" fill="#fff" opacity=".08"/><path fill="#ffd3cf" d="M85 106C27 63 28 47 43 35Q61 22 84 43Q106 21 123 37C140 57 121 80 85 106"/><path fill="none" d="M9 66H66L75 49 86 81 94 60 99 66H136" stroke="#e04b6a" stroke-width="4.5" stroke-linejoin="round"/><path fill="none" d="M8 66H45" stroke="#ffe4de" stroke-width="4.5" stroke-linecap="round"/></svg>`;
V.mercy367=o=>{
 const u=device367(o),why=u&&power305(u);if(why)return why;
 const r=recordOf(p),m=r.care,q=visit367(),care=makeCarePlan(p),local=clinic220(),clinic=careRoute220(care.stay),online=online367(o),plan=medical358(),tab=o.tab||'home';
 const set=(k,area='')=>{o.tab=k;o.area=area;redraw()};
 const go=(k='plan')=>show('health',{tab:k,pc:!!u?.pc});
 const foot=simpleTabs352(tabs367,tab,t=>set(t),'Mercy Health');let body='';
 if(tab==='home'){
  const title=m?treatmentLabel(m):care.stay?'Urgent assessment':symptoms220(care),file=r.triage220>now();
  const main=m?row359('care','View treatment plan',m.pack220?'Prescription pickup':m.site,()=>go()):local?row359('care','Walk-in appointment',L[p.lot].n,()=>go()):file&&!care.stay?row359('pin','Intake saved','Until '+dayStamp(r.triage220)+' · Find a clinic',()=>openMap(clinic.id)):row359('phone',care.stay?'Request ambulance':'Call the nurse line',!access220()?'Stop safely first':care.stay?'Mercy EMS':'10 min · Free intake by phone',seekCare);
  body=`<header class="hero367">${mark367}<small>${u?dateLabel237(G.day,u):short227(G.day,true)}</small><h2>${esc(p.f.name)}</h2><p>${esc(title)}</p></header>`+rows359(main+(m||care.stay?'':row359('pin',clinic.n,usDistance44(dist(clinic.entry||clinic,outside()))+' · '+hoursLabel(clinic),()=>openMap(clinic.id)))+row359('care','Specialist care','Browse services or book a visit',()=>set('services')));
  if(q)body+=visitBox367(o,q);
  body+=rows359(row359('body','Body map','Movement, injury & recovery',()=>go('regions'))+row359('heart','Self-care','Personal care & daily routine',()=>go('daily'))+row359('bag','Supplies','Pharmacy & care kit',()=>go('kit')));
  body+=rows359(row359('phone','Emergency SOS','911 · Fire, police & ambulance',()=>phone219('Emergency'))+row359('calendar','Care reminder','Add to calendar',()=>show('entry227',{pc:!!u?.pc,name:'Health check',place232:clinic.id,memo:clinic.n})))
 }else if(tab==='services'){
  if(own(fields367,o.area))body=btn352('All specialists',()=>set('services'),'',false,'back')+department367(o,o.area);
  else body=(q?visitBox367(o,q):'')+`<h3>Specialist care</h3>`+rows359(Object.entries(fields367).map(([k,[label,sub,icon]])=>row359(icon,label,sub,()=>set('services',k))).join(''))+rows359(row359('pin','Mercy General',hoursLabel(L.clinic),()=>openMap('clinic'))+row359('care','General care','Same-day assessment & treatment',()=>go()))
 }else{
  body=rows359(row359('file','Medical bills',r.debt?money(r.debt)+' outstanding':'No outstanding balance',()=>go('bill'))+row359('shield','Health insurance',plan?plans120[plan.tier][0]+' · benefits':'Self-pay · compare plans',()=>select359('health'))+row359('care','Care plan','Treatment and referrals',()=>go()));
  const list=G.visit367?.[p.id]?.log||[];body+=`<article class="block352"><h3>Specialist history</h3>${list.length?list.map(v=>`<div class="sep352">${line352(esc(v.who),v.cost?money(v.cost):'Free')}<small>${dayStamp(v.at)} · ${esc(v.note)}</small></div>`).join(''):'<p>No recent Mercy consultations or elective procedures.</p>'}</article>`
 }
 if(u)return frame352(o,'mercy367 prop353','Health',body,foot);
 return panel('Specialist care','Mercy General · Patient services',`<div class="surface305 prop353 mercy367 desk367"><div class="page352">${body}</div></div>`,btn('Back',back,'fill'),'narrow','care')
};