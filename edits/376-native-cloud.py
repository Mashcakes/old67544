# Launch the existing accounts from the built-in Cloud icon, device settings,
# subscription and desktop. Use the same surface as Messages and Calendar.
edit(1579,"const appTitle151=k=>k==='Reminders'", "const appTitle151=k=>k==='Cloud'?osTitle43(handUnit().model.os):k==='Reminders'")
edit(1579,"const terms151={", "const terms151={Cloud:'cloud file drive nimbus backup restore files storage notes photos fruitcloud droid link',")
edit(1579,"const v=marks151[name];if(name==='Map'", '''const v=marks151[name];if(name==='Cloud'&&handUnit().model.os==='droid')return 'class="ink151" style="--top151:#fff;--base151:#f6fbff"';if(name==='Map' ''')
edit(1579,"if(name==='Map'&&arc160())return arcMark160;", "if(name==='Cloud'&&handUnit().model.os==='droid')return mark376('droid');if(name==='Map'&&arc160())return arcMark160;")
edit(1579,"const cloud=!u.pc&&id==='myCloud'&&!arg.pc&&(!arg.tab||arg.tab==='sync');", "const cloud=!u.pc&&id==='myCloud'&&!arg.pc&&(arg.tab||'sync')!=='notes';")
edit(1580,"aria-label=\"${app.startsWith('gameday369')?", "aria-label=\"${app.startsWith('suite376')?osTitle43(osOf43(u)):app.startsWith('gameday369')?")
edit(1444,".cal317,.form317,.tasks318,.meet327", ".cal317,.form317,.tasks318,.meet327,.suite376")
edit(1580,'function readPhonePrefs(x){return {', 'function readPhonePrefs(x){return {night376:!!x?.night376,last376:int(x?.last376,0,0,100000),')
edit(1580,' const n=net36();if(n.processed===G.day)return;', ''' if(h>0&&a.night376&&G.h<6&&a.last376!==G.day&&chargingHere(u)&&wifi170(u)&&save375(u,false,false,true))a.last376=G.day;
 const n=net36();if(n.processed===G.day)return;''')
edit(1580,"group(row('Network','signal',blue,internet)", "group(row(account,'cloud',blue,'Backups',()=>show('myCloud'))+row('Network','signal',blue,internet)")
edit(1580,'function openDrive277(pc=!!workspace83(),file=null){', 'function openDrive277(pc=!!workspace83(),file=null,target=null){')
edit(1580,"const u=cloudUnit277(pc),s=ui.findLast", "const u=cloudUnit277(pc),s=target||ui.findLast")
edit(1580,"cloud:[fruit?'fruit':'clone',osTitle43(osOf43(u)),'#418e88'", "cloud:['cloud',osTitle43(osOf43(u)),'#ffffff'")
edit(1580,"${marks151[logo]?logo151(logo,s):ic(s,23)}", "${k==='cloud'?mark376(osOf43(u)):marks151[logo]?logo151(logo,s):ic(s,23)}")
edit(1580,"b+=cloudTools(u)+shortcut261(u,'nimbus')", "b+=cloudTools(u)")
section(1580,'function cloudTools(u){','function phoneCable(u){', '''function cloudTools(u){
 const n=backups375(osOf43(u),true).length;
 return tile('cloud','Open Nimbus',n+' '+platform375(osOf43(u))+' app lists · Shared drive',()=>show('myCloud',{pc:u.pc,tab:'nimbus'}))
}''')
section(1580,'V.myCloud=o=>{','const workspace83=',part('cloud376.js'))
after(1580,part('restore376.js'))
edit(286,'</style>',part('cloud376.css')+'\n</style>')