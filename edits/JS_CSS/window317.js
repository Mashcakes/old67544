const feeds317=[['Events','#2386de','calendar'],['Reminders','#ed9324','check'],['Work & school','#08a58d','job'],['Appointments','#9b72da','people'],['City & holidays','#e45468','star'],['Clock alarms','#8a94a5','clock']];
function feed317(t){
 if(t.kind==='personal227')return t.icon==='check'?1:0;
 if(t.kind==='wake292')return 5;
 if(t.kind==='class'||/^(shift|leave|casting|class|exam|team|trial|cheer|chapter|elective|union|stop:)/.test(t.key))return 2;
 if(t.kind==='feast297'||t.kind==='event'||/^(walk310|event|happening|night|closed297)/.test(t.key))return 4;
 return 3
}
const hidden317=(u,t)=>!!((u?.data.hide317||0)&(1<<feed317(t)));
const paper317=()=>!workspace83()&&ui.some(v=>v.id==='calendar'&&v.arg.desk315);
function shell317(u,kind,content){
 if(!paper317())return frame305(u,kind,content);
 $('panel').className='pc305 fruit305 paper317';
 return `<section class="surface305 ${kind}">${content}</section>`
}
function bar317(u,title,right='',icon=''){
 const previous=ui.at(-2)?.id,root=previous==='computer'&&u.pc;
 const color=icon?`<i>${ic(icon,17)}</i>`:'';
 return `<header class="nav317">${root?'':key305(previous?'back':'close',previous?'Back':'Close',back,'',21)}${color}<strong>${title}</strong>${right}${previous&&!u.pc&&!paper317()?key305('close','Close',closeAll,'end317',16):''}</header>`
}
function sheet317(title,sub,body,foot){
 const o=current().arg,u=client305(o),clockApp=current().id==='clock292';
 const issue=!paper317()&&power305(u);if(issue)return issue;
 const t=clockApp?(u.pc||paper317()?'Phone alarm':title):title;
 return shell317(u,'form317',bar317(u,t)+`<div class="scroll305 page317"><p class="sub317">${sub}</p>${body}</div>${foot?`<footer class="save317">${foot}</footer>`:''}`)
}
function command317(label,icon,fn,cls='',alias=label){
 return `<button aria-label="${esc(alias)}" class="tap317 ${cls}" ${action(fn)}>${glyph305(icon,19)}<span>${label}</span></button>`
}
function bind317(v){
 const o=v.arg,page=$('panel').querySelector('.scroll305');
 if(page){page.scrollTop=o.offset317||0;page.onscroll=()=>{if(current()===v&&page.isConnected)o.offset317=page.scrollTop}}
 const grid=$('panel').querySelector('.dates227');
 if(grid){
  let start=null;
  grid.onpointerdown=e=>{if(e.isPrimary)start={x:e.clientX,y:e.clientY}};
  grid.onpointercancel=()=>start=null;
  grid.onpointerup=e=>{
   if(!e.isPrimary||!start)return;
   const x=e.clientX-start.x,y=e.clientY-start.y;start=null;
   if(Math.abs(x)<46||Math.abs(x)<Math.abs(y)*1.6)return;
   const bar=$('panel').querySelector('.bar227');bar?.querySelectorAll('button')[x<0?1:0]?.click()
  }
 }
 const input=$('filter317');if(!input)return;
 const rows=[...$('panel').querySelectorAll('[data-find317]')],blank=$('nothing317');
 function search(){
  const words=foldText(input.value.trim()).split(/\s+/);o.find317=input.value;
  let n=0;
  for(const row of rows){row.hidden=!words.every(w=>row.dataset.find317.includes(w));if(!row.hidden)n++}
  if(blank)blank.hidden=!!n;
  for(const el of $('panel').querySelectorAll('[data-results317]'))el.hidden=!el.querySelector('[data-find317]:not([hidden])');
  const clear=$('clear317');if(clear)clear.hidden=!input.value;
  if($('count317'))$('count317').textContent=String(n)
 }
 input.oninput=()=>{o.offset317=0;if(page)page.scrollTop=0;search()};
 input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){const live=rows.filter(x=>!x.hidden);if(live.length===1&&live[0].tagName==='BUTTON')live[0].click();else input.blur()}};
 $('clear317').onclick=()=>{input.value='';input.oninput();input.focus()};search();
 if(v.id==='find317'&&!input.value)input.focus({preventScroll:true})
}
function search317(title,o){
 return `<div class="search317">${ic('search',17)}<input id="filter317" value="${esc(o.find317||'')}" type="search" maxlength="64" aria-label="${title}" placeholder="${title}" autocomplete="off" spellcheck="false"><button id="clear317" aria-label="Clear search">${ic('close',14)}</button></div>`
}
V.sources317=o=>{
 const u=client305(o),issue=power305(u);if(issue)return issue;
 const list=feeds317.map(([title,tone,icon],i)=>{
  const on=!(u.data.hide317&1<<i);
  return `<button class="source317" role="switch" aria-checked="${on}" style="--tone:${tone}" ${action(()=>{u.data.hide317=(u.data.hide317||0)^1<<i;saveTimer=39;redraw()})}>${ic(icon,19)}${i===1&&!u.pc?appTitle151(title):title}<i>${on?ic('check',14):''}</i></button>`
 }).join('');
 return shell317(u,'form317',bar317(u,'Calendars')+`<div class="scroll305 page317"><p class="sub317">Show on ${esc(u.model.n)}</p><div class="sources317">${list}</div><p>Hidden events still count in Planner. Your alerts and other devices won’t change.</p></div><footer class="save317">${btn('Done',back,'primary')}</footer>`)
};
V.find317=o=>{
 const u=client305(o),issue=!paper317()&&power305(u);if(issue)return issue;
 const from=o.day,end=Math.min(100000,from+59),result=[],prior=ui.at(-2);
 for(let n=from;n<=end;n++)for(const t of agenda227(n)){
  if(hidden317(paper317()?null:u,t))continue;
  const k=feed317(t),sub=[short227(n,true),plannerClock227(t.from),t.l?.n].filter(Boolean).join(' · ');
  const find=esc(foldText([sub,t.label,t.info,feeds317[k][0]].join(' ')));
  result.push(`<button class="hit317" data-find317="${find}" style="--tone:${feeds317[k][1]}" ${action(()=>{prior.arg.day=n;prior.arg.offset317=0;back()})}>${ic(t.icon,18)}<span><b>${esc(t.label)}</b><small>${esc(sub)}</small></span>${ic('right',15)}</button>`)
 }
 return shell317(u,'form317',bar317(u,'Search calendar')+`<div class="scroll305 page317">${search317('Events, tasks and places',o)}<p class="sub317">${short227(from)} – ${short227(end,true)} · <span id="count317"></span> results</p><div class="sources317">${result.join('')}</div><p id="nothing317">No matching events in this date range.</p></div>`)
};
