# Live operating system, shared data volume and a per-session desktop.
# Model numbers, store ids, device paths and downloaded packages stay intact.
after(593,"paths.frond270='M5 21 16 10M8 18C0 5 17 7 21 3c-1 11-2 18-13 15Zm3-3v-4m3 1h4';paths.cli270='m5 7 5 5-5 5m8 0h6M2 5q0-2 2-2h16q2 0 2 2v14q0 2-2 2H4q-2 0-2-2Z';paths.pulse270='M2 12h5l3-8 4 16 3-8h5';")
edit(1579,'...(pc?{...readRig269(x),','...(pc?{dual270:int(x?.dual270,0,0,2),...readRig269(x),')
edit(1579,' return {pc,id:k,data,model,space:', ''' const mounted=pc&&model.line==='WinBox 11'&&data?.dual270;
 if(mounted===2)model.line='Fernix Coast';
 return {pc,id:k,data,model,space:''')
edit(1579,'(diskUnits261(data)+data?.apps.reduce','((mounted?3:0)+diskUnits261(data)+data?.apps.reduce')
edit(1579,"u.model.line==='Chroma OS'?'Chroma Hub':'WinBox Store'", "fern270(u)?'Seed Depot':u.model.line==='Chroma OS'?'Chroma Hub':'WinBox Store'")
edit(1579,'return u.pc?rigLink269(u):phoneOptions(u)', 'return u.pc?rigLink269(u)+bootLink270(u):phoneOptions(u)')
edit(1579,'if(u.pc&&workspace83()?.arg.windows83)delete workspace83().arg.windows83[k];', 'if(u.pc&&workspace83()?.arg.windows83)forget270(workspace83().arg,k);')
edit(1580,"if(web43()[os].sync)msg", "if(web43()[os].sync&&Object.keys(G.modern.phones).some(k=>deviceSpec(handsetModels[k]).os===os))msg")
edit(1580,'with Chroma OS or WinBox 11.', 'with Chroma OS, WinBox 11 or Fernix Coast.')
edit(1580,'Droid, WinBox and Chroma', 'Droid, WinBox, Chroma and Fernix')
edit(1580,"u.model.line==='Chroma OS'?'My files':'Documents'", "fern270(u)?'~/Bags':u.model.line==='Chroma OS'?'My files':'Documents'")
edit(1580,"const appViews83=new Set([", "const appViews83=new Set(['console270','monitor270','boot270',")
edit(1580,' for(const key of u.data.apps){const [icon,label]=pcTitles[key];', ''' menu.monitor270=['pulse270',monitorName270(u),'#307c7b','monitor270'];
 if(fern270(u))menu.shell270=['cli270','Terminal','#1e3444','console270'];
 for(const key of u.data.apps){const [icon,label]=pcTitles[key];''')
edit(1580,"#find43,#query84,#look85", "#find43,#query84,#look85,#cmd270")
edit(1580,' suspend83(o);o.start83=false;o.fore83=key;', ''' if(!o.windows83[key]&&heavy270(key)&&memory270(u,o).free<cost270(key))return toast('Low memory. Close an app in '+monitorName270(u)+'.');
 suspend83(o);o.start83=false;o.fore83=key;
 if(fern270(u))assignSpace270(o,key);''')
edit(1580,"o.device83=u.id;o.windows83={};o.fore83='';o.start83=false", "o.device83=u.id;o.windows83={};o.fore83='';o.start83=false;o.space270=0;o.last270={}")
edit(1580," return `<div class=\"desk83 ${fruit?", " if(fern270(u))return coast270(u,o,frame,apps,icon,clock83,quit,icons);\n return `<div class=\"desk83 ${fruit?")
edit(1580,'function bindDesktop83(v,scroll){','function bindDesktop83(v,scroll){\n bindCoast270(v);')
edit(1580,'pane.scrollTop=saved?.scroll||scroll;', "pane.scrollTop=v.id==='console270'?pane.scrollHeight:saved?.scroll??scroll;")
edit(1580,'${rigLink269(u)}<div class="sysrow170">', '''${rigLink269(u)}${bootLink270(u)}${tile('pulse270',monitorName270(u),'Memory, disk and running applications',()=>openApp83(workspace83().arg,'monitor270'))}<div class="sysrow170">''')
edit(1580,'<i></i>${n}</button>`).join(\'\')}</div></div><div class="sysflags170">', '<i></i>${fern270(u)&&i===0?\'Fir inlet\':n}</button>`).join(\'\')}</div></div><div class="sysflags170">')
edit(1551,'For mobile internet, share a charged phone’s 5G+ plan.', 'For mobile internet, share a charged phone’s 5G+ plan. Seedworks systems run Fernix Coast. On a WinBox PC, open Settings → Fernix Coast to install it beside WinBox on the same drive. Finish downloads and save edits first. Keep two separate desks open with 1 and 2 on the top panel. Search installed apps under Fernix. Use System Monitor to manage windows, Seed Depot for downloads, or type help in Terminal. Commands affect only this game.')
after(1580,part('coast270.js')+'\n'+part('console270.js'))
edit(286,'</style>',part('fernix270.css')+'\n</style>')