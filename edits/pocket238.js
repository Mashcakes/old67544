// Nothing in this list is an installable package or a remote action.
function retired238(k){return ['Inventory','Life','Saves','Wait','Checklist','Progress','Household','Gear & licenses','Supplies'].includes(k)}
V.player238=()=>{
 const links=[['bag','Inventory','bag','Items and wardrobe'],['heart','My life','life','Mind, needs and skills'],['home','Household','house','Family and home'],['care','Health','health','Self-care and supplies'],['phone','Devices','devices','Phones, computers and gear'],['file','Gear & licenses','gear','Equipment and permits'],['star','Interests','interests','Hobbies and practice'],['check','Checklist','checklist','Tasks and goals'],['trophy','Progress','progress','Stats and achievements']];
 return panel('Player & household',esc(p.f.name)+' · '+short227(G.day,true),`<div class="stack">${links.map(([i,n,id,line])=>tile(i,n,line,()=>show(id))).join('')}${memberFile()?tile('bag','Supplies','Carried lots',()=>showMarket(null,'bag')):''}</div>`,btn('Back',back,'fill'),'narrow','user')
};
function face238(){
 const minute=Math.floor(G.h*60+.00001),hand=(r,t,w)=>`<path d="M24 25v-${r}" transform="rotate(${t} 24 24)" fill="none" stroke="#1c2231" stroke-width="${w}"/>`;
 return `<circle cx="24" cy="24" r="21"/>${Array.from({length:12},(_,i)=>`<path d="M24 6v2" transform="rotate(${i*30} 24 24)" stroke="#71747c" stroke-width="1.2"/>`).join('')}${hand(11,minute*.5,2.6)}${hand(16,minute*6,1.9)}<circle cx="24" cy="24" r="2.1" fill="#ff7742"/>`
}
function clock238(u){
 const alerts=[];
 for(const t of G.diary227.events){
  if(t.lead<0)continue;
  const offset=(t.minute-t.lead)/60,from=Math.max(t.sent+1,Math.floor((now()-offset)/24)+2);
  const date=nextDate227(t,from);if(!date||date<from||!occurs227(t,date))continue;
  alerts.push({date,t,at:(date-1)*24+offset})
 }
 const rows=alerts.sort((a,b)=>a.at-b.at).map(({date,t,at})=>`<button ${action(()=>show('entry227',{day:date,id:t.id}))}><strong>${deviceTime237(at,u)}</strong><span>${esc(t.name)}<small>${dateLabel237(forDay(at),u)}${t.repeat?' · '+repeat227[t.repeat]:''}</small></span>${ic('right',16)}</button>`).join('');
 return `<section class="native238"><div class="clock238"><small>Palmera City</small><h2>${time170(u)}</h2><button ${action(()=>show('calendar',{day:G.day}))}>${dateLabel237(G.day,u,true)} ${ic('right',15)}</button></div><div class="between"><h3>Calendar alerts</h3><button class="act238" ${action(()=>show('entry227',{name:'Reminder'}))}>${ic('plus',16)} Add alert</button></div><div class="list238">${rows||'<p>No upcoming alerts.</p>'}</div><button class="act238" ${action(()=>settings170('Display'))}>Date & time settings ${ic('right',15)}</button></section>`
}
const wall238=u=>u.data.wall238&&net36().album.find(v=>v.caption===u.data.wall238);
function toggleWall238(item){
 const u=handUnit();u.data.wall238=wall238(u)===item?'':item.caption;saveTimer=38;redraw(true);toast(u.data.wall238?'Home screen updated':'Photo removed from home screen')
}
function photos238(u){
 const album=net36().album;let last=-1;
 const grid=album.map((v,i)=>{
  const n=v.shot237?.day||0,head=n!==last?`<h3>${n?dateLabel237(n,u):'Earlier photos'}</h3>`:'';last=n;
  return head+`<button aria-label="${esc(v.caption)}" ${action(()=>show('album121',{i}))}><img alt="" src="${v.photo}">${wall238(u)===v?'<span>Wallpaper</span>':''}</button>`
 }).join('');
 return `<section class="native238"><div class="between"><span>${album.length} / ${room121()} photos</span><button class="act238" ${action(()=>show('cityCamera'))}>${ic('camera',18)} Camera</button></div>${grid?`<div class="gallery238">${grid}</div>`:'<div class="empty238">'+logo151('Photos')+'<h2>Your photo library</h2><p>Pictures you take in Palmera will appear here.</p></div>'}</section>`
}
function outings238(u){
 const rows=interests.filter(k=>pastime[k]).map(k=>{
  const [id,title,,,fee]=pastime[k],l=L[id],here=pastimeHere(l),done=G.cool[practiceKey(k)]===G.day;
  return `<button ${action(()=>here&&!done?enjoyPastime(k):openMap(id))} ${here&&!done&&(p.ride||G.cash<fee||!canTravel())?'disabled':''}><span>${esc(title)}<small>${esc(l.n)} · ${fee?money(fee):'Free'}${done?' · Attended':''}</small></span>${here&&!done?'Join':ic('map',18)}</button>`
 }).join('');
 return `<section class="native238"><h3>${dateLabel237(G.day,u,true)}</h3><p>45-minute sessions · Check in at the venue.</p><div class="list238">${rows}</div></section>`
}
function clinic238(u){
 const visit=careOf(p),q=makeCarePlan(p),l=careRoute220(q.stay>0),call=!visit&&!clinic220();
 return `<section class="native238"><div class="mercy238"><h2>${ic('care',22)} Mercy Health</h2><small>${dateLabel237(G.day,u,true)}</small><strong>${esc(p.f.name)}</strong><span>${visit?'In treatment':'Patient portal'}</span></div><h3>Patient services</h3><div class="list238">${call?btn(q.stay?'Request ambulance':'Call the nurse line',nurse220,'',!access220(),'phone'):''}${btn('Medical bills',()=>show('health',{tab:'bill',portal238:true}),'',false,'file')}${btn('Care reminder',()=>show('entry227',{name:'Health check',memo:l.n}),'',false,'calendar')}</div><h3>Find care</h3><div class="list238">${siteTile220(l)}${l===L.clinic?'':siteTile220(L.clinic,'Mercy General')}</div></section>`
}