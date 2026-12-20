function shortcut327(){
 const plans=myPlans(),requests=plans.filter(m=>m.state==='invited').length,replies=openReplies().length;
 const next=plans[0],line=requests?requests+(requests===1?' new invitation':' new invitations'):replies?'Follow up after a meetup':next?shortName(G.people[next.id])+' · '+dayStamp(next.start):'Invitations, friends and dates';
 return tile('people','Meetups',esc(line),()=>show('plans'))
}
function reply327(a,line){
 msg(a.f.name,line);Object.assign(G.messages.at(-1),{peer305:a.id,owner305:p.id})
}
const slot327=m=>dailySlots(forDay(m.start)).find(t=>t.key==='social:'+m.id);
function retime327(m,key,e){
 // Preserve the relative lead of a pending alert, but never ring a second
 // time for an already delivered reminder or leave a canceled snooze behind.
 const t=key==='delay'&&e.sent<e.day&&slot327(m);
 if(!t){G.diary227.events=G.diary227.events.filter(v=>v!==e);return}
 const start=day272(e.day,e.minute)+60;
 e.day=Math.floor(start/1440)+1;e.minute=mod(start,1440);e.slot272=stamp272(t);
 e.memo=(plannerClock227(t.from)+' – '+plannerClock227(t.to)+' · '+t.info).slice(0,240)
}
function sendable327(a,o){
 const issue=bridge305(client305(o));if(issue){toast(issue);return false}
 if(!nearby(a,3)&&wait322(a,{at:now()})){
  o.note=shortName(a)+' can’t answer now. Try later or leave a message.';redraw(true);return false
 }
 return true
}
function going327(){
 let i=ui.length-2;
 while(i>=0&&ui[i].id==='plans'&&ui[i].arg.tab==='invite')i--;
 if(ui[i]?.id==='plans'){ui.splice(i+1);ui[i].arg={tab:'going'};redraw()}
 else{while(ui.at(-2)?.id==='plans'&&ui.at(-2).arg.tab==='invite')ui.splice(-2,1);replace('plans',{tab:'going'})}
}
function meetFrame327(o,title,body,footer='',actions=''){
 const u=client305(o),off=power305(u),relay=bridge305(u);
 if(off)return off;
 if(relay){
  const canPair=relay.startsWith('Link ');
  body=`<div class="quiet327">${art327()}<h2>Phone link required</h2><p>${canPair?'Link Messages to '+esc(handUnit().model.n)+' to see invitations and respond from this computer.':esc(relay)}</p>${canPair?btn('Link phone',()=>pair305(u),'primary',false,'phone'):btn('Back',back)}</div>`;
  footer=actions=''
 }
 return frame305(u,'meet327',bar317(u,title,actions)+`<div class="scroll305"><div class="inside327">${body}</div></div>`+footer)
}
// A small in-app postcard of the bay. The same shell has a light and a
// night palette, including over the desktop's linked Messages session.
function art327(){
 const night=G.h<6||G.h>=19;
 return `<svg class="bay327" viewBox="0 0 336 108" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sky327" x2="0" y2="1"><stop stop-color="${night?'#323566':'#ed8096'}"/><stop offset="1" stop-color="${night?'#bb79a1':'#ffcb8f'}"/></linearGradient></defs>
 <path fill="url(#sky327)" d="M0 0h336v78H0z"/><circle cx="192" cy="51" r="29" fill="${night?'#fff6dd':'#fff0b6'}"/>
 <path d="M0 61 52 38l22 5 17-6 33 20 11-3 16 8 36 9 51-12 18-14 22 2 18-15 40 6v44H0Z" fill="#bd607e" opacity=".75"/>
 <path fill="#714970" d="M0 49h62v13h7V47h13v8h6V34h13v29h7V51h12v13h14v5h96V54h10v-9h9v18h5V35h17v23h8V48h16v11h16V32h25v47H0Z"/>
 <path fill="#fed59e" d="M90 39h3v4h-3zm6 0h3v4h-3zm0 7h3v4h-3zm161-6h4v3h-4zm7 0h4v3h-4zm-7 6h4v3h-4zm7 6h4v3h-4z"/>
 <path fill="${night?'#53517f':'#dc7193'}" d="M0 72h336v36H0z"/><path d="M161 73h60m-52 5h41m-31 5h30m-23 6h15m-9 6h14m-63-16h-32m41 9h11m60-6h19" stroke="#ffcfac" stroke-width="2" stroke-linecap="round"/>
 <path d="M120 25q5-2 8 3 2-6 8-6m78-6q4-1 6 2 2-5 6-4" fill="none" stroke="#794565" stroke-linecap="round" stroke-width="1.8"/>
 <g fill="#3f365e"><path d="M0 82q43-8 81 6 26 11 89 19v4H0zm336-13q-27 9-57 22l-58 17h115zM76 85V71h68v2H90v12z"/>
 <path id="palm327" d="M42 93q11-41-3-65-12 0-22 14 0-14 16-19-16-6-29 3 9-15 28-10Q22 7 13 7q17-6 27 10Q51-1 72 9 56 9 47 20q21-6 27 13-14-8-26-6 14 4 12 21Q54 35 45 30q13 33 6 63z"/>
 <use href="#palm327" transform="translate(343 20) scale(-.72 .72)"/></g>
 <g fill="none" stroke="#474268" stroke-width="1.5"><circle cx="126" cy="54" r="14"/><path d="m118 72 8-18 7 18m-7-32v28m-14-14h28m-24-10 20 20m-20 0 20-20M99 73v10m12-10v8m12-8v8m12-8v8"/></g></svg>`
}
function conflict327(m,duration){
 const day=forDay(m.start),at=Math.round(mod(m.start,24)*60);
 if(day<G.day||day>G.day+6)return '';
 const clash=plan308(day).fixed.find(v=>v.t.key!=='social:'+m.id&&v.at<at+duration*60&&v.finish>at);
 return clash?'Overlaps '+clash.t.label:meetingHint(m).replace(/^ · /,'')
}
function card327(m,a,l,buttons,inv,at,name,cost,duration){
 const n=forDay(m.start),date=short227(n),when=plannerClock227(m.start),conflict=inv&&!canAccept(m)?'Overlaps another meetup':conflict327(m,duration);
 const copy=inv?'“'+m.line+'”':at?'You’re both here. Meet now to get started.':m.arrived?shortName(a)+' is waiting for you.':'Meet within 90 minutes of the start.';
 return `<article class="rsvp327"><header>${face305(a)}<span><b>${esc(a.f.name)}</b><small>${m.romantic?'Date':'Hangout'} · ${inv?'Invited you':m.arrived?'Arrived':'Going'}</small></span>${key305('chat','Message '+shortName(a),()=>openThread305(a))}</header><p>${esc(copy)}</p><button class="ticket327" ${action(()=>show('calendar',{day:n}))}><time>${date.split(' ')[0]}<b>${date227(n).getUTCDate()}</b></time><span><b>${esc(name)}</b><small>${when} · ${spanLabel(duration)} · ${cost?money(cost)+' each':'Free'}</small><small>${esc(l.n)}</small></span>${ic('right',16)}</button>${conflict?`<p class="warn327">${esc(conflict)}</p>`:''}<div class="ways327">${buttons}${inv?btn('Map',()=>openMap(l.id),'small',false,'pin'):''}</div></article>`
}
function empty327(title,sub,fn,label){
 return `<div class="quiet327">${art327()}<h2>${title}</h2><p>${sub}</p>${btn(label,fn,'primary',false,'plus')}</div>`
}
const filter327=(o,label)=>`<label class="filter327">${ic('search',17)}<input type="search" id="filter317" aria-label="${label}" placeholder="${label}" autocomplete="off" value="${esc(o.find317||'')}"></label>`;
const pick327=(place,day)=>show('plans',{tab:'invite',place,day});
function places327(o,short=false){
 const from=outside(),items=[];
 for(const [id,[what,price]] of Object.entries(outings)){
  const l=L[id];if(!l||!publicStop(l))continue;
  const open=serviceOpen(l);if(!short&&(o.free&&price||o.open&&!open))continue;
  items.push({id,l,price,what,open,d:dist(from,l.entry||l)})
 }
 items.sort((a,b)=>Number(b.open)-Number(a.open)||a.d-b.d);
 const turn=k=>{o[k]=!o[k];o.offset317=0;redraw()};
 const opts=short?'':filter327(o,'Search places and activities')+`<div class="chips327"><button aria-pressed="${!!o.free}" ${action(()=>turn('free'))}>Free</button><button aria-pressed="${!!o.open}" ${action(()=>turn('open'))}>Open now</button></div>`;
 const rows=items.slice(0,short?3:items.length).map(({id,l,what,price,d,open},i)=>{
  const label=price?money(price)+' each':'Free',hint=district(l.x,l.z);
  return `<article class="place327" data-find317="${esc(foldText([l.n,what,hint,label,outingInterests[id]].join(' ')))}"><button ${action(()=>openMap(id))} aria-label="Map · ${esc(l.n)}"><i class="spot327 tint${i%4}">${ic(travelIcon(l),20)}</i><span><b>${esc(l.n)}</b><small>${esc(what)} · ${label}</small><small>${usDistance44(Math.round(d))} · ${open?'Open now':'Closed'}</small></span></button><button class="ask327" aria-label="Invite to ${esc(l.n)}" ${action(()=>pick327(id,o.day))}>Invite</button></article>`
 }).join('');
 return opts+`<div class="group327">${rows}</div>`+(short?'':'<p hidden id="nothing317">No matching places. Try another search or filter.</p>')
}
function friends327(o){
 const where=L[o.place],peopleHere=people().filter(a=>a!==p&&relation(a.id).met&&!a.dead&&!G.house.includes(a.id));
 const choices=peopleHere.map(a=>{
  const r=relation(a.id),yes=canSuggest(a),days=yes&&where?[0,1,2].filter(i=>availableTimes(a,where.id,G.day+i).length):[];
  const free=yes&&(!where||!!days.length);
  const reason=free?where?'Available '+whenDay(G.day+days[0]).toLowerCase():socialStatus(a,r):yes?'No shared time at this place':myPlans().some(m=>m.id===a.id)?'Already invited':r.trust<14?'Get to know each other first':'Unavailable right now';
  const go=()=>show('makePlan',{id:a.id,place:o.place,day:o.day});
  return {rank:(free?1000:0)+r.trust,card:`<button class="friend327" data-find317="${esc(foldText(a.f.name))}" ${action(go)} ${free?'':'disabled'}>${face305(a)}<span><b>${esc(a.f.name)}</b><small>${esc(reason)}</small></span>${free?ic('right',16):''}</button>`}
 }).sort((a,b)=>b.rank-a.rank);
 const search=choices.length>4?filter327(o,'Find a friend'):'';
 return (where?`<button class="location327" ${action(()=>openMap(where.id))}>${ic('pin',16)} ${esc(where.n)} ${ic('right',16)}</button>`:'')+search+(choices.length?`<div class="group327">${choices.map(x=>x.card).join('')}</div><p id="nothing317" hidden>No matching friends.</p>`:`${art327()}<h2>Meet someone first</h2><p>Talk to people around town and build some trust. Friends you can invite will appear here.</p>`)+`<div class="more327">${btn('Open Contacts',()=>show('contacts',{tab:'all'}),'',false,'people')}${G.flags.socialEvents?btn('After Hours',()=>launchDownload('After Hours'),'','', 'music'):''}</div>`
}
function compose327(o,a,l,kinds,choose,dates,time,details,act,dur,who){
 const d=forDay(o.start),hint=conflict327(o,dur),travel=trip308(diary308(),d===G.day?outside():homeLot(),l,Math.round(mod(o.start,24)*60),d);
 const leave=o.start-travel.mins/60;
 const line=travel.mins?(diary308().mode==='walk'?'Walk':'Drive')+' · '+length308(travel.mins)+(leave>now()?' · Leave by '+plannerClock227(leave):' · Not enough travel time'):'Already nearby';
 const body=`<div class="peer327">${face305(a)}<span><b>${esc(a.f.name)}</b><small>${esc(socialStatus(a,relation(a.id)))}</small></span>${key305('chat','Message '+who,()=>openThread305(a))}</div>${kinds}${choose}${dateClue(o.place,a)}<button class="location327" ${action(()=>openMap(l.id))}>${ic('pin',18)}<span><b>${esc(act)}</b><small>${esc(district(l.x,l.z))} · ${esc(details)}</small></span>${ic('right',17)}</button><div class="days327">${dates}</div>${time}<button class="travel327" ${action(()=>openPlanning272(d))}>${ic('calendar',16)}<span>${short227(d,true)}<small>${line}</small></span>${ic('right',17)}</button>${hint?`<p class="warn327">${esc(hint)}</p>`:''}<p role="status">${esc(o.note||'Times fit '+who+'’s schedule and the venue’s hours. You’ll each pay at the meetup.')}</p>`;
 const footer=`<footer class="send327">${btn((o.romantic?'Ask out':'Send invite')+' · '+plannerClock227(o.start),()=>proposePlan(a,o),'primary',false,'chat')}</footer>`;
 return meetFrame327(o,'New invitation',body,footer)
}
V.plans=o=>{
 const plans=myPlans(),inv=plans.filter(m=>m.state==='invited'),going=plans.filter(m=>m.state==='going'),count=inv.length+openReplies().length;
 const tab=o.tab??=(count||!going.length?'inbox':'going');
 const change=k=>{o.tab=k;o.find317='';o.offset317=0;redraw()};
 if(tab==='invite')return meetFrame327(o,'Invite someone',friends327(o));
 if(tab==='prefs')return meetFrame327(o,'Preferences',`<div class="peer327">${face305(p)}<span><b>${esc(p.f.name)}</b><small>Meetups · ${esc(handUnit().model.n)}</small></span></div>`+select('When people approach',p.f.pace,socialPaces,v=>{p.f.pace=v;forgetHello();saveTimer=39;redraw(true)})+`<p>${G.flags.approaches?'Your preference affects greetings, flirting and new invitations. Existing meetups stay on your calendar.':'Greetings are off in Simulation settings.'}</p><div class="more327">${btn('Safety & boundaries',()=>show('support'),'','', 'shield')}${btn('Calendar',()=>show('calendar'),'','', 'calendar')}${btn('Contacts',()=>show('contacts'),'','', 'people')}</div>`);
 const tools=key305('plus','New invitation',()=>pick327(null,o.day),'',22)+key305('gear','Preferences',()=>show('plans',{tab:'prefs'}));
 const nav=[['inbox','mail','Invites',count],['going','calendar','Going',going.length],['near','pin','Places',0]].map(([k,icon,name,n])=>`<button aria-pressed="${tab===k}" ${action(()=>change(k))}><i>${ic(icon,21)}${n?`<em>${n}</em>`:''}</i>${name}</button>`).join('');
 const title=tab==='near'?'Places':tab==='going'?'Upcoming':'Invitations';
 const heading=`<div class="lead327"><h2>${title}</h2><small>${short227(G.day)}</small></div>`;
 let section='';
 if(tab==='near')section=places327(o);
 else{
  const ask=()=>pick327(null,o.day),cards=(tab==='going'?going:inv).map(planCard).join('')+(tab==='inbox'?recentReplies():'');
  section=cards||empty327(tab==='inbox'?'No new invitations':'Nothing booked yet',tab==='inbox'?'Choose a place and invite a friend.':'When you accept an invite, it also appears in Calendar.',ask,'Invite someone');
  section+=`<div class="lead327 sub327"><h3>Nearby places</h3><button ${action(()=>change('near'))}>See all ${ic('right',14)}</button></div>`+places327(o,true)
 }
 if(tab==='near'&&G.flags.socialEvents)section+=`<div class="more327">${btn('After Hours · Events',()=>launchDownload('After Hours'),'','', 'music')}</div>`;
 return meetFrame327(o,'Meetups',heading+section,`<nav aria-label="Meetups tabs" class="nav327">${nav}</nav>`,tools)
};