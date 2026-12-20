function appAction(u,k,o,launch){
 const cost=appMB230(u.pc,k),done=u.data.apps.includes(k),low=cost>available235(u)+1e-7,d=u.data.transfer230;
 if(done)return `<div class="get-actions">${btn('Open',launch,'get-program opened')}<button aria-label="Remove ${esc(title230(u,k))}" class="delete-app" ${action(()=>removeProgram(u,k))}>${ic('close',14)}</button></div>`;
 if(d&&pending235(u).includes(k)){
  const jump=()=>{const queue=document.querySelector('.waiting235');if(queue&&k!==d.key)queue.open=true;document.querySelector('.batch235')?.scrollIntoView({block:'nearest'})};
  return `<button class="current230" ${action(jump)}>${k!==d.key?'Queued':d.paused||low235(u)?'Paused':'Getting'}</button>`
 }
 return btn(low?'Full':d?'Queue':u.pc?'Install':'Get',()=>downloadProgram(u,k),'get-program',low)
}
function infoFor230(u,k,phoneIcon){
 const j=Object.keys(pcTitles).indexOf(k);
 const desc=u.pc?pcTitles[k][3]:programNotes[k]||'Member service',symbol=u.pc?pcTitles[k][0]:phoneIcon||pocketCatalog().find(v=>v[1]===k)?.[0]||'grid';
 const tone=libraryTones[(u.pc?j:k.charCodeAt(0))%6],icon=`<i ${ink151(k,k==='Vylo'?'#152523':tone)}>${logo151(k,symbol)}</i>`;
 const open=()=>u.pc?openApp83(workspace83().arg,k):launchDownload(k);
 return {title:title230(u,k),desc,icon,open,maker:maker230[k]||title230(u,k)+' · Palmera',size:size230(appMB230(u.pc,k))}
}
function programRow230(u,k,o,symbol){
 const t=infoFor230(u,k,symbol);
 const detail=()=>u.pc?show('info230',{key:k,pc:true}):show('phone',{store:true,sku230:k});
 return `<div data-find="${esc(foldText([t.title,t.maker,t.desc,terms151[k],k].join(' ')))}" data-sku230="${esc(k)}" class="program-row ${k===o.want?'focused-app':''}">${t.icon}<div><button aria-label="About ${esc(t.title)}" class="info230" ${action(detail)}><strong>${esc(t.title)}</strong><small>${esc(t.desc)} · ${t.size.replace(' ','&nbsp;')}</small></button></div>${appAction(u,k,o,t.open)}</div>`
}
function about230(u,k){
 const t=infoFor230(u,k),installed=u.data.apps.includes(k),pc=u.pc;
 const title=pc?storeTitle230(u):'App details',free=available235(u);
 const issue=installed?'Installed on this device.':pending235(u).includes(k)?'Space reserved on this device.':free+1e-7<appMB230(pc,k)?'Free up space to install this app.':'Free to install on this device.';
 const more=k==='Tally'?'Use a recent transaction to split a bill. Recall past calculations from the tape, or keep a copy in Jotpad. Your history stays on this device.':pc&&k==='soundcut'?'Compose a track, record a master and share it on the radio. Your library stays with your household.':pc&&k==='artroom'?'Start a local campaign with your own computer. A faster processor shortens the session.':installed?'Removing the app frees space here. Your account stays available if you reinstall.':'Use '+storeTitle230(u)+' to manage downloads on '+u.model.n+'.';
 return `<section class="about230"><div class="hero230">${t.icon}<div><small>${title}</small><h2>${esc(t.title)}</h2><span>${esc(t.maker)}</span></div></div>${transferBar230(u)}<div class="cta230">${appAction(u,k,{},t.open)}<small>${issue}</small></div><div class="stats230"><div><small>Size</small><b>${t.size}</b></div><div><small>Available</small><b>${size230(free)}</b></div><div><small>Network</small><b>${link230(u)}</b></div></div><h3>${esc(t.desc)}</h3><p>${esc(more)}</p>${storageStrip(u)}<p>${esc(u.model.n)} · ${esc(u.model.desc)}</p>${btn(pc?'Back to Software':'Back to store',back,'fill small',false,'back')}</section>`
}
function filters230(o,groups){
 return `<div class="app-filters">${groups.map(k=>btn(k,()=>{o.category=k;o.find='';o.want='';o.top230=0;redraw()},'small '+(k===(o.category||'All')?'selected':''))).join('')}</div>`
}
function catalogHome(o,u,entries){
 const tab=o.category||'All';
 const list=entries.filter(e=>!builtIn(e[1])).filter(([,k])=>tab==='All'||(tab==='Installed'?appOn(k):programGroups[tab]?.includes(k))).sort((a,b)=>Number(b[1]===o.want)-Number(a[1]===o.want));
 const header=`<div class="market-title"><i ${ink151(phoneMarket())}>${logo151(phoneMarket())}</i><strong>${phoneMarket()}</strong></div>`;
 const shelf=`<div class="market-shelf shelf230"><div class="between"><span>${o.want?appOn(o.want)?'ON THIS PHONE':'AVAILABLE TO GET':'DISCOVER'}</span>${ic('grid',18)}</div><strong>${o.want?esc(appTitle151(o.want)):'Made for Palmera'}</strong><p>${o.want?esc(programNotes[o.want]||'Local services'):'Tap an app for details.'} · ${link230(u)}</p>${storageStrip(u)}</div>`;
 return `<div class="device-scroll market-scroll">${header}${directoryBar(o,'Find an app')}${u.data.transfer230?storageStrip(u):shelf}${transferBar230(u)}${filters230(o,['All','City','Money','Life','Installed'])}<div class="programs">${list.map(([symbol,k])=>programRow230(u,k,o,symbol)).join('')||'<p>No apps downloaded yet.</p>'}</div>${btn('Storage & devices',()=>show('devices'),'fill small',false,'gear')}</div><button class="phone-home" aria-label="Home screen" ${action(home170)}><span></span></button>`
}
function software230(o,u){
 const tab=o.category||'All',apps=['Tally',...Object.keys(pcTitles).filter(k=>k!=='Tally')];
 const categories={Creative:['artroom','soundcut'],Tools:['Tally','contracts','lectures','index','party'],Games:['racing'],Installed:u.data.apps};
 const keys=apps.filter(k=>tab==='All'||categories[tab]?.includes(k));
 return `<div class="market-scroll software230"><div class="banner230"><div><small>${esc(u.model.line)}</small><h2>${storeTitle230(u)}</h2></div>${ic('getapp',32)}</div>${storageStrip(u)}${transferBar230(u)}${directoryBar(o,'Find software')}${filters230(o,['All','Tools','Creative','Games','Installed'])}<div class="programs">${keys.map(k=>programRow230(u,k,o)).join('')||'<p>No software installed yet.</p>'}</div></div>`
}