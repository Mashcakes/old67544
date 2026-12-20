const slot131=t=>t.l&&t.to>now()+.00001&&!['care','buddy','parole','order','room','ruling','fines','tuition','family'].includes(t.key)&&t.kind!=='invitation';
function schedule131(){
 const entries=[],seen=new Set();
 for(let i=0;i<7;i++)for(const t of dailySlots(G.day+i)){
  if(!slot131(t)||t.from-now()>168||t.key==='happening'&&i>2)continue;
  const id=t.key+':'+t.l.id,repeat=t.key==='shift'||t.key.startsWith('class');
  if(seen.has(id)&&repeat&&t.from>now())continue;
  if(t.from>now())seen.add(id);entries.push(t)
 }
 return entries.sort((a,b)=>a.from-b.from)
}
const slotName131=t=>({shift:'Shift',concert:'Gig',casting:'Call time',cheer128:'Cheer',happening:'Event',fixture:'Game',night:'RSVP',event:'Event'}[t.key]||'');
function agenda131(){
 const list=schedule131();if(!list.length)return '';
 const row=t=>{
  const wait=t.from>now()+.00001,k=slotName131(t),title=(k?k+' · ':'')+t.label;
  return `<button class="slot131" ${action(()=>wait?waitForTime(t.from-now(),t):t.view())} ${wait&&!canWaitHere()?'disabled':''}><span>${ic(t.icon,18)}</span><div><b>${esc(title)}</b><small>${esc(t.l.n)}</small></div><strong>${wait?usClock44(t.from):'Now'}<small>${wait?whenDay(forDay(t.from)):'Until '+usClock44(t.to)}</small></strong></button>`
 };
 const focus=list.filter(t=>['shift','concert','casting','cheer128'].includes(t.key)||t.from<=now()+24).slice(0,7),rest=list.filter(t=>!focus.includes(t));
 return `<h3>Shifts, gigs & events</h3><div class="agenda131">${focus.map(row).join('')}${rest.length?`<details><summary>More this week · ${rest.length}</summary>${rest.map(row).join('')}</details>`:''}</div>`
}
function early131(o){
 return `<div class="early131"><b>When to stop</b><div>${[0,15,30,60].filter(m=>o.start131-m/60>now()+.001).map(m=>btn(m?m+'m early':'At start',()=>{o.key=m?'leave131':o.target131;o.end=o.start131-m/60;redraw(true)},'small'+(abs(o.start131-o.end-m/60)<.001?' selected':''))).join('')}</div></div>`
}
function nextLink131(tab){
 const jobs=schedule131().filter(t=>t.from>now()&&['concert','casting','shift','cheer128'].includes(t.key));
 const t=jobs.find(q=>q.key===(tab==='artist'?'concert':'shift'))||jobs[0];
 return `<div class="next131">${ic('calendar',18)}<div><b>${t?esc(t.label):'City schedule'}</b><small>${t?whenDay(forDay(t.from))+' · '+usClock44(t.from)+' · '+esc(t.l.n):'Shifts, bookings & events'}</small></div>${btn('Wait for…',()=>show('wait'),'small',false,'clock')}</div>`
}
function sideJob131(k,n,d){
 const l=L[k],hour=k==='orchard'?7:l.hours?.[0],late=k==='orchard'&&G.h>10.5;
 const delta=hour!=null&&(late||!serviceOpen(l))?mod(hour-G.h,24):0;
 return `<div class="open131">${tile('job',n,d,()=>openMap(k),tag(usDistance44(Math.round(dist(outside(),l)))))}${delta>.0001?btn('Wait until '+usClock44(hour),()=>waitForTime(delta,{from:now()+delta,key:'door',l,label:n+' · opening'}),'small',!canWaitHere(),'clock'):''}</div>`
}
function simulateSet131(){
 const q=p.q[0],v=q?.live;if(!v?.onStage||!q.elapsed||ui.length)return;
 if(v.answer==null)v.answer=Number(p.skills.social<3);
 v.ask=false;q.elapsed=q.total;queueTick(0);hudTimer=0
}
