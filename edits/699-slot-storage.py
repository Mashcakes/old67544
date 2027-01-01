# A storage action always opens the same two-sided grid. Keep the old
# stack-to-stack helper available as an optional batch tool for counted goods.
unique690('function show(id,arg={}){', '''function show(id,arg={}){
if(playing&&G?.carry&&id==='shelves'&&(atShelf()||shelf392())){id='bag';arg={box:'shelf'}}''')
unique690("show('transfer550',{right:intent.key})", "show('bag',{box:intent.key})")
unique690("show('transfer550',{right:'spot:'+drop.id})", "show('bag',{box:'spot:'+drop.id})")
unique690("show('transfer550',{right:b.id})", "show('bag',{box:b.id,car:b.side?b.id.split(':').slice(0,2).join(':'):''})")
unique690("btn('Move items',()=>show('transfer550'),'small'", "btn('Move items',()=>show('bag'),'small'")
unique690("function openStorage(c,side='cabin'){show('carStorage',{id:c.id,side})}", """function openStorage(c,side='cabin'){
 if(reach664(c,side)&&side!=='comfort')return show('bag',{box:'car:'+c.id+':'+side,car:'car:'+c.id});
 show('carStorage',{id:c.id,side})
}""")
unique690('${placeLink550()}${inBag364()}', '${links699(o)}${inBag364()}')
unique690('${p.lot===homeId()?wardrobeLink()+shelfLink():\'\'}${nearbyCargo()?carSpaceButton(nearbyCargo()):\'\'}', "${p.lot===homeId()?wardrobeLink():''}")
unique690("const n=itemCount(G.carry.shelf)+spares301().filter(u=>spareAt301(u)==='shelf').length+units300().filter(u=>spot300(u)==='shelf').length;", "const n=itemCount(G.carry.shelf)+guests651({id:'shelf'}).length;")
# Persistent keys for outdoor seats, public fixtures, packs and floor piles.
unique690("const key651=m=>!m?'':m.f?", "const key651=m=>!m?'':m.id.startsWith('bench:')?'at|bench699|b'+hash652(m.id)+'|0|0|1':m.f?")
span695('// Somewhere of yours: a phone or wallet','const lotPiece651=', '''// Do not plant items on a person. Any other physical surface in reach works.
const safe651=m=>!!m&&!m.a&&!m.id.startsWith('person:')&&(m.id==='ground'||!!key651(m));
''')
unique690("const real651=key=>key==='shelf'||key.startsWith('at|')&&!!lotPiece651(key)", "const real651=key=>key==='shelf'||key.startsWith('spot:')&&!!G.places550?.spots.some(t=>'spot:'+t.id===key)||key.startsWith('at|')&&fixture699(key)")
unique690('function where651(key){', '''function where651(key){
 if(key.startsWith('spot:')){const t=G.places550?.spots.find(t=>'spot:'+t.id===key);return (t?.name||'On the ground')+' · '+(L[t?.lot]?.n||(t?district(t.x,t.z):'Palmera'))}
 if(key.startsWith('at|bench699|'))return 'On a bench';
 if(key.startsWith('at|')&&key.split('|')[1]!==homeId()){const [,id,k]=key.split('|');return (FURN[k]?.[0]||'Surface')+' · '+(L[id]?.n||'Palmera')}''')
unique690('if(!itemCount(bag)&&!pack652)continue;', 'if(!itemCount(bag)&&!pack652&&!r.rest699)continue;')
unique690('fixed,name,bag,private:!!r.private,...(pack652?', 'fixed,name,bag,private:!!r.private,...(r.rest699?{rest699:true}:{}),...(pack652?')
unique690('if(from.spot&&!from.spot.pack&&!itemCount(from.bin)){', 'if(from.spot&&!from.spot.pack&&!itemCount(from.bin)&&!kept699(from.spot)){')
unique690('for(const id in s.left){if(!G.modern.phones[id]', 'clean699(s);\n for(const id in s.left){if(!G.modern.phones[id]')
unique690(' restore652(raw,s,g);', ''' restore652(raw,s,g);s.port699={};
 for(const [id,at] of Object.entries(raw.port699||{}))if(own(g.modern.desks,id)&&key(at)){s.port699[id]=at;g.modern.desks[id].place300='rest699'}
 s.rooms699=arr(raw.rooms699).filter(id=>own(L,id)).slice(-36);''')
