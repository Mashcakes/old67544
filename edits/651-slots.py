# Hands, pockets, bag cells, drawers and table tops as slots over the counts.
def swap651(old,new,count=1):
    hit=[n for n,row in enumerate(src) if old in row];assert sum(src[n].count(old) for n in hit)==count,(hit,old[:90])
    for n in hit:src[n]=src[n].replace(old,new)
before(2423,part('slots651.js'))
edit(286,'</style>',part('slots651.css')+'\n</style>')
# --- the inventory screen: slots first, every earlier link kept below
swap651("V.bag=()=>{","V.bag=(o={})=>{")
swap651("let list=Object.keys(ITEMS).filter(k=>G.inv[k]>0);","")
swap651("return panel('Inventory',money(G.cash)+' · Carried by '+esc(p.f.name),`${loadMeter()}${placeLink550()}${mealCard514()}","return panel('Inventory',money(G.cash)+' · Carried by '+esc(p.f.name),`${loadMeter()}${mealCard514()}${slotPanel651(o)}<div class=\"more651\"><h3>More</h3></div>${placeLink550()}")
n=[i for i,row in enumerate(src) if '<div class="stack">${list.map(k=>{let d=ITEMS[k],use=!!d[3]||isSupply(k)' in row];assert len(n)==1,n
a=src[n[0]].index('<div class="stack">${list.map(k=>{let d=ITEMS[k],use=');b=src[n[0]].index('<hr><h3>Pantry</h3>',a);src[n[0]]=src[n[0]][:a]+src[n[0]][b:]
swap651("btn('Find a shop',()=>openMap('bodega'),'grow',false,'pin')}${btn('Home cooking',()=>p.lot===homeId()?show('cook',{ingredients:[]}):openMap(homeId()),'grow',false,'food')}</div>`,btn('Back',back,'fill'),'narrow','bag')","btn('Find a shop',()=>openMap('bodega'),'grow',false,'pin')}${btn('Home cooking',()=>p.lot===homeId()?show('cook',{ingredients:[]}):openMap(homeId()),'grow',false,'food')}</div>`,btn('Back',back,'fill'),'slotPanel651','bag')")
swap651("if(u.id==='transfer550')bind550(u.arg);","if(u.id==='transfer550')bind550(u.arg);if(u.id==='bag')bind651(u.arg);")
# --- phone, wallet, saves, a new life
swap651("function missing121(){\n","function missing121(){\n if(handUnit().data.found121>=AWAY651)return away651();\n")
swap651("g.places550=restore550(raw.places550);","g.places550=restore550(raw.places550);g.slots651=restore651(raw.slots651,g);")
swap651(" if(raw.municipal?.people)delete raw.municipal.people[id];"," leave651(raw,id);\n if(raw.municipal?.people)delete raw.municipal.people[id];")
swap651("if(s.mine&&!qualified(driverClass(s.driver)))s.corrections.push('license');","if(s.mine&&(!qualified(driverClass(s.driver))||!wallet651()))s.corrections.push('license');")
swap651("()=>{log649(s,true,mine649[a[1]]);a[2]()}","()=>{log649(s,true,a[1]==='Hand over documents'&&!wallet651()?'I don’t have my wallet on me.':mine649[a[1]]);a[2]()}")
# --- the room: things stand in their cells and can be picked up from there
swap651("  if(bin&&itemCount(bin)){const at=fixturePoint(f,0,f.k==='desk'?.32:0);items(bin,at.x,at.z,y,f.r*PI/2)}","  if(bin&&itemCount(bin)||G.slots651)top651(f,bin,y)")
swap651(" if(!G?.places550)return;\n function items("," if(!G||!G.places550&&!G.slots651)return;G.places550??={spots:[],seq:0};\n function items(")
swap651(" else if(bodies550().length)rows.push(['r','Check belongings',()=>show('transfer550')])"," else if(bodies550().length)rows.push(['r','Check belongings',()=>show('transfer550')]);\n else surfacePrompt651(rows)")
