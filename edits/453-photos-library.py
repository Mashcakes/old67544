# All three views use the same counters, sync rules and deletion guard.
after(1580,part('photoSlots453.js'))
edit(286,'</style>',part('photoSlots453.css')+'\n</style>')
edit(1573,'<img alt="" src="${v.photo}">${wall238(u)===v?', '<img alt="" src="${v.photo}">${mark453(u,v)}${wall238(u)===v?')
edit(1573,'</button></div>${grid?`<div class="gallery238">', '</button></div>${phoneHint453(u)}${grid?`<div class="gallery238">')
edit(1580,'const album=roll378(),limit=room121(),item=album[o.i];', '''const u=handUnit(),album=roll378(u),limit=room121();
 if(o.i!=null&&!o.pick452)o.pick452=album[o.i];
 const item=album.includes(o.pick452)?o.pick452:null;
 if(!item){delete o.i;delete o.pick452}''')
edit(1580,'${caption237(item)}</figcaption></figure><div class="actions">','${caption237(item)}</figcaption></figure>${single453(u,item,o)}<div class="actions">')
edit(1580,"${btn('Download',download,'small',false,'download')}${btn('Delete',remove", "${btn('Export JPG',download,'small',false,'download')}${btn('Delete',remove")
edit(1580,'<button ${action(()=>{o.i=i;redraw()})}><img alt="${esc(m.caption)}" src="${m.photo}"></button>', '<button ${action(()=>{o.i=i;o.pick452=m;redraw()})}><img alt="${esc(m.caption)}" src="${m.photo}">${mark453(u,m)}</button>')
edit(1580,"<p>Open a photo to download or delete it. Attach your pictures when posting to Loop.</p>", '')
edit(1580,"return panel('Camera roll',cameraRoll378().length+' / '+limit+' on device · '+osTitle43(handUnit().model.os),content,", "if(!item)content=summary453(u,o,true)+(album.length||!collection378(u).some(v=>v.synced378)?content:'');\n return panel('Camera roll',cameraRoll378().length+' / '+limit+' on device · '+osTitle43(osOf43(u)),content,")
edit(1580,'else{delete o.i;redraw()}','else{delete o.i;delete o.pick452;redraw()}')
edit(1580,"return large378(u,v)+note376(v.synced378?'Synced with '+title:'Only on this phone')+block376(actions)", "return large378(u,v)+single453(u,v,o,true)+block376(actions)")
edit(1580,"let h=block376(switchSync378(u,true,detail));", "let h=block376(switchSync378(u,true,detail))+summary453(u,o);")
edit(1580,"button376('Sync now',()=>{upload378(u,s.mobile);redraw(true)},", "button376('Sync now',()=>sync453(u,o),")
edit(1580,"${!v.synced378?'<small>Local</small>':''}</button>","${mark453(u,v)}</button>")
section(1580,' const used=cameraRoll378(u).length,max=localLimit378(u),msg=', '\n}', ''' const packed=!u.pc&&cameraRoll378(u).length>=localLimit378(u);
 return h+(packed?note376(waiting&&!full?'Sync to free a phone slot.':'Phone full. Remove a download or a local photo to use the camera.',true):'')+(full&&limit<10?button376('Storage plans',()=>go376(u,o,'storage'),'wide376'):'')''')
edit(1580,"No synced photos':'Your photo library'", "No synced photos':synced?'No local photos':'Your photo library'")
edit(1580,"'Pictures from Camera appear here. You can share a print without sharing your library.'", "synced?'Turn on sync and connect to view cloud photos.':'Pictures from Camera appear here.'")