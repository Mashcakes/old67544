function addEvents227(n,add){
 for(const t of G.diary227.events){
  const open=()=>show('entry227',{id:t.id,day:n}),id=place232(t.place232)?.id||'';
  if(occurs227(t,n)){
   const details=[t.repeat?repeat227[t.repeat]:'',placeLine232(t),t.memo].filter(Boolean);
   add('remind:'+t.id,t.name,t.clip?'file':'calendar',t.minute/60,(t.minute+t.span)/60,details.join(' · ')||'Personal event',open,id,'personal227')
  }
  if(t.minute+t.span>1440&&occurs227(t,n-1))add('over:'+t.id,t.name,'calendar',0,(t.minute+t.span-1440)/60,'From '+short227(n-1),()=>show('entry227',{id:t.id,day:n-1}),id,'personal227')
 }
}
function agenda227(n){
 const b=nextBirthday227();let rows=[];
 if(n>=G.day&&n<=G.day+7)rows=dailySlots(n);
 else{
  const start=(n-1)*24;
  addEvents227(n,(key,label,icon,a,z,info,view,l,kind)=>rows.push({key,label,icon,from:start+a,to:start+z,info,view,l:place232(l),kind}));
  if(n>=G.day&&G.flags.aging&&(n===b||!G.diary227.annual&&n>b&&mod(n-b,28)===0))rows.push({key:'birthday',kind:'social',label:'Your birthday',icon:'star',info:'Household',from:start,to:start+24,view:()=>show('life',{tab:'mind'})});
  if(n>G.day&&G.preg?.due===n)rows.push({key:'family',kind:'social',label:'Family arrival',icon:'baby',info:'Expected',from:start,to:start+24,view:()=>show('house')});
  if(n<G.day)for(const m of p.mem)if(m.day===n)rows.push({key:'memory',kind:'memory227',label:m.t,icon:'book',info:'Journal',from:start+m.h,to:start+m.h,view:()=>show('life',{tab:'mind'})});
  rows.sort((a,b)=>a.from-b.from)
 }
 return rows
}
const plannerClock227=h=>handUnit(!!workspace83()).data.clock170?clock(h):usClock44(h);
function nextDate227(t,from=G.day){
 if(!t.repeat)return t.day;
 const first=Math.max(from,t.day),last=t.end||100000;
 if(t.repeat>=4){
  const a=date227(t.day),b=date227(first),step=t.repeat===4?1:12;
  const m=(b.getUTCFullYear()-a.getUTCFullYear())*12+(step===1?b.getUTCMonth()-a.getUTCMonth():0);
  for(let i=0;i<=t.omit.length+1;i++){
   const d=shift227(t.day,m+i*step);if(d>last)break;
   if(d>=first&&occurs227(t,d)&&(d-1)*24+(t.minute+t.span)/60>now())return d
  }
 }else for(let d=first;d<=Math.min(last,first+7*(t.omit.length+2));d++)if(occurs227(t,d)&&(d-1)*24+(t.minute+t.span)/60>now())return d;
 return t.day
}
function calendarScreen(o){
 const data=G.diary227,n=cl(o.day||G.day,1,100000),v=date227(n),m=v.getUTCMonth(),y=v.getUTCFullYear(),week=data.week;
 const today=G.day,first=ordinal227(y,m,1),last=ordinal227(y,m+1,0),base=week?n:first,sun=Number(data.sunday);
 const top=base-mod(base-1+sun,7),count=week?7:Math.ceil((last-top+1)/7)*7,cache=new Map();
 const jump=d=>{o.day=cl(d,1,100000);redraw(true)};
 const slots=d=>{if(!cache.has(d))cache.set(d,agenda227(d));return cache.get(d)};
 const turn=i=>week?n+i*7:shift227(n,i);
 const arrow=i=>`<button type="button" aria-label="${i<0?'Previous':'Next'} ${week?'week':'month'}" ${action(()=>jump(turn(i)))} ${i<0?top<=1?'disabled':'':top+count>100000?'disabled':''}>${icon190(i<0?'prev':'next',19)}</button>`;
 let grid='';
 for(let j=0;j<7;j++)grid+=`<small>${days[mod(j-sun,7)].slice(0,3)}</small>`;
 for(let j=0;j<count;j++){
  const d=top+j;if(d<1||d>100000){grid+='<span></span>';continue}
  const items=slots(d),dots=[...new Set(items.map(t=>t.kind))].slice(0,3);
  grid+=`<button type="button" aria-label="${long227(d)}, ${items.length} ${items.length===1?'event':'events'}" ${action(()=>jump(d))} ${d===today?'aria-current="date"':''} aria-pressed="${d===n}" class="day227 ${!week&&(d<first||d>last)?'out227':''}"><b>${date227(d).getUTCDate()}</b><span>${dots.map(k=>`<i class="${k}"></i>`).join('')}</span></button>`
 }
 const change=key=>{data[key]=!data[key];saveTimer=38;redraw(true)};
 const tools=`<div class="bar227">${arrow(-1)}<strong>${months227[m]} <em>${y}</em></strong>${arrow(1)}<button class="back227" ${action(()=>jump(today))}>Today</button><button aria-label="Show ${week?'month':'week'}" title="Show ${week?'month':'week'}" ${action(()=>change('week'))}>${week?ic('calendar',17):icon190('stack',17)}</button></div>`;
 const night=n===today?nightLedger():null;
 const end=night?.costs?`<button class="night-link" ${action(()=>show('bank'))}>${ic('money',19)}<span><b>Tonight’s bills · ${money(night.costs)}</b><small>${night.net>=0?money(night.net)+' projected cash':money(-night.net)+' cash shortfall'} after automatic payments</small></span>${ic('right',16)}</button>`:'';
 const dayLabel=(n===today?'Today':n===today+1?'Tomorrow':days[mod(n-1,7)])+', '+short227(n);
 const birth=G.flags.aging?`<small>${ic('star',13)} Next birthday · ${short227(nextBirthday227(),true)}</small>`:'';
 const detail=`<div class="agenda227"><h3>${dayLabel}</h3>${n>=today?btn('Add event',()=>show('entry227',{day:n}),'small',false,'plus'):tag('Journal')}</div>`;
 const extra=n>today+7?'<p>City schedules appear a week in advance. You can plan personal events now.</p>':'';
 const content=`<section class="month227">${tools}<div class="dates227">${grid}</div></section>${detail}${slots(n).map(t=>calendarRow(t,n)).join('')||(!extra?'<p>'+(n<today?'No saved entries.':'Nothing scheduled.')+'</p>':'')}${extra}${end}<div class="tail227">${birth}<button ${action(()=>show('dateSettings227',{day:n}))} aria-label="Calendar settings">${ic('gear',16)} Settings</button></div>`;
 const foot=btn('Plans',()=>show('plans'),'grow',false,'people')+btn('Pass time',()=>show('wait'),'grow',false,'clock');
 return panel('Calendar',short227(today,true)+' · '+plannerClock227(G.h),content,foot,'narrow book227','calendar')
}
V.dateSettings227=o=>{
 const a=G.diary227;
 const jump=()=>{const n=parse227($('jump227').value);if(!n)return toast('Choose a date in this city’s calendar.');ui.at(-2).arg.day=n;back()};
 const mode=(label,k,on,off)=>tile(k==='annual'?'star':'calendar',label,a[k]?on:off,()=>{if(k==='annual'){
  for(const actor of people()){const b=actor.bio;b.ageDays=Math.floor(cl(b.ageDays/(a.annual?365:28),0,.999)*(a.annual?28:365))}
 }a[k]=!a[k];saveTimer=38;redraw(true)},tag('Change'));
 return panel('Calendar settings','Household calendar',`<div class="stack inputs227"><label>Go to date<input type="date" min="${iso227(1)}" max="${iso227(100000)}" id="jump227" value="${iso227(o.day)}"></label>${btn('Go to date',jump,'fill')}${mode('Week starts on','sunday','Sunday','Monday')}${mode('Calendar view','week','One week','Whole month')}${G.flags.aging?mode('Adult birthdays','annual','Once per calendar year','Every 28 city days'):''}</div><p>Birthday changes preserve progress toward the next birthday. They don’t change school, bills or family leave.</p>`,btn('Done',back,'fill primary'),'narrow','calendar')
};
function openEntry227(o){
 const data=G.diary227,original=data.events.find(t=>t.id===o.id),after=Math.ceil((G.h*60+15)/15)*15;
 if(o.id&&!original)return panel('Calendar','Event removed','<p>This event is no longer on the household calendar.</p>',btn('Back',back),'narrow','calendar');
 const n=Math.max(G.day,o.day||G.day),one=!!(o.one232&&original?.repeat);
 const e=o.edit??={...(original||{name:o.name||'',memo:o.memo||'',day:n+Number(n===G.day&&after>=1440),minute:n===G.day&&after<1440?after:540,lead:10,repeat:0,span:30,end:0,clip:o.clip||0})};
 if(original)e.clip=original.clip;
 function close(d){const prev=ui.at(-2);if(prev?.id==='calendar')prev.arg.day=d;saveTimer=37;hudTimer=0;back()}
 const err=message=>{const el=$('error227');el.hidden=false;el.textContent=message;el.scrollIntoView({block:'nearest'})};
 function save(force=false){
  const el=id=>$(id+'227'),day=parse227(el('day').value),hour=el('hour').valueAsNumber/60000,when=(day-1)*24+hour/60;
  const name=el('what').value.trim(),memo=el('info').value.trim(),lead=Number(el('lead').value),span=Number(el('span').value),repeat=Number(el('repeat').value),end=repeat&&el('until').value?parse227(el('until').value):0;
  if(!name)return err('Enter an event name.');
  if(!day||!Number.isInteger(hour)||when<=now()&&(one||!(original?.day===day&&(repeat||original.minute===hour))))return err('Choose a date and start time in the future.');
  if((!original||one)&&data.events.length>=96)return err('Delete an old entry to make room.');
  if(one&&(!occurs227(original,o.day)||repeat))return err('This date has changed. Reopen it in Calendar.');
  if(repeat&&el('until').value&&end<day)return err('End date must be on or after the first event.');
  if(repeat===2&&mod(day-1,7)>=5)return err('Choose a weekday to start this series.');
  const entry={id:one?data.serial+1:original?.id||data.serial+1,name,memo,day,minute:hour,lead,span,repeat,end,place232:place232(e.place232)?.id||'',clip:jot228(e.clip)?e.clip:0,omit:repeat?original?.omit||[]:[],sent:original?.sent||0,owner:original?.owner||p.id};
  const next=nextDate227(entry),selected=original&&occurs227(entry,o.day)?o.day:next;
  if(!force){
   // Check the next week of a series and the far side of midnight, but
   // don't count this event's own continuation as an overlap.
   const limit=repeat?Math.max(next,G.day+7):next;
   for(let d=next;d<=limit;d++){
    if(!occurs227(entry,d))continue;
    const start=(d-1)*24+hour/60,stop=start+span/60;
    const list=agenda227(d).concat(hour+span>1440?agenda227(d+1):[]);
    const clash=list.find(t=>{
     if(t.key==='birthday'||t.key==='memory')return false;
     if(t.key==='remind:'+e.id||t.key==='over:'+e.id){
      const instance=forDay(t.from)-Number(t.key.startsWith('over:'));
      if(!one||instance===o.day)return false
     }
     return conflicts232(t,start,stop)
    });
    if(clash){const warn=el('overlap');warn.hidden=false;warn.querySelector('span').textContent=short227(d)+' · Overlaps '+clash.label+'.';warn.scrollIntoView({block:'nearest'});return}
   }
  }
  const alert=(next-1)*24+(hour-lead)/60;
  if(original&&alert>now()&&(original.minute!==hour||original.lead!==lead||original.day!==day))entry.sent=Math.min(entry.sent,next-1);
  if(one){
   // Commit the exception and replacement together, never on Cancel or conflict.
   if(!skip232(original,o.day))return;
   entry.sent=original.sent>=o.day&&alert<=now()?day:0;
   for(const m of G.messages)if(m.entry227===original.id&&m.date227===o.day&&m.meta232)m.meta232.moved=entry.id
  }
  data.serial=Math.max(data.serial,entry.id);
  const target=original&&!one?original:entry;
  if(target===entry)data.events.push(entry);else Object.assign(original,entry);
  if(lead>0&&alert+lead/60>now()&&alert<=now()&&entry.sent<next&&occurs227(entry,next))notice227(target,next,now());
  close(selected);toast('Saved · '+short227(selected),'var(--green)')
 }
 const select=(key,label,opts,val)=>`<label>${label}<select id="${key}227">${opts.map(([k,v])=>`<option value="${k}" ${val===k?'selected':''}>${v}</option>`).join('')}</select></label>`;
 const remove=()=>{const i=data.events.indexOf(original);if(i>=0)data.events.splice(i,1);close(o.day)};
 const omit=()=>{if(skip232(original,o.day))close(o.day)};
 const l=place232(e.place232),where=btn(l?esc(l.n):'Add location',()=>show('venues232'),'fill where232',false,'pin');
 const fields=`<div class="inputs227"><label>Title<input id="what227" maxlength="54" value="${esc(e.name)}" autocomplete="off" placeholder="What’s happening?"></label>
  <div><label>${original?.repeat&&!one?'First date':'Date'}<input id="day227" type="date" min="${iso227(1)}" max="${iso227(100000)}" value="${iso227(e.day)}"></label><label>Starts<input id="hour227" type="time" value="${clock(e.minute/60)}"></label></div>
  <div>${select('span','Duration',[[15,'15 min'],[30,'30 min'],[60,'1 hour'],[90,'1½ hours'],[120,'2 hours'],[240,'4 hours']],e.span)}${select('lead','Alert',leads227.map((k,i)=>[k,['None','At start','10 min before','30 min before','1 hour before','1 day before'][i]]),e.lead)}</div>
  <div ${one?'hidden':''}>${select('repeat','Repeat',repeat227.map((v,i)=>[i,v]),e.repeat)}<label id="ends227" ${e.repeat?'':'hidden'}>Through (optional)<input id="until227" type="date" max="${iso227(100000)}" value="${e.end?iso227(e.end):''}"></label></div>
  ${where}<label>Notes<textarea id="info227" rows="2" maxlength="240">${esc(e.memo)}</textarea></label></div><p>${one?'Other dates in this series won’t change. ':''}Shared with your household. Alerts go to Messages.</p>
  <p class="gold" role="alert" hidden id="error227"></p><div hidden id="overlap227"><span class="gold"></span>${btn('Save anyway',()=>save(true),'small')}</div>`;
 const tools=original?`<div class="flex">${original.repeat?btn('Skip this date',omit,'small'):''}${btn(original.repeat?'Delete series':'Delete event',()=>{confirmBox('Delete '+(original.repeat?'series':'event')+'?',original.name,()=>{back();remove()},'Delete')},'small bad')}</div>`:'';
 return panel(original?'Event details':'New event',long227(original?o.day||e.day:e.day),scope232(o,original)+fields+(one?'':tools),btn('Cancel',back)+btn('Save',()=>save(),'primary grow',false,'check'),'narrow book227','calendar')
}
V.entry227=openEntry227;
function bindEntry227(){
 const draft=current().arg.inputs227??={};
 const sync=()=>{$('ends227').hidden=!Number($('repeat227').value);$('error227').hidden=$('overlap227').hidden=true};
 for(const el of $('panel').querySelectorAll('.inputs227 input,.inputs227 textarea,.inputs227 select')){
  if(own(draft,el.id))el.value=draft[el.id];
  el.oninput=()=>{draft[el.id]=el.value;sync()}
 }
 sync()
}