unique690('function placeName300(u){', "function placeName300(u){\n if(spot300(u)==='rest699')return esc(where651(store651().port699?.[u.id]||'shelf'));")
unique690("if(!ref)return null;if(/^(pack$|packup:", "if(!ref)return null;if(ref.startsWith('unit699:'))return read699(o,ref);if(/^(pack$|packup:")
unique690("out.push(...guests652(m));return out", "out.push(...guests652(m),...devices699(key));return out")
unique690('return here||m&&q.at===key651(m)?','return here||m&&at699(q,m)?')
unique690('if(key)for(const q of ensure652().objs)if(q.at===key)out.push', 'if(key||m.id===\'ground\')for(const q of ensure652().objs)if(at699(q,m))out.push')
unique690("if(s==='bag'&&G.carry.wear!=='none')out.unshift", "if(s==='bag')out.push(...devices699(carried300()).map(d=>[d.ref,d.icon,d.name]));if(s==='bag'&&G.carry.wear!=='none')out.unshift")
span695(" const lap=units300().filter(u=>u.data.place300===carried300()).map", "(printLoad363()?`<span class=\"card651\">", ' const lap=')
unique690(" if(toBox&&!m)return no('Nothing in reach to put this in.');", """ if(toBox&&!m)return no('Nothing in reach to put this in.');
 if(a.type==='unit699')return moveDevice699(o,a,m,toBox,dest,no);
 if(toBox&&!a.box&&['phone','wallet','cash','obj','worn'].includes(a.type)){
  if(a.q?.t!=='furn'&&volume550(m)+space699(a)>m.cap)return no('No room there.');
  if(m.id==='ground'&&['phone','wallet','cash','worn'].includes(a.type))anchor699(m,o);
  if(m.spot)m.spot.rest699=true
 }
 if(a.box&&m?.private&&['phone','wallet','cash'].includes(a.type))robbed662(m);
 if(!toBox&&a.q&&t==='bag'&&!live651('bag:0'))return no('Wear a bag first.');""")
