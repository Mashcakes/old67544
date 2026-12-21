const campaign273=(g=G)=>g.mode==='parole'||g.mode==='hard';
const quest273=t=>t.type==='story'||t.type==='favor';
function favor273(id){
 const a=G.people[id],d=DEF[id],r=G.rels[[id,p.id].sort().join(':')];
 return !!(campaign273()&&d&&a&&a!==p&&!a.dead&&!a.down&&!a.ward&&r?.met&&r.trust>=15&&r.favor!==G.day&&!r.muted&&!(r.giveSpace>now())&&L[d.hang]&&L[d.work]&&d.work!==d.hang)
}
function request273(key){
 if(!campaign273())return;
 if(key==='lot:'+G.story&&story[G.story]){
  const d=story[G.story];return {key,title:d.name,from:'Walt Reyes',where:L.walt,desc:d.desc,fee:d.fee,story:true}
 }
 const id=key.slice(6);if(!key.startsWith('favor:')||!favor273(id))return;
 const {hang,work}=DEF[id],a=G.people[id];
 return {key,id,title:'A favor for '+shortName(a),from:a.f.name,where:L[hang],dest:L[work],fee:120,desc:'Pick up my parcel outside '+L[hang].n+' and drop it off at '+L[work].n+'.'}
}
const start273=t=>(t.day-1)*24+t.minute/60;
const currentBooking273=k=>G.diary227.events.find(t=>t.request273===k&&t.owner===p.id);
const hours273=r=>r.story?L.walt.hours:[8,21];
const near273=r=>p.lot===r.where.id||!p.lot&&distanceToLot(p,r.where)<8;
function routeLink273(){
 const t=G.task;if(!t)return '';
 return `<button class="job273" ${action(()=>show('route273'))}>${ic('file',21)}<span><b>${esc(t.n)}</b><small>Itinerary · ${t.i+1} of ${t.steps.length} · ${money(t.fee)}</small></span>${ic('right',17)}</button>`
}
function stopSlot273(day){
 const t=G.task,s=stepGoal();if(!t||!s||day!==G.day||t.time)return;
 return {key:'stop:'+t.type+':'+(t.serial273||0)+':'+t.i,icon:'file',label:s.label,info:t.n,from:(day-1)*24,to:day*24,l:L[s.id]||null}
}
function clearStop273(t){
 if(!t||!G.diary227.events.length)return;
 const prefix='stop:'+t.type+':'+(t.serial273||0)+':'+t.i+'|';
 G.diary227.events=G.diary227.events.filter(e=>!e.slot272?.startsWith(prefix))
}
V.route273=()=>{
 const t=G.task;if(!t)return V.planning272({});
 const titles=[],stops=t.steps.map((s,i)=>{
  const active=t.i===i,done=t.i>i,target=active?stepGoal():s;
  const l=L[s.id],c=s.action==='ride'&&G.cars.find(v=>v.id===t.ride);
  const name=l?.n||(c?vehicleTag(c)+' · ':'')+district(target.x,target.z);
  titles.push(s.label+' · '+name);
  const detail=active?s.action==='use'?'Interact outside by the entrance.':s.action==='ride'?'Get into the vehicle.':s.action==='drive'?'Drive to this stop.':'':'';
  const map=()=>{if(l)return openMap(l.id);openMap();if(!mapAvailable160())return;mapPick={...coords(target),id:'',n:name};focusOn(mapPick,4.6);redraw()};
  const links=done||s.action==='choice'?'':`<div class="flex">${btn('Map',map,'small',false,'map')}${active?remind272(stopSlot273(G.day),G.day):''}</div>`;
  return `<li ${active?'aria-current="step"':done?'class="finished273"':''}><i>${done?'✓':i+1}</i><div><b>${esc(s.label)}</b><small>${esc(name)}</small>${detail?`<small>${detail}</small>`:''}${links}</div></li>`
 }).join('');
 const copy=()=>editor228(null,0,{title:t.n,body:titles.join('\n').slice(0,340),color:3,list:true,checks:titles.map((_,i)=>i<t.i)});
 const info=t.time?Math.ceil(t.time-t.elapsed)+'s left · Timed drive':money(t.fee)+' on completion';
 return panel(esc(t.n),info,`<ol class="stops273">${stops}</ol>`+btn('Copy to Jotpad',copy,'small fill',false,'file'),btn('Back',back)+btn('Cancel assignment',()=>confirmBox('Cancel assignment?','Progress on this job will be lost. You won’t be paid.',cancelTask,'Cancel assignment'),'bad grow'),'narrow book227','file')
};
function lotArt273(){
 return `<svg viewBox="0 0 360 82" aria-hidden="true"><defs><linearGradient id="sun273" x2="0" y2="1"><stop stop-color="#745583"/><stop offset="1" stop-color="#ffad79"/></linearGradient></defs><path fill="url(#sun273)" d="M0 0h360v82H0z"/><circle cx="83" cy="43" r="28" fill="#ffda9e"/><path fill="#81506d" d="M0 50l35-12 66 18 50-20 66 11 31-22 42 21 70-23v59H0Z"/><path fill="#33344e" d="M0 60h37V43h10v7h16v11h40V50h15V35h10v25h37V43h27V27l78-10 73 13v33h17v19H0Z"/><path fill="#ffb077" d="M208 46h50v25h-50zM268 46h53v25h-53z"/><path d="M211 52h44m-44 6h44m16-6h47m-47 6h47" stroke="#c46c61" stroke-width="2"/><text x="208" y="39" fill="#ffdcac" font-size="12" font-weight="900" letter-spacing="1.9">WALT’S LOT</text><path fill="#191d30" d="M0 69h360v13H0zM26 70Q32 35 29 19Q18 20 10 31Q14 17 23 15Q16 12 5 18Q12 6 26 11Q21 4 15 4Q30 0 31 12Q35 2 47 5L34 14Q47 8 55 21Q43 17 35 19Q48 22 43 34Q38 25 32 22Q38 44 33 70Z"/><path fill="#ae3f45" d="M83 68l4-11 22-4 23-13h42l29 14 28 4 3 11H83Z"/><path fill="#382d48" d="M119 53l15-10h13v10zm33-10h21l20 10h-41z"/><path stroke="#ffd28a" d="M87 58h141M222 63h10" stroke-width="2"/><circle cx="112" cy="68" r="9" fill="#161c2e" stroke="#847784"/><circle cx="203" cy="68" r="9" fill="#161c2e" stroke="#847784"/></svg>`
}
function requests273(){
 const mine=G.diary227.events.filter(t=>t.owner===p.id&&t.request273),storyKey='lot:'+G.story,r=request273(storyKey);
 const see=k=>show('visit273',{key:k});
 const booked=mine.map(t=>tile('calendar',esc(t.name),start273(t)+.5<=now()?'Missed · Choose another time':short227(t.day)+' · '+plannerClock227(start273(t))+' · '+esc(L[t.place232]?.n||''),()=>see(t.request273))).join('');
 const storyCard=!r||G.task?.type==='story'||currentBooking273(storyKey)?'':`<article class="request273">${lotArt273()}<div><div class="between"><h2>${r.title}</h2>${tag(money(r.fee),'good')}</div><p>${r.desc}</p><footer>${ic('clock',17)} ${hoursLabel(L.walt)} ${btn('Plan visit',()=>see(r.key),'primary small grow')}</footer></div></article>`;
 const favors=Object.keys(DEF).filter(id=>favor273(id)&&!currentBooking273('favor:'+id)&&G.task?.contact!==id);
 const deliveries=favors.map(id=>{const o=request273('favor:'+id);return tile('bag',esc(o.from),esc(o.where.n)+' → '+esc(o.dest.n)+' · $120',()=>see(o.key))}).join('');
 return (booked?'<h3>My bookings</h3><div class="stack">'+booked+'</div>':'')+storyCard+btn('Contract history · '+G.story+' / 5',()=>show('contractLog'),'small fill',false,'book')+'<h3>Favors</h3>'+(deliveries?`<div class="stack">${deliveries}</div>`:'<p>Get to know your neighbors. Friends who trust you may ask for help with a delivery.</p>')
}
V.contractLog=()=>{
 if(!campaign273())return V.planning272({});
 const list=story.map((d,i)=>`<div class="box"><div class="between"><strong>${i+1}. ${d.name}</strong>${tag(i<G.story?'Complete':i===G.story?G.task?.type==='story'?'Active':currentBooking273('lot:'+i)?'Booked':'Available':'Locked',i<G.story?'good':'gold')}</div>${i<=G.story?'<p>'+d.desc+'</p>':''}</div>`).join('');
 return panel('Contract history','Walt’s Lot',`<div class="stack">${list}</div>`,btn('Back',back,'grow'),'narrow','book')
};
function confirm273(r,booking){
 if(!campaign273()||G.task||!canTravel()||!near273(r)||p.q.length||G.accident||p.ward||p.down||p.ride||G.party||roadTrip())return 'Arrive on foot and finish your current activity first.';
 if(!request273(r.key))return 'This request is no longer available.';
 const [open,close]=hours273(r);
 if(G.h<open||G.h>=close)return 'Return during pickup hours.';
 if(booking&&(booking.owner!==p.id||!G.diary227.events.includes(booking)||start273(booking)>now()+.00001||start273(booking)+.5<=now()))return 'Check your appointment time.';
 return ''
}
function begin273(r,booking){
 const issue=confirm273(r,booking);if(issue)return toast(issue);
 const lead=r.story?'Walt’s work can attract police attention and affect your case. ':'Collect the parcel and take it to '+r.dest.n+'. ';
 confirmBox('Start '+esc(r.title)+'?',lead+'Find the stops in Planning. No directions or alerts are set automatically.',()=>{
  back();const issue=confirm273(r,booking);if(issue)return toast(issue);
  if(current()?.id!=='visit273')return;
  if(booking)G.diary227.events=G.diary227.events.filter(a=>a!==booking);
  if(r.story)startStory();else startTask({n:'A favor for '+G.people[r.id].f.name,type:'favor',contact:r.id,fee:r.fee,steps:[makeStep(r.where,'Collect a parcel at '+r.where.n),makeStep(r.dest,'Deliver to '+r.dest.n)]})
 },'Start assignment')
}
V.visit273=o=>visit273(o,currentBooking273(o.key));
function visit273(o,entry){
 const r=request273(entry?.request273||o.key||'');
 const remove=()=>confirmBox('Cancel booking?','Remove the visit and its reminder. You can choose another time later.',()=>{G.diary227.events=G.diary227.events.filter(a=>a!==entry);saveTimer=40;back();back()},'Cancel booking');
 const cancel=entry&&entry.owner===p.id?btn('Cancel booking',remove,'bad small'):'';
 if(!r||entry&&entry.owner!==p.id)return panel('Booking','Planning','<p>This request is no longer available.</p>'+cancel,btn('Back',back),'narrow','calendar');
 // All starts pass through the planning sheet, whether opened from a
 // calendar receipt, a contact, a computer or an appointment at the lot.
 if(current().id==='entry227')return panel(esc(entry.name),short227(entry.day,true),`<p>${esc(entry.memo)}</p>`+btn('Open in Planning',()=>{openPlanning272(entry.day,'requests');show('visit273',{key:r.key})},'primary fill',false,'calendar')+linkNote228(entry.clip,entry,entry.day),btn('Back',back),'narrow book227','calendar');
 const [open,close]=hours273(r),dayEnd=close*60,book=G.diary227;
 const when=entry&&start273(entry),missed=entry&&when+.5<=now(),live=entry&&!missed&&when<=now()+.00001;
 const soon=Math.max(open*60,Math.ceil((G.h*60+5)/15)*15),today=soon<=dayEnd-30;
 const day=o.day??=entry&&!missed?entry.day:G.day+Number(!today),minute=o.minute??=entry&&!missed?entry.minute:today?soon:open*60;
 const lead=o.lead??=entry?.lead??-1;
 const choose=()=>{
  const day=parse227($('date273').value),m=$('start273').valueAsNumber/60000,at=day272(day,m),alert=+$('lead273').value;
  const warn=t=>{$('warn273').textContent=t;$('warn273').scrollIntoView({block:'nearest'})};
  if(day<G.day||day>G.day+6||!Number.isInteger(m)||at<=now()*60)return warn('Choose a future time in the next seven days.');
  if(m<open*60||m+30>dayEnd)return warn('Allow 30 minutes within pickup hours.');
  if(alert>=0&&at-alert<=now()*60)return warn('This alert would already have passed. Choose a later time or a shorter lead.');
  if(!entry&&book.events.length>=96)return warn('Make space in Calendar first.');
  const clash=dailySlots(day).find(t=>t.key!=='remind:'+entry?.id&&['personal227','social','class','due'].includes(t.kind)&&conflicts232(t,at/60,(at+30)/60));
  if(clash)return warn('Overlaps '+clash.label+' · Choose another time.');
  const item=entry||{id:++book.serial,clip:0};
  Object.assign(item,{request273:r.key,owner:p.id,day,minute:m,span:30,lead:alert,repeat:0,end:0,omit:[],sent:0,place232:r.where.id,name:r.title,memo:r.from+' · '+r.desc});
  if(!entry)book.events.push(item);
  saveTimer=40;back();toast('Booked · '+short227(day)+' · '+plannerClock227(m/60))
 };
 const summary=`<section class="sheet272"><div class="cover272">${ic('calendar',22)}<div><b>${esc(r.title)}</b><small>${esc(r.from)} · ${money(r.fee)}</small></div></div><p>${esc(r.desc)}</p><p>${ic('pin',15)} ${esc(r.where.n)} · ${plannerClock227(open)} – ${plannerClock227(close)}</p></section>`;
 const start=entry?live:near273(r),why=start?confirm273(r,entry):'';
 const heading=entry?`<div class="between"><b>${missed?'Missed · ':''}${short227(entry.day)} · ${plannerClock227(when)} – ${plannerClock227(when+.5)}</b>${cancel}</div>`:'';
 const links=btn('Map',()=>openMap(r.where.id),'small',false,'map')+(entry&&when>now()?btn('Wait until visit',()=>waitForTime(when-now(),{key:'remind:'+entry.id,l:r.where,label:r.title,from:when}),'small',!canWaitHere(),'clock'):'');
 const form=`<div class="inputs227"><div><label>Date<input type="date" id="date273" min="${iso227(G.day)}" max="${iso227(G.day+6)}" value="${iso227(day)}" ${change(v=>{o.day=parse227(v)||day})}></label><label>Start<input type="time" id="start273" value="${clock(minute/60)}" ${change(v=>{if(v)o.minute=+v.slice(0,2)*60+Number(v.slice(3))})}></label></div><label>Alert<select id="lead273" ${change(v=>o.lead=+v)}>${[-1,0,10,30,60].map(k=>`<option value="${k}" ${lead===k?'selected':''}>${k<0?'None':k?k+' min before':'At start'}</option>`).join('')}</select></label></div><p id="warn273" class="inline273" role="status"></p>`;
 const help=`<p>${why||'Arrive on foot and reopen this visit in Planning within 30 minutes. Missing it does not start the job.'}</p>`;
 return panel('Planning',entry?'My booking':'New visit',summary+heading+`<div class="flex social272">${links}</div>`+help+form+(entry?linkNote228(entry.clip,entry,entry.day):''),btn('Back',back)+btn(entry&&!missed?'Update':'Book visit',choose,start&&!why?'':'primary grow')+(start&&!why?btn('Start now',()=>begin273(r,entry),'primary grow') :''),'narrow book227','calendar')
}