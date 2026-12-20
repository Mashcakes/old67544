// Read directly from the active character's commitments; the planner has no separate clock.
const forDay=t=>1+Math.floor(t/24);
const whenDay=d=>d===G.day?'Today':d===G.day+1?'Tomorrow':days[mod(d-1,7)];
function spanLabel(h){let n=Math.max(1,Math.ceil(h*60-1e-5));return (n>=60?Math.floor(n/60)+'h':'')+(n>=60&&n%60?' ':'')+(n%60?n%60+'m':'')}
const rentCharge=()=>G.flags.rent?(G.mode==='hard'?110:65)+G.house.length*6+G.pets.length*4+G.children.length*6+Math.round(G.room.fs.length*.4):0;
function nightLedger(){
 const rent=rentCharge()+(G.flags.rent?G.bills:0),cover=G.cover?premium():0,income=G.estates.reduce((v,i)=>v+investments[i][2],0);
 const tuition=Object.values(G.students).reduce((v,u)=>v+(!u.grad&&u.balance&&u.due<=G.day+1?Math.min(150,u.balance):0),0);
 const costs=rent+cover+tuition;return {rent,cover,income,tuition,costs,net:G.cash+income-costs}
}
function nightBudget(){
 const b=nightLedger(),rows=[['Property income',b.income,true],['Housing & bills',b.rent],['Motor cover',b.cover],['Tuition installment',b.tuition]].filter(v=>v[1]);
 return `<h3>Tonight at midnight</h3><div class="box night-budget"><div class="between"><b>${b.net<0?'Cash shortfall':'Projected cash'}</b><strong class="${b.net<0?'bad':'good'}">${money(abs(b.net))}</strong></div>${rows.map(([label,v,inc])=>timeFact(label,(inc?'+':'−')+money(v))).join('')}<small>${!rows.length?'No automatic payments tonight.':b.net<0&&G.bank?'Withdraw savings to cover the gap.':'Scheduled payments come from cash, not savings.'}</small></div>`
}
const atWorkplace=j=>!!j&&(p.lot===j.id||!p.lot&&!p.ride&&distanceToLot(p,L[j.id])<=9);
function shiftReady(j){const d=j&&careers[j.id];return !!d&&atWorkplace(j)&&schoolDay()&&j.last!==G.day&&G.h>=d[2]&&G.h<d[3]&&serviceOpen(L[j.id])&&!G.heat&&!G.rideJob&&!G.task?.time}
function dailySlots(day){
 const start=(day-1)*24,here=day===G.day,rows=[],u=G.uni,j=p.job;
 function add(key,label,icon,from,to,info,view,place='',kind='normal'){
  rows.push({key,label,icon,from:start+from,to:start+to,info,view,l:place&&publicStop(L[place])?L[place]:null,kind})
 }
 if(!G.parole.free&&(!here||G.parole.last!==day&&!excusedToday()))add('parole','Daily check-in','file',0,24,here&&p!==main()?'Switch to '+main().f.name:here&&!serviceOpen(L.office)?'Use the outside terminal':'Office 08:00–20:00 · terminal until midnight',()=>show('file'),'office','due');
 if(j&&schoolDay(day)&&j.last!==day){const d=careers[j.id];add('shift',d[5][j.level],'job',Math.max(d[2],L[j.id].hours?.[0]||0),d[3],L[j.id].n+' · 4h shift',()=>show(here&&atWorkplace(j)?'shift':'work',{tab:'jobs'}),j.id,'due')}
 if(enrolled()){
  if(schoolDay(day))classTimes.forEach((s,i)=>{if(u.attended[i]!==day)add('class'+i,s[1],'book',s[2],s[3],programs[u.dept][2+mod(i+day-u.started,3)]+' · '+L[classHalls[i]].n,()=>show('uni'),classHalls[i],'class')});
  if(u.team&&[0,2,4].includes(mod(day-1,7))&&u.played!==day)add('team',sportNames[u.team]+' match','trophy',15,19.5,'Team sports · Westgate',()=>show('sports',{id:u.team}),u.team,'class');
  if(u.room&&L[u.room]&&forDay(u.until)===day)add('room','Room booking ends','home',u.until-start,u.until-start+.01,L[u.room].n+' · check your stay',()=>show('campus',{id:u.room}),u.room,'class')
 }
 for(const m of myPlans().filter(x=>forDay(x.start)===day)){
  let a=G.people[m.id],l=L[m.place];if(!publicStop(l))continue;
  add('social:'+a.id,(m.state==='invited'?'Invite from ':m.romantic?'Date with ':'Meet ')+shortName(a),m.romantic?'heart':'people',m.start-start,m.start-start+1.5,l.n+' · '+outings[m.place][0],()=>show('plans'),m.place,m.state==='going'?'social':'invitation')
 }
 const order=memberFile()?.order;
 if(order&&forDay(order.due)===day)add('order','Crew appointment','job',0,order.due-start,'Check your active deal',()=>show('crew'),nextDealStop(memberFile()).id,'due');
 if(here&&G.flags.socialEvents&&G.event&&!G.event.done&&publicStop(L[G.event.id]))add('event',G.event.n,'flag',G.event.from||12,G.event.to||22,L[G.event.id].n,()=>openMap(G.event.id),G.event.id,'extra');
 const r=recordOf(p),m=careOf(p);
 if(hasBuddy()&&forDay(r.check)===day)add('buddy','Safety check-in','shield',r.check-start,r.check-start+.02,G.people[r.trusted].f.name+' will check in',()=>show('support'),'','social');
 if(m&&forDay(now()+remaining(m))===day)add('care','Treatment ends','care',now()+remaining(m)-start,now()+remaining(m)-start+.02,'Estimated · rest speeds recovery',()=>show('health'),'','class');
 const tickets=G.fines.filter(f=>!f.paid&&!f.late&&f.due===day).reduce((v,f)=>v+f.amount,0);
 if(tickets)add('fines','Fines due','shield',0,24,money(tickets)+' outstanding',()=>show('reports'),'','due');
 if(!here&&Object.values(G.students).some(x=>x.balance&&x.due===day))add('tuition','Tuition installment','book',0,.01,'Automatic payment · check the bank',()=>show('bank'),'','extra');
 if(G.preg?.due===day)add('family','Family arrival','baby',0,24,'Household',()=>show('house'),'','social');
 if(G.flags.aging&&G.day+28-p.bio.ageDays===day)add('birthday','Your birthday','star',0,24,'Another year in Palmera',()=>show('life',{tab:'mind'}),'','social');
 return rows.sort((a,b)=>a.from-b.from||a.to-b.to)
}
function nextSlot(){
 for(const day of [G.day,G.day+1]){
  const rows=dailySlots(day).filter(t=>t.to>now()&&!(t.kind==='class'&&t.key.startsWith('class')&&t.to-now()<=.15));
  const by=t=>t.key==='parole'?t.to-5:t.kind==='extra'?t.to+5:t.kind==='social'?t.from-.8:t.from<=now()?Math.min(t.to,now()+1.2):t.from;
  if(rows.length)return rows.sort((a,b)=>by(a)-by(b))[0]
 }return null
}
function skipRisks(hours,except=''){
 const t=now()+hours,notes=[];
 for(const day of [G.day,G.day+1])for(const item of dailySlots(day)){
  const lesson=item.key.startsWith('class'),deadline=item.to-(lesson?.15:0);
  if(item.key===except||deadline<=now()||!lesson&&!['due','social'].includes(item.kind)||item.key==='buddy')continue;
  if(deadline<=t||item.kind==='social'&&item.from+.12<t&&item.from>=now()-.12)notes.push(item.label+' · '+whenDay(day).toLowerCase()+' '+(item.kind==='social'?clock(item.from):deadline===day*24?'by midnight':'by '+clock(deadline)))
 }return notes
}
function guardTime(h,run,except='',closes=false){
 const risk=skipRisks(h,except);if(!risk.length)return run();
 confirmBox('Time conflict','You may miss: '+risk.join('; ')+'. Continue to '+dayStamp(now()+h)+'?',()=>{if(!closes)back();run()},'Continue')
}
function canWaitHere(){return canTravel()&&!p.q.length&&!deciding()&&!G.accident&&(!car()||abs(car().s)<.35)}
function waitForTime(h){
 if(!canWaitHere()||h<=0||h>24.001)return;
 guardTime(h,()=>{forgetHello();closeAll();advance(h);syncNPCs();hudTimer=0;if(!G.over)banner(clock(G.h),days[mod(G.day-1,7)]+' · '+spanLabel(h)+' passed',1600)})
}
function waitScreen(){
 let next=dailySlots(G.day).find(t=>t.from>now()&&t.kind!=='invitation')||dailySlots(G.day+1).find(t=>t.from>G.day*24&&t.from<=now()+24),ready=canWaitHere();
 return panel('Pass time',dayStamp(now()),`${!ready?'<p>Park and finish your current activity before waiting.</p>':''}${next?tile('calendar',esc(next.label),whenDay(forDay(next.from))+' · '+clock(next.from),()=>waitForTime(next.from-now()),tag(spanLabel(next.from-now()),'gold'),!ready):''}<h3 class="wait-label">Wait until</h3><div class="set-clock"><input id="wait-time" aria-label="Wait until" type="time" value="${clock(Math.floor(G.h)+1)}"><button class="btn primary" id="wait-to" ${ready?'':'disabled'}>Wait</button></div><p class="wait-hint" id="clock-hint"></p><h3>Quick wait</h3><div class="wait-picks">${[.25,.5,1,2,4,8].map(h=>choice(spanLabel(h),clock(G.h+h),()=>waitForTime(h),!ready)).join('')}</div><div class="note">The city keeps moving. Waiting doesn’t count as sleep. Needs, bills and appointments still apply.</div>`,btn('Back',back)+btn('Calendar',()=>show('calendar'),'grow',false,'calendar'),'phone','clock')
}
function bindWaitTime(){
 const input=$('wait-time'),button=$('wait-to');let hours;
 function refresh(){
  const val=input.valueAsNumber/3600000;button.disabled=!canWaitHere()||!Number.isFinite(val);
  if(!Number.isFinite(val)){$('clock-hint').textContent='Choose a time.';return}
  hours=mod(val-G.h,24)||24;button.textContent='Wait '+spanLabel(hours);const risk=skipRisks(hours);
  $('clock-hint').textContent=whenDay(forDay(now()+hours+.000001))+' at '+clock(val)+(risk.length?' · Conflict: '+risk.join('; '):'');$('clock-hint').classList.toggle('gold',!!risk.length)
 }
 input.oninput=refresh;button.onclick=()=>waitForTime(hours);refresh()
}
function calendarRow(t,day){
 const l=t.l,lesson=t.key.startsWith('class'),past=t.to-(lesson?.15:0)<=now(),future=t.from>now(),here=l&&distanceToLot(outside(),l)<9;
 const match=t.kind==='social'&&presentPlan();
 const deadline=t.kind==='due'||t.key==='event'||t.key==='team',time=deadline&&t.from===(day-1)*24?(t.to===day*24?'Midnight':clock(t.to)):clock(t.from);
 const sub=deadline?(t.from===(day-1)*24?'Due by':'to '+clock(t.to)):t.kind==='invitation'?'Invite':t.key.startsWith('class')?'to '+clock(t.to):'Start';
 let links='';if(l&&!past){
  links+=btn('Map',()=>openMap(l.id),'small',false,'map');
  if(match&&t.key==='social:'+match.id)links+=btn('Meet now',()=>doMeet(match),'small primary',!canTravel(),'people');
  else if(lesson&&!future&&onCampus()){
   const hold=G.uni.balance&&G.day>=G.uni.due;
   links+=btn(hold?'Tuition due':'Attend class',()=>hold?show('uni',{tab:'record'}):attendClass(classHalls.indexOf(l.id)),'small primary',!canTravel(),'book')
  }
  else if(!here)links+=btn('Ride',()=>rideShare(l),'small',!canTravel(),'car');
  else if(day===G.day&&t.key==='parole'&&p.id==='me'&&!p.ride)links+=btn('Check in',checkIn,'small primary',!!G.heat||!!G.rideJob,'check');
  else if(day===G.day&&t.key==='shift'&&shiftReady(p.job))links+=btn('Clock in',t.view,'small primary',false,'job');
  else if(day===G.day&&!p.lot&&!p.ride&&l.entry&&serviceOpen(l)&&l.id!=='office')links+=btn('Enter',()=>enterLot(l.id),'small',!!G.heat||!!G.rideJob,'home')
 }
 if(future&&t.from-now()<=24&&t.kind!=='invitation'&&t.key!=='buddy'&&t.key!=='care')links+=btn('Wait '+spanLabel(t.from-now()),()=>waitForTime(t.from-now()),'small',!canWaitHere(),'clock');
 return `<div class="diary-row ${t.kind}${past?' past':''}"><div class="diary-when"><b>${time}</b><span>${past?'Ended':sub}</span></div><div class="diary-item"><button class="slot-link" ${action(t.view)}>${ic(t.icon,18)}<div><strong>${esc(t.label)}</strong><small>${esc(t.info)}</small></div>${ic('right',16)}</button>${links?`<div class="slot-links">${links}</div>`:''}</div></div>`
}
function calendarScreen(o){
 const d=cl(o.day||G.day,G.day,G.day+6),week=Array.from({length:7},(_,i)=>G.day+i);
 const slots=dailySlots(d),night=nightLedger();
 const strip=`<div class="date-strip">${week.map(n=>`<button ${action(()=>{o.day=n;redraw()})} aria-pressed="${n===d}" aria-label="${days[(n-1)%7]}, day ${n}">${n===G.day?'Today':days[(n-1)%7].slice(0,3)}<b>${n}</b><span>${[...new Set(dailySlots(n).map(t=>t.kind))].slice(0,3).map(k=>`<i class="${k}"></i>`).join('')}</span></button>`).join('')}</div>`;
 const end=d===G.day&&night.costs?`<button class="night-link" ${action(()=>show('bank'))}>${ic('money',19)}<span><b>Tonight’s bills · ${money(night.costs)}</b><small>${night.net>=0?money(night.net)+' projected cash':money(-night.net)+' cash shortfall'} after automatic payments</small></span>${ic('right',16)}</button>`:'';
 const birthday=G.flags.aging?`<small>Next birthday · Day ${G.day+28-p.bio.ageDays}</small>`:'';
 return panel('Calendar',days[(d-1)%7]+' · Day '+d+(d===G.day?' · '+clock(G.h):''),strip+`<div class="between diary-title"><h3>${d===G.day?'Today’s schedule':days[(d-1)%7]}</h3>${birthday}</div>`+slots.map(t=>calendarRow(t,d)).join('')+(slots.length?'':'<p>No commitments scheduled.</p>')+end,btn('Plans',()=>show('plans'),'grow',false,'people')+btn('Wait until…',()=>show('wait'),'grow',false,'clock'),'narrow','calendar')
}
function directoryBar(o,label){return `<div class="quick-filter">${ic('search',17)}<input id="directory-query" type="search" autocomplete="off" spellcheck="false" value="${esc(o.find||'')}" maxlength="56" aria-label="${label}" placeholder="${label}"><button aria-label="Clear search" id="reset-directory" hidden>${ic('close',16)}</button></div><p class="no-matches" hidden id="directory-empty">No matches. Try a shorter search.</p>`}
function bindDirectory(o){
 const q=$('directory-query'),clear=$('reset-directory');if(!q)return;
 const items=[...$('panel').querySelectorAll('[data-find]')];
 function update(){const words=foldText(o.find=q.value).split(' ');let n=0;for(let el of items){el.hidden=!words.every(w=>el.dataset.find.includes(w));if(!el.hidden)n++}clear.hidden=!o.find;$('directory-empty').hidden=!!n||!items.length}
 clear.onclick=()=>{q.value='';q.focus();update()};q.oninput=update;q.onkeydown=e=>{if(e.key==='Escape'&&q.value){e.stopPropagation();e.preventDefault();clear.click()}else if(e.key==='Enter'){e.preventDefault();items.find(el=>!el.hidden)?.click()}};update()
}
function pocketArt(){
 const night=G.h>=20||G.h<6;
 return `<svg aria-hidden="true" viewBox="0 0 178 88" preserveAspectRatio="xMaxYMax meet"><circle cx="122" cy="37" r="25" fill="${night?'#d1d9ff':'#ffd58c'}" opacity=".91"/><path d="M5 75h23V53h10v8h8V42h9v-6h7v6h6v26h8V35h9v-7h3v7h4v35h5V48h12v9h12V42h10v21h5V31h16v36h24v21H5z" fill="#373448" opacity=".64"/><path d="M0 83h21V64h15v9h12V58h7v-4h8v24h18v-9h11V43h5v-8h6v8h5v29h10V61h12v14h14V58h34v30H0z" fill="#202336"/><g stroke="#efb376" opacity=".75" stroke-width="1.5" stroke-dasharray="2 3"><path d="M95 47v17m5-17v17m5-17v12M56 60v12m4-13v12m62-6v7m4-6v9"/></g><g fill="#191c2c"><path d="M146 88q14-32 6-61 6 6 6 25 1 18-5 36z"/><path d="M153 30q-14-9-33 4 9-17 31-8-14-14-29-10 12-10 30 7-9-19-18-20 14 0 21 18 5-14 22-14-12 4-19 18 11-10 25-5-17 1-25 10 12-4 18 11-12-10-21-10-10 1-15 13 0-11 13-14"/></g></svg>`
}
function phoneHome(entries,o){
 const t=nextSlot(),when=t?forDay(t.from):G.day,day=Math.max(when,G.day);
 const time=t?.kind==='due'&&t.from<=now()?'By '+(t.to===G.day*24?'midnight':clock(t.to)):t&&t.from>now()?(when>G.day?'Tomorrow · ':'')+clock(t.from):t?'Now':days[(G.day-1)%7];
 const order=['Map','Rideshare','My ride','Order taxi','Fuel','Plans','Contacts','Messages','Calendar','Life','Health','Safety','Household','Work','Bank','Inventory','Vehicles','University','Campus','Parole','Fines & reports','Court','Gear & licenses','My crew','Gang zones','Black market','Supplies','Checklist','Progress','Beaches','City news','Wait','Saves','Settings'];
 const tags={'Fines & reports':'crime police incident points tickets bolo',Health:'doctor hospital medicine recovery injury clinic',Life:'mind needs emotions biology',Vehicles:'car garage cabin storage trunk',Map:'gps locations districts',Inventory:'bag items food',Plans:'date invitations social meetup',Bank:'money expenses budget bills savings',Calendar:'agenda schedule week time',University:'college studies class degree',Safety:'support boundaries buddy',Household:'home family children pets',Contacts:'people friends call',Court:'hearing arrest record',Work:'jobs career shift employment crews',Fuel:'gas station charge',Wait:'skip pass time',Rideshare:'taxi car destinations travel',Parole:'check in vance',Saves:'load game'};
 const colors={map:'mint',water:'blue',people:'purple',shield:'blue',scales:'purple',chat:'rose',phone:'mint',heart:'rose',care:'mint',money:'mint',home:'blue',mail:'blue',trophy:'yellow',sun:'yellow',gear:'blue',car:'gold',fuel:'mint',book:'purple'};
 const apps=entries.sort((a,b)=>order.indexOf(a[1])-order.indexOf(b[1])).map(([icon,name,fn,count])=>`<button class="app ${colors[icon]||'gold'}" data-find="${foldText(name+' '+(tags[name]||''))}" ${action(fn)}><span>${ic(icon,22)}</span>${esc(name)}${count?`<i>${count}</i>`:''}</button>`).join('');
 return `<div class="pocket-top"><strong>${money(G.cash)}</strong>${tag(G.weather)}${tag(G.heat?G.heat+'★ Wanted':'Connected',G.heat?'bad':'good')}</div><button class="pocket-day ${G.h>=20||G.h<6?'night':''}" ${action(()=>show('calendar',{day}))}>${pocketArt()}<span>${ic('calendar',14)} ${t?'Up next':'Calendar'} · ${time}</span><b>${esc(t?.label||'Your day is open')}</b><small>${esc(t?.l?.n||t?.info||'View your week')}</small></button>${directoryBar(o,'Search apps')}<div class="apps">${apps}</div>`
}
function toggleFavorite(id){if(!id||!publicStop(L[id])||!own(L,id))return;let b=bookOfTrips();b.saved=b.saved.includes(id)?b.saved.filter(v=>v!==id):[id,...b.saved].slice(0,500);saveTimer=36}
function mapFavorite(l){if(!l?.id||!own(L,l.id)||!publicStop(l))return '';let saved=bookOfTrips().saved.includes(l.id);return btn(saved?'Saved':'Save stop',()=>{toggleFavorite(l.id);redraw(true)},'small '+(saved?'selected':''),false,'star')}
function filterMapPlaces(v){
 const words=foldText(v).split(' ');let n=0;
 for(const el of $('places').querySelectorAll('button')){let l=L[el.querySelector('[data-stop-key]')?.dataset.stopKey];if(!l)continue;
  let terms=foldText([l.n,l.short,l.desc,district(l.x,l.z),kinds[l.kind],stopAliases[l.template||l.id],l.id===p.job?.id?'my job work':'',bookOfTrips().saved.includes(l.id)?'saved favorite':''].join(' '));
  el.hidden=!words.every(w=>terms.includes(w));if(!el.hidden)n++
 }$('empty-place').hidden=!!n
}
function arrivalHint(l,mode,d){
 const minutes=mode==='express'?Math.max(6,Math.round(4+d/12.5)):Math.ceil(d/(mode==='taxi'?9.4:12.4)+3),when=now()+minutes/60;
 const plan=myPlans().find(m=>m.place===l.id&&m.state==='going');
 let line=(mode==='express'?'Arrival ':'Est. arrival ')+clock(when)+(forDay(when)>G.day?' tomorrow':''),closed=(l.entry||l.hours)&&!serviceOpen(l,mod(when,24));
 if(closed)line+=l.private?' · Private property':' · Closed then, opens '+clock(l.hours[0]);
 else if(l.entry&&l.hours?.[1]!==24)line+=' · Closes '+clock(l.hours[1]);
 if(plan)line+=when>plan.start+1.5?' · Too late for your plans':when>plan.start?' · After your meeting starts':' · Meet '+shortName(G.people[plan.id])+' at '+clock(plan.start);
 return `<p class="arrival-line${closed?' gold':''}">${ic('clock',14)}${esc(line)}</p>`
}
function cargoShortcuts(c,side){
 const bin=storageFor(c)[side],count=itemCount(bin),home=garageAccess(c)||!c.removed&&distanceToLot(c,L.home)<18;
 if(!count)return '';
 const room=Object.entries(bin).some(([k,n])=>n>0&&(G.inv[k]||0)<9999);
 function unload(food){
  if(!canReachCar(c)||side==='trunk'&&car()===c)return;
  let total=0;
  if(food&&home){const keys=['grain','veg','protein'];let n=Math.min(bin.groceries||0,...keys.map(k=>999-G.pantry[k]));if(n>0){for(const k of keys)G.pantry[k]+=n;bin.groceries-=n;total+=n}n=Math.min(bin.fish||0,999-G.pantry.fish);if(n>0){G.pantry.fish+=n;bin.fish-=n;total+=n}}
  else if(!food)for(const [k,value] of Object.entries(bin)){let n=Math.min(value,9999-(G.inv[k]||0));if(n>0){G.inv[k]=(G.inv[k]||0)+n;bin[k]-=n;total+=n}}
  if(!total){toast('No more storage space.');return}
  saveTimer=36;hudTimer=0;redraw(true);toast(total+(total===1?' item':' items')+(food?' unpacked in the kitchen.':' moved to your bag.'))
 }
 return `<div class="quick-cargo">${count>1?btn('Take all',()=>unload(false),'small',!room,'bag'):''}${home&&(bin.groceries||bin.fish)?btn('Unpack in kitchen',()=>unload(true),'small',false,'home'):''}</div>`
}
function refreshID(f){if($('identity-name'))$('identity-name').textContent=f.name||'New resident';if($('identity-age'))$('identity-age').textContent=stageOf({...f,age:int(f.age,27,18,99)})}
function faceButtons(f,o,refresh){
 function shuffle(){o.previousFace={hair:f.hair,beard:f.beard,frames:f.frames,freckles:f.freckles,shades:f.shades};f.hair=pick(hairNames.map((_,i)=>i-1).filter(i=>i!==f.hair));f.freckles=Math.random()<.4;f.shades=false;f.frames=pick([0,0,1,2]);if(f.beard)f.beard=pick([1,2,3]);o.closeUp=true;refresh()}
 return `<div class="face-roll">${btn('Shuffle hair & face',shuffle,'small grow',false,'shuffle')}${o.previousFace?btn('Undo',()=>{Object.assign(f,o.previousFace);delete o.previousFace;refresh()},'small'):''}</div>`
}
