function cloudTools(u){
 const os=u.model.os,lists=backups375(os,true),market=market375(os);
 const actions=lists.map(v=>{
  const apps=v.apps.filter(k=>!u.data.apps.includes(k)&&!pending235(u).includes(k)&&!builtIn(k));
  return `<div class="listrow"><span>${esc(handsetModels[v.model][0])}<br><small>${v.apps.length} saved · ${short227(v.day)}</small></span>${btn('Restore '+apps.length,()=>restoreApps36(u,apps,v),'small',!apps.length||!!issue375(u))}</div>`
 }).join('');
 return `<div class="box"><b>Nimbus · ${market}</b><p>App lists stay on ${platform375(os)}. Only Satchel files move between platforms.</p>${actions}${btn('Save app list',()=>{if(save375(u,true)){toast('App list saved.');redraw(true)}},'fill',!u.data.apps.length||!!issue375(u))}</div>`
}