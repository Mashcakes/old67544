# Installation, platform restore and Nimbus all use the hardware's one
# transfer record. Backups contain installed apps, never half a package.
before(1579,part('queue235.js'))
edit(1579,'readTransfer230(x?.transfer230,pc)', 'readTransfer230(x?.transfer230,pc,x?.apps)')
edit(1579,'${size230(u.space-u.used)} free of ${u.space} GB', '${size230(available235(u))} free of ${u.space} GB')
edit(1579,"${meter(u.used/u.space*100,u.used>u.space*.84?'#ffae60':'#63d2c2')}","${meter((u.used+held235(u))/u.space*100,available235(u)<u.space*.16?'#ffae60':'#63d2c2')}${reservedLine235(u)}")
edit(1579,"v.model.line+' · '+v.data.apps.length+' downloads'", "v.model.line+' · '+installed235(v)")
edit(1579,"</div>${!pc?quickDeviceLinks(u)","</div>${manage235(u)}${!pc?quickDeviceLinks(u)")
edit(1579,"if(prev)Object.assign(prev.arg,{find:'',library:false,store:false,want:''})", "if(prev&&!pc)Object.assign(prev.arg,{find:'',library:false,store:false,want:'',app230:'',sku230:'',category:'All',top230:0})")
edit(1580,'function useCharge(u,n){u.data.charge=cl(u.data.charge-n*(u.data.save?.56:1)*(.72+.0028*(u.data.light170??100)),0,100)}', '''const chargeCost235=(u,n)=>n*(u.data.save?.56:1)*(.72+.0028*(u.data.light170??100));
function useCharge(u,n){u.data.charge=cl(u.data.charge-chargeCost235(u,n),0,100)}''')
edit(1580,"size230(u.space-u.used)+' free'", "size230(available235(u))+' free'")
edit(1580,'${size230(u.space-u.used)} available of ${u.space} GB for downloads</small>', '${size230(available235(u))} available of ${u.space} GB for downloads</small>${reservedLine235(u)}')
edit(1580,"const apps=n.backup.filter(k=>!u.data.apps.includes(k)&&", "const apps=n.backup.filter(k=>!u.data.apps.includes(k)&&!pending235(u).includes(k)&&")
edit(1580,'Restoring downloads compatible apps that fit.', 'Compatible apps go into this phone’s download queue.')
section(1580,' const keys=apps.filter(k=>net36().backup.includes(k));','function phoneCable(u){', ''' const r=enqueue235(u,apps.filter(k=>net36().backup.includes(k)));
 redraw(true);toast(report235(r))
}''')
section(1580,' const catalog=new Set(pocketCatalog().map(v=>v[1]));let used=u.used,installed=0,missing=0;', 'function photoShelf43()', ''' const r=enqueue235(u,a.apps);
 for(const key of ['paper','save','focus','dense','pin','widget',...keys170])if(a[key]!=null)u.data[key]=a[key];
 if(!u.data.apps.includes(u.data.pin)&&!pending235(u).includes(u.data.pin))u.data.pin='';
 msg(osTitle43(os),u.model.n+' · Settings restored. '+report235(r)+'. Accessories stay on the original phone.');saveTimer=39;
 if(!setup){redraw(true);toast(report235(r))}
}''')
edit(1580,'Add compatible apps and replace your wallpaper and launcher settings. Local downloads are kept.', 'Restore your wallpaper and settings. Missing apps will download after any transfers already in progress.')
edit(1580,"copy.apps.length+' apps'", "copy.apps.length+(copy.apps.length===1?' app':' apps')")
edit(1580,"+'</div><h3>Paired devices</h3>';", "+'</div>'+(!u.pc?manage235(u):'')+'<h3>Paired devices</h3>';")
edit(1580,'<p>${info} Download apps from the new store', '<p>${info} ${transferNotice235(u,o.trade)}Download apps from the new store')
edit(1549,'Open its store to pause, resume or cancel.', 'Open its store to pause, resume or cancel. Each store reserves space for the next downloads. Backups copy installed apps only. Keep the original phone to resume unfinished downloads. At 1% charge the store waits for power.')
edit(286,'</style>',part('queue235.css')+'\n</style>')
