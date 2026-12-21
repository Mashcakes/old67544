const duty307={shift:'Every scheduled shift',parole:'Every required check-in',class0:'Every morning lecture',class1:'Every afternoon seminar',class2:'Every evening lab',team:'Every team match',elective:'Every elective day'};
const templates307={
 commute:['Commute','Leave for work',1,2,30],
 pay:['Payday','Check direct deposit',1,9,0],
 bill:['Monthly bill','Pay monthly bill',0,4,60],
 refill:['Health','Take medication',0,1,0],
 family:['Family','School pickup',3,11,15],
 errands:['Shopping','Pick up groceries',2,0,10],
 study:['Study','Review class notes',1,2,5],
 exercise:['Fitness','Go for a run',0,3,10],
 chores:['Housework','Do laundry',0,3,0]
};
function read307(t){
 if(!t.slot272&&!t.request273&&!t.repeat&&own(duty307,t.roster307))return {roster307:t.roster307};
 if(t.task291&&own(templates307,t.type307))return {type307:t.type307};
 return {}
}
const business307=n=>mod(n-1,7)<5&&!office297(n);
function first307(n){
 if(!business307(n))return false;
 const k=date227(n).getUTCDate();
 for(let j=1;j<k;j++)if(business307(n-j))return false;
 return true
}
function compatible307(e,t){return e.owner===p.id&&!!e.roster307&&e.roster307===t.key&&e.place232===(t.l?.id||'')}
// Resolve membership against the same job, roster, holiday and leave rules
// that open the clock-in button. A one-off date wins over the series.
function source307(e,n){
 if(e.owner!==p.id||n<e.day||n<G.day||n>100000||e.omit.includes(n))return;
 const key=e.roster307;
 if(key==='shift'){
  if(!p.job||p.job.id!==e.place232||!workDue50(p,n)||p.job.last===n||familyLeave(p,n)||carryingShift50(p,n))return
 }else if(key==='parole'){
  if(G.parole.free||p!==main())return
 }else if(!enrolled())return;
 const slot=dailySlots(n).find(t=>compatible307(e,t));
 if(!slot||slot.to*60<=day272(n,e.minute)||once307(slot,n))return;
 return slot
}
function nextDuty307(e,from){
 const start=Math.max(from,e.day,G.day);
 for(let d=start;d<=Math.min(100000,start+35);d++)if(source307(e,d))return d;
 return 0
}
function describe307(t,n){
 const slot=source307(t,n);if(!slot)return;
 t.name=slot.label.slice(0,54);t.memo=(duty307[slot.key]+' · '+slot.info).slice(0,240)
}
function scope307(o,e,t,day){
 if(!own(duty307,t.key)||G.diary227.events.some(x=>x!==e&&compatible307(x,t)))return '';
 const all=o.all307??!!e?.roster307;
 const label=t.key==='shift'?'Follows days off, leave and shift swaps at '+(t.l?.n||'this job')+'.':t.key==='parole'?'Skips days you have checked in or been excused.':'Follows the campus schedule, including days off.';
 return `<div class="inputs227 scope307"><label>Repeat<select id="scope307" ${change(s=>o.all307=s==='all')}><option value="once" ${all?'':'selected'}>Only ${short227(day)}</option><option value="all" ${all?'selected':''}>${duty307[t.key]}</option></select></label><small>${esc(label)}${e?.roster307?' “Only” changes this date, not the series.':''}</small></div>`
}
function series307(){
 const rows=G.diary227.events.filter(t=>t.roster307&&t.owner===p.id);if(!rows.length)return '';
 return '<h3>Scheduled reminders</h3>'+rows.map(t=>{
  const n=nextDuty307(t,Math.max(t.sent+1,G.day+Number(t.minute<=G.h*60)));
  return tile('clock',esc(t.name),duty307[t.roster307]+' · '+(n?short227(n)+' · '+plannerClock227(t.minute/60):'On hold'),()=>show('entry227',{id:t.id,day:n}))
 }).join('')
}
function types307(o,e,original){
 const routes=o.options307=[];
 if(!original){
  const seen=new Set(),day=e.day;
  for(let n=day;n<=Math.min(day+7,100000);n++)for(const t of dailySlots(n)){
   if(!own(duty307,t.key)||seen.has(t.key)||t.to*60<=now()*60+1||t.key==='parole'&&p!==main())continue;
   routes.push({t,n});seen.add(t.key)
  }
 }
 const agenda=routes.map(({t,n},i)=>`<option value="@${i}">${esc(t.label)} · ${short227(n)}</option>`).join('');
 const kinds=Object.entries(templates307).map(([k,[name]])=>`<option value="${k}" ${k===e.type307?'selected':''}>${name}</option>`).join('');
 return `<label class="type307">Reminder type<select id="type307"><option value="">Custom</option>${agenda?`<optgroup label="From your schedule">${agenda}</optgroup>`:''}<optgroup label="Routines">${kinds}</optgroup></select></label>`
}
function apply307(el,draft,sync){
 const id=el.value,o=current().arg;
 if(id.startsWith('@')){
  const {t,n}=o.options307[+id.slice(1)],old=alarmFor272(t,n);
  return replace('alarm272',{slot:stamp272(t),day:n,id:old?.id,all307:old?!!old.roster307:true})
 }
 const old=templates307[draft.type307||o.edit?.type307];draft.type307=id;
 const set=(k,v)=>draft[k]=$(k).value=String(v);
 const [,name,list,repeat,lead]=templates307[id]||['','',0,0,0];
 if(!$('what227').value||$('what227').value===old?.[1])set('what227',name);
 set('list291',list);set('repeat227',repeat);set('lead227',lead);
 let day=parse227($('day227').value);
 if(day&&repeat===2&&mod(day-1,7)>4)set('day227',iso227(day+7-mod(day-1,7)));
 if(day===G.day&&$('hour227').valueAsNumber/60000<=G.h*60+lead&&!o.id){
  const m=Math.ceil((G.h*60+lead+5)/5)*5;
  if(m<1440)set('hour227',clock(m/60));else set('day227',iso227(G.day+1))
 }
 sync()
}
