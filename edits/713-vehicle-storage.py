# Z, the bag, the garage inspector and the vehicle page point to the same
# endpoints. Use the actual bumper, not the local +forward (hood) point.
region711('function canReachCar(c){','function carLoad(c,v,dt){',part('cargo713.js')+'\n')
region711('function openStorage(c,side=', 'function carSpaceButton(c){',part('access713.js')+'\n')
region711('const rear664=c=>localPoint(c,0,','// Everything you can open from where you stand',part('routes713.js')+'\n')
region711(" const c=prefer&&G.cars.find(c=>'car:'+c.id===prefer&&canReachCar(c))||nearbyCargo();",' if(loose550()&&places550().spots.length<500'," addCargo713(list,prefer);\n")
# A restored or reset inventory can be new even before the clock advances.
unique690('if(seen652?.g===G&&seen652.key===key&&seen652.t===worldTime)', 'if(seen652?.g===G&&seen652.s===s&&seen652.key===key&&seen652.t===worldTime)')
unique690('seen652={g:G,key,t:worldTime};return s','seen652={g:G,s,key,t:worldTime};return s')
unique690('if(c.own&&v.cargo)c.cargo=readCargo(c,v.cargo);','if(v.cargo)c.cargo=readCargo(c,v.cargo);')
unique690('if(c.own&&c.cargo)v.cargo=c.cargo;', 'if(c.cargo&&(c.own||storedCargo713(c)))v.cargo=c.cargo;')
unique690("c.id===+key.split(':')[1]&&c.own&&(!c.removed||c.stored)", "c.id===+key.split(':')[1]&&(!c.removed||c.stored||c.bay710)")
unique690('if(!m||m.id===\'bag\'||m.id===\'ground\'||m.a||m.private)return 0;',"if(!m||m.id==='bag'||m.id==='ground'||m.a)return 0;")
unique690('if(c.own&&c.cargo&&(itemCount(c.cargo.cabin)||itemCount(c.cargo.trunk))){toast(\'Empty the cabin and trunk before exporting.\');openStorage(c,itemCount(c.cargo.cabin)?\'cabin\':\'trunk\');return', "if(c.own&&anyCargo713(c)){toast('Empty the compartments before exporting.');openStorage(c,anyCargo713(c));return")
unique690('const carRoom652=c=>cargoLimit(c,\'trunk\')-usedSpace(storageFor(c).trunk)-foldedVolume(c);', "const carRoom652=c=>cargoLimit(c,'trunk')-volume550({id:'car:'+c.id+':trunk',bin:storageFor(c).trunk})-foldedVolume(c);")
# Retain the upholstery and climate controls; not the parallel transfer list.
region711('V.carStorage=o=>{','function starterFloor(){', '''V.carStorage=o=>{
 const c=G.cars.find(c=>c.id===o.id);
 if(!c||!canReachCar(c)||isOpenRide(c))return panel('Interior','','<p>Park and return to the vehicle first.</p>',btn('Back',back),'narrow','car');
 return panel('Interior',esc(vehicleTag(c)),`<div class="car-grid"><div>${autoSketch(c,'cabin')}${bar('Cleanliness',storageFor(c).clean,'var(--blue)')}</div><div>${cabinTasks(c,true)}</div></div>`,btn('Back',back)+btn('Done',closeAll,'primary'),'','car')
};
''')
unique690("(c?tile('car','Vehicle interior',CAR[c.type].n+' · Cabin, cargo and trim',()=>show('carStorage',{id:c.id,side:isOpenRide(c)?'cabin':'comfort'})):'')", "(c&&!isOpenRide(c)?tile('car','Vehicle interior',CAR[c.type].n+' · Climate, upholstery & comfort',()=>openStorage(c,'comfort')):'')")
unique690("if(playing&&id==='layers245')", "if(playing&&id==='carStorage'&&arg.side!=='comfort')return openStorage(G.cars.find(c=>c.id===arg.id),arg.side);\nif(playing&&id==='layers245')")
unique690(" if(!o.page707)o.page707=m&&o.box===o.intent707?'box':'bag';", " if(!o.page707)o.page707=m&&(o.box===o.intent707||m.side)||car()?'box':'bag';")
unique690("if(!m)return `<h3 class=\"caption707\">${ic('pin',17)} Nearby</h3><p class=\"note651\">Nothing within reach.</p>`;", "if(!m)return `<h3 class=\"caption707\">${ic('pin',17)} Nearby</h3>`+(paths713(o,list)||'<p class=\"note651\">Nothing within reach.</p>');")
unique690('title="${esc(v.name)}" ${action(()=>chooseBox699(o,v.id))}>${ic(v.icon||\'box\',16)}<span>${esc(v.name)}</span>', 'title="${esc(v.name)}" ${action(()=>chooseBox699(o,v.id))}>${ic(v.icon||\'box\',16)}<span>${esc(v.side?v.name.split(\' · \')[0]:v.name)}</span>')
unique690('aria-label="In reach">${links}</nav>', 'aria-label="In reach">${links}</nav>${paths713(o,list)}')
unique690("${m.side==='cabin'?'<small>Small items only</small>':''}","${m.side&&m.side!=='trunk'?'<small>Small items · up to 2 L each</small>':''}")
unique690('if(!p.lot)prompt664(a,c);', 'if(!p.lot||inShop710())prompt664(a,c);')
unique690("if(street||home||b)list.push(['g','Home garage',view]);", "if(b)prompt664(list,null);if(street||home||b)list.push(['g','Home garage',view]);")
unique690('if(e.drop702)accept702(c,e.drop702);return','if(e.drop702)accept702(c,e.drop702);else if(e.cargo713)walkCargo713(c,e.cargo713);return')
unique690('function arrive550(intent){', "function arrive550(intent){\n if(intent.cargo713)return arriveCargo713(intent);")
unique690('function pulse700(o){\n const c=o.c;', 'function pulse700(o){\n if(o.test713)return try713(o);\n const c=o.c;')
unique690("panel('Bypass',esc(CAR[o.c.type].n)+' · Illegal'", "panel('Bypass',o.test713?esc(o.title713):esc(CAR[o.c.type].n)+' · Illegal'")
unique690("h+=debug700(c,quick)+debug701(c,quick)+debug702(c,quick);", "h+=debug700(c,quick)+debug701(c,quick)+debug702(c,quick)+debug713(c,quick);")
unique690('wardrobe closet fitting room stylist salon purchases clothing shelves surfaces', 'wardrobe closet fitting room stylist salon purchases clothing glove box trunk boot cabin cargo shelves surfaces')
edit(286,'</style>',part('paths713.css')+'\n</style>')
