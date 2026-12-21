// One event store for handwritten dates, duty reminders and reservations.
// The source key describes the actual occurrence, not just its label.
function planLinks272(t){
 if(t.repeat)return {};
 if(typeof t.slot272==='string'&&t.slot272.includes('|')&&t.slot272.length<=160)return {slot272:t.slot272};
 if(typeof t.request273==='string'&&/^(lot:[0-4]|favor:[a-zA-Z0-9_-]{1,28})$/.test(t.request273))return {request273:t.request273};
 return {}
}
const stamp272=t=>[t.key,t.l?.id||'',Math.round(t.from*60),Math.round(t.to*60),t.label].join('|').slice(0,160);
const day272=(n,m)=>Math.round(((n-1)*24)*60)+m;
const alarmFor272=(t,n)=>G.diary227.events.find(e=>e.slot272&&e.owner===p.id&&e.day===n&&e.slot272===stamp272(t));
function source272(e){
 if(e.owner!==p.id)return null;
 if(e.slot272.startsWith('stop:')){const s=stopSlot273(e.day);return s&&stamp272(s)===e.slot272?s:null}
 return dailySlots(e.day).find(t=>stamp272(t)===e.slot272)
}
function liveAlert272(e,at=now()){
 if(e.request273)return e.owner===p.id&&!!request273(e.request273);
 if(!e.slot272)return true;
 const slot=source272(e);
 if(!slot||slot.to<at-1e-7)return false;
 return !(slot.key==='shift'&&carryingShift50(p,e.day))
}
function preview272(t,day,at){
 const u=handUnit(),el=document.createElement('div'),place=place232(t.place232);
 el.className='toast preview272 '+(u.model.os==='fruit'?'fruit272':'droid272');
 const when=short227(day)+' · '+deviceTime237(t.minute/60,u);
 el.innerHTML=`${logo151('Calendar')}<div><small>Calendar <time>${deviceTime237(at,u)}</time></small><strong>${esc(t.name)}</strong><span>${when}${place?' · '+esc(place.n):''}</span></div>`;
 placeToast272(el)
}
function upcoming272(){
 const rows=[];
 for(const t of G.diary227.events){
  if(t.lead<0)continue;
  const offset=(t.minute-t.lead)/60,from=Math.max(t.sent+1,Math.floor((now()-offset)/24)+2);
  const date=nextDate227(t,from);if(date<from||!occurs227(t,date)||!liveAlert272(t))continue;
  rows.push({date,t,at:(date-1)*24+offset})
 }
 return rows.sort((a,b)=>a.at-b.at||a.t.id-b.t.id)
}
function remind272(t,day){
 if(!t||day<G.day||t.to*60<=Math.floor(now()*60)+1||t.key==='parole'&&p!==main())return '';
 if(t.kind==='personal227'){
  const e=G.diary227.events.find(e=>'remind:'+e.id===t.key);
  if(e?.request273)return btn('Visit details',()=>{openPlanning272(day,'requests');show('visit273',{key:e.request273})},'small bell272',false,'calendar');
  return e&&t.from>now()?btn(e.lead<0?'Set alert':'Alert · '+plannerClock227(t.from-e.lead/60),t.view,'small bell272',false,'clock'):''
 }
 if(!/^(shift|parole|casting|concert|social:|order|claim:|night|fixture|class\d|team|trial140|cheer128|league141|fines|event|happening|chapter|elective|stop:)/.test(t.key)||t.kind==='invitation')return '';
 const old=alarmFor272(t,day);
 return btn(old?(old.sent>=day?'Reminded':'Alert · '+plannerClock227(old.minute/60)):'Remind me',()=>ask272(t,day),'small bell272'+(old?' set272':''),false,'clock')
}
function ask272(t,day){
 if(!t)return;
 const old=alarmFor272(t,day);show('alarm272',{day,slot:stamp272(t),id:old?.id})
}
V.alarm272=o=>alarm272(o,G.diary227.events.find(e=>e.id===o.id));
function alarm272(o,e){
 const day=e?.day||o.day,key=e?.slot272||o.slot,slot=source272(e||{day,slot272:key,owner:p.id}),book=G.diary227;
 const off=()=>{book.events=book.events.filter(a=>a!==e);saveTimer=40;back();toast('Reminder removed')};
 const remove=e&&e.owner===p.id?btn('Turn off',off,'small bad') :'';
 const past=!slot||day<G.day||slot.to*60<=Math.floor(now()*60)+1;
 if(past)return panel('Reminder',short227(day,true),`<h2>${esc(e?.name||'Schedule changed')}</h2><p>${e&&e.owner!==p.id?'This reminder belongs to another household member.':'This time is no longer on your schedule.'}</p>`,btn('Back',back)+remove,'narrow','clock');
 const start=Math.round(slot.from*60)-day272(day,0),end=Math.min(1440,Math.round(slot.to*60)-day272(day,0));
 const first=day===G.day?Math.floor(now()*60+.00001)-day272(day,0)+1:0;
 const valid=m=>m>=first&&m<end&&Number.isInteger(m);
 const deadline=slot.key==='parole'||!start,reference=start>first?start:end;
 const options=[...new Set([start,reference-60,reference-30,reference-10,first+14].filter(valid))].sort((a,b)=>a-b);
 const selected=o.minute??=e?.minute??(slot.key.startsWith('stop:')?Math.min(first+14,end-1):valid(reference-30)?reference-30:options[0]??first);
 const label=slot.key==='parole'?'Check in by midnight':slot.key.startsWith('stop:')?'Today’s reminder':deadline?'Due by '+plannerClock227(end/60):plannerClock227(start/60)+' – '+plannerClock227(end/60);
 const sync=v=>{
  o.minute=v?Number(v.slice(0,2))*60+Number(v.slice(3)):null;
  $('panel').querySelectorAll('.choices272 button').forEach((b,i)=>b.setAttribute('aria-pressed',String(options[i]===o.minute)))
 };
 const presets=options.map(m=>`<button aria-pressed="${selected===m}" ${action(()=>{o.minute=m;redraw(true)})}>${plannerClock227(m/60)}</button>`).join('');
 const place=slot.l,desc=slot.key==='parole'?'After hours, use the outside terminal.':slot.info;
 const details=`<div class="sheet272"><div class="cover272">${ic(slot.icon,23)}<div><b>${esc(slot.label)}</b><small>${esc(label)}</small></div></div>${place?`<p>${ic('pin',15)} ${esc(place.n)}</p>`:''}${desc?`<p>${esc(desc)}</p>`:''}</div>`;
 const fields=`<div class="inputs227"><label>Alert time<input id="alarm272" type="time" value="${clock(selected/60)}" ${change(sync)}></label></div><div class="choices272">${presets}</div><p>One alert for ${esc(shortName(p))} on ${short227(day)}. Messages keeps a copy if your phone is silent. Canceled appointments won’t ring.</p>`;
 function save(){
  const m=$('alarm272').valueAsNumber/60000;
  if(!valid(m))return toast('Choose a future time before '+plannerClock227(end/60)+'.');
  const current=source272({owner:p.id,slot272:key,day});if(!current)return toast('Reopen your schedule.');
  const exists=alarmFor272(current,day);
  if(!exists&&book.events.length>=96)return toast('Delete an old event to make room.');
  const item=exists||{id:++book.serial,clip:0};
  Object.assign(item,{slot272:key,owner:p.id,day,name:slot.label.slice(0,54),minute:m,span:1,lead:0,memo:[label,desc].filter(Boolean).join(' · ').slice(0,240),sent:0,repeat:0,omit:[],end:0,place232:place?.id||''});
  if(!exists)book.events.push(item);
  saveTimer=40;back();toast('Reminder set · '+short227(day)+' · '+plannerClock227(m/60))
 }
 const links=`<div class="flex">${remove}${place?btn('Map',()=>openMap(place.id),'small',false,'map'):''}</div>`+(e?linkNote228(e.clip,e,day):'');
 return panel('Reminder',long227(day),details+fields+links,btn('Cancel',back)+btn('Save reminder',save,'primary grow',false,'check'),'narrow book227','clock')
}
function openPlanning272(day=G.day,tab='week'){show('planning272',{day,tab})}
function planningLink272(){
 const t=G.task;
 return tile('calendar','Planning',t?esc(t.n)+' · Itinerary':campaign273()?'Schedule, reminders and requests':'Schedule, reminders and meetups',()=>openPlanning272())
}
V.planning272=o=>{
 const tabs272={week:'My week',alerts:'Reminders'};if(campaign273())tabs272.requests='Requests';
 const tab=own(tabs272,o.tab)?o.tab:'week',day=o.day=cl(o.day||G.day,G.day,Math.min(100000,G.day+6));
 const top=tabs(tabs272,tab,k=>{o.tab=k;redraw()});
 let body='';
 if(tab==='alerts'){
  const list=upcoming272();
  body=`<div class="between"><h3>Upcoming alerts</h3>${btn('Add alert',()=>show('entry227',{day,alert272:true}),'small',false,'plus')}</div>`;
  body+='<div class="stack">'+list.map(({date,t,at})=>tile('clock',esc(t.name),short227(forDay(at))+' · '+plannerClock227(at)+(t.place232&&L[t.place232]?' · '+esc(L[t.place232].n):''),()=>show('entry227',{id:t.id,day:date}))).join('')+'</div>';
  if(!list.length)body+=`<div class="empty272">${ic('clock',31)}<b>No reminders set</b><p>Choose Remind me beside a shift or appointment, or add an alert to a personal event.</p></div>`;
  if(G.messages.some(m=>m.entry227))body+=btn('Calendar messages',()=>show('thread',{from:'Calendar'}),'fill',false,'mail')
 }else if(tab==='requests')body=requests273();
 else{
  const days272=Array.from({length:Math.min(7,100001-G.day)},(_,i)=>G.day+i);
  const strip=days272.map(d=>`<button aria-label="${long227(d)}" aria-pressed="${d===day}" ${action(()=>{o.day=d;redraw(true)})}><small>${days[(d-1)%7].slice(0,3)}</small><b>${date227(d).getUTCDate()}</b></button>`).join('');
  body=`<div class="week272">${strip}</div><div class="agenda227"><h3>${day===G.day?'Today · ':''}${short227(day,true)}</h3>${btn('Add event',()=>show('entry227',{day}),'small',false,'plus')}</div>`;
  body+=agenda227(day).map(t=>calendarRow(t,day)).join('')||'<p>Nothing scheduled.</p>';
  body+=`<div class="flex social272">${btn('Meetups',()=>show('plans'),'small grow',false,'people')}${btn('Pass time',()=>show('wait'),'small grow',false,'clock')}</div>`
 }
 const job=G.task&&tab!=='alerts'?routeLink273():'';
 return panel('Planning',esc(p.f.name)+' · '+plannerClock227(G.h),top+job+body,btn('Back',back)+btn('Calendar',()=>ui.at(-2)?.id==='calendar'?(ui.at(-2).arg.day=day,back()):show('calendar',{day}),'grow',false,'calendar'),'narrow book227 planner272','calendar')
};
