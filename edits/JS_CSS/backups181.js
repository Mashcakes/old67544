const slots181=[[AUTO,'Autosave'],...Array.from({length:4},(_,i)=>['oop_slot_v7_'+i,'Slot '+(i+1)])];
const allSlots181=slots181.concat(LEGACY.map((k,i)=>[k,'Earlier save '+(i+1)]));
const name181=k=>allSlots181.find(([id])=>id===k)?.[1]||'Current game';
const format181='palmera-profile',max181=48*1024*1024;
const validSave181=x=>x&&typeof x==='object'&&!Array.isArray(x)&&!!(x.people?.me?.f||x.profile||x.player?.profile||x.player?.name||Number.isFinite(x.day)&&(x.parole||Number.isFinite(x.cash)));
const archive181=()=>allSlots181.map(([id])=>({id,data:store.json(id)})).filter(s=>validSave181(s.data));
const summary181=x=>`${text(x.people?.me?.f?.name||x.profile?.name||x.player?.profile?.name,'Palmera resident',32)} · Day ${int(x.day,1)} · ${money(num(x.cash))}`;
const download181=(k,label)=>`<button class="btn small" title="Download ${label} as JSON" aria-label="Download ${label} as JSON" ${action(()=>export181('save',k))}>${ic('download',16)}</button>`;
function export181(kind,id=null,one=null){
 try{
  const details={format:format181,version:1,kind,exportedAt:new Date().toISOString(),settings:one?.options||(kind==='all'?normalize180(opt):current180()),profiles:one?[one]:profiles180()};
  let payload=details,file='Palmera-Settings'+(one?'-'+one.name:'');
  if(kind==='all'){
   payload.best=int(store.get('oop_best'));payload.slots=archive181();file='Palmera-Profile';
   if(playing&&!G.over)payload.session=JSON.parse(encode147())
  }else if(kind==='save'){
   const raw=id?store.json(id):playing&&JSON.parse(encode147());if(!validSave181(raw))return toast('This slot no longer has a game.');
   if(raw.flags)details.settings.flags=normalize180({flags:{...raw.flags,legacySaveCompat:opt.flags.legacySaveCompat}}).flags;
   payload={...raw,portable181:{...details,slot:id}};file='Palmera-'+(id?name181(id).replaceAll(' ','-')+'-':'')+'Day-'+int(raw.day,1)
  }
  const blob=new Blob([JSON.stringify(payload)],{type:'application/json'});
  if(blob.size>max181)return toast('This profile is too large. Export individual slots.');
  saveFile98(blob,file,'json');toast('JSON backup downloaded.','var(--green)')
 }catch{toast('Could not create the backup. Your game is unchanged.')}
}
function parse181(raw){
 if(!raw||raw.length>max181)throw Error('Choose a JSON file up to 48 MB.');
 let x;try{x=JSON.parse(raw.replace(/^\uFEFF/,''),(k,v)=>['__proto__','constructor','prototype'].includes(k)?undefined:v)}catch{throw Error('This is not valid JSON. Select an exported Palmera file.')}
 const meta=x?.format===format181?x:x?.portable181;
 if(meta&&(meta.format!==format181||meta.version!==1||!['all','settings','save'].includes(meta.kind)))throw Error('Unsupported backup version.');
 const kind=meta?.kind||'save',all=kind==='all',single=kind==='save';
 if(meta&&(!meta.settings?.flags||typeof meta.settings.flags!=='object'||!Number.isFinite(meta.settings.volume)||!Array.isArray(meta.profiles)))throw Error('The settings in this file are incomplete.');
 if(all&&(!Array.isArray(x.slots)||x.slots.length>allSlots181.length))throw Error('The save list is invalid.');
 const list=all?x.slots:[];
 const seen=new Set();
 for(const item of list){
  if(!allSlots181.some(([id])=>id===item?.id)||seen.has(item.id)||!validSave181(item.data))throw Error('Invalid or duplicate save slot.');seen.add(item.id)
 }
 if(single){delete x?.portable181;if(!validSave181(x))throw Error('No Palmera save found in this file.')}
 if(all&&x.session&&!validSave181(x.session))throw Error('The in-progress game is incomplete.');
 const firstFree=slots181.slice(1).find(([k])=>!store.get(k))?.[0];
 return {kind,list,single:single?x:null,session:all?x.session:null,best:all?int(x.best):0,settings:meta?normalize180(meta.settings):null,profiles:readProfiles180(meta?.profiles),prefs:!!meta&&!single,target:firstFree||'play',resume:false}
}
function merge181(incoming){
 const names=new Set(incoming.map(t=>t.name.toLowerCase()));
 return incoming.concat(profiles180().filter(t=>!names.has(t.name.toLowerCase())))
}
// Roll back the complete write set on a quota or storage error. Keys come
// only from the allowlist above, never from arbitrary fields in the file.
function write181(changes){
 const undo=[];
 try{
  const rows=[...changes].map(([key,value])=>({key,value,old:localStorage.getItem(key)}));
  rows.sort((a,b)=>a.value.length-(a.old?.length||0)-b.value.length+(b.old?.length||0));
  for(const row of rows){localStorage.setItem(row.key,row.value);undo.push(row)}
  for(const r of rows)memory.delete(r.key);return true
 }catch{
  for(const r of undo.reverse())try{if(r.old==null)localStorage.removeItem(r.key);else localStorage.setItem(r.key,r.old)}catch{}
  return false
 }
}
function import181(o){
 const full=o.kind==='all',single=o.kind==='save',live=single&&o.target==='play',play=live||full&&o.resume&&o.session;
 const rows=full?o.list:single&&!live?[{id:o.target,data:o.single}]:[];
 const occupied=rows.filter(r=>store.get(r.id)).map(r=>name181(r.id));
 const note=[occupied.length?'Replace '+occupied.join(', ')+'.':'',o.prefs?'Apply these settings and merge profiles by name.':'',playing&&(play||full)?'Your current game will close without saving.':'',full?'Slots not in the backup stay unchanged.':'',play?'Continuing to play will update the autosave.':''].filter(Boolean).join(' ');
 confirmBox(play?'Open this game?':full?'Restore profile?':'Import backup?',note||'Only the selected slot will change.',()=>{
  const changes=new Map(),settings=o.prefs&&o.settings;
  if(settings){
   const presets=merge181(o.profiles);if(presets.length>20){back();return toast('Remove a profile first. This would exceed 20 profiles.')}
   changes.set(profilesKey180,JSON.stringify(presets));
   const saved=playing&&!play&&!full?{...settings,flags:{...opt.flags,legacySaveCompat:settings.flags.legacySaveCompat}}:settings;
   changes.set('oop_settings_v7',JSON.stringify(saved))
  }
  for(const {id,data} of rows){
   if(!readState(data)){back();return toast(name181(id)+' is unreadable. No changes made.')}
   changes.set(id,JSON.stringify(data))
  }
  const g=play?readState(live?o.single:o.session):null;
  if(play&&!g){back();return toast('That game is unreadable. No changes made.')}
  if(full)changes.set('oop_best',String(Math.max(o.best,int(store.get('oop_best')))));
  if(!write181(changes)){back();return toast('Storage unavailable or full. Make space or open a single game without saving.')}
  if(full||play)cancel147();
  if(playing&&(full||play))goTitle(true);
  if(settings)apply180(settings);
  if(play)startWorld(g,true);
  else if(!playing){closeAll();titleMenu();show('saves',{load:true})}
  else{back();back();if(current()?.id==='transfer')back();if(ui.length)redraw()}
  toast(full?'Profile restored.':live?'Game imported.':single?'Imported to '+name181(o.target)+'.':'Settings imported.','var(--green)')
 },play?'Play now':full?'Restore profile':'Import')
}
function single181(o,save){show('review181',{...o,kind:'save',single:save,list:[],session:null,prefs:false,resume:false})}
V.review181=o=>{
 const full=o.kind==='all',single=o.kind==='save';
 let body='';
 if(single){
  const choices=[['play','Play now · don’t store in a slot'],...slots181.filter(([k])=>!playing||k!==AUTO).map(([k,n])=>[k,n+(store.get(k)?' · replace':' · empty')])];
  body=`<div class="box"><strong>${esc(summary181(o.single))}</strong></div>`+select('Destination',o.target,Object.fromEntries(choices),v=>{o.target=v;redraw(true)})
 }else if(full){
  body=`<h3>Saved games · ${o.list.length}</h3><div class="stack">${o.list.map(r=>tile('save',name181(r.id),esc(summary181(r.data)),()=>single181(o,r.data),tag('Just this'))).join('')||'<p>No saved games in this backup.</p>'}</div>`;
  if(o.session)body+=`<h3>In progress</h3>`+tile('play','Current game',esc(summary181(o.session)),()=>single181(o,o.session),tag('Just this'))+toggle('Resume this game after restoring',o.resume,v=>{o.resume=v;redraw(true)});
  body+=`<p>Restore all listed slots and the higher best score, or select a game above to import it on its own.</p>`
 }
 if(o.settings){
  body+=`<h3>Preferences</h3><div class="box"><strong>${o.profiles.length} saved ${o.profiles.length===1?'profile':'profiles'}</strong><p>${esc(o.profiles.map(p=>p.name).join(' · ')||'Current preferences only')}</p><small>${o.settings.timeScale}× clock · ${Math.round(100*o.settings.quality)}% resolution · ${Object.keys(o.settings.bindings).length} custom keys</small></div>`;
  if(full||single)body+=toggle('Import settings & profiles',o.prefs,v=>{o.prefs=v;redraw(true)})
 }
 return panel('Review import','Nothing changes until you confirm.',`<div class="review181">${body}</div>`,btn('Back',back)+btn(full?'Restore profile':single&&o.target==='play'?'Play now':'Import',()=>import181(o),'primary',false,'folder'),'narrow','shield')
};
function reviewFile181(){
 const error=$('error181');if(!error)return;
 try{show('review181',parse181($('jsonsave').value))}catch(e){error.textContent=e.message||'Unsupported file.'}
}
V.transfer=o=>{
 const nav=tabs({export:'Export JSON',import:'Import JSON'},o.import?'import':'export',v=>{o.import=v==='import';redraw()});
 let body='';
 if(o.import){
  body=`<div class="box attach181">${ic('folder',28)}<h2>Choose a backup</h2><p>Full profile, settings or a single game. Older Palmera save files also work.</p><input type="file" aria-label="Choose JSON file" id="savefile" accept=".json,application/json"><small id="selected181" role="status">JSON · up to 48 MB</small></div><details><summary>Paste JSON instead</summary><textarea id="jsonsave" aria-label="Paste save data" placeholder="Paste save data here" rows="5"></textarea></details><p id="error181" role="alert"></p>`
 }else{
  const list=archive181(),n=profiles180().length;
  body=`<section class="all181"><div>${ic('cloud',27)}<strong>Entire profile</strong></div><p>${list.length} saved ${list.length===1?'game':'games'}${playing?' + current game':''} · ${n} settings ${n===1?'profile':'profiles'}</p><small>All occupied slots, autosave, preferences, custom keys and best score in one file.</small>${btn('Download full profile',()=>export181('all'),'primary fill',false,'download')}</section>`;
  if(list.length||playing)body+=`<div class="between"><h3>One game</h3><small>Includes settings</small></div><div class="stack">${playing?tile('play','Current game','Includes unsaved progress',()=>export181('save'),ic('download',17)):''}${list.map(r=>tile('save',name181(r.id),esc(summary181(r.data)),()=>export181('save',r.id),ic('download',17))).join('')}</div>`;
  body+=`<h3>Preferences only</h3>`+tile('gear','Settings & profiles','Transfer preferences without game saves.',()=>export181('settings'),ic('download',17))
 }
 return panel('Backups','Move progress between browsers or the offline game.',nav+`<div class="transfer181">${body}</div>`,btn('Back',back,o.import?'':'fill')+(o.import?btn('Review import',reviewFile181,'primary',false,'folder'):''),'narrow','cloud')
};
$('panel').addEventListener('change',async e=>{
 const el=e.target;if(el.id!=='savefile'||!el.files[0])return;
 const f=el.files[0],input=$('jsonsave'),info=$('selected181');input.value='';$('error181').textContent='';
 if(f.size>max181){info.textContent='File too large. Choose a JSON file up to 48 MB.';el.value='';return}
 info.textContent='Reading file…';
 try{const data=await f.text();if(!el.isConnected||f!==el.files[0])return;input.value=data;info.textContent='Ready for review · '+Math.max(1,Math.round(f.size/1024))+' KB'}catch{info.textContent='This file could not be read.'}
});
