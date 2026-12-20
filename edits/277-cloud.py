# External .bag export is a second operation on a committed account record.
# Manual slots, recovery, autosave and device-local compression stay separate.
after(1580,part('drive277.js'))
edit(286,'</style>',part('drive277.css')+'\n</style>')
edit(1567,'function download260(file){',"""function download260(u,s,file){
 if(!['cloud','nimbus'].includes(s)||!file.uid||file.path!==path261(u,s))throw Error('Upload this archive to your cloud drive first.');""")
for n277 in (1567,1963):edit(n277,'download260(packed260(', 'share277(packed260(')
edit(1567,'Download ${label} as Satchel','Back up ${label} to cloud')
edit(1567,'Download selected · ', 'Back up selected · ')
edit(1567,'Download individual parts','Back up individual parts')
edit(1567,'Each download is a .bag archive.', 'Upload each .bag to your cloud drive before downloading it.')
edit(1567,"'Download selection'", "'Back up selection'")
edit(1567,"'Download full profile'", "'Back up full profile'")
edit(1567,"ic('download',16)","ic('cloud',16)")
edit(1567,"ic('download',17)","ic('cloud',17)")
edit(1567,"false,'download')", "false,'cloud')")
edit(1567,"!chosen.length,'download')", "!chosen.length,'cloud')")
edit(1567,"'Satchel · Move progress between browsers or the offline game.',nav+", "'Satchel · Upload first, then download a .bag from your drive.',nav+(!o.import?driveLink277():'')+")
edit(1565,'Download one slot or pack several games and settings into a .bag file.', 'Slots and autosaves stay local. To take a .bag outside Palmera, upload it to your cloud drive first.')
edit(1963,"tile('download','Download .bag','Take a copy outside Palmera',save", "tile('cloud','Back up .bag','Upload to your drive, then download a copy',save")
edit(1550,'Export a full profile or choose parts to download one compressed .bag file.', 'Choose a full profile or individual parts, then upload the .bag to your in-game drive. Download it from the uploaded file. FruitCloud and Droid Link include storage. Nimbus Desk keeps a separate folder for the title screen.')
edit(1580,'const appViews83=new Set([', "const appViews83=new Set(['drive277','transfer',")
edit(1580,"b+=tabs({sync:'Overview',notes:fruit?'Notes':'Keep',photos:'Photos'},tab,v=>{o.tab=v;redraw()});", "b+=tabs({sync:'Overview',drive:'Drive',notes:fruit?'Notes':'Keep',photos:'Photos'},tab,v=>{if(v==='drive')return openDrive277(u.pc);o.tab=v;redraw()});")
edit(1580,"const path261=(u,s)=>s==='local'?", "const path261=(u,s)=>u.launcher277?'launcher/account/desk':s==='local'?")
edit(1580,"const name261=(u,s)=>s==='local'?", "const name261=(u,s)=>u.launcher277?'Nimbus Desk':s==='local'?")
edit(1580,"function capacity261(u,s){", "function capacity261(u,s){\n if(u.launcher277)return max181;")
edit(1580,"capacity261(handUnit(u.pc),s)","capacity261(u.launcher277?u:handUnit(u.pc),s)")
edit(1580,"at:Date.now(),day:G.day,h:G.h,device:u.model.n", "at:Date.now(),day:u.launcher277?0:G.day,h:u.launcher277?0:G.h,device:u.model.n")
for old277 in ['This browser has disabled device storage. Download from Backups instead.','This browser has disabled device storage. Use Backups to download instead.','Browser storage is unavailable. Download from Backups instead.']:
    edit(1580,old277,'Enable browser storage to use cloud drives. Your game slots are unchanged.')
edit(1580,"const r=files.get(row.uid);r.onsuccess=()=>r.result?.size===row.bytes?done({...row,blob:r.result}):stop('File not found. Refresh the folder.')", """const item=cat.get(row.uid);
  item.onsuccess=()=>{
   if(!item.result||item.result.path!==row.path)return stop('File not found. Refresh the folder.');
   const [record]=entries265([item.result]),r=files.get(record.uid);
   r.onsuccess=()=>r.result?.size===record.bytes?done({...record,blob:r.result}):stop('File not found. Refresh the folder.')
  }""")
edit(1580,"if(!playing||handUnit(u.pc).data!==u.data||!u.data.apps.includes('Satchel'))", """if(u.launcher277)return s==='cloud'&&!live277()?'':'Reopen Nimbus Desk from the title screen.';
 if(!u.pc&&u.data.found121>now())return 'Recover your phone before using this drive.';
 if(!playing||handUnit(u.pc).data!==u.data||!u.system277&&!u.data.apps.includes('Satchel'))""")
