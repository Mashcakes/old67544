# Project download: a section in the debug menu that saves the loose-file build environment and the Memory notes as one zip.
before(1475,part('project343.js'))
# In a game: a tab beside the other debug tabs.
edit(1475,"progress:'Progress',studio108:'Studio'}","progress:'Progress',studio108:'Studio',project343:'Project'}")
edit(1475," }else if(t==='laundry218'){html=cheats218(quick,session)"," }else if(t==='project343'){html=projectView343()\n }else if(t==='laundry218'){html=cheats218(quick,session)")
# Before a game is chosen: a tile on the first debug page.
edit(1475,"()=>open(false),'Start'):open(false))}</div>`","()=>open(false),'Start'):open(false))}${tile('download','Project files','Download the build environment and the Memory notes',()=>show('project343'))}</div>`")
