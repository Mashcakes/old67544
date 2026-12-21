const homeApps=['Inventory','Life','Health','Work','Property','Orders','Rideshare','My ride','Vehicles','Plans','University','Safety','Calendar'];
const dockApps=['Contacts','Messages','Map','Bank'];
function phonePanel(entries,o){
 const unread=G.messages.filter(a=>!a.read).length,night=G.h<6||G.h>=19;
 const status=`<div class="phone-status"><strong>${clock(G.h)}</strong><span class="earpiece"></span><div><svg width="53" height="16" viewBox="0 0 53 16" aria-label="Connected"><path fill="currentColor" d="M1 10h3v4H1zM6 7h3v7H6zm5-3h3v10h-3zm5-3h3v13h-3zM30 5h15v6H30zM50 6h2v4h-2z"/><rect x="27" y="2.5" width="21" height="11" rx="2.5" stroke="currentColor" stroke-width="1.4" fill="none"/></svg></div></div>`;
 const sub=`<div class="between device-top"><span>${days[(G.day-1)%7]} · Day ${G.day}</span><div>${btn(o.library?'Home':'All apps',()=>{o.library=!o.library;o.find='';redraw()},'small',false,o.library?'home':'grid')}<button class="iconbtn" aria-label="Close" ${action(closeAll)}>${ic('close',15)}</button></div></div>`;
 const actionMap=new Map(entries.map(e=>[e[1],e]));
 $('panel').className='phone handset'+(night?' evening':'')+(o.library?' library':'');
 return status+sub+`<div class="device-scroll">${phoneHome(entries,o)}</div><div class="phone-dock">${dockApps.map((n,i)=>{const [icon,,fn,count]=actionMap.get(n);return phoneIcon(icon,n,fn,n==='Messages'?unread:count,['green','blue','amber','teal'][i],false)}).join('')}</div><button class="phone-home" aria-label="${o.library?'Home screen':'Put phone away'}" ${action(()=>{if(o.library){o.library=false;o.find='';redraw()}else closeAll()})}><span></span></button>`
}
function phoneIcon(icon,name,fn,count,tone,find){
 return `<button class="phone-icon ${tone}" ${find?`data-find="${esc(find)}"`:''} ${action(fn)}><span>${ic(icon,23)}${count?`<em>${count>99?'99+':count}</em>`:''}</span><b>${esc(name)}</b></button>`
}
function handset(entries,o,day,t,time,order,tags,colors){
 Object.assign(tags,{Orders:'shopping online grocery deliveries pharmacy shop supplies food meals takeaway',Lawyers:'law court lawyer legal attorney counsel',Interests:'skills hobbies activities practice music arts classes',Bank:'bank savings investing portfolio mortgage loans stocks',Health:'body care pregnancy personal supplies clinic medical pharmacy'});
 const routes=[['book','City guide',()=>show('guide',{tab:'controls'})],['pause','Pause',()=>show('pause')]];
 const list=entries.concat(routes);
 const tone={Bank:'teal',Orders:'amber',Health:'rose',Inventory:'teal',Life:'purple',Rideshare:'yellow',Work:'orange',Plans:'rose',Messages:'blue',University:'blue',Property:'indigo',Calendar:'light',Vehicles:'sky',Safety:'green'};
 const rank=n=>homeApps.includes(n)?homeApps.indexOf(n):100+order.indexOf(n);
 const apps=list.sort((a,b)=>o.library?a[1].localeCompare(b[1]):rank(a[1])-rank(b[1])).map(([icon,name,fn,count])=>phoneIcon(icon,name,fn,count,(tone[name]||colors[icon]||'indigo')+(dockApps.includes(name)?' dock-result':homeApps.includes(name)?'':' secondary-app'),foldText(name+' '+(tags[name]||'')))).join('');
 const badge=G.town.orders.filter(isReady).length,weather=G.weather==='Rain'?'rain':G.h<6||G.h>19?'moon':'sun';
 const next=badge?badge+' order'+(badge>1?'s':'')+' ready':t?.label||'No plans today';
 return `${directoryBar(o,'Search apps')}<div class="device-widgets"><button class="phone-weather" ${action(()=>show('news'))}>${pocketArt()}<span>${ic(weather,15)} ${G.weather}</span><strong>${Math.round(tempNow())}°</strong><small>${esc(district(outside().x,outside().z))}</small></button><button class="phone-next" ${action(()=>badge?show('orders',{tab:'track'}):show('calendar',{day}))}><span>${ic(badge?'box':'calendar',14)} ${badge?'Orders':time}</span><strong>${esc(next)}</strong><small>${badge?'View collection details':esc(t?.l?.n||t?.info||'Open calendar')}</small></button></div><div class="app-list">${apps}</div><div class="device-finance">${btn(money(G.cash)+' cash',()=>show('bank'),'small',false,'money')}${btn('City guide',routes[0][2],'small',false,'book')}${btn('Pause',routes[1][2],'small',false,'pause')}</div>`
}
function threadLink(a){return btn('Messages',()=>show('thread',{from:a.f.name}),'small',false,'mail')}
const canSend=a=>a&&a!==p&&relation(a.id).met&&!unavailable(a)&&!guarded(a)&&!silenced(a)&&!a.noContact&&!(relation(a.id).giveSpace>now());
function sentText(a,t){G.messages.push({from:a.f.name,t,day:G.day,hour:G.h,out:true,read:true});if(G.messages.length>60)G.messages.shift();useHands('texting',2.4);saveTimer=38}
const checkIns={ask:'How’s your day going?',share:'I saw something that made me think of you.',kind:'Just checking in. I’m here if you need me.'};
function textResident(a,kind){
 if(!canSend(a)||!own(checkIns,kind)||G.town.texts.some(e=>e.to===a.id&&e.owner===p.id)||G.cool['text_'+p.id+'_'+a.id]>now())return;
 sentText(a,checkIns[kind]);const d=DEF[a.id],busy=isOnDuty(a),late=G.h>=22||G.h<7;
 const after=late?mod(7.5-G.h,24):busy?cl(mod((d?.end||18)-G.h,24),.1,8):0;
 G.town.texts.push({to:a.id,owner:p.id,at:now()+after+rnd(.08,.37),kind});G.cool['text_'+p.id+'_'+a.id]=now()+3;redraw(true)
}
function checkReplies(){
 const list=G.town.texts;if(!list.length)return;
 for(let i=list.length-1;i>=0;i--){
  const v=list[i];if(now()<v.at||v.owner!==p.id)continue;list.splice(i,1);
  const a=G.people[v.to];if(!canSend(a)||now()-v.at>48)continue;
  const r=relation(a.id),m=mood(a),low=m.balance<-.22||a.bio.battery<27,like=a.f.likes[0]?.toLowerCase()||'a day off';
  const close=r.trust>25,kind=v.kind==='kind',shared=a.f.likes.find(k=>p.f.likes.includes(k));
  let line=low?kind?'That means a lot. Today’s been tough.':'It’s been a long day. Let’s talk another time.':kind?close?'Thanks. I’m glad we can check in like this.':'Thanks for asking, I’m okay.':v.kind==='share'?shared?'Was it about '+shared.toLowerCase()+'? You know me too well.':'Tell me about it next time we meet!':a.f.personality[1]>6?'Pretty good! We should make plans soon.':'Not bad. Making some time for '+like+' today.';
  if(r.tension>24){line='I could use a little space right now.';r.giveSpace=now()+12}else if(!low||kind){changeRel(a,kind&&low?4:1);changeNeed({social:5});changeNeed({social:4},a);if(kind)stress(-3,a)}
  msg(a.f.name,line);toast('Message · '+shortName(a),'var(--blue)')
 }
}
function messageStamp(v){return whenDay(v.day)+(v.hour>=0?' · '+clock(v.hour):'')}
V.messages=o=>{
 const threads=new Map();for(const v of [...G.messages].reverse()){
  if(!threads.has(v.from))threads.set(v.from,{last:v,count:0});if(!v.read)threads.get(v.from).count++
 }
 const rows=[...threads].map(([name,{last,count}])=>`<button class="thread-row${count?' unread':''}" data-find="${esc(foldText(name+' '+last.t))}" ${action(()=>show('thread',{from:name}))}><span>${esc(name.slice(0,1).toUpperCase())}</span><div><div class="between"><b>${esc(name)}</b><small>${messageStamp(last)}</small></div><p>${last.out?'You: ':''}${esc(last.t)}</p></div>${count?`<i>${count}</i>`:ic('right',15)}</button>`).join('');
 return panel('Messages','Palmera network · '+G.messages.filter(m=>!m.read).length+' unread',`${recentReplies()}${myPlans().length?tile('people','Invitations & plans','View dates and meetups',()=>show('plans')):''}${directoryBar(o,'Search conversations')}<div>${rows||'<p>No messages yet.</p>'}</div>`,btn('Mark all read',()=>{G.messages.forEach(v=>v.read=true);redraw(true)},'',G.messages.every(v=>v.read))+btn('Contacts',()=>show('contacts'),'primary',false,'people'),'phone','mail')
};
V.thread=o=>{
 const a=people().find(v=>v.f.name===o.from&&v!==p),r=a&&relation(a.id),can=canSend(a),pending=a&&G.town.texts.some(v=>v.owner===p.id&&v.to===a.id),recent=a&&G.cool['text_'+p.id+'_'+a.id]>now();
 const rows=G.messages.filter(v=>v.from===o.from).slice(-24);for(const v of rows)v.read=true;
 const chat=rows.map(v=>`<div class="bubble-row${v.out?' mine':''}"><div>${esc(v.t)}</div><small>${messageStamp(v)}</small></div>`).join('');
 const reply=can?pending?'<p class="note">Sent · they’ll reply when free.</p>':recent?'<p>Give them a little time before texting again.</p>':`<div class="reply-choices">${Object.entries(checkIns).map(([k,n])=>btn(n,()=>textResident(a,k),'small')).join('')}</div>`:a?'<p>Not available for messages right now.</p>':'<p>Service notifications · replies unavailable.</p>';
 const links=a&&r.met?btn('Profile',()=>show('contact',{id:a.id}),'small',false,'user')+(can?btn('Call',()=>show('talk',{id:a.id,tab:'chat',phone:true}),'primary small',false,'phone'):''):o.from==='Palmera Trust'?btn('Bank',()=>show('bank'),'primary'):o.from==='City orders'?btn('Orders',()=>show('orders',{tab:'track'}),'primary'):'';
 return panel(esc(o.from),'Messages',`<div class="conversation-log">${chat||'<p>Start a conversation.</p>'}</div>${a&&openReplies().some(v=>v.id===a.id)?btn('Reply to follow-up',()=>show('messages'),'fill',false,'heart'):''}${reply}`,btn('Back',back)+links,'phone','mail')
};
