# A device backup is not an installer. Keep the two account stores and the
# shared Satchel volume separate, even when two stores use the same app ID.
after(1580,part('manifest375.js'))
edit(1580,"plan,backup:[...new Set(arr(x?.backup).map(name106))].filter(k=>typeof k==='string'&&k.length<39&&!retired238(k)).slice(0,64),sequence:","plan,...readNimbus375(x),sequence:")
edit(1580,"copy:snapshot&&own(handsetModels,snapshot.model)?{...loadMachine(snapshot,false),model:snapshot.model,day:int(snapshot.day,1),hour:num(snapshot.hour,0,0,24)}:null", "...readCopies375(k,snapshot,a?.older375)")
edit(1580,'Move Satchel files between platforms, reinstall apps and keep ten photos instead of four', 'Share 32 MB of Satchel files across platforms, keep up to 10 photos and save separate FruitOS and DroidOS app lists')
edit(1580,'Across both platforms · 10 photos and app list restore.', 'Shared files and 10 photos. App lists stay with their original phone store.')
edit(1580,'Nimbus can copy apps between platforms.', 'Nimbus shares archives, not apps. Each phone uses its own store.')
edit(1580,"${planOn('vault')?' or restore with Nimbus':''}", ". Phone backups only work with the same operating system")
edit(1580,"const b=G.modern;if(planOn('vault')&&u.data.apps.length)b.network.backup=u.data.apps.slice();", "const b=G.modern;")
section(1580,'function cloudTools(u,n=net36()){','function phoneCable(u){',part('cloudLink375.js'))
section(1580,'function backupMobile43(force=false){','function restoreChoice43(o,u,m){','')
edit(1580,'const account=web43()[m.os],a=account.auto&&u.model.os===m.os?u.data:account.copy;', '''const account=web43()[m.os],a=account.auto&&u.model.os===m.os&&!issue375(u)?snapshot375(u,false):account.copy;
 if(m.os!==u.model.os&&o.restore===undefined)o.restore=false;''')
edit(1580,"if(!a)return '<p>New '+osTitle43(m.os)+' account · start with the built-in apps.</p>';", "if(!a)return '<p>No '+osTitle43(m.os)+' backup. Start with the built-in apps and use '+market375(m.os)+' for new downloads.</p>';")
edit(1580,'<small>${a.apps.length} downloads, wallpaper and preferences · as space allows', '<small>${esc(handsetModels[a.model][0])} · ${market375(m.os)} · ${a.apps.length} downloads, wallpaper and preferences · as space allows')
section(1580,'function restoreCloud43(u,setup=false){','function photoShelf43()','')
edit(1580,"backupMobile43(true);redraw(true);toast('Phone settings backed up')", "if(backupMobile43(true)){redraw(true);toast('Phone settings backed up')}")
edit(1550,'Nimbus is a separate weekly plan for cross-platform copies.', 'Nimbus is a separate weekly plan. Satchel archives can cross platforms. Phone backups and Nimbus app lists stay in Fruit Store or Play Market. Restoring orders fresh downloads, not copies of installed apps. A computer can view phone backups but cannot install phone apps.')