// Each photo has one source phone and at most one platform account. A
// Satchel print is an explicit export, never a pointer into a second roll.
const maxRoll378=16; // Per family: ten uploads plus room for offline shots.
function readLibrary378(items,active){
 const rows=[],left={fruit:maxRoll378,droid:maxRoll378};
 for(const t of arr(items).slice(0,maxRoll378*2)){
  if(typeof t?.photo!=='string'||t.photo.length>=66000||!/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(t.photo))continue;
  const shot237=readShot237(t.shot237),source378=shot237?.device||(typeof t.source378==='string'&&own(handsetModels,t.source378)?t.source378:active);
  if(!left[handsetModels[source378][2]])continue;
  left[handsetModels[source378][2]]--;
  // A pre-378 roll was already shared. Attribute photos using the recorded
  // camera, or the saved handset if the oldest metadata is unavailable.
  const synced378=t.synced378!==false;
  rows.push({photo:t.photo,caption:text(t.caption,'City photo',90),shot237,source378,synced378,wiped378:synced378&&!!t.wiped378,favorite378:!!t.favorite378})
 }
 return rows
}
const origin378=v=>v.shot237?.device||v.source378||G.modern.phone;
const collection378=(u=handUnit())=>net36().album.filter(v=>handsetModels[origin378(v)]?.[2]===osOf43(u));
const enabled378=(u,photo)=>u.data[photo?'photoSync378':'noteSync378']??web43()[osOf43(u)].sync;
const hasPeer378=u=>!u.pc||Object.keys(G.modern.phones).some(id=>handsetModels[id][2]===osOf43(u));
const local378=(v,u)=>!u.pc&&!v.wiped378&&origin378(v)===u.id;
const cameraRoll378=(u=handUnit())=>net36().album.filter(v=>local378(v,u));
const allowance378=u=>planOn('vault')?10:deal293(osOf43(u))[3];
const localLimit378=u=>Math.min(allowance378(u),maxRoll378-collection378(u).filter(v=>!local378(v,u)).length);
const photoSpace378=u=>Math.max(0,allowance378(u)-collection378(u).filter(v=>v.synced378).length);
function roll378(u=handUnit(),mobile=false){
 const account=enabled378(u,true)&&hasPeer378(u)&&(u.pc?billing377(u):!issue375(u,mobile));
 return collection378(u).filter(v=>local378(v,u)||account&&v.synced378)
}
function capture378(u,item){
 const all=net36().album,base=item.caption.slice(0,86);let caption=base,n=1;
 while(all.some(t=>t.caption===caption))caption=base+' '+(++n);
 all.unshift({...item,caption,source378:u.id,synced378:enabled378(u,true)&&photoSpace378(u)>0&&!issue375(u)});
 saveTimer=38
}
const waiting378=u=>collection378(u).filter(v=>local378(v,u)&&!v.synced378);
function upload378(u,mobile=false){
 if(u.pc||!enabled378(u,true)||issue375(u,mobile))return 0;
 const wait=waiting378(u).reverse().slice(0,photoSpace378(u));if(!wait.length)return 0;
 for(const v of wait)v.synced378=true;
 if(!chargingHere(u))useCharge(u,.06*wait.length);
 saveTimer=38;return wait.length
}
const sweep378=new WeakMap();
function autoSync378(u){
 // One check per city minute, on the mounted phone only. No uploads from
 // a spare on the shelf when a different phone connects to the network.
 const tick=Math.floor(now()*60);if(sweep378.get(u.data)===tick)return;
 sweep378.set(u.data,tick);
 if(net36().album.some(v=>!v.synced378&&local378(v,u)))upload378(u)
}
function forget378(v){
 const all=net36().album,index=all.indexOf(v);if(index<0)return;
 all.splice(index,1);
 for(const a of [...Object.values(G.modern.phones),...backups375('fruit'),...backups375('droid')])if(a.wall238===v.caption)a.wall238='';
 for(const t of web43().posts)if(t.photo===v.caption)t.photo='';
 saveTimer=38
}
function release378(id){
 for(const v of net36().album.slice())if(origin378(v)===id){if(v.synced378)v.wiped378=true;else forget378(v)}
}
function remove378(u,item,o){
 const scoped=()=>handUnit(u.pc).data===u.data&&roll378(u,o.session376?.mobile).includes(item);
 const connected=()=>u.pc?billing377(u):!issue375(u,o.session376?.mobile);
 if(!scoped())return;
 if(item.synced378&&!connected())return toast('Reconnect to remove a synced photo.');
 const source=item.synced378?osTitle43(osOf43(u))+' and all linked devices':'this phone';
 confirmBox('Delete photo?',`Remove this picture from ${source} and your Loop posts? Saved Jotpad prints won’t change.`,()=>{
  if(!scoped()||item.synced378&&!connected())return back();
  forget378(item);delete o.i;back();if(o.image378)back()
 },'Delete')
}
function export378(u,v){
 const data=paperCopy268({title:v.caption,photo:v.photo,author:p.f.name});
 if(!data)return toast('Could not create a print.');
 try{openDrive277(u.pc,packed260([{role:'paper',data}],'parts','Photo-'+safeName260(data.title)),planOn('vault')?'nimbus':'cloud')}
 catch(e){toast(e.message)}
}
function large378(u,v){
 const q=v.shot237;
 return `<figure class="print378"><img alt="${esc(v.caption)}" src="${v.photo}"><figcaption><b>${esc(q?.place||v.caption)}</b><small>${q?dateLabel237(q.day,u,true)+' · '+deviceTime237(q.h,u):'Earlier photo'}</small><small>${[handsetModels[origin378(v)][0],q?.view,q?.lens,q?.seat].filter(Boolean).map(esc).join(' · ')}</small></figcaption></figure>`
}
// A delivered attachment can be viewed from the shared city line. It is
// not permission to open or modify any other image from the sender's roll.
V.print378=o=>{
 const u=handUnit(!!o.pc),loss=session376(u,o);if(loss)return loss;o.solo377=true;
 return head376(u,o,'Photo attachment','',net36().album.includes(o.photo)?large378(u,o.photo):note376('Attachment no longer available.'))
};
function library378(u,o){
 const os=osOf43(u),title=osTitle43(os),active=enabled378(u,true),s=o.session376,all=collection378(u),visible=roll378(u,s.mobile),v=o.image378;
 if(v){
  if(!visible.includes(v))return note376('This picture is no longer available on this device.');
  const fav=()=>{v.favorite378=!v.favorite378;saveTimer=38;redraw(true)};
  let actions=line376('heart',v.favorite378?'Remove from favorites':'Add to favorites','',fav,'','rose378');
  if(!u.pc)actions+=line376('phone',wall238(u)===v?'Remove wallpaper':'Use as wallpaper','',()=>toggleWall238(v));
  actions+=line376('folder','Send with Satchel','Share one print as a .bag file',()=>export378(u,v),'','purple376');
  actions+=line376('file','Save to Jotpad','Keep a separate print',()=>show('jotWrite228',{pc:u.pc,photo:v.photo,title:v.caption.slice(0,45)}));
  return large378(u,v)+note376(v.synced378?'Synced with '+title:'Only on this phone')+block376(actions)+button376('Delete photo',()=>remove378(u,v,o),'danger376 wide376',false)
 }
 const waiting=waiting378(u).length,problem=!u.pc&&issue375(u,s.mobile),limit=allowance378(u);
 const ready=active&&hasPeer378(u),synced=all.filter(v=>v.synced378).length,full=synced>=limit;
 const detail=!active?'Sync off':!hasPeer378(u)?'No matching phone linked':waiting?waiting+' waiting to sync':problem?'Sync paused':visible.length?'Up to date':'No photos yet';
 let h=block376(switchSync378(u,true,detail));
 if(active&&problem)h+=network376(u,o);
 if(ready&&waiting)h+=full?note376('Cloud storage full. New photos stay on this phone until space is available.',true):button376('Sync now',()=>{upload378(u,s.mobile);redraw(true)},'main376 wide376',!!problem,'cloud');
 if(u.pc&&!hasPeer378(u))return h+note376('Connect a '+platform375(os)+' phone to see its synced library.');
 const filter=(flag,label)=>`<button aria-pressed="${!!o.star378===flag}" ${action(()=>{o.star378=flag;redraw(true)})}>${label}</button>`;
 const tiles=visible.filter(v=>!o.star378||v.favorite378);
 let day=-1,grid='';
 for(const v of tiles){
  const d=v.shot237?.day||0;if(d!==day){day=d;grid+=`<h3>${d?dateLabel237(d,u,true):'Earlier photos'}</h3>`}
  grid+=`<button aria-label="${esc(v.caption)}" ${action(()=>go376(u,o,'photos',{image378:v}))}><img src="${v.photo}" alt="">${v.favorite378?ic('heart',16):''}${!v.synced378?'<small>Local</small>':''}</button>`
 }
 if(visible.length)h+=`<nav class="tabs378">${filter(false,'Library')}${filter(true,'Favorites')}</nav>`;
 h+=grid?`<div class="grid378">${grid}</div>`:block376(`<div class="empty378">${logo151('Photos')}<b>${o.star378?'No favorites':u.pc?'No synced photos':'Your photo library'}</b>${note376(o.star378?'Open a photo and add it to favorites.':u.pc?'Turn on photo sync on both devices.':'Pictures from Camera appear here. You can share a print without sharing your library.')}</div>`);
 if(!u.pc)h+=button376('Open Camera',()=>show('cityCamera'),'wide376',false,'camera');
 const used=cameraRoll378(u).length,max=localLimit378(u),msg=title+' · '+synced+' of '+limit+' synced'+(u.pc?'':' · '+used+' of '+max+' on device');
 return h+note376(msg,full||!u.pc&&used>=max)+(!u.pc&&used>=max?note376(max<limit?'The family library is full. Remove a photo on another phone or from this account.':'Camera roll full. Save a print before deleting a photo.'): '')+((full||!u.pc&&used>=max)&&limit<10?button376('Storage plans',()=>go376(u,o,'storage'),'wide376'): '')
}