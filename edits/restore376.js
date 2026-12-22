// The upload freezes the list when tapped. A completed or canceled store
// download during the transfer must not change which apps were backed up.
function saving376(o){
 const job=o.saving376;
 return block376(`<div class="saving376">${brand376(job.vault?'nimbus':job.record.os)}<strong>${job.vault?'Saving app list':'Backing up'}</strong><small>${esc(handsetModels[job.record.model][0])} · ${count376(job.record.apps.length)}</small><progress max="1" value="${job.pct}" aria-label="Backup progress" id="saving376"></progress>${button376('Cancel backup',()=>{delete o.saving376;o.result376='Backup canceled. Your last copy is unchanged.';redraw()})}</div>`)
}
async function send376(u,o,vault){
 const s=o.session376,view=current();if(view.arg!==o||o.saving376||issue375(u,s.mobile)||vault&&!planOn('vault'))return;
 const record=snapshot375(u,vault);if(vault&&!record.apps.length)return;
 const job=o.saving376={vault,record,pct:0},duration=620+(965+record.apps.length*56)/netSpeed(u),start=performance.now();
 o.offset317=0;delete o.result376;redraw();
 while(job.pct<1){
  await new Promise(next=>setTimeout(next,55));
  if(job!==o.saving376)return;
  if(view!==current()||issue375(u,s.mobile)||vault&&!planOn('vault')){delete o.saving376;o.result376='Backup interrupted. Check your connection and try again.';if(view===current())redraw();return}
  job.pct=cl((performance.now()-start)/duration,0,1);if($('saving376'))$('saving376').value=job.pct
 }
 delete o.saving376;
 if(save375(u,vault,s.mobile,false,record))o.result376=vault?'App list saved to Nimbus.':'Backup complete.';
 redraw()
}
function network376(u,o){
 if(u.pc)return pcStatus376(u);
 const s=o.session376,why=issue375(u,s.mobile);if(!why)return '';
 const cell=!s.mobile&&!issue375(u,true);
 return note376(why,true)+(cell?button376('Allow cellular data',()=>{s.mobile=true;redraw(true)},'wide376'):button376('Phone controls',()=>show('controlCenter'),'wide376'))
}
function quick376(u,o,vault){
 if(u.pc)return '';
 const disabled=!!issue375(u,o.session376.mobile)||vault&&(!planOn('vault')||!snapshot375(u,true).apps.length);
 return `<div class="quick376">${o.result376?`<small role="status">${esc(o.result376)}</small>`:''}${network376(u,o)}${button376(vault?'Save app list':'Back up now',()=>send376(u,o,vault),'main376 wide376',disabled)}${pending376(u)}</div>`
}
function pending376(u){
 if(u.pc)return '';
 const n=pending235(u).length;return n?button376('Manage downloads · '+n,()=>show('phone',{store:true}),'wide376',false,'download'):''
}
function collection376(u,o,vault){
 const os=osOf43(u),a=web43()[os],lists=backups375(os,vault),market=market375(os),live=planOn('vault'),plan=net36().plan.vault;
 const open=v=>go376(u,o,'restore',{source:v,vault});
 let h='';
 if(vault){
  const rate=money(networkPlans.vault[1]),label=live?(plan.auto?'Renews ':'Ends ')+short227(plan.until,true):rate+' / week';
  h=block376(line376('folder','Shared drive','32 MB · Satchel files',()=>go376(u,o,'vault'),'','purple376')+line376('calendar','Nimbus plan',label,()=>subscribe36('vault'),'','purple376'));
  h+=note376('Open files on any platform. App lists stay with their original store. Nimbus doesn’t transfer settings or install apps across systems.');
  if(!live)h+=note376('Subscribe to save and restore app lists and keep up to 10 photos. Existing archives can still be downloaded.');
  if(net36().legacy375)h+=note376('The old list has no phone type. Save a fresh list on the original phone to use it here.',true);
  const other=os==='fruit'?'droid':'fruit';if(backups375(other,true).length)h+=note376('Your '+platform375(other)+' app lists are only available on '+platform375(other)+' phones.')
 }
 if(!u.pc&&(!vault||live)){
  const list=snapshot375(u,vault),last=lists.find(v=>v.model===u.id),summary=last?'Last saved '+date376(u,last):'No copy yet';
  h+=block376(line376('phone',u.model.n,summary,null,'',vault?'purple376':'azure376')+quick376(u,o,vault));
  h+=note376(count376(list.apps.length)+' installed from '+market+'. '+(vault?'Only the list is saved.':'Includes wallpaper and phone preferences.')+(pending235(u).length?' Pending downloads are excluded.':''));
  if(!vault)h+=block376(switch376('Back up before switching',a.auto,v=>a.auto=v,osTitle43(os)+' phones on this account')+switch376('Nightly backup',u.data.night376,v=>u.data.night376=v,'On this phone, while charging on Wi-Fi from midnight to 6 AM.'))
 }else if(u.pc)h+=note376('Use a '+platform375(os)+' phone to back up or restore. Phone apps don’t run on '+u.model.line+'.');
 h+=`<h3>${vault?market+' lists':'Available backups'}</h3>`;
 const rows=lists.map(v=>line376('phone',handsetModels[v.model][0],date376(u,v)+' · '+count376(v.apps.length),()=>open(v))).join('');
 h+=rows?block376(rows):note376('No '+platform375(os)+(vault?' lists':' backups')+' yet.');
 if(!vault)h+=note376('Only the latest copy of each phone is kept.'+(u.pc?'':' Choose a backup to restore settings or download apps again from '+market+'.'));
 return h
}
function discard376(u,o,v,vault){
 const os=osOf43(u);if(!permitted375(u,v,vault,o.session376.mobile))return;
 const keep=backups375(os,vault).filter(t=>t!==v);
 if(vault)net36().lists375[os]=keep;else Object.assign(web43()[os],{copy:keep.shift()||null,older375:keep});
 saveTimer=38;back();toast(vault?'App list deleted.':'Backup deleted.')
}
function restorePage376(u,o){
 const v=o.source,vault=!!o.vault,os=osOf43(u),market=market375(os);
 if(!backups375(os,vault).includes(v))return note376('This copy is no longer available. Open the latest list.',true);
 const keys=titles375(v.apps),selected=o.selected376??=new Set(keys),pending=pending235(u);
 const state=k=>u.data.apps.includes(k)||builtIn(k)?'Installed':pending.includes(k)?'Queued':'';
 const list=u.pc?[]:keys.filter(k=>!state(k)),items=list.filter(k=>selected.has(k)),size=items.reduce((n,k)=>n+programCost(k),0),low=size>available235(u)+1e-7;
 const prefs=!vault&&o.preferences376!==false,can=!u.pc&&permitted375(u,v,vault,o.session376.mobile),locked=!can||low||!prefs&&!items.length;
 const summary=block376(line376('phone',handsetModels[v.model][0],date376(u,v)+' · '+count376(keys.length)));
 if(o.ask376){
  const remove=o.ask376==='delete',title=remove?vault?'Delete this list?':'Delete this backup?':'Restore to '+u.model.n+'?';
  const detail=remove?'Only this saved copy will be removed. Installed apps and files won’t change.':(prefs?'Your wallpaper and phone preferences will be replaced. ':'Your settings won’t change. ')+(items.length?market+' will queue '+count376(items.length)+' ('+size230(size)+') over '+link230(u)+'.':'No apps will be downloaded.');
  const yes=()=>{
   if(remove)return discard376(u,o,v,vault);
   const ok=vault?restoreApps36(u,items,v,o.session376.mobile):restoreCloud43(u,false,v,items,prefs,o.session376.mobile);
   if(ok){delete o.ask376;o.submitted376=true;redraw()}
  };
  return summary+block376(`<div class="pad376"><strong>${esc(title)}</strong>${note376(detail)}<div class="pair376">${button376('Cancel',()=>{delete o.ask376;redraw()})}${button376(remove?'Delete':'Restore',yes,remove?'danger376':'main376',remove?!can:locked)}</div></div>`)
 }
 if(o.submitted376)return summary+block376(`<div class="pad376"><strong>Restore submitted</strong>${note376((prefs?'Preferences restored. ':'')+(pending.length?'Your downloads are in '+market+'.':'No downloads left.'))}${button376('Open '+market,()=>show('phone',{store:true}),'main376 wide376',false,'download')}${button376('Done',back,'wide376')}</div>`);
 const ask=mode=>{o.ask376=mode;o.offset317=0;redraw()};
 let b=summary+(u.pc?note376('Phone backup · Read only on this computer.'):network376(u,o));
 if(vault&&!planOn('vault'))b+=note376('Renew Nimbus to restore this list.');
 if(!u.pc&&!vault)b+=block376(switch376('Wallpaper & preferences',prefs,v=>o.preferences376=v));
 const available=key=>{if(selected.has(key))selected.delete(key);else selected.add(key);redraw(true)};
 const rows=keys.map(k=>{
  const label=appTitle151(k),icon=infoFor230(handUnit(),k).icon;
  if(u.pc)return line376(icon,label,market);
  const reason=state(k),tick=`<i class="tick376 ${selected.has(k)?'on376':''}">${selected.has(k)?ic('check',16):''}</i>`;
  return line376(icon,label,reason||size230(programCost(k)),reason?null:()=>available(k),reason?'':tick,'',selected.has(k))
 }).join('');
 if(keys.length)b+=`<div class="use376"><h3>${market}</h3>${list.length?button376(items.length?'Clear all':'Select all',()=>{o.selected376=items.length?new Set():new Set(list);redraw(true)},'small376'):''}</div>`+block376(rows);
 if(!u.pc){
  b+=note376(count376(items.length)+' · '+size230(size)+' to download · '+size230(available235(u))+' free',low);
  if(low)b+=note376('Select fewer apps or free space on your phone.',true);
  b+=button376('Continue',()=>ask('restore'),'main376 wide376',locked)+pending376(u)+button376(vault?'Delete app list':'Delete backup',()=>ask('delete'),'danger376 wide376',!can)
 }return b
}