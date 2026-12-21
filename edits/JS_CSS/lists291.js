function check291(t,n){
 if(!t.task291||!G.diary227.events.includes(t))return;
 const done=t.done291.includes(n);
 if(done)t.done291=t.done291.filter(d=>d!==n);
 else if(occurs227(t,n)){t.done291.push(n);t.done291=t.done291.slice(-96)}else return;
 saveTimer=38;hudTimer=0;redraw(true);if(!done)Sound.play('ok')
}
function tasks291(){
 const active=[],history=[];
 for(const t of G.diary227.events){
  if(!t.task291)continue;
  for(const d of t.done291)history.push({t,d});
  if(!t.repeat){if(occurs227(t,t.day))active.push({t,d:t.day});continue}
  // Carry the latest missed occurrence forward without creating a queue
  // of hundreds of old reminders after a long absence.
  const last=Math.min(G.day-1,t.end||100000);
  for(let d=last;d>=Math.max(1,t.day,last-366);d--){
   if(t.done291.includes(d))break;
   if(occurs227(t,d)){active.push({t,d});break}
  }
  if(occurs227(t,G.day))active.push({t,d:G.day});
  else{const d=nextDate227(t,G.day+1);if(d>G.day&&occurs227(t,d))active.push({t,d})}
 }
 active.sort((a,b)=>a.d-b.d||+b.t.high291-+a.t.high291||a.t.minute-b.t.minute);
 history.sort((a,b)=>b.d-a.d||b.t.minute-a.t.minute);
 return {active,history}
}
function tools291(day){
 return `<div class="tools291">${btn('New reminder',()=>show('entry227',{day,task291:true}),'small',false,'plus')}${btn('Lists',()=>show('lists291',{day}),'small',false,'check')}</div>`
}
V.lists291=o=>{
 const u=handUnit(!!workspace83()),fruit=osOf43(u)==='fruit';
 const {active,history}=tasks291(),today=active.filter(r=>r.d<=G.day),flagged=active.filter(r=>r.t.high291);
 const tab=o.tab||'All',sets={All:active,Today:today,Flagged:flagged,Done:history},done=tab==='Done';
 const top=Object.entries(sets).map(([k,v],i)=>`<button aria-pressed="${k===tab}" style="--c:${['#55acfb','#ff9772','#ffc14f','#67d8b5'][i]}" ${action(()=>{o.tab=k;o.page=0;redraw()})}><span>${ic(['folder','calendar','flag','check'][i],17)}<b>${v.length}</b></span>${k}</button>`).join('');
 const filter=select('List',o.list??-1,{'-1':'All lists',...listNames291},v=>{o.list=+v;o.page=0;redraw()});
 const rows=sets[tab].filter(({t})=>!(o.list>=0)||t.list291===o.list),page=Math.min(o.page||0,Math.max(0,Math.ceil(rows.length/18)-1));
 const body=rows.slice(18*page,18*page+18).map(({t,d})=>{
  const date=d===G.day?'Today':d===G.day+1?'Tomorrow':short227(d,date227(d).getUTCFullYear()!==date227(G.day).getUTCFullYear());
  const overdue=!done&&(d-1)*24+t.minute/60<now(),where=place232(t.place232);
  const text=[listNames291[t.list291],where?.n,t.repeat?pattern291(t):'',t.lead<0?'Silent':''].filter(Boolean).join(' · ');
  const detail=()=>show('entry227',{id:t.id,day:d});
  return `<div class="todo291 ${done?'done291':''}"><button class="mark291" aria-label="${done?'Reopen':'Complete'} ${esc(t.name)}" ${action(()=>check291(t,d))}><i>${done?ic('check',14):''}</i></button><button ${action(detail)}><b>${t.high291?'<em>!</em> ':''}${esc(t.name)}</b>${t.memo?`<small>${esc(t.memo)}</small>`:''}<span class="${overdue?'late291':''}">${date} · ${deviceTime237(t.minute/60,u)}</span><small>${esc(text)}</small></button>${where?`<button aria-label="Map ${esc(where.n)}" ${action(()=>openMap(where.id))}>${ic('pin',18)}</button>`:ic('right',15)}</div>`
 }).join('');
 const more=rows.length>18?`<div class="between">${btn('Previous',()=>{o.page=page-1;redraw()},'small',!page)}${page+1} / ${Math.ceil(rows.length/18)}${btn('Next',()=>{o.page=page+1;redraw()},'small',rows.length<=(page+1)*18)}</div>`:'';
 const empty=`<div class="quiet291">${ic(done?'check':'calendar',27)}<b>${done?'Nothing completed yet':tab==='Today'?'All caught up':'No reminders here'}</b><p>${done?'Completed reminders can be reopened.':'Add a reminder with a date, time or place.'}</p></div>`;
 const title=fruit?'Reminders':'Tasks',next=()=>show('entry227',{task291:true,day:o.day||G.day,list291:Math.max(0,o.list||0)});
 return panel(title,dateLabel237(G.day,u)+' · Household',`<div class="tasks291 ${fruit?'':'arc291'}"><div class="smart291">${top}</div><div class="choose291">${filter}</div>${body||empty}${more}</div>`,btn('Back',back)+btn('Planning',()=>openPlanning272(G.day,'alerts'),'small')+btn('New reminder',next,'primary grow',false,'plus'),'narrow book227','check')
};
