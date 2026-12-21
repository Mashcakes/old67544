const stamp232=h=>short227(forDay(h))+' · '+plannerClock227(h);
function place232(id){
 const l=id&&own(L,id)&&L[id];
 return l&&publicStop(l)&&(!l.private||l.id===homeId())&&(l.id===homeId()||places.includes(l)||l.storefront)?l:null
}
function placeLine232(t){
 const l=place232(t.place232);if(!l)return '';
 return l.n+(l.hours&&!serviceOpen(l,t.minute/60)?' · Closed at start':'')
}
V.venues232=o=>{
 const active=ui.at(-2)?.arg?.edit;
 if(!active)return panel('Location','Calendar','',btn('Back',back),'narrow','pin');
 const set=id=>{active.place232=id;back()};
 const here=outside(),pin=G.pin?.id;
 const near=l=>dist(here,l.entry||l);
 const rank=l=>l.id===active.place232?-4:l.id===pin?-3:l.id===p.lot?-2:l===homeLot()?-1:near(l);
 const stops=[...new Set([homeLot(),...places,...Object.values(L).filter(l=>l.storefront)])].filter(l=>place232(l.id)).sort((a,b)=>rank(a)-rank(b));
 const list=stops.map(l=>{
  const area=district(l.x,l.z),label=l===homeLot()?'Home':l.id===pin?'GPS pin':l.id===p.lot?'Here':usDistance44(Math.round(near(l)));
  const find=foldText([l.n,area,label,l.kind].join(' '));
  return `<button type="button" class="tile" data-find="${esc(find)}" ${action(()=>set(l.id))}>${ic(l===homeLot()?'home':'pin',17)}<div><strong>${esc(l.n)}</strong><small>${esc(area)} · ${esc(label)}</small></div>${ic(active.place232===l.id?'check':'right',15)}</button>`
 }).join('');
 return panel('Location','Household calendar',directoryBar(o,'Search places or neighborhoods')+`<section class="stack venues232">${list}</section>`,btn('Cancel',back,'grow')+(active.place232?btn('Clear location',()=>set(''),'grow'):' '),'narrow book227','pin')
};
// A shift has a flexible start window, not thirteen hours of work.
// Warn if there's no four-hour block on either side of this event.
function conflicts232(t,a,b){
 if(t.key==='shift'){
  const first=Math.max(now(),t.from);
  return t.to>now()&&b>t.to&&a<first+4
 }
 return t.from<b&&t.to>a&&t.to-t.from<14
}
function alertData232(m){
 const v=m.meta232;if(!v||!text(v.name))return {};
 return {meta232:{name:text(v.name,'',54),memo:text(v.memo,'',90),minute:int(v.minute,0,0,1439),span:int(v.span,30,1,240),place:text(v.place,'',58),moved:int(v.moved,0,0,1e7)}}
}
// History keeps the delivered snapshot even if today's calendar has changed.
function currentNotice232(v){
 const moved=v.meta232?.moved,t=G.diary227.events.find(a=>a.id===(moved||v.entry227));
 const day=moved&&t?t.day:v.date227;
 return {day,t:t&&occurs227(t,day)?t:null}
}
const summary232=v=>v.meta232.name+' · '+short227(v.date227)+', '+plannerClock227(v.meta232.minute/60);
function reminder232(v){
 const {day,t}=currentNotice232(v),r=v.meta232,n=v.date227,d=date227(n),start=r.minute/60,finish=(r.minute+r.span)/60;
 const changed=t&&(t.minute!==r.minute||t.span!==r.span||t.name!==r.name||day!==n||t.memo.slice(0,90)!==r.memo||(place232(t.place232)?.n||'')!==r.place);
 const status=!t?'No longer scheduled':changed?'Updated · '+short227(day)+', '+plannerClock227(t.minute/60):'';
 return `<section class="reminder232"><header><time datetime="${iso227(n)}"><span>${months227[d.getUTCMonth()].slice(0,3)}</span><b>${d.getUTCDate()}</b></time><span><strong>${esc(r.name)}</strong><em>${days[mod(n-1,7)].slice(0,3)} · ${plannerClock227(start)} – ${plannerClock227(finish)}${finish>=24?' (+1)':''}</em></span></header>${r.place?`<p>${ic('pin',14)} ${esc(r.place)}</p>`:''}${r.memo?`<p>${esc(r.memo)}</p>`:''}${status?`<p class="status232">${status}</p>`:''}<footer>${noticeLink227(v)}${t?.clip&&jot228(t.clip)?btn('Note',()=>show('jotView228',{id:t.clip}),'small',false,'file'):''}</footer></section>`
}
function scope232(o,t){
 if(!t?.repeat||!occurs227(t,o.day)||(o.day-1)*24+t.minute/60<=now())return '';
 const one=!!o.one232;
 const select=next=>{
  if(next===one)return;
  const d=o.inputs227??={};
  if(next){o.series232={day:d.day227,repeat:d.repeat227};d.day227=iso227(o.day);d.repeat227='0'}
  else{d.day227=o.series232.day||iso227(t.day);d.repeat227=o.series232.repeat||String(t.repeat)}
  o.one232=next;redraw(true)
 };
 return `<div class="scope232" role="group" aria-label="Apply changes to"><button aria-pressed="${!one}" ${action(()=>select(false))}>Whole series</button><button aria-pressed="${one}" ${action(()=>select(true))}>Just ${short227(o.day)}</button></div>`
}
function skip232(t,n){
 if(!t.omit.includes(n)){if(t.omit.length>=96){toast('Too many skipped dates. End this series and start another.');return false}t.omit.push(n)}
 return true
}
