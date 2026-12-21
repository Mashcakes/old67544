function bridgeUI305(u){
 if(!u.pc)return '';
 const why=bridge305(u),pair=!why||why.startsWith('Link '),net=net269(u)==='Offline';
 return `<div class="relay305">${ic(why?'phone':'signal',16)}<span>${esc(why||handUnit().model.n+' connected')}</span>${pair?`<button ${action(()=>pair305(u))}>${why?'Link':'Unlink'}</button>`:net?`<button ${action(()=>openRig269(u))}>Network</button>`:''}</div>`
}
function title305(u,o,title,picking){
 const close=u.pc?'':key305('close','Close',closeAll,'dismiss305',17);
 const exit=picking?key305('back','Back',()=>{if(o.share305)back();else{o.compose305=false;o.find='';redraw()}}):ui.length>1&&!u.pc?key305('back','Back',back):'';
 return `<header class="title305">${exit}<strong>${esc(title)}</strong>${!picking?key305('write','New message',()=>{o.compose305=true;o.find='';redraw()},'primary305',22):''}${close}</header>`
}
function address305(u,o){
 const peopleHere=people().filter(a=>canSend(a)).sort((a,b)=>a.f.name.localeCompare(b.f.name));
 const why=bridge305(u);
 let list=why?`<div class="hint305">${esc(why)} to send a message.</div>`:peopleHere.map(a=>`<button class="personRow305" data-find="${esc(foldText(a.f.name+' '+(DEF[a.id]?.role||'')))}" ${action(()=>openThread305(a,o.share305))}>${face305(a)}<span><b>${esc(a.f.name)}</b><small>${esc(DEF[a.id]?.role||'Resident')}</small></span>${ic('right',15)}</button>`).join('');
 return `<main class="directory305">${title305(u,o,o.share305?'Share via Messages':'New message',true)}${bridgeUI305(u)}${directoryBar(o,'Search contacts')}<div class="scroll305 device-scroll">${list||'<p class="hint305">No contacts are available. Introduce yourself to someone in Palmera first.</p>'}</div><footer><button ${action(()=>show('contacts'))}>${ic('people',18)} Contacts</button></footer></main>`
}
function inbox305(u,o,active=''){
 if(o.compose305||o.share305)return address305(u,o);
 const all=visible305(u),threads=new Map(),tab=o.tab305||'all',unread=all.filter(t=>!t.read).length;
 function get(name){if(!threads.has(name))threads.set(name,{name,a:person305(name),items:[],count:0,draft:null,pin:tagged305(u,'pins',name)});return threads.get(name)}
 for(const v of all.slice().reverse()){const th=get(v.from);th.items.push(v);if(!v.read)th.count++}
 if(!bridge305(u))for(const v of u.data.chat305.drafts)if(v.by===p.id&&own(G.people,v.to))get(G.people[v.to].f.name).draft=v;
 const items=[...threads.values()].filter(t=>tab==='all'||(tab==='people'?t.a:tab==='notices'?!t.a:t.count)).sort((a,b)=>Number(b.pin)-Number(a.pin)||Number(!!b.draft)-Number(!!a.draft));
 const filter=Object.entries({all:'All',unread:'Unread'+(unread?' '+unread:''),people:'People',notices:'Services'}).map(([id,n])=>`<button aria-pressed="${id===tab}" ${action(()=>{o.tab305=id;o.find='';redraw()})}>${n}</button>`).join('');
 const rows=items.map(({a,name,items,count,pin,draft})=>{
  const v=items[0],desc=draft?draft.body||'Attachment':v?.meta232?summary232(v):v?.t||'',time=v?v.day===G.day&&v.hour>=0?deviceTime237(v.hour,u):v.day===G.day-1?'Yesterday':short227(v.day):'';
  const open=()=>{if(active===name)return;const arg={from:name,pc:u.pc};if(u.pc&&current().id==='thread')replace('thread',arg);else show('thread',arg)};
  const muted=tagged305(u,'quiet',name),find=foldText(name+' '+desc+' '+items.map(t=>t.t).join(' '));
  return `<button class="thread-row row305 ${count?'new305':''}" aria-current="${active===name}" data-find="${esc(find)}" ${action(open)}>${face305(a,name)}<span class="desc305"><span><b>${esc(name)}</b>${pin?glyph305('pin',13):''}${muted?ic('mute',12):''}<time>${time}</time></span><span class="brief305">${draft?'<em>Draft: </em>':v?.out?'You: ':''}${esc(desc)}</span></span>${count?`<span class="count305">${count}</span>`:''}</button>`
 }).join('');
 const plans=myPlans().length,updates=recentReplies();
 return `<main class="directory305">${title305(u,o,'Messages')}${bridgeUI305(u)}${directoryBar(o,'Search conversations')}<nav class="pills305">${filter}</nav><div class="scroll305 device-scroll">${updates?`<div class="updates305">${updates}</div>`:''}${plans?`<button class="plans305" ${action(()=>show('plans'))}>${ic('calendar',18)} Invitations &amp; plans · ${plans} ${ic('right',16)}</button>`:''}${rows||`<p class="hint305">${tab==='unread'?'You’re all caught up.':tab==='people'?'Start a message with someone you’ve met.':'No conversations here yet.'}</p>`}</div><footer><button ${action(()=>{all.forEach(v=>v.read=true);o.tab305='all';saveTimer=38;redraw(true)})} ${unread?'':'disabled'}>${ic('check',16)} Mark all read</button><button ${action(()=>show('contacts'))}>${ic('people',17)} Contacts</button></footer></main>`
}
function attached305(m,u){
 if(!m)return '';
 const photo=photo305(m),site=site305(m),post=link305(m);
 if(photo)return `<button class="shot305" ${action(()=>show('album121',{i:net36().album.indexOf(photo)}))}><img alt="${esc(photo.caption)}" src="${photo.photo}"></button>`;
 if(site)return `<button class="site305" ${action(()=>openMap(site.id))}>${ic('pin',24)}<span><b>${esc(site.n)}</b><small>${esc(district(site.x,site.z))} · Open map</small></span>${ic('right',14)}</button>`;
 if(post)return `<button class="site305" ${action(()=>show('thread43',{post,pc:u.pc}))}>${face305(G.people[post.by])}<span><b>${esc(G.people[post.by].f.name)} on Loop</b><small>${esc((post.body||post.photo||post.share).slice(0,70))}</small></span>${ic('right',13)}</button>`;
 return m.photo||m.site||m.post?'<small>Attachment no longer available</small>':''
}
function stream305(u,rows){
 let day=0;
 return rows.map((v,i)=>{
  const divider=day===v.day?'':`<div class="date305">${v.day===G.day?'Today':v.day===G.day-1?'Yesterday':dateLabel237(v.day,u)}</div>`;day=v.day;
  const attach=attached305(v.media305,u),read=v.seen305?'Read '+deviceTime237(mod(v.seen305,24),u):'Delivered';
  const only=!!attach&&['Photo','Shared a Loop post',site305(v.media305)?.n].includes(v.t);
  return divider+`<article class="line305${v.out?' sent305':''}">${v.meta232?reminder232(v):`${attach}${only?'':`<div class="text305">${esc(v.t)}${noticeLink227(v)}</div>`}`}<small>${v.hour>=0?deviceTime237(v.hour,u):''}${v.out&&v.peer305&&(!rows[i+1]?.out)?' · '+read:''}</small></article>`
 }).join('')||'<p class="hint305">Messages are delivered on Palmera’s local network.</p>'
}
function attachTray305(u,o,a){
 const d=draft305(u,a),pick=data=>{saveDraft305(u,a,{body:d?.body,...data});o.plus305=false;redraw(true)};
 const options=[G.pin?.id,p.lot,nearestPlace(32)?.id,'cafe','park','pier'].filter((x,i,l)=>x&&l.indexOf(x)===i&&L[x]&&publicStop(L[x])&&!L[x].private).slice(0,5);
 const locations=options.map(id=>`<button ${action(()=>pick({site:id}))}>${ic('pin',15)}${esc(L[id].n)}</button>`).join('');
 const pictures=net36().album.map(v=>`<button aria-label="Attach ${esc(v.caption)}" ${action(()=>pick({photo:v.caption}))}><img src="${v.photo}" alt=""></button>`).join('');
 return `<div class="tray305"><b>Share a place</b><div>${locations}</div><b>Camera roll</b><div>${pictures||'<small>No pictures yet. Take one with Camera.</small>'}</div></div>`
}
function composer305(u,o,a){
 const d=draft305(u,a),blocked=canType305(a),queued=waiting305(a);
 if(!canSend(a))return `<div class="hint305">${blocked}</div>`;
 const attachment=d?.photo||d?.site||d?.post;
 const options=Object.values(checkIns).map(t=>`<button ${action(()=>transmit305(u,a,t))}>${esc(t)}</button>`).join('');
 return `<section class="input305">${blocked?`<small>${blocked}</small>`:queued?'<small>Sent · they’ll reply when free.</small>':''}${o.plus305?attachTray305(u,o,a):!attachment&&!blocked&&!queued&&!d?.body?`<div class="suggest305">${options}</div>`:''}${attachment?`<div class="attached305">${attached305(d,u)}${key305('close','Remove attachment',()=>{saveDraft305(u,a,{body:d.body});redraw(true)})}</div>`:''}<div class="send305">${key305(o.plus305?'close':'plus',o.plus305?'Close attachments':'Attach',()=>{o.plus305=!o.plus305;redraw(true)},'plus305',20)}<textarea aria-label="Message" id="compose305" rows="1" maxlength="160" placeholder="${osOf43(u)==='fruit'?'Message':'Text message'}">${esc(d?.body||'')}</textarea>${key305(osOf43(u)==='fruit'?'up':'send','Send',()=>transmit305(u,a),'submit305',19,blocked||!attachment&&!d?.body?.trim()?'disabled':'')}</div></section>`
}
function chat305(u,o){
 const name=o.from,a=person305(name),rows=visible305(u).filter(t=>t.from===name),pinned=tagged305(u,'pins',name),quiet=tagged305(u,'quiet',name);
 if(a&&bridge305(u))return `<div class="conversation305"><div>${bridgeUI305(u)}<p class="hint305">Connect your phone for private conversations.</p><button ${action(back)}>Back</button></div></div>`;
 rows.forEach(t=>t.read=true);
 const available=a&&relation(a.id).met,call=available&&canSend(a)&&!u.pc;
 const head=`<header class="recipient305">${key305('back','Back',back)}<button class="name305" aria-label="${available?'Profile':'Conversation options'}" ${action(available?()=>show('contact',{id:a.id}):()=>{o.more305=!o.more305;redraw(true)})}>${face305(a,name)}<span><b>${esc(name)}</b><small>${available?esc(DEF[a.id]?.role||'Household'):'Notifications'}</small></span></button>${call?key305('phone','Call',()=>show('talk',{id:a.id,tab:'chat',phone:true})):''}${key305('dot','Options',()=>{o.more305=!o.more305;redraw(true)})}${u.pc?'':key305('close','Close',closeAll,'dismiss305',16)}</header>`;
 const options=o.more305?`<div class="opts305"><button ${action(()=>tag305(u,'pins',name))}>${glyph305('pin',16)} ${pinned?'Unpin':'Pin'}</button><button ${action(()=>tag305(u,'quiet',name))}>${ic(quiet?'sound':'mute',16)} ${quiet?'Unmute':'Mute'}</button>${available?`<button ${action(()=>show('contact',{id:a.id}))}>${ic('user',16)} Profile</button>`:''}</div>`:'';
 const services={'Palmera Trust':['Bank','bank'],'City orders':['Orders','orders',{tab:'track'}],'Calendar':['Calendar','calendar'],'Device setup':['My devices','devices',{pc:true}]};
 const service=own(services,name)?services[name]:null;
 const reply=a&&openReplies().some(t=>t.id===a.id)?btn('Reply to follow-up',()=>show('messages',{pc:u.pc}),'fill',false,'heart'):'';
 return `<main class="conversation305">${head}${options}<div id="chatLog305" class="scroll305 device-scroll">${stream305(u,rows)}${reply}</div>${a?composer305(u,o,a):`<footer><span>Service notices · no replies</span>${service?`<button ${action(()=>show(service[1],service[2]||{}))}>${service[0]} ${ic('right',15)}</button>`:''}</footer>`}</main>`
}
V.messages=o=>{
 const u=client305(o),issue=power305(u);if(issue)return issue;
 return frame305(u,'mail305',`<div class="split305">${inbox305(u,o)}${u.pc?`<div class="welcome305">${glyph305('chat',46)}<strong>Messages</strong><p>${bridge305(u)?'Read city notices or link a phone for personal texts.':'Select a conversation or write a message.'}</p></div>`:''}</div>`)
};
V.thread=o=>{
 const u=client305(o),issue=power305(u);if(issue)return issue;
 const chat=chat305(u,o);return frame305(u,'mail305',`<div class="split305 reading305">${u.pc?inbox305(u,o,o.from):''}${chat}</div>`)
};
function bind305(v){
 const o=v.arg,u=client305(o),field=$('compose305'),log=$('chatLog305');
 if(log)log.scrollTop=log.scrollHeight;
 if(!field)return;
 const a=person305(o.from),start=u.data,go=$('panel').querySelector('.submit305');
 const resize=()=>{field.style.height='auto';field.style.height=cl(field.scrollHeight,36,78)+'px'};
 field.oninput=()=>{
  if(current()!==v||client305(o).data!==start)return;
  const state={...draft305(u,a),body:field.value};saveDraft305(u,a,state);resize();
  go.disabled=!!canType305(a)||!(field.value.trim()||state.photo||state.site||state.post)
 };
 field.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.stopPropagation();e.preventDefault();go.click()}};resize()
}
