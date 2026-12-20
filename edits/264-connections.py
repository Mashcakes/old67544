# Appliances commissioned upstairs belong to this household, not a store.
# Keep the first-floor inventory shelf, street deliveries and dorms separate.
edit(1579,'atShelf()', 'residing246(p.lot)')
edit(1928,'atShelf()?computerBoost()', 'residing246(p.lot)?computerBoost()')
edit(1969,"${home?objectNote114(f)+paperLink228(f):''}","${residing246(p.lot)?objectNote114(f):''}${home?paperLink228(f):''}")
edit(1969,"home&&f.k==='lamp'", "residing246(p.lot)&&f.k==='lamp'")
edit(1969,"home&&f.k==='arcade'", "residing246(p.lot)&&f.k==='arcade'")
edit(2060,'if(!G.room.fs.includes(f)||p.lot!==homeId()||outage114()', 'if(!residing246(p.lot)||!roomFurniture().includes(f)||outage114()')
edit(2060,'atPaper228(', 'byCabinet264(')
before(2060,"const byCabinet264=f=>residing246(p.lot)&&roomFurniture().includes(f)&&dist(p,furnPos(f))<2.5&&!p.q.length&&!p.ride;")
edit(2768,'if(p.lot===homeId())lightHome199()', 'if(residing246(p.lot))lightHome199()')
edit(1963,"for(const f of G.room.fs)if(f.k==='lamp'", "for(const f of roomFurniture())if(f.k==='lamp'")
edit(2649,'f.light122=i;saveTimer=38;', 'f.light122=i;if(L[p.lot]?.level246)keepFixture246(f);saveTimer=38;')
edit(1411,'items[k]=[num(v[0],100,0,100),int(v[1],0,0,2)]', 'items[k]=[num(v[0],100,0,100),int(v[1],0,0,2),...(k.endsWith(":lamp")?[int(v[2],1,0,3)]:[])]')
edit(1411,'spec[fixtureId246(f)]=[f.condition,f.upgrade]',"spec[fixtureId246(f)]=[f.condition,f.upgrade,...(f.k==='lamp'?[f.light122??1]:[])]")
edit(1411,'if(v)[f.condition,f.upgrade]=v;', "if(v){[f.condition,f.upgrade]=v;if(f.k==='lamp')f.light122=v[2]??1}")
# Lock the occupied machine at the correct address, including after a reload.
edit(1741,'home=p.lot===homeId();','home=residing246(p.lot);')
edit(1741,'p.lot===homeId()?Number(G.carry.shelf.detergent','residing246(p.lot)?Number(G.carry.shelf.detergent')
edit(1741,'if(!f?.lint218||p.lot!==homeId()', 'if(!f?.lint218||!residing246(p.lot)')
edit(1741,'v.home&&homeId()!==v.place','v.home&&!residing246(v.place)')
edit(1741,"if(!here)cmds+=btn('Find '+title,()=>openMap(v.place),'fill small',false,'pin');", """if(!here){
   const inside=v.home&&residing246(p.lot)&&residing246(v.place);
   cmds+=inside?btn('Go to washer · '+((L[v.place].level246||0)+1)+'F',()=>climb246(v.place,()=>show('linen79')),'fill small',!!p.q.length,'home'):btn('Find '+title,()=>openMap(house246(L[v.place]).id),'fill small',false,'pin')
  }""")
# Shared ingredient supplies, but each prepared dish stays in the kitchen
# where it was refrigerated. Six servings in total, as in previous saves.
edit(947,'availablePortions=k=>atShelf()?', 'availablePortions=k=>residing246(p.lot)?')
edit(1889,"actionDescription=f=>f.k==='bench'&&atShelf()", "actionDescription=f=>f.k==='bench'&&residing246(p.lot)")
edit(1895,'atShelf()', 'residing246(p.lot)')
edit(1895,'p.lot===homeId()', 'residing246(p.lot)')
edit(1971,'atShelf()', 'residing246(p.lot)')
edit(1971,"!G.room.fs.includes(f)||f.k!=='bench'", "!roomFurniture().includes(f)||f.k!=='bench'")
before(1971,"const benchStock264=()=>G.property.fitted262?.[p.lot]?.stock||G.room.stock;")
edit(1971,'G.room.stock.', 'benchStock264().')
edit(1971,"()=>{openBuild();build.tab='stock';redraw()}","()=>{if(L[p.lot]?.level246)return show('plumb262',{floor262:p.lot,tool:'shop',product:'@0'});openBuild();build.tab='stock';redraw()}")
edit(1971,"(k===3?' · Place from Build & Buy storage':'')", "(k===3?L[p.lot]?.level246?' · In storage on this floor':' · Place from Build & Buy storage':'')")
edit(1971, 'const keeper239=()=>G.room.fs.find', 'const keeper239=(id=p.lot)=>roomFurniture(id).find')
edit(1038,'g.chilled239=readMeals239(raw.chilled239,g);','')
after(1042,'g.chilled239=readMeals239(raw.chilled239,g);')
edit(1971,"chef:text(v.chef,'Home',30)","chef:text(v.chef,'Home',30),level264:typeof v.level264==='string'&&L[v.level264]?.level246&&L[v.level264].parent67===g.property?.home?v.level264:undefined")
edit(1971," const warm=keeper239()?lost:dt;if(warm<=0)return;\n for(const m of G.chilled239)if(m.until>now())m.until=Math.max(m.at,m.until-warm*11)",""" for(const m of G.chilled239)if(m.until>now()){
  const warm=keeper239(m.level264||homeId())?lost:dt;if(warm>0)m.until=Math.max(m.at,m.until-warm*11)
 }""")
edit(1971,'G.chilled239.push({...meal})','G.chilled239.push({...meal,level264:L[p.lot].level246?p.lot:undefined})')
edit(1971,'&&keeper239()===f&&G.chilled239.includes(m)', '&&f&&keeper239()===f&&(m.level264||homeId())===p.lot&&G.chilled239.includes(m)')
edit(1971,' const list=G.chilled239;', ' const list=G.chilled239.filter(m=>(m.level264||homeId())===p.lot);')
edit(1971,' if(!list.length)return `<div class="empty239">',""" const other=[...new Set(G.chilled239.map(m=>m.level264||homeId()))].filter(k=>k!==p.lot);
 const elsewhere=other.map(id=>tile('food','Fridge · '+((L[id].level246||0)+1)+'F',G.chilled239.filter(m=>(m.level264||homeId())===id).length+' stored · Take the stairs',()=>climb246(id,()=>show('cook',{section:'fridge'})),'',!!p.q.length)).join('');
 if(!list.length&&elsewhere)return '<p>The remaining portions are in another kitchen.</p>'+elsewhere;
 if(!list.length)return `<div class="empty239">""")
edit(1971,'const f=keeper239();return `<p>', 'const f=keeper239();return elsewhere+`<p>')
edit(1971,'const at=list.indexOf(m);if(at>=0)list.splice(at,1);','const at=G.chilled239.indexOf(m);if(at>=0)G.chilled239.splice(at,1);')
edit(1496,'unpack226(move);delete G.property.sheets262;', 'unpack226(move);for(const m of G.chilled239)delete m.level264;delete G.property.sheets262;')
edit(1496,'movingPapers233(),Object.keys(G.property.sheets262', "movingPapers233(),G.chilled239.some(t=>t.level264)?'Chilled meals move to the main kitchen.':'',Object.keys(G.property.sheets262")