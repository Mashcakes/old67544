function selected260(o){
 const enabled=t=>!o.omit.has(t);
 const rows=o.list.filter(enabled),prefs=o.prefs||o.kind==='settings';
 const settings=prefs&&!o.omit.has('settings')&&o.settings,profiles=prefs?o.profiles.filter(enabled):[];
 const score=o.best!=null&&!o.omit.has('score');
 return {rows,settings,profiles,score,any:!!(o.single||rows.length||o.resume&&o.session||score||profiles.length||settings)}
}
function import181(o){
 const full=o.kind==='all',single=o.kind==='save',live=single&&o.target==='play',play=live||full&&o.resume&&o.session;
 const take=selected260(o);if(!take.any)return toast('Choose a part to restore.');
 const rows=full?take.rows:single&&!live?[{id:o.target,data:o.single}]:[];
 const occupied=rows.filter(r=>stored260(r.id)).map(r=>name181(r.id));
 const replace=full&&rows.length>0,leave=play||replace;
 const note=[occupied.length?'Replace '+occupied.join(', ')+'.':'',take.settings?'Apply imported preferences.':'',take.profiles.length?'Merge '+take.profiles.length+' profiles, replacing matching names.':'',take.score?'Keep the higher score.':'',playing&&leave?'Your current game will close without saving.':'',full?'Unselected slots stay unchanged.':'',play?'Continuing to play will update the autosave.':''].filter(Boolean).join(' ');
 confirmBox(play?'Open this game?':full?'Restore profile?':'Import backup?',note||'Only the selected slot will change.',()=>{
  const changes=new Map(),settings=take.settings;
  if(take.profiles.length){
   const presets=merge181(take.profiles);if(presets.length>20){back();return toast('Remove a profile first. This would exceed 20 profiles.')}
   changes.set(profilesKey180,JSON.stringify(presets))
  }
  if(settings){
   const saved=playing&&!leave?{...settings,flags:{...opt.flags,legacySaveCompat:settings.flags.legacySaveCompat}}:settings;
   changes.set('oop_settings_v7',JSON.stringify(saved))
  }
  for(const {id,data} of rows){
   if(!slotKeys260(id)||!readState(data)){back();return toast(name181(id)+' is unreadable. No changes made.')}
   changes.set(id,slotValue260(JSON.stringify(data)))
  }
  const g=play?readState(live?o.single:o.session):null;
  if(play&&!g){back();return toast('That game is unreadable. No changes made.')}
  if(take.score)changes.set('oop_best',String(Math.max(o.best,int(store.get('oop_best')))));
  if(!write181(changes)){back();return toast('Storage unavailable or full. Make space or open a single game without saving.')}
  if(leave)cancel147();
  if(playing&&leave)goTitle(true);
  if(settings)apply180(settings);
  if(play)startWorld(g,true);
  else if(!playing){closeAll();titleMenu();show('saves',{load:true})}
  else{while(['confirm','review181','transfer'].includes(current()?.id))ui.pop();if(ui.length)redraw();else closeAll()}
  toast(full?'Selected parts restored.':live?'Game imported.':single?'Imported to '+name181(o.target)+'.':'Preferences imported.','var(--green)')
 },play?'Play now':full?'Restore profile':'Import')
}
function single181(o,save){
 const piece=o.parts.find(v=>v.data===save);
 const parts=[piece,...o.parts.filter(t=>['settings','profile'].includes(t.role))].filter(Boolean),indexed=parts.every(t=>t.entry260);
 show('review181',{...o,kind:'save',single:save,list:[],session:null,best:null,prefs:false,resume:false,omit:new Set(),parts,size:indexed?parts.reduce((n,t)=>n+t.entry260.bytes,0):0,raw:indexed?parts.reduce((n,t)=>n+t.entry260.raw,0):0})
}
function check260(o,key,label,description=''){
 return `<label class="pick260"><input type="checkbox" aria-label="${esc(label)}" ${o.omit.has(key)?'':'checked'} ${change(v=>{if(v)o.omit.delete(key);else o.omit.add(key);redraw(true)})}><span><b>${esc(label)}</b>${description?`<small>${esc(description)}</small>`:''}</span></label>`
}
function split260(o){
 const take=selected260(o),chosen=o.parts.filter(t=>t.role==='score'?take.score:t.role==='settings'?take.settings:t.role==='profile'?take.profiles.includes(t.data):t.data===o.single||take.rows.includes(t)||o.resume&&t.role==='session');
 const pack=o.parts.length>1?btn('Download selected · '+chosen.length,()=>sendParts260(chosen),'fill',!chosen.length,'download'):'';
 return `<details class="split260"><summary>Download individual parts</summary><p>Save the checked parts together or choose one below. Each download is a .palmzip archive. Your game won’t change.</p>${pack}${o.parts.map(t=>tile(t.role==='slot'?'save':t.role==='profile'?'people':'file',esc(roleLabel260(t)),t.role==='profile'?'Named profile':'1 identity',()=>sendParts260([t]),ic('download',16))).join('')}</details>`
}
V.review181=o=>{
 const full=o.kind==='all',single=o.kind==='save';
 let body=`<div class="parcel260">${mark260()}<span><b>${o.zip?'PalmZip':'Palmera'} · ${o.parts.length} ${o.parts.length===1?'part':'parts'}</b><small>${o.size?size260(o.size)+(o.zip?' · '+size260(o.raw)+' unpacked':''):'Selected from backup'}</small></span></div>`;
 if(single){
  const choices=[['play','Play now · don’t store in a slot'],...slots181.filter(([k])=>!playing||k!==AUTO).map(([k,n])=>[k,n+(stored260(k)?' · replace':' · empty')])];
  body+=`<div class="box"><strong>${esc(summary181(o.single))}</strong></div>`+select('Destination',o.target,Object.fromEntries(choices),v=>{o.target=v;redraw(true)})
 }else if(full){
  if(o.list.length)body+=`<h3>Saved games · ${o.list.length}</h3><div class="choices260">${o.list.map(r=>`<div>${check260(o,r,name181(r.id),summary181(r.data))}${btn('Just this',()=>single181(o,r.data),'small')}</div>`).join('')}</div>`;
  if(o.session)body+=`<h3>In progress</h3>`+tile('play','Current game',esc(summary181(o.session)),()=>single181(o,o.session),tag('Just this'))+toggle('Resume this game after restoring',o.resume,v=>{o.resume=v;redraw(true)});
  if(o.best!=null)body+=check260(o,'score','Best score · '+o.best,'Keep the higher score');
 }
 if(o.settings||o.profiles.length){
  body+='<h3>Preferences</h3>';
  if(full||single)body+=toggle('Import settings & profiles',o.prefs,v=>{o.prefs=v;redraw(true)});
  if(o.prefs||!full&&!single){
   if(o.settings)body+=check260(o,'settings','Active settings',o.settings.timeScale+'× clock · '+Math.round(100*o.settings.quality)+'% resolution · '+Object.keys(o.settings.bindings).length+' custom keys');
   body+=o.profiles.map(t=>check260(o,t,t.name,'Named profile')).join('')
  }
 }
 body+=split260(o);
 return panel('Review import','Nothing changes until you confirm.',`<div class="review181">${body}</div>`,btn('Back',back)+btn(full?'Restore profile':single&&o.target==='play'?'Play now':'Import',()=>import181(o),'primary',!selected260(o).any,'folder'),'narrow','shield')
};