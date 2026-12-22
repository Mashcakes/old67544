# Keep the existing IndexedDB paths, quota transaction, reviewed .bag import and
# title-screen locker. Give the in-world services the host device's window.
after(1580,part('drive377.js'))
edit(286,'</style>',part('drive377.css')+'\n</style>')
edit(1580,"const rail=pc?`<aside class=\"rail376\">", "const rail=pc&&!o.solo377?`<aside class=\"rail376\">")
edit(1580,'if(o.saving376)return;', 'if(o.saving376||o.job261)return;')
edit(1580,"if(tab==='drive'||tab==='vault'){delete o.fetched293;return openDrive277(u.pc,null,tab==='vault'?'nimbus':'cloud')}", "if(tab==='drive'||tab==='vault'){delete o.fetched293;return folder377(u,tab==='vault'?'nimbus':'cloud')}")
edit(1580,"if(tab==='storage'){delete o.fetched293;return show('account293',arg)}", "if(tab==='storage')return storage377(u,o);")
edit(1580,"const sub=u.launcher277?'Palmera Launcher · Profile locker'", "if(!u.launcher277)return files377(u,o);\n const sub=u.launcher277?'Palmera Launcher · Profile locker'")
edit(1579,"if(!info&&u.data.charge<1)return V.controlCenter({});", "if(!info&&u.data.charge<1)return V.controlCenter({});\n if(!info&&k==='Satchel')return files377(u,o,true);")
edit(1580,"if(o.key==='Satchel')return panel('Satchel','',palm261(handUnit(true),o),'','','folder');", "if(o.key==='Satchel')return files377(handUnit(true),o,true);")
edit(1580,"const rows=[['folder','Satchel archives'", "const rows=[['cloud',osTitle43(osOf43(u))+' Drive','Browse files in this account',()=>openDrive277(true,null,'cloud')],['folder','Satchel archives'")
edit(1580,"show('drive277',{pc,identity277:u.id", "const session=ui.findLast(v=>v.arg?.session376?.data===u.data)?.arg.session376;\n show('drive277',{pc,session376:session,mobile261:!!session?.mobile,identity277:u.id")
edit(1580,"shelf261:!u.launcher277&&s==='nimbus'?'nimbus':'cloud'", "shelf261:!u.launcher277&&!file&&target==='local'?'local':!u.launcher277&&s==='nimbus'?'nimbus':'cloud'")
edit(1580,"if(u.pc&&!canOpenPC())return 'Use a working computer desk or a laptop.';", "if(u.pc&&(!canOpenPC()||u.data.off370||!workspace83()||workspace83().arg.device83!==u.id))return 'Use a working computer desk or a laptop.';")
# Make the notebook's hotspot switch part of its network settings. No
# invisible Satchel-only tunnel, and no remote directory until connected.
edit(1580,"if(u.pc&&net269(u)==='Offline'&&!(canLink269()&&mobile))", "if(u.pc&&net269(u)==='Offline')")
edit(1580,"u.pc&&!socket269()?'Hotspot':link230(u)", "u.pc?net269(u):link230(u)")
edit(1580,"u.pc&&planOn('plus')&&handUnit().data.charge>2&&why.startsWith('Connect')", "u.pc&&canLink269()&&why.startsWith('Connect')")
edit(1580,'if(s!==o.shelf261)delete o.rows261;',"if(s!==o.shelf261){delete o.rows261;delete o.find377}o.offset317=0;")
edit(1580,"if(!o.rows261&&!o.loading261)fetchShelf261(u,o);", "const offline=!!(s!=='local'&&u.pc&&!u.launcher277&&net269(u)==='Offline'&&why);\n if(!offline&&!o.rows261&&!o.loading261)fetchShelf261(u,o);")
edit(1580,"body+=access261(u,o,s,access)+(o.outbox277?", "body+=access261(u,o,s,access)+(offline?note376('Cloud files are unavailable offline. Open local files or reconnect to continue.'):o.outbox277?")
edit(1580,"o.mobile261=true;redraw(true)","if(u.pc){if(!canLink269()||handUnit(true).data!==u.data)return redraw(true);u.data.share269=true;saveTimer=38}else{o.mobile261=true;if(o.session376)o.session376.mobile=true}redraw(true)")
edit(1580,'o.shelf261=target;o.rows261=rows;', "if(target!==s||creating||how==='rename')delete o.find377;o.offset317=0;o.shelf261=target;o.rows261=rows;")
# Finishing a share opens the uploaded file. Back returns to the sending
# app, while All files explicitly stays in the drive.
edit(1580,'delete o.outbox277;delete o.name261;', 'o.sent377=!!publish;delete o.outbox277;delete o.name261;')
edit(1580,'if(s!==o.shelf261){delete o.rows261;', 'delete o.sent377;if(s!==o.shelf261){delete o.rows261;')
edit(1580,'up=()=>inner&&!o.job261?', 'up=()=>inner&&!o.job261&&!o.sent377?')
edit(1580,"const list=rows.map(r=>`<button class=\"row261\"", "if(!u.launcher277&&rows.length)return html+directory377(u,o,rows);\n const list=rows.map(r=>`<button class=\"row261\"")
edit(1580,"btn('New backup',archive,'primary small'", "btn(u.launcher277?'New backup':'Back up game',archive,'primary small'")
edit(1580,"'Start a backup to upload a .bag to this drive.'", "'Back up your game or upload a local .bag file. Phone backups are kept separately.'")
edit(1580,"for(const other of ui)if(other!==view&&other.arg?.shelf261===target&&!other.arg.job261)delete other.arg.rows261;", 'refresh377(view,target);')
edit(1580,"const click=()=>{delete o.fetched293;show('account293',{pc:u.pc})};", "const click=()=>storage377(u,o);")
edit(1580,"btn('Storage plans',()=>show('account293',{pc:u.pc})", "btn('Storage plans',()=>storage377(u,current().arg)")
edit(1580,"btn('Files',()=>{delete o.fetched293;openDrive277(u.pc)}", "btn('Files',()=>{delete o.fetched293;folder377(u,'cloud')}")
edit(1580,"const path=path261(u,'cloud'),view=current();", "if(u.pc&&net269(u)==='Offline'){delete o.fetched293;delete o.usage293;o.fail293=true;return}\n const path=path261(u,'cloud'),view=current();")
edit(1580,"V.account293=o=>{", "V.account293=o=>{\n const issue=session376(handUnit(!!o.pc),o);if(issue)return issue;o.tab='storage';")
edit(1580,"if(contract293(os)!==a||tier293(os)!==live||quote293(os,i,y).due!==q.due)", "if(!billing377(u)||contract293(os)!==a||tier293(os)!==live||quote293(os,i,y).due!==q.due||quote293(os,i,y).at!==q.at)")
edit(1580,"function choose293(u,i,y){", "function choose293(u,i,y){\n if(!billing377(u))return toast('Connect this device before changing your plan.');")
edit(1580,'const body=`<div class="account293 ${os}293">', '''if(!billing377(u))return head376(u,o,'Storage plans',os,pcStatus376(u)||note376('Charge your device to manage storage.',true));
 const body=`<div class="account293 ${os}293">''')
edit(1580,"${tile('cloud','Nimbus · 32 MB',connection,()=>show('mobileExtras',{tab:'plans'}))}", "${line376(brand376('nimbus'),'Nimbus · 32 MB',connection,()=>go376(u,o,'nimbus'))}")
edit(1580,"return panel(heading+' storage',esc(u.model.n)+' · '+money(G.cash),body,btn('Back',back,'grow')+btn('Refresh usage',()=>{delete o.fetched293;redraw(true)},'small'),'narrow storage293','cloud')", "return head376(u,o,'Storage plans',os,`<div class=\"use376\"><b>${heading}</b><small>${money(G.cash)} cash</small></div>`+body+button376('Refresh usage',()=>{delete o.fetched293;redraw(true)},'wide376'))")
# Keep cloud decisions inside the same screen rather than replacing a device
# with a game pause panel. Other confirmations still use their normal code.
edit(1461,'V.confirm=o=>panel(', 'V.confirm=o=>decision377(o)||panel(')
edit(1580,'if(!appViews83.has(v.id))return html;', "if(!appViews83.has(v.id)&&!(v.id==='confirm'&&v.arg.decision377))return html;")