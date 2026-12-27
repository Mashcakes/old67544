# OpenDoor becomes the Properties app. Use its stable store key for existing
# installs, backup/restore, purchases and home screen pins. Only seed NEW phones.
after(1650,part('properties353.js'))
edit(286,'</style>',part('properties353.css')+'\n</style>')
edit(1014,"g.modern.phones.leaf.apps.push('Vylo');", "g.modern.phones.leaf.apps.push('Vylo','Property');")
edit(1496,'g.modern.phones={[k.phone]:loadMachine(null,false)}',"g.modern.phones={[k.phone]:loadMachine({apps:['Property']},false)}")
edit(1579,"Property:'OpenDoor'", "Property:'Properties'")
edit(1579,"Property:'Buy, sell or manage a property'", "Property:'Homes, businesses, loans and saved places'")
edit(1576,"Property:'real estate listings homes", "Property:'opendoor properties management leases income portfolio saved businesses mortgage counters real estate listings homes")
edit(1577,"['key','Property',()=>show('property')]", "['key','Property',()=>show('properties353'),alerts353()]")
edit(1580,"menu.work350=['job'", "menu.Property=['key','Properties','#188b78','properties353'];\n menu.work350=['job'")
edit(1580,"const appViews83=new Set([", "const appViews83=new Set(['properties353','asset353','office352','work',")
edit(1580,"app.startsWith('office352')?'Business desk':", "app.startsWith('prop353')?'Properties':app.startsWith('office352')?'Business desk':")
# The classic directory and agent are still available without a working phone.
edit(1496,"top+projectLink262()+options", "top+deviceLink353()+projectLink262()+options")
edit(1496,"body+=closingPanel(l);if(blocked)","body+=closingPanel(l);if(!blocked)body+=propertyLinks353(l);if(blocked)")
edit(1496,"parcels.filter(l=>!ownership(l)&&l.parcel.type===group)", "parcels.filter(l=>!ownership(l)&&!operation352(l)&&l.parcel.type===group)")
edit(1650,"const u=client305(o),why=power305(u);if(why)return why;\n return frame305(u,app+' form317'", "const u=client305(o),why=power305(u);if(why)return why;\n if(u.pc&&link230(u)==='Offline')return offline353(u);\n return frame305(u,app+' form317'")
