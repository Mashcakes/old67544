// Save the names of acquired mobile apps, never packages, download offsets,
// physical upgrades, paired cars, account rights, power or local files.
const market375=os=>os==='fruit'?'Fruit Store':'Play Market';
const platform375=os=>os==='fruit'?'FruitOS':'DroidOS';
const prefs375=['paper','save','focus','dense','pin','widget',...keys170];
const titles375=list=>[...new Set(arr(list).slice(0,64).filter(k=>typeof k==='string').map(name106))].filter(k=>own(sizes230,k)&&!retired238(k));
function matching375(v,os,vault=false){
 return !!v&&v.kind375===(vault?'list':'phone')&&v.os===os&&own(handsetModels,v.model)&&handsetModels[v.model][2]===os&&Array.isArray(v.apps)
}
function parse375(v,os,vault=false){
 // Builds through 10 used a single, model-tagged platform profile. An old
 // Nimbus array had no model at all, so the active phone cannot vouch for it.
 if(!v||typeof v.model!=='string'||!own(handsetModels,v.model)||handsetModels[v.model][2]!==os||!Array.isArray(v.apps))return null;
 if((vault||v.kind375!==undefined||v.os!==undefined)&&!matching375(v,os,vault))return null;
 const item={kind375:vault?'list':'phone',model:v.model,os,day:int(v.day,1,1,100000),hour:num(v.hour,0,0,24),apps:titles375(v.apps)};
 if(!vault){const clean=readPhonePrefs(v);clean.paper=int(v.paper,0,0,3);for(const key of prefs375)item[key]=clean[key]}
 return item
}
function records375(raw,os,vault){
 const rows=[],seen=new Set();
 for(const v of arr(raw).slice(0,24)){
  const item=parse375(v,os,vault);if(!item||seen.has(item.model))continue;
  rows.push(item);seen.add(item.model)
 }return rows
}
function readCopies375(os,copy,older){
 const [latest,...rest]=records375([copy,...arr(older).slice(0,20)],os,false);
 return {copy:latest||null,older375:rest}
}
function readNimbus375(x){
 return {lists375:{fruit:records375(x?.lists375?.fruit,'fruit',true),droid:records375(x?.lists375?.droid,'droid',true)},legacy375:!!x?.legacy375||!!arr(x?.backup).length}
}
function backups375(os,vault=false){
 const a=web43()[os];return (vault?net36().lists375[os]:[a.copy,...a.older375]).filter(v=>matching375(v,os,vault))
}
function issue375(u,mobile=false){
 if(!u||u.pc||u.id!==G.modern.phone||u.data!==handUnit().data||handsetModels[u.id][2]!==u.model.os)return 'Open Cloud on the active phone.';
 return limit261({...u,system277:true},'cloud',mobile)
}
function snapshot375(u,vault){
 const v={model:u.id,os:u.model.os,kind375:vault?'list':'phone',day:G.day,hour:G.h,apps:titles375(u.data.apps).filter(k=>!builtIn(k))};
 if(!vault)for(const key of prefs375)v[key]=u.data[key];
 return v
}
function save375(u,vault,mobile=false,quiet=false,record=null){
 const why=issue375(u,mobile)||vault&&!planOn('vault')&&'Renew Nimbus to save app lists.';
 if(why){if(!quiet)toast(why);return false}
 const os=u.model.os,v=record||snapshot375(u,vault);
 if(v.model!==u.id||!matching375(v,os,vault)||vault&&!v.apps.length)return false;
 const prior=backups375(os,vault).filter(t=>t.model!==u.id);
 if(vault){net36().lists375[os]=[v,...prior];net36().legacy375=false}
 else Object.assign(web43()[os],{copy:v,older375:prior});
 if(!chargingHere(u))useCharge(u,.04+.004*v.apps.length);
 saveTimer=38;return true
}
function backupMobile43(force=false,mobile=false){
 const u=handUnit();if(!force&&!web43()[u.model.os].auto)return false;
 return save375(u,false,mobile,!force)
}
function permitted375(u,source,vault,mobile){
 return !issue375(u,mobile)&&(!vault||planOn('vault'))&&backups375(u.model.os,vault).includes(source)
}
// Re-read the mounted phone when confirming. A queue or disk reservation
// may have changed since the restore preview was drawn.
function apply375(u,source,vault,selection,preferences,mobile){
 if(!permitted375(u,source,vault,mobile))return null;
 const current=handUnit(),allowed=titles375(source.apps).filter(k=>!selection||selection.includes(k));
 const result=enqueue235(current,allowed);
 if(!vault&&preferences){
  const clean=parse375(source,u.model.os);for(const key of prefs375)current.data[key]=clean[key];
  if(!current.data.apps.includes(current.data.pin)&&!pending235(current).includes(current.data.pin))current.data.pin=''
 }
 saveTimer=38;return result
}
function restoreApps36(u,apps,source,mobile=false){
 const r=apply375(u,source,true,apps,false,mobile);if(!r)return false;
 redraw(true);toast(report235(r));return true
}
function restoreCloud43(u,setup=false,copy=web43()[u.model.os]?.copy,selection=null,prefs=true,mobile=false){
 const r=apply375(u,copy,false,selection,prefs,mobile);if(!r)return false;
 msg(osTitle43(u.model.os),u.model.n+' · '+(prefs?'Settings restored. ':'')+report235(r)+' from '+market375(u.model.os)+'. Accessories stay on the original phone.');
 if(!setup){redraw(true);toast(report235(r))}return true
}