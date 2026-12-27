// The queue lives on the visible notice. The game's existing replaceChildren
// calls (world change, switching residents, etc.) discard pending text too.
function placeToast272(m,color='var(--orange)',waiting=[]){
 const stack=$('toast'),s=m.textContent,active=stack.lastElementChild;
 const danger=color==='var(--red)',attention=color==='var(--gold)';
 const timed=/\bPIN\?|press again|before \d|^Officer:|^Pull over|^Clear the lane/i.test(s);
 const priority=timed?3:danger?2:attention?1:0;
 const topic=/^(Drive mode · |Easy drive$|GPS · |Cruise set · |Cruise cancelled|Hazards |Headlights |Wipers |Camera · |Volume · )/.exec(s)?.[1];
 const family=topic?.startsWith('Cruise')?'cruise':topic?.startsWith('Drive mode')||topic==='Easy drive'?'drive':topic;
 if(active){
  if(active.textContent===s&&active.style.opacity!=='0')return;
  waiting=active.wait513||[];
  if(waiting.some(a=>a.m.textContent===s))return;
  if(family)waiting=waiting.filter(a=>a.family!==family);
  if(active.style.opacity!=='0'&&(!family||active.family513!==family)){
   // A short-lived instruction may interrupt a receipt, never the reverse.
   // Don't queue an old switch position behind the new one.
   if(priority<=active.priority513&&!timed){
    waiting.push({m,color,priority,family});waiting.sort((a,b)=>b.priority-a.priority);
    if(waiting.length>3)waiting.splice(waiting.findIndex((v,i)=>v.priority===waiting.at(-1).priority),1);
    active.wait513=waiting;return
   }
  }
 }
 m.priority513=priority;m.family513=family;m.wait513=waiting;
 m.style.setProperty('--tone513',color);
 m.classList.toggle('urgent513',danger||timed);
 m.setAttribute('role',danger||timed?'alert':'status');
 const path=danger||timed||attention?'M10.3 4a2 2 0 0 1 3.4 0l8.1 14a2 2 0 0 1-1.7 3H3.9a2 2 0 0 1-1.7-3L10.3 4ZM12 9v4m0 4v.1':'M12 11v5m0-9v.1M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0Z';
 const badge=document.createElement('i');badge.setAttribute('aria-hidden','true');
 badge.innerHTML=color==='var(--green)'?ic('check',15):`<svg viewBox="0 0 24 24" width="15" height="15" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round"><path d="${path}"/></svg>`;m.prepend(badge);
 stack.replaceChildren(m);
 setTimeout(()=>{
  if(m.parentNode!==stack)return;
  m.style.opacity='0';
  setTimeout(()=>{
   if(m.parentNode!==stack)return;
   const list=m.wait513,next=list.shift();m.remove();
   if(next)placeToast272(next.m,next.color,list)
  },300)
 },danger||timed?3700:s.length>54||attention?3100:2600)
}
