# Transfer the actual item counts. Do not make a second personal bag or a
# second version of a vehicle's trunk. Contents travel with a moved piece.
before(1475,part('storage550.js'))
after(1970,part('transfer550.js'))
for slot550 in (906,1042):
 edit(slot550,'...paperTag228(f),','...bins550(f),...paperTag228(f),')
edit(1042,'readProjects262(g,raw.property);','readProjects262(g,raw.property);g.places550=restore550(raw.places550);')
edit(1444,"if(u.id==='build')bindFloorPlan();", "if(u.id==='build')bindFloorPlan();if(u.id==='transfer550')bind550(u.arg);")
edit(1610,'${loadMeter()}${mealCard514()}', '${loadMeter()}${placeLink550()}${mealCard514()}')
edit(1964,'${floorLink67()}${garageTile158()}', '${floorLink67()}${placeLink550()}${garageTile158()}')
edit(1496,"homeLot().n,loadMeter(true)+(shelf392()?", "homeLot().n,loadMeter(true)+(here?placeLink550('shelf'):'')+(shelf392()?")
edit(1475,'${warn}${storageExit168(c)}${right}', "${warn}${storageExit168(c)}${allowed?placeLink550('car:'+c.id+':'+side):''}${right}")
edit(1475," inventory:['Items'", " storage550:['Storage','box','Transfers, surfaces & belongings','containers transfer bag storage shelf fridge floor downed pockets trunk surfaces nearby ground',inspect550],\n inventory:['Items'")
# Keep the destination on the tap intent. Walking away or interrupting a
# route must never remotely open a drawer in the old room.
edit(1866,'if(retry&&t.speaker544)end.speaker544=t.speaker544;', 'if(retry&&t.speaker544)end.speaker544=t.speaker544;if(retry&&t.open550)end.open550=t.open550;')
edit(2969,'speaker544=walkTarget.tap314?.speaker544;', 'speaker544=walkTarget.tap314?.speaker544,open550=walkTarget.tap314?.open550;')
edit(2969,'else if(speaker544)arrive544(speaker544);','else if(open550)arrive550(open550);else if(speaker544)arrive544(speaker544);')
edit(2016,"'small bad',!!papers228(f).length)","'small bad',!!papers228(f).length||packed550(f)>0)")
edit(2016,'${nudges217(f,b)}', '${f&&packed550(f)?`<p>Empty this piece before selling. Storing it keeps all ${packed550(f)} items inside.</p>`:\'\'}${nudges217(f,b)}')
edit(2022,"f.condition>=25&&!f.key&&!f.jot228&&!f.bare217", "f.condition>=25&&!f.key&&!f.jot228&&!f.bare217&&!packed550(f)")
edit(2423,'a.flee=worldTime+5;a.dead=fatal;', 'a.flee=worldTime+5;if(fatal)effects550(a);a.dead=fatal;')
edit(2423,'readLife250(a,c);','readLife250(a,c);if(c.pocket550)a.pocket550=clean550(c.pocket550,6);')
edit(2796,'for(let q of particles){', 'if(!watching&&!check207)draw550();\nfor(let q of particles){')
edit(2992,' const list=prompts498()||prompts0498();',' const list=prompts498()||prompts0498();addPrompt550(list);')
edit(286,'</style>',part('transfer550.css')+'\n</style>')
