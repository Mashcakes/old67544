# These are the existing two rear cabinets. No free placement over swept
# vehicle paths, doors or charge leads. A garage belongs to a deed, not a car.
after(1654,part('fit392.js'))
edit(286,'</style>',part('fit392.css')+'\n</style>')
edit(1496,"home:deeds[v?.home]==='house'?v.home:'home',fixtures246:","home:deeds[v?.home]==='house'?v.home:'home',garage392:read392(v?.garage392,deeds),fixtures246:")
edit(1496,'delete G.property.deeds[l.id];for(const id of l.floors246', 'delete G.property.deeds[l.id];if(G.property.garage392)delete G.property.garage392[l.id];for(const id of l.floors246')
edit(1496,'function stowAtHome(k,out,all=false){\n if(!atShelf())return;', 'function stowAtHome(k,out,all=false){\n if(!atShelf()&&!shelf392())return;')
edit(1496,'const here=atShelf(),bin=G.carry.shelf;', 'const here=atShelf()||shelf392(),bin=G.carry.shelf;')
edit(1496,'loadMeter(true)+storageBagLink()+shelf300()+phoneShelf301()+collectionLink()',"loadMeter(true)+(shelf392()?'<p>Garage cabinet · shared with your home shelves.</p>':storageBagLink()+shelf300()+phoneShelf301()+collectionLink())")
edit(1654,"${slotLine216()}${here?btn('Light switches'", "${slotLine216()}${here?btn('Build & Buy',openBuild,'small',busy,'build'):''}${here?btn('Light switches'")
edit(1654," if(!street&&list.length<4)list.push(['v','Exit to street',outside212]);return list", """ const n=near392();
 if(n>=0)list[0]=['e',label392(current392().rail[n].k),()=>use392(n)];
 if(list.length<4)list.push(['b','Build & Buy',openBuild]);
 if(!street&&list.length<4)list.push(['v','Exit to street',outside212]);return list""")
edit(1654,"if(!p.q.length){\n  if(dist(p,homeDoor212)","if(!p.q.length){\n  for(let i=0;i<2;i++)if(private392()&&(camMode===3||near392()===i))screenLabel(rail392(i),1.34,(i?'B · ':'A · ')+label392(current392().rail[i].k),'#9aead3','',()=>use392(i),35,true);\n  if(dist(p,homeDoor212)")
edit(1975,'function openBuild(){',"function openBuild(){\n if(inBay212())return show('fit392');")
edit(1965,'outline+detail+(home&&!garage?',"outline+detail+(home&&garage?btn('Build & Buy · Garage',()=>show('fit392'),'fill',false,'build'):home&&!garage?")
edit(1965,'fill="#334053" stroke="#ebe1d4" stroke-width=".129"/>${rows}', 'fill="${home?slabs392[(proposed||current392()).floor][1]:\'#334053\'}" stroke="#ebe1d4" stroke-width=".129"/>${rows}${home?marks392(g,proposed):\'\'}')
edit(1965,'function garageView246(l){','function garageView246(l,proposed){')
edit(2689,"a.shared?'#787e84':'#908d86'", "a.shared?'#787e84':slabs392[current392().floor][1]")
section(2689,'  const x=s*(w-.815),z=-d+.37;',' if(!a.shared&&back)gear246', '  fixture392(s,back,litUp)\n }')
edit(1654," if(!near&&bay)body+=btn('Walk to bay", " if(near)body+=tile('tool','Parts & finish','Service, tires and modifications',()=>show('rideBuild',{id:c.id}),'',busy||on);\n if(!near&&bay)body+=btn('Walk to bay")
edit(1889,' if(q.live?.stairs67)return stairPath246(a);', ''' if(q.live?.garage392&&!other)return path392(q.live.garage392.i);
 if(q.live?.stairs67)return stairPath246(a);''')
edit(1889,' if(q.live?.plant259&&!other)yaw=angle(a,q.live.pos);',' if((q.live?.plant259||q.live?.garage392)&&!other)yaw=angle(a,q.live.pos);')
edit(1971," if(!residing246(p.lot)||!roomFurniture().includes(f)||f.k!=='bench'||f.condition<=0)return 'Use a working bench at home.';", " if(!working392(f)&&(!residing246(p.lot)||!roomFurniture().includes(f))||f.k!=='bench'||f.condition<=0)return 'Use a working bench at home.';")
edit(1971,"${benchStock264().length?btn('Stored furniture'", "${!inBay212()&&benchStock264().length?btn('Stored furniture'")
edit(1971,"guardTime(h,()=>livedStep('packUp',t.name,h,t.cost,f,v,()=>{", """if(working392(f)){const i=near392();v.garage392={i};v.pos=rail392(i)}
 guardTime(h,()=>livedStep('packUp',t.name,h,t.cost,v.garage392?null:f,v,()=>{""")
edit(1550,'<h2>Workbench</h2>', '<h2>Garage fittings</h2><p>In an owned garage choose Build &amp; Buy. Fit a workbench, move the storage cabinet or refinish the floor. Use the two rear pads, clear of the walkways, charger and vehicles. Select a cabinet to walk over. It shares stock with the house. Permanent fittings stay with the property. Shared garages cannot be remodeled.</p><h2>Workbench</h2>')
