# The game and portable build use the same PalmZip bytes as Backups. Only
# the simulated local disks and cloud volumes live outside those snapshots.
after(1580,part('vault261.js')+'\n'+part('palm261.js'))
edit(1577,"['grid','Tally',", "['folder','PalmZip',()=>launch230('PalmZip')],['grid','Tally',")
edit(1579,'const marks151={', "const marks151={PalmZip:['#463655','#1d223b',zipArt260],")
edit(1579,'const terms151={',"const terms151={PalmZip:'files backup archive zip identity saves folder restore fruitcloud link nimbus',")
edit(1579,'const sizes230={', 'const sizes230={PalmZip:.038,')
edit(1579,'const programNotes={',"const programNotes={PalmZip:'Compress saves and manage cloud files',")
edit(1579,'const maker230={',"const maker230={PalmZip:'Seabreeze Utilities',")
edit(1579,"'Life':['After Hours'", "'Life':['PalmZip','After Hours'")
edit(1579,"'Calculator']\n};", "'Calculator'],\n PalmZip:['folder','PalmZip',.092,'Compress saves and manage cloud files','logic','File manager']\n};")
edit(1579,"Tools:['Tally','contracts'", "Tools:['PalmZip','Tally','contracts'")
edit(1579,"const more=k==='Playbay'?", "const more=k==='PalmZip'?'Build compressed archives from games, profiles and preferences. Inspect, copy and restore files on this device, in '+osTitle43(osOf43(u))+' or across platforms with Nimbus. Download a copy to take it outside this browser.':k==='Playbay'?")
edit(1579,"info?about230(u,k):k==='Playbay'?", "info?about230(u,k):k==='PalmZip'?palm261(u,o):k==='Playbay'?")
edit(1580,"V.program83=o=>{", "V.program83=o=>{\n if(o.key==='PalmZip')return panel('PalmZip','',palm261(handUnit(true),o),'','','folder');")
edit(1580,"const rows=[['file','Notes',osTitle43", "const rows=[['folder','PalmZip archives',u.data.apps.includes('PalmZip')?'Open local files':'Get PalmZip in Software',()=>openPalm261(true)],['file','Notes',osTitle43")
edit(1580,"+(!u.pc?manage235(u):'')+'<h3>Paired devices</h3>'", "+(!u.pc?manage235(u):'')+shortcut261(u,'cloud')+'<h3>Paired devices</h3>'")
edit(1580,"'Reinstall your apps on a new phone and keep ten photos instead of four'", "'Move PalmZip files between platforms, reinstall apps and keep ten photos instead of four'")
edit(1580,"if(planOn('vault'))b+=cloudTools(u)","if(planOn('vault'))b+=cloudTools(u)+shortcut261(u,'nimbus')")
edit(1567,"'Transfer preferences without game saves.',()=>export181('settings'),ic('download',17))", "'Transfer preferences without game saves.',()=>export181('settings'),ic('download',17));if(live&&!inFacility())body+='<h3>On your phone</h3>'+shortcut261(handUnit(),'local')")
# One MB allocation blocks. Do not count cloud files against a phone or
# download reservation. Never write archive data into its own save file.
edit(1579,'used:Math.round(data?.apps.reduce', 'used:Math.round((diskUnits261(data)+data?.apps.reduce')
edit(1579,'pcTitles[n][2]:programCost(n)),0)*1000)/1000||0','pcTitles[n][2]:programCost(n)),0))*1000)/1000||0')
edit(1579,'function reservedLine235(u){return u.data.transfer230?', '''function reservedLine235(u){return (diskUnits261(u.data)?`<small class="held235">${size260(diskBytes261.get(u.data))} in PalmZip files</small>`:'')+reservation261(u)}
function reservation261(u){return u.data.transfer230?''')
edit(1092,'g.modern=readModern(raw.modern);', '''g.modern=readModern(raw.modern);
if(typeof raw.disk261==='string'&&/^[0-9a-f]{32}$/.test(raw.disk261))g.disk261=raw.disk261;''')
after(1498,"if(!watching)mountDrives261();")
# A pledged phone remains sealed. A sale or trade wipes its own storage,
# not the linked account or installed software on any other device.
edit(1580,'if(trade)delete b.phones[u.id];', 'if(trade){wipePhone261(u.id);delete b.phones[u.id]}')
edit(1580,'Your current phone, accessories and local app installs will be surrendered.', 'Your phone, accessories, apps and local PalmZip files will be removed. Upload your archives first.')
edit(2022,"if(kind==='sell')display249(s,v);", "if(kind==='sell'){if(v.kind==='phone')wipePhone261(v.k);display249(s,v)}")
edit(2022,'s.loans.splice(i,1);closeClaim256(s,v,display249(s,v));',"s.loans.splice(i,1);if(v.kind==='phone')wipePhone261(v.k);closeClaim256(s,v,display249(s,v));")
edit(2022,'A sale resets this phone. A pawn loan keeps your apps, settings and accessories sealed until expiry.', 'A sale wipes this phone. A loan keeps its local archives, apps, settings and accessories sealed until expiry.')
edit(1550,'Review destinations before replacing a slot.', 'Review destinations before replacing a slot. Get PalmZip in your phone store or computer Software to create archives on a device. Copy files between matching platforms through FruitCloud or Droid Link. Use Nimbus for transfers across platforms. These are simulated services in this browser, not online backups. Download a copy before clearing browser data.')
edit(286,'</style>',part('palm261.css')+'\n</style>')