# Creator, mirror and inventory use the same piece IDs, dimensions and colors.
before(2423,part('fitting758.js'))
edit(286,'</style>',part('fitting758.css')+'\n</style>')
unique690("creation?{clothes:'Outfit',head:'Hair & face'", "creation?{clothes:'Outfit',fit758:'Layers',head:'Hair & face'")
unique690('if(!creation&&shopping727(o))return html+rail727(o);', "if(creation&&tab==='fit758')return html+editor758(o,f);\n if(!creation&&shopping727(o))return html+rail727(o);")
unique690('if(creation)html+=looks697(o,f,sec,refresh);', "if(creation)html+=clothes758(o)+looks697(o,f,sec,refresh);")
unique690('o.beforeRoll=clone(draft);', 'o.beforeFit758=o.fit758;delete o.fit758;o.beforeRoll=clone(draft);')
unique690('draft=o.beforeRoll;', 'draft=o.beforeRoll;o.fit758=o.beforeFit758;delete o.beforeFit758;')
unique690('f.look=i;if(!create)choose255', 'f.look=i;if(create)clearMain758(o);if(!create)choose255')
unique690('if(!creation&&colorSlots96[k]){if(k===\'look\')choose255', "if(creation&&k==='look')clearMain758(o);if(!creation&&colorSlots96[k]){if(k==='look')choose255")
unique690("btn('Shuffle outfit',()=>{const list=", "btn('Shuffle outfit',()=>{clearMain758(o);const list=")
unique690('dress697(f,k,v[n],rng(k+170));refresh()', 'clearMain758(o);dress697(f,k,v[n],rng(k+170));refresh()')
unique690("${historyPanel756(o,f)}<div data-summary719>","${historyPanel756(o,f)}${summary758(o,f)}<div data-summary719>")
unique690("v=>{d.level=+v;redraw(true)}", "v=>{d.level=+v;if(d.level&&o.start756?.path==='first')o.start756.path='auto';redraw(true)}")
unique690('let room=bagLimit(g.carry.wear,f.f);', 'let room=space758(o,f.f)+bagTypes[g.carry.wear].space;')
unique690("if(k.wear!=='auto')g.carry=readCarry({wear:k.wear});", "if(k.wear!=='auto'||free&&o.roll?.wear)g.carry=readCarry({wear:k.wear==='auto'?autoBag758(o,f.f):k.wear});")
unique690("if(k.wear!=='auto')r.bag=bagTypes[k.wear].name;", "r.bag=bagTypes[creatorPack(o)].name;")
unique690("auto:free?'As rolled · '+roll.bag:", "auto:free?'For this life · '+bagTypes[autoBag758(o,f)].name:")
unique690("draftMode==='free'&&o.roll?o.roll.wear:'pack'", "draftMode==='free'&&o.roll?autoBag758(o,draft):'pack'")
unique690('lid:l.id,wear:g.carry.wear,type:c.type', 'lid:l.id,wear:g.carry.wear,bulk758:usedSpace(g.inv),type:c.type')
unique690("if(typeof p!=='undefined'&&p?.f===f&&p.base706)","if(typeof draft!=='undefined'&&draft===f&&current()?.id==='create'&&current().arg.fit758?.items.bottom)return cuts727[current().arg.fit758.items.bottom.k].cells||1;\n if(typeof p!=='undefined'&&p?.f===f&&p.base706)")
unique690('pending756.set(g,{plan,free})','pending756.set(g,{plan,free});queue758(g,o,a.id)')
unique690('function transfer756(g,g2){if(pending756.has(g))', 'function transfer756(g,g2){if(start758.has(g))start758.set(g2,start758.get(g));if(pending756.has(g))')
unique690('opening724(g,false,id);startWorld(g,true);', 'opening724(g,false,id);chapter758(g,o,id);startWorld(g,true);')
unique690(" const active=['team','lifeguard','cycling','recreation'].includes(p.f.background)", " const selected=issue758();\n const active=['team','lifeguard','cycling','recreation'].includes(p.f.background)")
unique690(" for(const k of [active?'tank':'undershirt',p.f.gender==='woman'?'highrise':'trunks','lin'])add652(make727(k,at727(k)));", " if(!selected)for(const k of [active?'tank':'undershirt',p.f.gender==='woman'?'highrise':'trunks','lin'])add652(make727(k,at727(k)));")
unique690("'cap','crew'])add652(make727(k,shelve711(cuts727[k].space)));", "'cap','crew'])if(!selected||!selected.some(q=>q.k===k))add652(make727(k,shelve711(cuts727[k].space)));")
unique690('function outfit727(f,act,pose,hidden){\n if(!playing', '''function outfit727(f,act,pose,hidden){
 if(act==='preview'&&current()?.id==='create'){
  const o=current().arg;if(!o.fit758)return null;
  const v={...o.fit758.items};if(o.styleTab==='head'&&o.tab==='look')delete v.head;
  return compose758(f,v,!!v.top,true)
 }
 if(!playing''')
unique690(' if(!separate&&!Object.keys(v).length)return null;', ''' return compose758(f,v,separate,sale)
}
function compose758(f,v,separate,sale){
 if(!separate&&!Object.keys(v).length)return null;''')
unique690('const privacy=separate&&a.f.age>=18&&!sale;', 'const privacy=separate&&f.age>=18&&!sale;')
unique690("const m=at||closet,gear=q&&on652(q),o={box:m?.id,bath711:bath,", "const m=at||closet,gear=q&&on652(q),o={box:m?.id,bath711:bath,layers727:!!p.base706&&!bath,")
unique690(" const slot=s=>slotType651(s)==='wear727'?", " h+=wardrobe758(o,quick);\n const slot=s=>slotType651(s)==='wear727'?")
