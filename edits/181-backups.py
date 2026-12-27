# Use the same transfer screen at the title and in-game. A single game
# remains an ordinary raw save with optional, separate profile metadata.
edit(1476,'<button type="button" id="download-game"', '''<button type="button" id="backups181" title="Export or import game saves and settings as JSON">${ic('cloud',18)}<span>Backups</span></button><button type="button" id="download-game"''')
edit(1476,"$('download-game').onclick=downloadGame;", "$('download-game').onclick=downloadGame;$('backups181').onclick=()=>show('transfer');")
edit(1491,'function goTitle(){','function goTitle(restored181=false){')
edit(1492,'if(G&&!G.over)saveGame(AUTO,true);','if(G&&!G.over&&restored181!==true)saveGame(AUTO,true);')
edit(1557,"let slots=[[AUTO,'Autosave'],...Array.from({length:4},(_,i)=>['oop_slot_v7_'+i,'Slot '+(i+1)])];",'let slots=slots181.slice();')
edit(1558,"slots.push([k,'Earlier save'])",'slots.push([k,name181(k)])')
edit(1563,'<div class="box"><div class="between"><div><strong>', '<div class="box box181"><div class="between"><div><strong>')
edit(1563,"${occupied?btn(ic('close',15),", "${occupied?download181(k,n)+btn('<span class=\"sr181\">Delete '+n+'</span>'+ic('close',15),")
edit(1565,"${btn('Export JSON',()=>show('transfer',{}),'grow',!playing,'download')}", "${btn('Export JSON',()=>show('transfer',{}),'grow',false,'download')}")
edit(1565,'For a portable backup, export your current game. Local browser data may be cleared by your browser.', 'Use the download icon for one save, or Export JSON for your entire profile, including settings. Saves are stored in this browser.')
setlines(1567,1572,part('backups181.js'))
edit(286,'</style>',part('backups181.css')+'\n</style>')
