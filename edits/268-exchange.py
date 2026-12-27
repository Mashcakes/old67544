# Jotpad shares snapshots, not access to the writer's physical boards.
# Keep the original save and the settings review completely separate.
after(593,"paths.upload='M5 17v1q0 3 3 3h8q3 0 3-3v-1M12 16V3M6 9l6-6 6 6';")
edit(1567,"const roleLabel260=v=>v.role==='slot'?", "const roleLabel260=v=>v.role==='paper'?label228(v.data):v.role==='slot'?")
edit(1567,"const road260=(v,i)=>v.role==='slot'?", "const road260=(v,i)=>v.role==='paper'?'notes/'+String(i+1).padStart(2,'0')+'-'+safeName260(label228(v.data)):v.role==='slot'?")
edit(1567,'function readPart260(x,path,meta){', """function readPart260(x,path,meta){
 if(x?.format==='jotpad-sheet'){
  const data=paperCopy268(x);if(!data)throw Error('This Jotpad sheet is damaged.');
  return [{role:'paper',data}]
 }""")
edit(1567,"['session','slot','settings','profile','score'].includes", "['session','slot','settings','profile','score','paper'].includes")
edit(1567,'const seen=new Set(),list=[],profiles=[];', """if(parts.some(t=>t.role==='paper')){
  if(!parts.every(t=>t.role==='paper'))throw Error('Open notes separately from game backups.');
  return {kind:'paper',parts,notes:parts.map(t=>t.data)}
 }
 const seen=new Set(),list=[],profiles=[];""")
edit(1567,'V.review181=o=>{',"V.review181=o=>{\n if(o.kind==='paper')return preview268(o);")
edit(1567,'Ordinary ZIP', 'Jotpad .bag files open as loose notes while playing. Ordinary ZIP')
edit(1579,'...(pc?{wall170:', '...(pc?{...pinsRead268(x),wall170:')
edit(1580,"return {auto:a?.auto!==false,sync:a?.sync!==false", "return {clips268:readClips268(a),auto:a?.auto!==false,sync:a?.sync!==false")
edit(1580,"if(!shared&&a.note)b+=btn('Copy account note here'", "b+=cloudNotes268(u,a,shared);\n  if(!shared&&a.note)b+=btn('Copy account note here'")
edit(1580,"const appViews83=new Set([", "const appViews83=new Set(['exchange268','sheet268',")
edit(1580,'function openPalm261(pc,shelf261=\'local\'){', "function openPalm261(pc,shelf261='local',form={}){")
edit(1580,"{app230:'Satchel',hardware230:u.id,shelf261}","{app230:'Satchel',hardware230:u.id,shelf261,...form}")
edit(1580,"installed?{shelf261}:{category:'Tools'", "installed?{shelf261,...form}:{category:'Tools'")
edit(1580,"function wipePhone261(id){", "function wipePhone261(id){\n const cloud=web43()[deviceSpec(handsetModels[id]).os];delete cloud.local[id];")
edit(1580,"const tray=$('desktop83').querySelector", "bindStick268();\n const tray=$('desktop83').querySelector")
edit(1580,'${frame}</div>${task}${menu}',"${!frame&&!o.start83?stick268(u,o):''}${frame}</div>${task}${menu}")
edit(1580,"['file','Notes',osTitle43", "['file','Jotpad',G.paper228.cards.length+' household notes',()=>openApp83(o,'jotpad')],['file','Notes',osTitle43")
edit(1963,"</small></div></div>`;\n const tools=tabs(filters,tab", "</small></div>${exchangeLinks268(all)}</div>`;\n const tools=tabs(filters,tab")
edit(1963,"if(c.list)tools+=btn('QuickCart',()=>launchDownload('Orders')", "tools+=paperTools268(c);\n if(c.list)tools+=btn('QuickCart',()=>workspace83()?show('orders',{pc:true}):launchDownload('Orders')")
edit(1963,"G.paper228.cards=G.paper228.cards.filter(t=>t!==c);", "G.paper228.cards=G.paper228.cards.filter(t=>t!==c);for(const d of Object.values(G.modern.desks))if(d.pins268)d.pins268=d.pins268.filter(i=>i!==c.id);")
edit(1963,"const checked=lines228(c?.body||'').filter((v,i)=>c.checks[i]);", "const checked=lines228(c?.body||o.body||'').filter((v,i)=>(c?.checks||o.checks||[])[i]);")
edit(1441,"if(u.id==='entry227')bindEntry227();", "if(u.id==='exchange268')bindDrop268(u);if(u.id==='entry227')bindEntry227();")
before(1963,part('exchange268.js')+'\n'+part('stick268.js'))
edit(1549,'In Jotpad, keep a list or set an alert.', 'In Jotpad, keep a list or set an alert. Import text, checklists and pictures, or recover just the notes from a save. Share a copy through account Notes or pack .bag files in Satchel. A desktop pin follows the original, including its checkmarks. A shared copy does not.')
edit(286,'</style>',part('exchange268.css')+'\n.jot228 .choice268 b,.jot228 .strip268 b{color:#302e31}.strip268{margin-bottom:12px}.choice268 b{display:block;margin-bottom:3px}\n</style>')