unique690("if(a.id!==G.modern.phone){d.place300='shelf';o.pick='';return say651(o,a.name+' put with your spare phones')}", "if(a.id!==G.modern.phone){d.place300=carried300();o.pick='';return say651(o,a.name+' → bag')}")
unique690('if(a.type===\'phone\'&&a.box){const d=', "if(a.type==='phone'&&a.box){if(a.id!==G.modern.phone&&!canPack301())return no('Make 1 L of room in your bag first.');const d=")
unique690("+' left · '+where651(key651(m))", "+' → '+m.name")
unique690("if(toBox&&(!m||m.private||m.id==='ground'))", "if(toBox&&!safe651(m))")
unique690("if(!key||(q.own?!safe651(m):m.private))return no(q.own?'Leave this at home or in your own car, not here.':'Not here.');", "if(!safe651(m))return no('Choose a surface or container.');")
unique690("m.id==='ground'?false:q.own?!safe651(m):!key651(m)||!!m.private", "!safe651(m)")
unique690("const volume550=m=>m.keys?keys550(m).reduce((n,k)=>n+liters(k)*m.bin[k],0):usedSpace(m.bin);", "const volume550=m=>m.keys?keys550(m).reduce((n,k)=>n+liters(k)*m.bin[k],0):usedSpace(m.bin)+extra699(m);")
unique690('if(a.type===\'worn\')return go(\'Take off\',pocket)', "if(a.type==='worn')return (m&&safe651(m)?go('Store','box'):'')+go('Take off',pocket)")
unique690('if(a.type===\'phone\'&&!a.box)acts+=btn', "if(a.type==='unit699')acts+=options699(o,a,m);\n if(a.type==='phone'&&!a.box)acts+=btn")
unique690("if(a.box)acts+=go('Take','bag',!live651('bag:0'))+go('To hand'", "if(a.box)acts+=go('Take',take699(a))+go('To hand'")
unique690("\n return `<div class=\"pick651\"><div><strong>", "\n if(a.box&&a.type==='item')acts+=route699(o,a,m);\n return `<div class=\"pick651\"><div><strong>")
unique690("o.box=b.id;o.result='';if(/^(box|obj:|bagat|packup|fix)/.test(o.pick||''))o.pick='';redraw(true)","chooseBox699(o,b.id)")
unique690('class="slots651">${mine}${near}', 'class="bar699">${tools699(o,list,m)}</div><div class="slots651">${mine}${near}')
unique690('class="near651"><h3>In reach</h3>${reachTabs664(o,list,m)}', 'class="near651"><h3>In reach</h3>${reachTabs664(o,list,m)}<strong class="where699">${esc(m.name)}</strong>')
unique690('function bind651(o){\n const el=', 'function bind651(o){\n bind699(o);const el=')
unique690(" const v=places550().spots;v.splice(v.indexOf(t),1);delete store651().box['spot:'+t.id]", " unbox699(t,K);const v=places550().spots;v.splice(v.indexOf(t),1);delete store651().box['spot:'+t.id]")
unique690("store651().box['spot:'+t.id]=cells;", "store651().box['spot:'+t.id]=cells;pack699(t,K);")
# Table, cooktop, bookshelf and surfaces without a previous bin.
unique690("return furniture550[f.k]||[0,0]", "return furniture550[f.k]||(own(FURN,f.k)?[0,3]:[0,0])")
unique690("['table','desk','counter','bench','shelf'].includes(f.k)?6:0", "['table','desk','counter','bench','shelf'].includes(f.k)?6:2")
unique690("const junk664={mug:", "const junk664={cloth699:['Folded cloth',.18,'#6eafb0'],mitt699:['Oven mitt',.39,'#be5642'],cup699:['Water glass',.61,'#ebb976'],vase699:['Table vase',1.9,'#e4ceae'],towel699:['Hand towel',.44,'#beaea1'],recipe699:['Cookbook',1.6,'#7b4d37'],mug:")
unique690('function home664(){if(!p?.lot', 'function home664(){seed699();if(!p?.lot')
unique690('function draw550(){\n if(!G||', 'function draw550(){\n if(G&&p?.lot&&!watching)home664();\n if(!G||')
unique690('function kitchenTable(){','function kitchenTable(f){')
unique690('))kitchenTable();', '))kitchenTable(f);')
span695("  flat(x,.836,0,.776,.564,'#547570')", '  box(x,.413,.423', " if(!set699(f)){flat(x,.836,0,.776,.564,'#547570');disc(x,.844,0,.217,.217,'#fff3d9',16);disc(x,.851,0,.181,.181,'#d4cfb3',16);cylinder(x+.227,.84,-.269,.08,.19,'#f7be66',8)}\n")
unique690(" cylinder(0,.833,0,.109,.189,'#e5cead'", " if(set699(f))return;\n cylinder(0,.833,0,.109,.189,'#e5cead'")
unique690("if(m<4)for(let i=0;i<5;i++)box(-.37", "if(m<4&&!set699(f))for(let i=0;i<5;i++)box(-.37")
unique690("const y=({desk:.854,table:.815,bench:.94,stove:.953,counter:1.025,washer:1.05,rug:.062,yoga:.046,bed:.64,bed2:.68,sofa:.58,vanity:.85})[f.k];\n  if(!y||f.prop)continue;", "const y=height699(f);if(!y||!capacities550(f)[1])continue;")
unique690("t.fixed===f.k+'::'+(f.i+f.j*11)+':1'", "t.fixed===f.k+':'+(f.prop||'')+':'+(f.i+f.j*11)+':1'")
unique690('if(bin&&itemCount(bin)||G.slots651){top651(f,bin,y);top664(f,y)}','if(bin&&itemCount(bin)||G.slots651){top651(f,bin,y);top664(f,y)}')
span695(' const s=G.slots651;if(!s?.objs)return;const key=[\'at\',p.lot,f.k,f.i,f.j,1]', '\n}\nfunction lay664(', ' items699(f,y)')
unique690(" if(o.t==='gun'){box(0,y,0,.05,.05,long664", " if(mesh699(o,y,c)){tr();return}\n if(o.t==='gun'){box(0,y,0,.05,.05,long664")
unique690(" if(!p.lot){for(const t of G.places550.spots)if(t.fixed?.startsWith('bench:')", " looseMesh699();if(!p.lot){for(const t of G.places550.spots)if(t.fixed?.startsWith('bench:')")
unique690(" h+=group371('Counted goods',", " h+=clutterDebug699(o,quick);\n h+=group371('Counted goods',")
unique690("inventory slots stacks wallet", "inventory shelves surfaces clutter cloth mitt loose objects containers proximity slots stacks wallet")
before(2423,part('places699.js'))
edit(286,'</style>',part('places699.css')+'\n</style>')