edit(1580,"function link261(u,s){return s==='local'?", "function link261(u,s){return u.launcher277?'Desk link':s==='local'?")
edit(1580,"const extracting=how==='extract',s=o.shelf261,from=s==='local'?target:s,view=current(),transfer=how==='copy'", "const publish=how==='publish',extracting=how==='extract',s=o.shelf261,from=s==='local'?target:s,view=current(),transfer=how==='copy'||publish")
edit(1580,"limit261(u,from,o.mobile261,transfer&&s==='local')", "limit261(u,from,o.mobile261,publish||transfer&&s==='local')")
edit(1580,"transfer?s==='local'?'Uploading'", "transfer?publish||s==='local'?'Uploading'")
edit(1580,"if(how==='import'){\n   const parsed", """if(publish){
   if(s==='local'||target!==s||!o.outbox277||o.outbox277!==row)throw Error('Choose your cloud drive.');
   file={...row,name:safeName260(o.name261)+'.bag'}
  }else if(how==='import'){
   const parsed""")
edit(1580,"if(how==='download')download260(file);else show('review181',r)", "if(how==='download')download260(u,s,file);else show('review181',r)")
edit(1580,"const rows=await writeDisk261(u,target,creating?'copy':how,file,label,ready);", "const rows=await writeDisk261(u,target,creating||publish?'copy':how,file,label,ready);")
edit(1580,"if(!power.pc)useCharge(power,", "if(!power.pc&&!power.launcher277)useCharge(power,")
edit(1580,"o.notice261=how==='delete'?'Archive deleted.'", """if(transfer&&target!=='local'){
   delete o.outbox277;delete o.name261;
   o.focus261=rows[0].uid;o.notice261='Upload complete · '+name261(u,target);
  }else o.notice261=how==='delete'?'Archive deleted.'""")
edit(1580,"${dateLabel237(r.day,u)} · ${deviceTime237(r.h,u)}", "${stamp277(r,u)}")
edit(1580," if(local||stream)actions+=btn('Review & restore'", """ if(!local)actions+=btn('Download .bag',()=>run('download'),'primary fill',!!why,'download')+'<small class="hint277">Save a copy outside Palmera on your real device.</small>';
 if(local||stream)actions+=btn('Review & restore'""")
edit(1580,"run('review'),'primary fill'", "run('review'),local?'primary fill':'fill'")
edit(1580,"  actions+=btn('Save to device'", "  if(!u.launcher277)actions+=btn('Save to device'")
edit(1580,"(stream?'':'primary ')+'fill'", "'fill'")
edit(1580,"actions+=btn('Copy to '+name261(u,'cloud'),()=>run('copy','cloud'),'fill'", "actions+='<small class=\"hint277\">Local file · Upload to enable .bag downloads.</small>'+btn('Upload to '+name261(u,'cloud'),()=>run('copy','cloud'),'primary fill'")
edit(1580,"btn('Copy to Nimbus'", "btn('Upload to Nimbus'")
edit(1580,"  actions+=btn('Download .bag',()=>run('download'),'fill',!!why,'download')", "")
edit(1580,"const dir=local?'Archive space", "const dir=u.launcher277?'Profile locker · Title screen only':local?'Archive space")
edit(1580," if(local)html+=`<div class=\"duo261\">", " if(!local)html+=driveActions277(u,o);\n if(local)html+=`<div class=\"duo261\">")
edit(1580,"'Copy a local archive to this folder.'", "'Start a backup to upload a .bag to this drive.'")
edit(1580," const links=['local','cloud','nimbus'].map(k=>", " const links=(u.launcher277?[]:o.outbox277?['cloud','nimbus']:['local','cloud','nimbus']).map(k=>")
edit(1580,"body+=access261(u,o,s,access)+(o.form261?", "body+=access261(u,o,s,access)+(o.outbox277?upload277(u,o):o.form261?")
edit(1580,"<nav>${links}</nav>${body}", "${links?`<nav class=\"${o.outbox277?'send277':''}\">${links}</nav>`:''}${body}")
edit(1580,"Device files and simulated cloud storage stay in this browser. Download a copy before moving or clearing data.","Simulated storage stays in this browser. Download an uploaded file before clearing data or switching browsers.")
edit(1580,"delete o.focus261;delete o.form261;delete o.name261;delete o.notice261;", "delete o.focus261;delete o.form261;if(!o.outbox277)delete o.name261;delete o.notice261;")
edit(1580,"o.name261=r.name.slice(0,-4);o.form261='rename';", "o.name261=r.name.slice(0,-4);o.form261='rename';delete o.notice261;")
edit(1580,"members261(o,r,why,run)", "members261(u,o,r,why,run)")
edit(1580,"operation261(handUnit(v.id==='program83'),v.arg,'import'", "operation261(v.id==='drive277'?cloudUnit277(v.arg.pc):handUnit(v.id==='program83'),v.arg,'import'")
edit(1580,"o.shelf261=target;o.rows261=rows;", """for(const other of ui)if(other!==view&&other.arg?.shelf261===target&&!other.arg.job261)delete other.arg.rows261;
  o.shelf261=target;o.rows261=rows;""")
edit(1580,"<small>Save a new .bag on this device with just the checked files. The original stays here.</small>`+btn('Save selection'", "<small>${u.launcher277?'Review the checked files before restoring.':'Save a new .bag on this device with just the checked files. The original stays here.'}</small>`+(u.launcher277?'':btn('Save selection'")
edit(1580,"'extract','local'),'primary fill',stop,'folder')+btn('Review selection'", "'extract','local'),'primary fill',stop,'folder'))+btn('Review selection'")