function openPalm261(pc,shelf261='local'){
 const u=handUnit(pc),installed=u.data.apps.includes('PalmZip');
 if(!pc){
  if(u.data.found121>now())return show('phone');
  if(u.data.charge<1)return show('controlCenter');
  return show('phone',installed?{app230:'PalmZip',hardware230:u.id,shelf261}:{store:true,want:'PalmZip'})
 }
 if(!canOpenPC())return toast('Use a working computer first.');
 if(!workspace83())show('computer');const o=workspace83()?.arg;
 if(o)openApp83(o,installed?'PalmZip':'store',installed?{shelf261}:{category:'Tools',want:'PalmZip'})
}
function shortcut261(u,s){
 const on=u.data.apps.includes('PalmZip');
 return `<div class="shortcut261">${tile('folder',on?'PalmZip archives':'Get PalmZip',on?s==='local'?'Manage files on '+esc(u.model.n):'Open '+name261(u,s)+' files':storeTitle230(u)+' · '+size230(appMB230(u.pc,'PalmZip')),()=>openPalm261(u.pc,s),on?ic('right',15):ic('download',17))}</div>`
}
function go261(o,s){
 if(o.job261)return;
 if(s!==o.shelf261)delete o.rows261;
 delete o.focus261;delete o.form261;delete o.name261;delete o.notice261;delete o.error261;delete o.items;delete o.omit;delete o.members261;
 o.shelf261=s;redraw()
}
function field261(o){
 return `<label class="input261"><span>Archive name</span><div><input aria-label="Archive name" maxlength="54" autocomplete="off" value="${esc(o.name261||'')}" ${change(v=>o.name261=v)}><small>.palmzip</small></div></label>`
}
function compose261(o){
 const parts=o.items=offer260('all');o.form261='create';o.name261='Palmera-Day-'+G.day;
 o.omit=new Set(parts.filter(t=>t.role!=='session'));delete o.error261;delete o.notice261;redraw()
}
function editor261(u,o,record){
 const rename=o.form261==='rename',parts=rename?[]:o.items.filter(t=>!o.omit.has(t));
 const go=()=>{if(!o.name261?.trim())return toast('Name this archive.');operation261(u,o,rename?'rename':'create',rename?record:parts,o.shelf261)};
 const cancel=()=>{delete o.form261;delete o.error261;delete o.items;delete o.omit;redraw()};
 return `<h3>${rename?'Rename file':'New archive'}</h3>${field261(o)}`+(!rename?`<div class="between"><b>Contents · ${parts.length}</b>`+btn(parts.length===o.items.length?'Deselect all':'Select all',()=>{o.omit=new Set(parts.length===o.items.length?o.items:[]);redraw(true)},'small')+`</div><div class="choices260">${o.items.map(t=>check260(o,t,roleLabel260(t),t.role==='profile'?'Named profile':t.role==='session'?'Unsaved progress':t.role==='slot'?'Day '+brief242(t.id)?.day:'')).join('')}</div>`:'')+`<div class="duo261">${btn('Cancel',cancel,'small')}${btn(rename?'Save name':'Compress',go,'primary small',!rename&&!parts.length,rename?'file':'folder')}</div>`
}
function access261(u,o,s,why){
 if(!why)return '';
 const session=!o.mobile261&&(why.startsWith('FruitOS')||u.pc&&planOn('plus')&&handUnit().data.charge>2&&why.startsWith('Connect'));
 return `<aside>${esc(why)}${session?btn(u.pc?'Use phone hotspot':'Allow cellular data',()=>{o.mobile261=true;redraw(true)},'small fill'):!u.pc?btn('Power & network',()=>show('controlCenter'),'small fill',false,'bolt'):''}</aside>`
}
function members261(o,r,why,run){
 const entries=o.members261,selected=entries.filter((t,i)=>!o.omit.has(i)),count=selected.length;
 const back=()=>{delete o.members261;delete o.omit;delete o.error261;redraw()};
 const all=()=>{o.omit=count===entries.length?new Set(entries.keys()):new Set();redraw(true)};
 let list='',folder='';
 for(const [i,t] of entries.entries()){
  const path=t.path.split('/'),name=path.pop(),parent=path.join('/');
  if(parent!==folder){folder=parent;list+=`<div class="between">${ic('folder',17)}<b style="flex:1">${esc(parent)}</b></div>`}
  list+=check260(o,i,name,(t.info||t.label)+' · '+size260(t.raw)+' → '+size260(t.bytes))
 }
 const stop=!count||!!why;
 return `<div class="duo261">${btn('File info',back,'small',false,'back')}${btn(count===entries.length?'Deselect all':'Select all',all,'small')}</div><b>${esc(r.name)}</b><small>${count} selected · ${size260(usage261(selected))} compressed</small><div class="choices260">${list}</div><small>Save a new .palmzip on this device with just the checked files. The original stays here.</small>`+btn('Save selection',()=>run('extract','local'),'primary fill',stop,'folder')+btn('Review selection',()=>run('selection'),'fill',stop,'shield')
}
function detail261(u,o,r,why){
 const local=o.shelf261==='local',stream=!local&&(u.pc||osOf43(u)==='droid');
 let actions=btn('All files',()=>go261(o,o.shelf261),'small',false,'back');
 const run=(how,t=o.shelf261)=>operation261(u,o,how,r,t);
 if(o.members261)return members261(o,r,why,run);
 actions+=`<article class="summary261">${mark260()}<b>${esc(r.name)}</b><small>${r.count} ${r.count===1?'part':'parts'} · ${size260(r.bytes)} compressed</small><small>${size260(r.raw)} unpacked${r.bytes<r.raw?' · '+Math.round((1-r.bytes/r.raw)*100)+'% smaller':''}</small><small>${esc(r.device)} · ${dateLabel237(r.day,u)} · ${deviceTime237(r.h,u)}</small></article>`;
 if(local||stream)actions+=btn('Review & restore',()=>run('review'),'primary fill',!!why,'shield')+btn('View contents',()=>run('browse'),'fill',!!why,'folder');
 if(!local){
  if(!stream)actions+='<small>Save a local copy before opening it on FruitOS.</small>';
  actions+=btn('Save to device',()=>run('copy','local'),(stream?'':'primary ')+'fill',!!why,'download')
 }else{
  const offline=!!limit261(u,'cloud',o.mobile261);
  actions+=btn('Copy to '+name261(u,'cloud'),()=>run('copy','cloud'),'fill',offline,'cloud');
  actions+=planOn('vault')?btn('Copy to Nimbus',()=>run('copy','nimbus'),'fill',offline,'cloud'):'';
  actions+=btn('Download .palmzip',()=>run('download'),'fill',!!why,'download')
 }
 actions+=`<div class="duo261">${btn('Rename',()=>{o.name261=r.name.slice(0,-8);o.form261='rename';redraw()},'small',!!why)}${btn('Delete',()=>confirmBox('Delete archive?',r.name+' will be removed from '+name261(u,o.shelf261)+'. Other copies and game slots stay intact.',()=>{back();run('delete')},'Delete'),'bad small',!!why,'close')}</div>`;
 return actions
}
function browser261(u,o,why){
 const s=o.shelf261,rows=o.rows261||[],used=usage261(rows),cap=capacity261(u,s),local=s==='local',fruit=osOf43(u)==='fruit',plan=s==='nimbus'&&!planOn('vault');
 const label=local?u.pc?fruit?'Documents':u.model.line==='Chroma OS'?'My files':'Documents':fruit?'On my FruitPhone':'Downloads':name261(u,s);
 const dir=local?'Archive space on '+u.model.n+' · 24 files max.':s==='nimbus'?'Move archives between Fruit, Droid, WinBox and Chroma.':fruit?'Shared with this household’s FruitPhones and Macs.':'Shared with this household’s Droid, WinBox and Chroma devices.';
 let html=`<div class="disk261"><div>${local?mark260():ic('cloud',32)}<span><b>${label}</b><small>${esc(dir)}</small></span></div>${meter(cap?100*used/cap:100,'var(--tint261)')}<footer><small>${size260(used)} of ${size260(cap)}</small><small>${link261(u,s)}</small></footer></div>`;
 if(plan)html+=`<aside>${rows.length?'Uploads paused. Download your files or renew to add more.':'Get Nimbus to upload across platforms. In-game cash only.'}${btn('Nimbus · '+money(networkPlans.vault[1])+' / week',()=>subscribe36('vault'),'fill small',false,'cloud')}</aside>`;
 if(local)html+=`<div class="duo261">${btn('New archive',()=>compose261(o),'primary small',!!why,'plus')}${btn('Open file',()=>$('open261').click(),'small',!!why,'folder')}<input id="open261" type="file" accept=".palmzip,.identity,.idenity,.zip,.json,application/zip,application/json" hidden multiple aria-label="Add PalmZip files"></div>`;
 html+=`<div class="between"><b>${rows.length} ${rows.length===1?'archive':'archives'}</b><button type="button" class="refresh261" ${action(()=>{delete o.rows261;go261(o,s)})} aria-label="Refresh folder">Refresh</button></div>`;
 const list=rows.map(r=>`<button class="row261" ${action(()=>{o.focus261=r.uid;delete o.notice261;delete o.error261;redraw()})}>${mark260()}<span><b>${esc(r.name)}</b><small>${size260(r.bytes)} · ${dateLabel237(r.day,u)} · ${deviceTime237(r.h,u)}</small></span>${ic('right',16)}</button>`).join('');
 return html+(list||`<div class="empty261">${ic(local?'folder':'cloud',26)}<b>${Array.isArray(o.rows261)?'No archives here':'Opening folder…'}</b><small>${local?'Compress a game or open a backup file.':'Copy a local archive to this folder.'}</small></div>`)
}
function palm261(u,o){
 const s=o.shelf261??='local',r=o.rows261?.find(t=>t.uid===o.focus261),job=o.job261;
 const why=limit261(u,s,o.mobile261);
 if(!o.rows261&&!o.loading261)fetchShelf261(u,o);
 const links=['local','cloud','nimbus'].map(k=>`<button ${action(()=>go261(o,k))} aria-pressed="${s===k}" ${job?'disabled':''}>${name261(u,k)}</button>`).join('');
 const err=o.error261||o.notice261;
 let body=err?`<div class="notice261 ${o.error261?'error261':''}" role="status">${esc(err)}</div>`:'';
 if(job)body+=`<article class="summary261">${mark260()}<b>${job.label}…</b><progress id="progress261" max="1" value="${job.pct}"></progress><small>${Math.floor(job.pct*100)}%</small>${!job.commit?btn('Cancel transfer',()=>abort261(o),'small'):''}</article>`;
 else{
  const access=r&&s==='local'?limit261(u,'cloud',o.mobile261):why;
  body+=access261(u,o,s,access)+(o.form261?editor261(u,o,r):r?detail261(u,o,r,why):browser261(u,o,why))
 }
 return `<section class="palm261 ${osOf43(u)==='fruit'?'fruit261':'link261'}"><nav>${links}</nav>${body}<small class="note261">Device files and simulated cloud storage stay in this browser. Download a copy before moving or clearing data.</small></section>`
}
$('panel').addEventListener('change',e=>{
 if(e.target.id!=='open261'||!e.target.files.length)return;
 const files=[...e.target.files],v=current();e.target.value='';
 if(v?.arg?.shelf261==='local')operation261(handUnit(v.id==='program83'),v.arg,'import',files,'local')
});