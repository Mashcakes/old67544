function planningLink272(){
 return tile('calendar','Planner',G.task?esc(G.task.n)+' · Itinerary':campaign273()?'Time blocks, travel and requests':'Time blocks, tasks and travel',()=>openPlanning272())
}
const go308=(name,fn,k='',cls='',more='')=>`<button class="${cls}" ${action(fn)} ${more}>${k?ic(k,16):''}${name}</button>`;
function bar308(u,title,extra=''){
 return `<header class="bar308">${ui.length>1?key305('back','Back',back):''}<strong>${title}</strong>${extra}${!u.pc?key305('close','Close',closeAll,'',17):''}</header>`
}
function opening308(day,source='',at){show('fit308',{day,source,at})}
function week308(o){
 const today=G.day;
 return `<div class="week308">${Array.from({length:Math.min(7,100001-today)},(_,i)=>{
  const d=today+i;
  return `<button aria-label="${long227(d)}" aria-pressed="${o.day===d}" ${action(()=>{o.day=d;redraw()})}><small>${days[(d-1)%7].slice(0,3)}</small><b>${date227(d).getUTCDate()}</b></button>`
 }).join('')}</div>`
}
function meter308(d){
 const {v,free,travel,conflicts}=d,pc=n=>cl((n-v.start)/(v.end-v.start)*100,0,100);
 const stripe=(a,b,k)=>`<i class="${k}" style="left:${pc(a)}%;width:${Math.max(0,pc(b)-pc(a))}%"></i>`;
 const parts=d.fixed.map(r=>stripe(r.depart,r.at,'ride')+stripe(r.at,r.finish,r.kind)).join('');
 const current=d.nowMinute>=v.start&&d.nowMinute<v.end?`<em style="left:${pc(d.nowMinute)}%"></em>`:'';
 return `<div class="meter308"><div><b>${length308(free)} free</b><small>${conflicts?'<strong>'+conflicts+' conflict'+(conflicts===1?'':'s')+'</strong>':travel?length308(travel)+' travel':d.fixed.length+' scheduled'}</small></div><div class="strip308">${parts}${stripe(0,d.nowMinute,'gone')}${current}</div><div><small>${time308(v.start)}</small><small>${time308(v.end)}</small></div></div>`
}
function launch308(r,d){
 const t=r.t;
 if(t.key.startsWith('remind:')||t.key.startsWith('over:'))return t.view();
 const old=alarmFor272(t,d.day);
 if(old)return ask272(t,d.day);
 const minute=Math.max(d.nowMinute+1,Math.max(0,r.depart-(r.trip.mins?0:10)));
 show('alarm272',{day:d.day,slot:stamp272(t),minute:minute<r.to?minute:undefined})
}
function block308(r,d){
 const {day}=d,{t,l,reserve,task}=r;
 const edit=()=>opening308(day,r.source),more=t.view;
 const depart=r.trip.mins&&r.depart>d.nowMinute;
 const route=r.trip.mins?go308(`<span><b>${r.short?'Short by '+length308(r.short):'Leave '+time308(r.depart)}</b> · ${length308(r.trip.mins)} · ${usDistance44(r.trip.meters)}</span>${ic('right',12)}`,()=>openMap(l.id),d.v.mode==='walk'?'people':'car','trip308'+(r.short?' warn308':'')):'';
 const key=t.key,personal=key.startsWith('remind:'),showAlert=personal||/^(shift|parole|class\d|social:|night|team|fixture|casting|concert|fest297:|happening|event|elective|trial140|cheer128|league141)/.test(key);
 const note=task?'Due '+time308(r.from):r.shift?'Clock in by '+time308(r.to):l?.n||t.info;
 const tools=(reserve?go308('Move',edit):'')+(task?go308('Done',()=>check291(task,day),'check'):'')+(!r.past&&showAlert&&t.to>now()?go308('Alert',()=>launch308(r,d),'clock'):'')+(l?go308('Map',()=>openMap(l.id),'pin'):'')+(depart&&day===G.day&&canWaitHere()?go308('Wait',()=>waitForTime((r.depart-G.h*60)/60)):'');
 return route+`<div class="block308 ${r.kind}${r.past?' past308':''}"><time>${time308(r.at)}<small>${length308(r.len)}</small></time><div><button class="title308" ${action(more)}>${ic(t.icon,17)}<span><b>${esc(t.label)}</b><small>${esc(note)}</small></span>${ic('right',14)}</button>${r.short&&!r.trip.mins?'<small class="warn308">Overlaps by '+length308(r.short)+'</small>':''}${tools?'<div class="row308">'+tools+'</div>':''}</div></div>`
}
function candidate308(r,d){
 const note=r.task?'Due '+time308(r.from):r.shift?'4h · Start '+time308(r.from)+' – '+time308(r.to):r.t.key==='parole'?'Before midnight':time308(r.from)+' · '+length308(r.len);
 return `<div class="candidate308 ${r.kind}"><button class="title308" ${action(r.t.view)}>${ic(r.t.icon,19)}<span><b>${esc(r.t.label)}</b><small>${note}${r.l?' · '+esc(r.l.n):''}</small></span></button>${go308('Plan',()=>opening308(d.day,r.source),'plus','add308','aria-label="Plan '+esc(r.t.label)+'"')}</div>`
}
function timeline308(d,o){
 const proposals=d.choose.slice(0,2),more=d.choose.length>2?go308('View all',()=>{o.tab='queue';redraw()},'','text308'):'';
 const free=d.gaps.filter(([a,b])=>b-a>=15).sort((a,b)=>(b[1]-b[0])-(a[1]-a[0])).slice(0,d.fixed.length?3:1);
 const rows=d.fixed.map(r=>[r.at,block308(r,d)]);
 for(const [a,b] of free){
  const start=Math.ceil(a/5)*5;
  rows.push([a,go308(`<span>${time308(start)} – ${time308(b)}</span><strong>${length308(b-start)} open</strong>${ic('plus',15)}`,()=>opening308(d.day,'',start),'','gap308')])
 }
 const line=rows.sort((a,b)=>a[0]-b[0]).map(r=>r[1]).join('');
 return `<div class="split308"><div>${meter308(d)}<div class="sub308"><b>Timeline</b>${go308('Find time',()=>opening308(d.day),'plus','text308')}</div>${line||'<p class="soft308">No time left in this planning window. Pick a later day or extend your hours.</p>'}</div><div>${proposals.length?`<div class="sub308"><b>To plan · ${d.choose.length}</b>${more}</div>${proposals.map(r=>candidate308(r,d)).join('')}`:''}<div class="sub308"><b>Quick add</b></div><div class="short308">${go308('Reminder',()=>show('entry227',{task291:true,day:d.day}),'check')}${go308('Meetup',()=>show('plans'),'people')}${go308('Event',()=>show('entry227',{day:d.day}),'calendar')}</div></div></div>`
}
function queue308(d){
 const rows=d.choose.map(r=>candidate308(r,d)).join('');
 const label=handUnit().model.os==='droid'&&!workspace83()?'Tasks':'Reminders';
 return `<div class="sub308"><b>Unscheduled</b>${go308('New reminder',()=>show('entry227',{day:d.day,task291:true}),'plus','text308')}</div>${rows||'<p class="soft308">No tasks or shifts left to plan for this date.</p>'}<div class="sub308"><b>Open in</b></div><div class="short308">${go308(label,()=>show('lists291',{day:d.day}),'check')}${go308('Calendar',()=>show('calendar',{day:d.day}),'calendar')}${go308('Meetups',()=>show('plans'),'people')}</div>`
}
function alerts308(d){
 const list=upcoming272(),next=next292();
 const rows=list.map(({t,date,at})=>go308(`<span><b>${esc(t.name)}</b><small>${stamp232(at)} · ${t.bell306?.enabled?'Clock alarm':t.task291?'Reminder':'Calendar'}</small></span>${ic('right',16)}`,()=>show('entry227',{id:t.id,day:date}),t.bell306?.enabled?'clock':'calendar','title308 alert308')).join('');
 const alarm=go308(`<span><b>Clock</b><small>${esc(handUnit().model.n)} · ${next?stamp232(next.at):'No alarm set'}</small></span>${ic('right',16)}`,()=>show('phone',{app151:'Clock'}),'clock','title308 alert308');
 return `<div class="sub308"><b>On your phone</b></div>${alarm}<div class="sub308"><b>Upcoming alerts</b></div>${rows||'<p class="soft308">No upcoming alerts. Add one from a shift, event or reminder.</p>'}<div class="short308">${go308('Reminders',()=>show('lists291',{day:d.day}),'check')}${go308('Calendar',()=>show('calendar',{day:d.day}),'calendar')}${G.messages.some(m=>m.entry227)?go308('Receipts',()=>show('thread',{from:'Calendar'}),'mail'):''}</div>`
}
V.planning272=o=>{
 const u=client305(o),day=o.day=cl(o.day||G.day,G.day,Math.min(100000,G.day+6)),d=plan308(day);
 const tab=o.tab==='requests'&&!campaign273()?'week':o.tab||'week';
 if(tab==='requests')return panel('Planner','Requests · '+esc(p.f.name),(G.task?routeLink273():'')+requests273(),btn('Timeline',()=>{o.tab='week';redraw()},'grow',false,'calendar')+btn('Back',back),'narrow book227 planner272','calendar');
 const why=power305(u);if(why&&ui.some(t=>t.id==='phone'||t.id==='computer'))return why;
 const items=[['week','calendar','Timeline'],['queue','check','To plan'],['alerts','clock','Alerts']];
 if(campaign273())items.push(['requests','job','Requests']);
 const nav=items.map(([id,k,n])=>go308(`<span>${n}</span>${id==='queue'&&d.choose.length?`<i>${d.choose.length}</i>`:''}`,()=>{o.tab=id;redraw()},k,'','aria-pressed="'+(id===tab)+'"')).join('');
 const title=day===G.day?'Today':day===G.day+1?'Tomorrow':days[(day-1)%7];
 const tools=key305('calendar','Open Calendar',()=>show('calendar',{day}))+key305('gear','Planner settings',()=>show('prefs308'));
 const heading=tab==='alerts'?'':`<div class="stamp308"><h2>${title}</h2><small>${short227(day,true)}</small></div>${week308(o)}`;
 const body=tab==='alerts'?alerts308(d):tab==='queue'?queue308(d):timeline308(d,o);
 return frame305(u,'day308',bar308(u,'Planner',tools)+`<div class="scroll305"><div class="pad308">${heading}${body}</div></div><nav class="tabs308">${nav}</nav>`)
};
function pref308(name,id,m){return `<label>${name}<input type="time" id="${id}308" value="${clock(m/60)}"></label>`}
V.prefs308=o=>{
 const u=client305(o),v=diary308(),mode=o.mode??=v.mode;
 const set=s=>{o.mode=s;for(const el of $('panel').querySelectorAll('[data-mode308]'))el.setAttribute('aria-pressed',String(s===el.dataset.mode308))};
 const modes=['walk','drive'].map(k=>go308(k==='walk'?'Walk':'Drive',()=>set(k),k==='walk'?'people':'car','','data-mode308="'+k+'" aria-pressed="'+(mode===k)+'"')).join('');
 const save=()=>{
  const start=$('from308').valueAsNumber/60000,end=$('to308').valueAsNumber/60000;
  if(!(start>=0&&end<=1439&&end-start>=60))return $('warn308').textContent='Allow at least one hour, ending on the same day.';
  Object.assign(v,{mode:o.mode,start,end,buffer:+$('pad308').value});saveTimer=38;back()
 };
 return frame305(u,'day308',bar308(u,'Planner settings')+`<div class="scroll305"><div class="pad308 form308"><h2>${esc(shortName(p))}’s day</h2><p>Planner looks for openings in these hours. Your actual shifts and deadlines stay in Calendar.</p><div class="pair308">${pref308('Starts','from',v.start)}${pref308('Ends','to',v.end)}</div><h3>Travel estimates</h3><div class="switch308">${modes}</div><label>Extra time per trip<select id="pad308">${[0,5,10,15,20,30,45,60].map(m=>`<option value="${m}" ${v.buffer===m?'selected':''}>${m?m+' min':'None'}</option>`).join('')}</select></label><p>Today starts at your location. Future days start at home. Estimates use the route, city clock and current weather. Allow more time for rush hour or parking.</p><p id="warn308" role="status"></p></div></div><footer>${go308('Save settings',save,'check','save308')}</footer>`)
};
V.fit308=o=>{
 const u=client305(o),day=o.day,d=plan308(day,o.source),item=o.source&&d.items.find(x=>x.source===o.source),l=item?.l||place232(o.place),old=item?.reserve;
 if(o.source&&!item)return panel('Plan changed','',btn('Back to Planner',back,'fill'));
 const fixed=item&&!item.task,name=item?item.t.label:l?'Visit '+l.n:'Focus time';
 const len=fixed?item.len:o.len??=old?.len||30;
 const gaps=openings308(d,item||{l},len),fits=m=>gaps.find(g=>Number.isFinite(m)&&m>=g.lo&&m<=g.hi);
 const at=fits(o.at)?o.at:fits(old?.at)?old.at:gaps[0]?.at;
 const mode=d.v.mode==='walk'?'Walk':'Drive',label=item?.task?'Due at '+time308(item.from):item?.shift?'Start '+time308(item.from)+' – '+time308(item.to):fixed?time308(item.from)+' – '+time308(item.to):'Add to Calendar';
 const choices=fixed?'':`<div class="switch308">${[15,30,60,90,120].map(k=>go308(length308(k),()=>{o.len=k;redraw(true)},'','','aria-pressed="'+(k===len)+'"')).join('')}</div>`;
 const update=m=>{
  const match=fits(m);o.at=m;
  for(const el of $('panel').querySelectorAll('[data-slot308]'))el.setAttribute('aria-pressed',String(+el.dataset.slot308===m));
  $('warn308').textContent=match?item?.task&&m+len>item.from?'This ends after the reminder is due.':'':'Choose an opening that leaves enough travel time.';
  $('preview308').textContent=match?summary(m,match):''
 };
 const summary=(m,match)=>'Ends '+time308(m+len)+(match.before.mins?' · '+mode+' '+length308(match.before.mins)+' · Leave '+time308(m-match.before.mins):'');
 const remove=()=>{d.v.blocks=d.v.blocks.filter(r=>r!==old);saveTimer=39;back()};
 const save=()=>{
  const m=$('start308').valueAsNumber/60000;if(!fits(m))return update(m);
  if(!item)return replace('entry227',{day,name,place232:l?.id||'',inputs227:{what227:name,day227:iso227(day),hour227:clock(m/60),span227:String(len),lead227:'0'}});
  const list=d.v.blocks.filter(r=>r!==old&&r.day>=G.day);
  if(list.length>=96)return $('warn308').textContent='Free up a time block first.';
  list.push({source:item.source,day,at:m,len});d.v.blocks=list;saveTimer=38;
  const parent=ui.at(-2);if(parent?.id==='planning272')parent.arg.tab='week';back();toast('Time reserved · '+time308(m),'var(--green)')
 };
 const chips=gaps.map(g=>go308(`<b>${time308(g.at)}</b><small>${g.hi>g.at?'Start by '+time308(g.hi):length308(len)}</small>`,()=>{$('start308').value=clock(g.at/60);update(g.at)},'','','data-slot308="'+g.at+'" aria-pressed="'+(at===g.at)+'"')).join('');
 const slots=gaps.length?`<div class="slots308">${chips}</div><label>Start time<input id="start308" type="time" value="${clock(at/60)}" ${change((_,el)=>update(el.valueAsNumber/60000))}></label><p id="preview308">${summary(at,fits(at))}</p>`:`<p>No opening fits this length and travel time. Try changing your hours or freeing a block.</p>${go308('Planner settings',()=>show('prefs308'),'gear','text308')}${!item&&day<G.day+6&&day<100000?go308('Try tomorrow',()=>{o.day++;o.at=null;redraw()},'calendar','text308'):''}`;
 const foot=(old?go308('Unplan',remove,'','remove308'):'')+(gaps.length?go308(item?'Reserve time':'Continue in Calendar',save,item?'check':'calendar','save308'):'');
 return frame305(u,'day308',bar308(u,'Find time')+`<div class="scroll305"><div class="pad308 form308"><small>${long227(day)}</small><h2>${esc(name)}</h2><p>${label}${l?' · '+esc(l.n):''}</p><h3>Duration · ${length308(len)}</h3>${choices}<h3>Available starts</h3>${slots}<p id="warn308" role="status">${gaps.length&&item?.task&&at+len>item.from?'This ends after the reminder is due.':''}</p>${item?'<small>A time block is just for planning. It won’t start work, complete a task or set an alarm.</small>':''}</div></div>${foot?`<footer>${foot}</footer>`:''}`)
};
