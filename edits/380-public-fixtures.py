# Public seating and tool stations used to share the workbench SKU. Do not
# rewrite owned inventory, a selected house kit, desktop IDs or repair jobs.
after(1845,part('fittings380.js'))
edit(1845,' for(const f of fs)if(wet329(f)', ' fit380(l,fs);\n for(const f of fs)if(wet329(f)')
edit(1845,'const objectName=f=>',"const objectName=f=>f.wait380?'Waiting seats':")
edit(1889,'const actionDescription=f=>',"const actionDescription=f=>f.wait380?'Take a seat':")
edit(1890,"let fs=roomFurniture(),f=fs[index];if(!f)return;", "let fs=roomFurniture(),f=fs[index];if(!f)return;if(f.wait380)return startSeat198(f);")
edit(1889,'const side=table?-.68:bed?-.184:-.452;', 'const side=table?-.68:bed?-.184:f?.wait380?-.58:-.452;')
edit(1889,'aim(side,table?.626:bed?1.017:.181,table?0:PI);chair(table?.57:bed?.649:.636);','aim(side,table?.626:bed?1.017:f?.wait380?.094:.181,table?0:PI);chair(table?.57:bed?.649:f?.wait380?.641:.636);')
edit(1967,"if(f.prop)return fixturePanel(f,o.i);", "if(f.wait380)return waiting380(f);if(f.prop)return fixturePanel(f,o.i);")
edit(2689,"if(k==='lens'){beaconLens()}","if(f.wait380){seats380(f,location200);return true}\n  if(k==='lens'){beaconLens()}")
# One gallery, not a second set of chairs slicing through the tool tables.
section(2423,'   for(let v=0;v<2;v++){\n    const x=s*(2.6+v*1.31);','   box(s*5.63','')
edit(2423,"roomFurniture().find(f=>f.k==='bench')", "roomFurniture().find(f=>f.wait380)")
edit(2423,"closestFixture(['bench','case'])", "closestFixture(['sofa','case'])")
edit(1845,"benchHall:'case@4,0 desk@8,1 shelf@0,2 bench@1,3 bench@7,3 bench@1,5 bench@7,5 counter@0,1 lamp@10,0'", "benchHall:'case@0,1 desk@8,1 shelf@0,2 bench@2,3,2 bench@7,3,2 bench@2,5,2 bench@7,5,2 counter@4,1 lamp@10,0'")
# Skip structural parts, including the private side of the booking room.
edit(2840,"d:dist(p,furnPos(f))})).sort", "d:dist(p,furnPos(f))})).filter(({f})=>!restricted380(f)).sort")
edit(1965,"  const folded=group&&structure257(f)", "  if(restricted380(f))return;\n  const folded=group&&structure257(f)")
edit(1967,'if(f.wait380)return waiting380(f);',"if(restricted380(f))return panel('Restricted area','', '<p>Use the public side of the desk.</p>',btn('Back',back));if(f.wait380)return waiting380(f);")
# Wall-hung and operated items need the actual reach tile, not just any edge.
edit(1475,'const trapped=next.find(v=>wet329(v)', 'const trapped=next.find(v=>(wet329(v)||controls380(v))')
edit(2689,"}else if(k==='atm'||k==='cabinet'){f.k='arcade';return false}","}else if(k==='atm'||k==='cabinet'){return false}")
edit(2689,"else if(k==='art'||k==='window'){f.k=k==='art'?'easel':'shelf';return false}","else if(k==='art'||k==='window'){return false}")