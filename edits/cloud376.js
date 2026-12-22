// A session belongs to one running OS and to the actual mounted hardware.
// Only navigation and unsaved edits are kept on this window's stack.
function session376(u,o){
 const os=osOf43(u),s=o.session376??={data:u.data,os};
 const issue=power305(u);if(issue)return issue;
 if(s.data!==u.data||s.os!==os||u.pc&&(u.data.off370||!workspace83()||workspace83().arg.device83!==u.id))return panel('Account unavailable','',`<p>Open ${osTitle43(os)} again on ${esc(u.model.n)}.</p>`,btn('Back',back,'fill'),'narrow','cloud');
 return ''
}
function mark376(kind){
 const link='<path fill="#4485ef" d="M13 34a11 11 0 0 1 1-21l4 7a4 4 0 1 0-1 7h8v7z"/><path d="M12 16a13 13 0 0 1 22-3l-5 5a6.4 6.4 0 0 0-11 2z" fill="#ef5952"/><path d="M33 12a13 13 0 0 1 4 6 9 9 0 0 1 3 14l-5-5a3.1 3.1 0 0 0-4-4 7 7 0 0 0-3-6z" fill="#fbbf30"/><path d="M22 27h13l5 5-3 2H22z" fill="#16a56c"/>';
 const sky='<path d="M13 37a10 10 0 0 1-2-20 13 13 0 0 1 25 3 8.5 8.5 0 0 1 0 17Z" fill="#2393fa"/><path d="M3 28a10 10 0 1 1 16 7 14 14 0 0 0 13-14 9 9 0 0 1 8 15H14Q5 36 3 28Z" fill="#5ec8ff"/><circle cx="23" cy="21" r="12" fill="#4da3fd" opacity=".78"/>';
 const nimbus='<path fill="#fff" d="M13 37a10 10 0 0 1-2-20 13 13 0 0 1 25 3 8.5 8.5 0 0 1 0 17Z"/><path fill="none" stroke="#7353db" stroke-width="4" d="M16 30V19l15 11V18"/>';
 return `<svg class="logo151" viewBox="0 0 48 48" width="32" height="32" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${kind==='nimbus'?nimbus:kind==='fruit'?sky:link}</svg>`
}
const brand376=k=>`<i class="brand376 ${k}376">${mark376(k)}</i>`;
const date376=(u,r)=>r?(r.day===G.day?'Today':dateLabel237(r.day,u))+' · '+deviceTime237(r.hour,u):'Not backed up';
const note376=(t,warn=false)=>`<p class="tip376${warn?' warn376':''}">${esc(t)}</p>`;
const count376=n=>n+(n===1?' app':' apps');
const block376=(s,extra='')=>`<section class="block376 ${extra}">${s}</section>`;
const button376=(label,fn,cls='',disabled=false,icon='')=>`<button type="button" class="tap376 ${cls}" ${action(fn)} ${disabled?'disabled':''}>${icon?glyph305(icon,17):''}${esc(label)}</button>`;
function line376(icon,title,sub,fn,suffix='',cls='',checked=null){
 const lead=icon?icon.startsWith('<')?icon:`<i class="sym376 ${cls}">${glyph305(icon,19)}</i>`:'';
 const text=`${lead}<span><b>${esc(title)}</b>${sub?`<small>${esc(sub)}</small>`:''}</span>${suffix}${fn&&checked===null?ic('right',15):''}`;
 const role=checked===null?'':`role="checkbox" aria-checked="${checked}"`;
 return fn?`<button class="line376" ${role} aria-label="${esc(title)}" ${action(fn)}>${text}</button>`:`<div class="line376">${text}</div>`
}
function switch376(label,state,set,sub=''){
 return `<button role="switch" aria-label="${esc(label)}" aria-checked="${!!state}" class="line376 switch376" ${action(()=>{set(!state);saveTimer=38;redraw(true)})}><span><b>${esc(label)}</b>${sub?`<small>${esc(sub)}</small>`:''}</span><i></i></button>`
}
function peers376(os){
 const peers=[];
 for(const pc of [false,true])for(const id of Object.keys(pc?G.modern.desks:G.modern.phones)){
  const unit=handUnit(pc,id);if(osOf43(unit)===os)peers.push(unit)
 }return peers
}
function go376(u,o,tab,extra={}){
 if(o.saving376)return;
 if(extra.rail&&u.pc){
  // A sidebar is a set of sibling destinations, not a chain of subwindows.
  const opts={pc:true,session376:o.session376,tab,rail:true};
  const next=o.rail?replace:show;
  if(tab==='drive')return next('drive277',{...opts,identity277:u.id,shelf261:'cloud'});
  return next(tab==='storage'?'account293':'myCloud',opts)
 }
 if(tab==='drive'||tab==='vault'){delete o.fetched293;return openDrive277(u.pc,null,tab==='vault'?'nimbus':'cloud')}
 const arg={pc:u.pc,tab,session376:o.session376,...extra};
 if(tab==='storage'){delete o.fetched293;return show('account293',arg)}
 show('myCloud',arg)
}
function head376(u,o,title,brand,body){
 const pc=u.pc,os=osOf43(u),root=pc&&ui.at(-2)?.id==='computer',lock=!!o.saving376,tab=o.tab||'sync';
 const open=(k,opt)=>go376(u,o,k,opt),top=tab==='sync'&&current()?.id==='myCloud';
 const rail=pc?`<aside class="rail376"><div>${brand376(os)}<strong>${osTitle43(os)}</strong></div><nav>${[['sync','home','Overview'],['drive','folder','Drive'],['backups','cloud','Backups'],['photos','image','Photos'],['notes','file',os==='fruit'?'Notes':'Keep'],['devices','desktop','Devices'],['storage','grid','Storage'],['nimbus','cloud','Nimbus']].map(([k,i,n])=>`<button ${action(()=>open(k,{rail:true}))} aria-pressed="${k===tab||k==='backups'&&tab==='restore'&&!o.vault||k==='nimbus'&&o.vault||false}">${glyph305(i,17)}${n}</button>`).join('')}</nav><footer>${face305(p)}<span>${esc(p.f.name)}<small>${link230(u)}</small></span></footer></aside>`:'';
 const inner=o.focus261||o.form261,up=()=>inner&&!o.job261?go261(o,o.shelf261):back();
 const prev=root&&!inner?'':key305('back',inner||ui.length>1?'Back':'Close',up,'',21);
 const end=pc?'':(top?`<button class="profile376" aria-label="My devices" ${action(()=>open('devices'))}>${face305(p)}</button>`:'')+(ui.length>1?key305('close','Close',closeAll,'',18):'');
 const header=`<header class="top376${root&&top?' root376':''}">${prev}${brand?brand376(brand):''}<strong>${esc(title)}</strong>${end}</header>`;
 const style='suite376 '+os+'UI376'+(brand==='nimbus'?' vaultUI376':'')+(pc?' desk376':'');
 return frame305(u,style,`<div class="split376">${rail}<div class="column376">${header}<div class="scroll305"><div class="in376">${lock?saving376(o):body}</div></div></div></div>`)
}
function hero376(u,o,os){
 const total=totals293(u,o),cap=capacity261(u,'cloud'),used=total?.bytes||0,pct=Math.min(100,100*used/cap),over=used>cap;
 const text=total?size260(used)+' of '+size260(cap):o.fail293?'Storage unavailable':'Checking storage…';
 const hint=total?over?'Uploads paused':size260(cap-used)+' free · '+total.count+' of 24 files':'';
 const manage=button376('Storage plans',()=>go376(u,o,'storage'),'small376');
 const dial=`<svg viewBox="0 0 88 88" width="77" height="77" aria-hidden="true"><circle cx="44" cy="44" r="37" class="base376"/><circle transform="rotate(-90 44 44)" cx="44" cy="44" r="37" pathLength="100" stroke-dasharray="${pct} 100" stroke="${over?'#f6765e':'currentColor'}"/><path d="M33 55a9 9 0 0 1-2-18 13 13 0 0 1 25 3 7.5 7.5 0 0 1 0 15Z" fill="currentColor"/></svg>`;
 const summary=`<div class="use376"><b>Drive storage</b><small>${tier293(os)?deal293(os)[0]:'Included'}</small></div><strong>${text}</strong>`;
 return `<section class="storage376 ${over?'over376':''}">${os==='fruit'?`${summary}<div class="bar376"><i style="width:${pct}%"></i></div><footer><small>${hint}</small>${manage}</footer>`:`${dial}<div>${summary}<small>${hint}</small></div>${manage}`}</section>`
}
function overview376(u,o,a,os,peers){
 const open=key=>go376(u,o,key),same=backups375(os).find(v=>v.model===u.id),on=u.data.apps.includes('Satchel');
 const intro=`<div class="identity376">${face305(p)}<div><strong>${esc(p.f.name)}</strong><small>${os==='fruit'?'Orchard Account':'Googie Account'} · ${esc(u.model.n)}</small></div></div>`;
 const b=hero376(u,o,os);
 const photo=net36().album.length,notes=a.clips268.length;
 const tools=[['drive','folder','Drive',o.usage293?o.usage293.count+' files':'Files'],['photos','Photos','Photos',a.sync?photo+' items':'Sync off'],['notes','Jotpad',os==='fruit'?'Notes':'Keep',a.sync?notes+' uploads':'On device'],['devices','desktop','Devices',peers.length+' linked']];
 const nav=`<div class="tiles376">${tools.map(([k,i,n,s])=>`<button aria-label="${n}" ${action(()=>open(k))}>${i==='Photos'||i==='Jotpad'?`<i ${ink151(i)}>${logo151(i)}</i>`:`<i class="ico376 ${k}376">${ic(i,20)}</i>`}<b>${n}</b><small>${s}</small></button>`).join('')}</div>`;
 const backup=line376('cloud','Phone backup',u.pc?countDevices376(os):date376(u,same),()=>open('backups'),'','azure376');
 const saved=u.pc?'':quick376(u,o,false);
 const vault=line376(brand376('nimbus'),'Nimbus',planOn('vault')?'32 MB drive · '+platform375(os)+' lists':'Shared drive & app lists',()=>open('nimbus'));
 const satchel=line376(`<i ${ink151('Satchel')}>${logo151('Satchel')}</i>`,on?'Satchel archives':'Get Satchel',on?'Manage local & cloud files':storeTitle230(u)+' · '+size230(appMB230(u.pc,'Satchel')),()=>openPalm261(u.pc,'cloud'));
 return `${intro}${b}${nav}${block376(backup+saved,'phone376')}${block376(vault+satchel)}${pcStatus376(u)}`
}
const countDevices376=os=>backups375(os).length===1?'1 saved device':backups375(os).length+' saved devices';
function pcStatus376(u){
 if(!u.pc||net269(u)!=='Offline')return '';
 return note376('Offline. Connect your computer or share your phone connection to sync.',true)+netHelp269(u)
}
function devices376(u,o,os,peers){
 const a=web43()[os],phones=backups375(os);
 const devices=peers.sort((x,y)=>Number(y.data===u.data)-Number(x.data===u.data)).map(t=>{
  const same=t.data===u.data,backup=!t.pc&&phones.find(s=>s.model===t.id);
  const detail=same?'This device · '+link230(u):t.pc?t.model.line:t.data.found121>now()?'Lost & Found':location301(t);
  const sub=detail+(t.pc?'':backup?' · '+date376(u,backup):' · No backup');
  return line376(t.pc?'desktop':'phone',t.model.n,sub,backup?()=>go376(u,o,'restore',{source:backup}):null)
 }).join('');
 const prefs=switch376('Sync notes & camera roll',a.sync,v=>{a.sync=v;if(v&&a.local[u.id]&&!a.note)a.note=a.local[u.id]},'Share within this '+osTitle43(os)+' account.');
 return `<h3>Linked to ${osTitle43(os)}</h3>`+block376(devices)+note376(os==='fruit'?'FruitPhones pair with MacFruit computers.':'DroidOS phones pair with Chroma, WinBox and Fernix computers.')+block376(prefs+line376('cloud','Phone backups',countDevices376(os),()=>go376(u,o,'backups')))+note376('Contacts and messages follow your city line. Accessories, alarms, local files and unfinished downloads stay on their device.')
}
function notes376(u,o,a,shared){
 const key=shared?'note376':'local376',value=o[key]??(shared?a.note:a.local[u.id]||'');
 const save=()=>{const t=$('note43').value.trim();if(shared)a.note=t;else a.local[u.id]=t;delete o[key];saveTimer=38;redraw(true);toast(shared?'Note synced':'Note saved')};
 const jot=()=>{const memo=$('note43').value.trim();if(!memo)return toast('Write a note first.');show('jotWrite228',{pc:u.pc,body:memo})};
 return block376(`<div class="pad376"><small>${shared?'Syncing with '+osTitle43(osOf43(u)):'Local to '+esc(u.model.n)}</small><textarea id="note43" aria-label="Device note" ${change(v=>o[key]=v)} maxlength="260" rows="5" placeholder="Write a note…">${esc(value)}</textarea><div class="pair376">${button376('Save note',save,'main376')}${button376('Copy to Jotpad',jot)}</div>${!shared&&a.note?button376('Copy account note here',()=>{o[key]=a.note;redraw(true)}):''}</div>`)+block376(cloudNotes268(u,a,shared))
}
V.myCloud=o=>{
 const u=handUnit(!!o.pc),loss=session376(u,o);if(loss)return loss;
 const os=osOf43(u),a=web43()[os],peers=peers376(os),shared=a.sync&&(!u.pc||peers.some(v=>!v.pc)&&net269(u)!=='Offline');
 const home=osTitle43(os),tab=o.tab||'sync',titles={sync:home,devices:'Devices',backups:'Phone backup',restore:o.vault?'App list':'Restore backup',notes:os==='fruit'?'Notes':'Keep',photos:'Photos',nimbus:'Nimbus'};
 if(u.pc&&net269(u)==='Offline'&&tab!=='notes')return head376(u,o,titles[tab]||home,os,pcStatus376(u)+block376(line376('folder','Local files',u.model.n,()=>openDrive277(true,null,'local'))+line376('file','Local note','Use without a connection',()=>go376(u,o,'notes'))));
 const b=tab==='notes'?notes376(u,o,a,shared):tab==='photos'?(!u.pc||shared?`<div class="photos43">${photoShelf43()}</div>`:note376('Pair a phone and enable sync to see photos.')):tab==='devices'?devices376(u,o,os,peers):tab==='restore'?restorePage376(u,o):tab==='backups'||tab==='nimbus'?collection376(u,o,tab==='nimbus'):overview376(u,o,a,os,peers);
 return head376(u,o,titles[tab]||home,tab==='sync'?os:tab==='nimbus'||o.vault?'nimbus':'',b)
};