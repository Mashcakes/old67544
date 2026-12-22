// Device and browser history belong to the viewer. Reservations belong to the resident.
Object.assign(paths,{city393:'M2 9h20L12 3 2 9Zm2 11h16M3 22h18M6 11v7m4-7v7m4-7v7m4-7v7',list393:'M9 5h12M9 12h12M9 19h12M3 5h1m-1 7h1m-1 7h1'});
const desks393={civicHall:'IDs & resident records',motorOffice:'Licensing & registration',housingDesk:'Rent & housing help',commerceHall:'Contracts & bonds',benefits:'Family benefits',vitalRecords:'Certificates',socialOffice:'Employment records',parkingDept:'Permits & parking',laborOffice:'Workplace services',courtClerk:'Clerk services'};
function read393(g,v){
 const t=(g.day-1)*24+g.h,visits={};
 for(const owner of g.house){const a=v?.visits?.[owner];
  if(!a||!own(desks393,a.id)||!Number.isFinite(a.at)||a.at+.5<=t||a.at>t+24*10||a.at*2%1||a.at%24<L[a.id].hours[0]||a.at%24+.5>L[a.id].hours[1])continue;
  visits[owner]={id:a.id,at:a.at,ping:!!a.ping,checked:!!a.checked&&a.at<=t+.25}
 }
 return {visits}
}
const hall393=()=>G.hall393??=read393(G);
const visit393=()=>G.hall393?.visits?.[p.id];
const kiosk393=()=>['civicHall','publicWorks'].includes(p.lot)&&inGovernment(p.lot);
const offices393=()=>destinations().filter(x=>x.agency);
const online393=c=>c.s.owner===p.id&&(c.kiosk?kiosk393():c.pc?!!workspace83()&&usable300(handUnit(true))&&!handUnit(true).data.off370&&net269(handUnit(true))!=='Offline':phone361());
const when393=t=>short227(forDay(t))+' · '+usClock44(mod(t,24));
const day393=d=>days[mod(d-1,7)].slice(0,3)+' '+short227(d);
const at393=a=>!!a&&!a.checked&&now()>=a.at-.25&&now()<a.at+.5&&inGovernment(a.id)&&!p.q.length;
function clock393(){
 const v=G.hall393.visits;
 for(const owner in v){const a=v[owner];
  if(now()>=a.at+.5){delete v[owner];if(owner===p.id&&!a.checked)msg('City Hall','Check-in closed at '+L[a.id].n+'. Book a new visit or go to the counter during office hours.');saveTimer=38}
  else if(owner===p.id&&!a.checked&&!a.ping&&now()>=a.at-.5){a.ping=true;msg('City Hall',L[a.id].n+' · '+when393(a.at)+'. Check in at the counter up to 15 minutes early.');saveTimer=38}
 }
}
function diary393(day,add){
 const a=visit393();if(!a||a.checked||forDay(a.at)!==day)return;
 const h=mod(a.at,24);add('hall393',desks393[a.id],'city393',h,h+.5,L[a.id].n+' · Check in at the counter',()=>open393('visit',a.id),a.id,'due')
}
function options393(l,d){
 if(!own(desks393,l.id)||closed297(l,d))return [];
 const rows=[];for(let h=l.hours[0];h+.5<=l.hours[1];h+=.5){
  const at=(d-1)*24+h;
  if(at<now()+.251||!serviceOpen(l,h,d)||Object.values(hall393().visits).some(v=>v.id===l.id&&v.at===at))continue;
  rows.push(at)
 }
 return rows
}
function book393(c,l,at){
 if(!online393(c)||!options393(l,forDay(at)).includes(at)||visit393()?.checked)return redraw();
 const moved=!!visit393();hall393().visits[p.id]={id:l.id,at};
 msg('City Hall',(moved?'Visit moved':'Visit booked')+' · '+l.n+' · '+when393(at)+'. Check in at the counter.');
 saveTimer=39;hudTimer=0;go393(c,'resident',{day:0,slot:null,change:false,cancel:false})
}
function check393(a){
 if(!at393(a)||visit393()!==a)return redraw();
 a.checked=true;saveTimer=39;hudTimer=0;msg('City Hall',L[a.id].n+' · Checked in for '+desks393[a.id]+'. Proceed to the counter.');
 if(current()?.id==='municipal'&&current().arg.id===a.id)redraw();else show('municipal',{id:a.id})
}
function counter393(l,here){
 const a=visit393(),mine=a?.id===l.id;
 const visit=mine?(a.checked?'<div class="box">Checked in · '+esc(desks393[a.id])+'</div>':at393(a)?btn('Check in · '+when393(a.at),()=>check393(a),'primary fill',false,'calendar'):tile('clock','Your visit',when393(a.at),()=>open393('resident'))):'';
 const screen=here&&kiosk393()?tile('city393','Resident services · 311','Use the service terminal',()=>show('hall393',{kiosk393:true})):!here&&own(desks393,l.id)&&!mine?tile('calendar','Book a visit','Check appointment times',()=>open393('visit',l.id)):'';
 return visit+screen
}
function launch393(pc,page='home',state){
 const arg={page393:page,civic393:state?.owner===p.id?structuredClone(state):undefined};
 if(pc&&workspace83())return openApp83(workspace83().arg,'city393',arg);
 if(!appOn('Government'))return launchDownload('Government');show('hall393',arg)
}
function open393(page='home',office=''){
 if(kiosk393()&&!workspace83())return show('hall393',{kiosk393:true,page393:page,office});
 if(!workspace83()&&appOn('Government')&&phone361())return show('hall393',{page393:page,office});
 follow266('city'+(page==='home'?'':'/'+page),!!workspace83());
 if(office&&current()?.id==='internet'){const t=here84(current().arg);if(t.site==='city'){t.civic393={owner:p.id,office};redraw()}}
}
function context393(o,t){
 const a=t||o;if(a.civic393?.owner!==p.id)a.civic393={owner:p.id,office:o.office};
 return {o,t,s:a.civic393,pc:!!(workspace83()||o.pc),kiosk:!!o.kiosk393,page:t?t.section:o.page393||'home'}
}
function go393(c,page,data={}){
 Object.assign(c.s,data);if(c.t)return browse43(c.o,'city','',page);
 c.o.page393=page;redraw()
}
function webTo393(c,key){
 const [site,page='home']=key.split('/');
 if(c.kiosk)return toast('Use a phone or computer to open this website.');
 if(c.t)return browse43(c.o,site,'',page);follow266(key,c.pc)
}
const textBtn393=(title,fn,icon='',kind='',off=false)=>`<button type="button" class="text393 ${kind}" ${off?'disabled':''} ${action(fn)}>${icon?ic(icon,17):''}${esc(title)}</button>`;
const row393=(icon,title,sub,fn,tail='',mode='')=>`<button type="button" class="row393 ${mode}" ${action(fn)}><i>${ic(icon,19)}</i><span><strong>${esc(title)}</strong>${sub?`<small>${esc(sub)}</small>`:''}</span>${tail?`<b>${esc(tail)}</b>`:''}${ic('right',15)}</button>`;
const box393=(title,html)=>`<section class="part393">${title?`<h3>${esc(title)}</h3>`:''}<div class="sheet393">${html}</div></section>`;
const para393=v=>`<p class="help393">${esc(v)}</p>`;
function seal393(){return `<svg class="seal393" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="#0e726f"/><circle cx="20" cy="20" r="16.5" stroke="#bce7d7" stroke-width="1" fill="none"/><path fill="#ffce6d" d="M10 20a10 10 0 0 1 20 0Z"/><path fill="#fff" d="M9 19 20 12l11 7v2H9zm3 3h2v5h-2zm7 0h2v5h-2zm7 0h2v5h-2zM10 28h20v1H10z"/><path d="M13 31q4-1 7 0t7 0" stroke="white" stroke-width="1.5" fill="none"/></svg>`}
function skyline393(){return `<svg class="sky393" viewBox="0 0 204 111" aria-hidden="true"><circle fill="#ffc862" cx="137" cy="55" r="45"/><path fill="#468997" d="M0 99V79h15V56h9v12h13V42h11V29h4v13h10v41h19v-8h55v-9h27V41h5v-6h8v7h9v34h19v35H0z"/><path d="M15 110V74h169v36" fill="#9cccc4"/><path fill="#e7bb67" d="M78 47a24 23 0 1 1 48 0z"/><path fill="#ffeac1" d="M99 21v-6h6v6zm-21 25h48v11H78zM52 66l50-21 51 21v5H52zm5 7h90v34H57z"/><path d="M89 44Q90 29 102 24M102 24v20m0-20q13 5 14 20M76 46h53" stroke="#fff8d7" stroke-width="2.6" fill="none"/><path d="m67 64 35-14 36 14z" fill="#d09e55"/><path fill="#154f65" d="M64 74h9v30h-9zm18 0h9v30h-9zm17 0h8v30h-8zm16 0h9v30h-9zm18 0h8v30h-8zM23 81h5v9h-5zm11 0h5v9h-5zm11 0h5v9h-5zm111 0h5v9h-5zm11 0h5v9h-5zm11 0h5v9h-5z"/><path d="M52 107h100" stroke="#fff5d8" stroke-width="6"/><path d="M169 111q0-44 5-50M30 111Q30 86 24 72" fill="none" stroke="#07394a" stroke-width="4"/><path fill="#07394a" d="M174 61q-2-18-23-14 12 1 13 7-14-4-18 11 9-7 20-5-14 6-10 18 6-12 17-14 9 4 13 14 3-11-7-16 9-5 20 3-6-15-20-10 4-9 12-11-14-1-17 17M23 72q-7-11-20-5l13 4q-12 1-12 10l16-7-5 14 10-14 14 7q-4-11-12-10 8-6 12-4-11-6-16 5M0 111v-9q15-12 28-1 12-12 25 10h95q10-15 23-8 20-16 33 0v8Z"/></svg>`}
function booking393(c){
 const a=visit393();if(!a)return '';
 const l=L[a.id],s=c.s;
 const end=()=>{if(a!==visit393()||a.checked||!online393(c))return redraw();delete hall393().visits[p.id];msg('City Hall','Visit canceled · '+l.n+' · '+when393(a.at)+'.');saveTimer=38;hudTimer=0;go393(c,'resident',{cancel:false,change:false})};
 return box393(a.checked?'Checked in':'Your appointment',row393('calendar',l.n,when393(a.at),()=>openMap(l.id))+'<div class="pad393">'+para393(a.checked?'Continue with the clerk.':desks393[a.id]+' · Check in from 15 minutes before your appointment until 30 minutes after it starts.')+`<div class="buttons393">${a.checked?textBtn393('Counter',()=>show('municipal',{id:l.id}),'city393'):s.cancel?textBtn393('Confirm cancellation',end,'','danger393')+textBtn393('Keep visit',()=>go393(c,c.page,{cancel:false})):(at393(a)?textBtn393('Check in',()=>check393(a),'check','fill393'):'')+textBtn393('Reschedule',()=>go393(c,'visit',{office:a.id,slot:0,day:0,change:true}))+textBtn393('Cancel visit',()=>go393(c,c.page,{cancel:true}))}</div></div>`)
}
function visitPage393(c){
 const s=c.s,l=L[s.office]?.agency?L[s.office]:L.civicHall;
 const list=()=>go393(c,'offices',{day:0,slot:0,change:false});
 let b=textBtn393('All offices',list,'back','plain393')+`<h2>${esc(l.n)}</h2>`+para393(l.desc);
 b+=box393('',row393('pin',district(l.x,l.z),hoursLabel(l),()=>openMap(l.id),serviceOpen(l)?'Open':'Closed',serviceOpen(l)?'':'muted393')+row393('city393',inGovernment(l.id)?'Go to counter':'Counter services','Eligibility, fees & jobs',()=>show('municipal',{id:l.id})));
 const a=visit393();if(!own(desks393,l.id))return b+para393('Walk-in service during opening hours.');
 if(!s.change&&a?.id===l.id||a?.checked)return b+booking393(c);
 const dates=[];for(let d=G.day;d<G.day+9&&dates.length<4;d++){const slots=options393(l,d);if(slots.length)dates.push({d,slots})}
 if(!dates.length)return b+para393('No appointments available. Walk-ins are welcome.');
 const q=dates.find(x=>x.d===s.day)||dates[0];
 b+=`<h3>${a?'Move your appointment':'Book a visit'}</h3>`+para393(desks393[l.id]+' · 30 min check-in window. Bring any required documents.');
 b+=`<div class="choices393 dates393">${dates.map(({d})=>`<button aria-pressed="${d===q.d}" ${action(()=>go393(c,'visit',{day:d,slot:null}))}>${esc(day393(d))}</button>`).join('')}</div><div class="choices393 slots393">${q.slots.map(at=>`<button aria-pressed="${at===s.slot}" ${action(()=>{s.slot=at;document.querySelectorAll('.slots393 button').forEach((b,i)=>b.setAttribute('aria-pressed',q.slots[i]===at));$('book393').disabled=false;$('book393').textContent=(a?'Move to ':'Book · ')+when393(at)})}>${usClock44(mod(at,24))}</button>`).join('')}</div>`;
 if(a)b+=para393('Confirming replaces your visit at '+L[a.id].n+' on '+when393(a.at)+'.');
 return b+`<button class="text393 fill393" id="book393" ${q.slots.includes(s.slot)?'':'disabled'} ${action(()=>book393(c,l,s.slot))}>${q.slots.includes(s.slot)?(a?'Move to ':'Book · ')+when393(s.slot):'Select a time'}</button>`
}
function officeList393(c){
 const s=c.s,ls=offices393(),here=outside();
 if(s.near)ls.sort((a,b)=>dist(a,here)-dist(b,here));
 const match=l=>foldText([l.n,l.desc,desks393[l.id],district(l.x,l.z),hoursLabel(l)].join(' ')).includes(foldText(s.q));
 const search=v=>{s.q=v;let n=0;Array.from($('list393').children).forEach((r,i)=>{r.hidden=!match(ls[i]);if(!r.hidden)n++});$('count393').textContent=n+' of '+ls.length+' locations';$('empty393').hidden=!!n};
 const n=ls.filter(match).length;
 return `<h2>Office directory</h2><label class="find393">${ic('search',18)}<input aria-label="Find an office" placeholder="Search by office or service" maxlength="60" value="${esc(s.q)}" ${change(search)}></label><div class="by393"><span id="count393">${n} of ${ls.length} locations</span>${textBtn393(s.near?'Directory order':'Nearest first',()=>go393(c,'offices',{near:!s.near}),'pin','plain393')}</div><div class="sheet393" id="list393">`+ls.map(l=>`<div ${match(l)?'':'hidden'}>${row393(l.id==='motorOffice'?'car':'city393',l.n,district(l.x,l.z)+' · '+hoursLabel(l),()=>go393(c,'visit',{office:l.id,slot:null,day:0,change:false}),serviceOpen(l)?'Open':'Closed',serviceOpen(l)?'':'muted393')}</div>`).join('')+`</div><p id="empty393" ${n?'hidden':''}>No matching offices.</p>`
}
function resident393(c){
 const a=residentCard(),v=G.municipal,b=hallState(),hall=()=>go393(c,'visit',{office:'civicHall',day:0,slot:0,change:false});
 return `<h2>${esc(p.f.name)}</h2>`+para393('Resident account · '+homeLot().n)+booking393(c)+box393('Your records',row393('user','Resident identification',a.card?(a.address===homeId()?'Address current':'Update your address in person'):'Apply in person at City Hall',hall,a.card?'Issued':'')+row393('file','Documents & licenses',G.points+' driving points'+(v.hours?' · '+v.hours+'h of service due':''),()=>show('passport'))+row393('scales','Fines & hearings','Notices, payment and review',()=>show('reports',{tab:'account'})))+box393('Local government',row393('flag','Elections & planning',b.votes[p.id]?'Ballot recorded':pollsOpen()?'Voting open at City Hall':'Vote in person · '+short227(b.end-2)+' – '+short227(b.end),()=>show('ballot',{tab:p.id===b.mayor?'office':'poll'}))+row393('people','Community budget',v.until>=G.day?councilName(v.council)+' through '+short227(v.until):'Visit City Hall to propose a program',()=>show('municipal',{id:'civicHall'}))+row393('job','City jobs','Public service vacancies',()=>show('work',{tab:'jobs',sector:'public'})))
}
function welcome393(c){
 const home=homeLot(),vis=visit393(),t=next373();
 const intro=`<header class="hero393">${skyline393()}<div><small>${esc(day393(G.day))}</small><strong>${c.t?'City of Palmera':'Hi, '+esc(shortName(p))}</strong><span>${esc(district(home.x,home.z))}</span></div></header>`;
 let b=intro;
 if(vis)b+=box393('',row393('calendar',vis.checked?'Visit in progress':when393(vis.at),L[vis.id].n,()=>go393(c,'resident')));
 const service=row393('box','Trash & recycling',t?'Next collection · '+when393(t):'Collection schedule',()=>c.kiosk?openMap('publicWorks'):webTo393(c,'flow/waste'));
 b+=`<div class="spread393"><div>${box393(home.n,row393('bolt','Palm Current',outage114()?'Service interruption':'Utility usage, service & repairs',()=>webTo393(c,'flow/network'))+service)}</div><div>${box393('Quick links',row393('city393','Book a visit','Hours, counter services & jobs',()=>go393(c,'offices'))+row393('user','My resident account','ID, licenses, voting & more',()=>go393(c,'resident')))}</div></div>`;
 const head=wire111()[0];if(head)b+=box393('City news',row393('file',head.title,head.line,()=>show('news')));
 return b
}
function page393(c){
 if(!online393(c))return `<h2>Connection unavailable</h2>`+para393(c.kiosk?'The counter is closed.':'Reconnect to load your City Hall account.')+textBtn393('Try again',()=>redraw());
 if(c.page==='offices')return officeList393(c);
 if(c.page==='visit')return visitPage393(c);
 if(c.page==='resident')return resident393(c);
 return welcome393(c)
}
function city393(c){
 const active=c.page==='visit'?'offices':c.page;
 const groups=[['home','home','Home'],['offices','city393','Offices'],['resident','user','Account']];
 const nav=`<nav class="nav393" aria-label="City Hall sections">${groups.map(([k,i,n])=>`<button aria-pressed="${k===active}" ${action(()=>go393(c,k,{cancel:false}))}>${ic(i,20)}${n}</button>`).join('')}</nav>`;
 const brand=`<div class="brand393">${!c.t?`<button aria-label="Back" ${action(()=>c.page!=='home'?go393(c,c.page==='visit'?'offices':'home'):back())}>${ic('back',18)}</button>`:''}<button class="mark393" ${action(()=>go393(c,'home'))}>${seal393()}<strong>${c.t?'City of Palmera':'City Hall'}<small>${c.t?'Official city website':c.kiosk?'Service terminal':'Palmera'}</small></strong></button>${c.t?textBtn393('Open City Hall',()=>launch393(c.pc,c.page,c.s),'','launch393'):`<button aria-label="${c.pc?'Resident account':'Close'}" ${action(c.pc?()=>go393(c,'resident'):closeAll)}>${ic(c.pc?'user':'close',18)}</button>`}</div>`;
 return `<div id="city393" class="portal393 ${c.t?'web393':''}">${brand}${c.t?nav:''}<div class="body393">${page393(c)}</div>${c.t?'':nav}</div>`
}
function web393(o,t,page){return city393(context393(o,t))+clipBar266(o,t,page)}
V.hall393=o=>{
 const c=context393(o);
 if(c.kiosk)return panel('City Hall','Resident services',city393(c),btn('Leave terminal',back,'fill'),'kiosk393 narrow','city393');
 const u=handUnit(c.pc),loss=power305(u);if(loss)return loss;
 return frame305(u,'hall393',city393(c))
};