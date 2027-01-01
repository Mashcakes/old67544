# Replace only the old counted-only presentation. All original transfer rules,
# world objects, save records and checkout paths remain authoritative.
span695('function cell651(o,ref,name,v,cls=', 'function detail651(o,a,m){', '')
# The debug console uses the same stack addresses as the new view. It
# shouldn't call the removed, counted-only tile renderer to look them up.
swap654('itemCell651(e).ref',"(e.s==='arms'?'arms:'+e.k:e.s)",2)
unique690("if(item&&!haul652()){offer('hand:l');offer('hand:r')}","if(!cash&&!haul652())for(const hand of ['hand:l','hand:r'])if(live651(hand)&&(item||!carried.some(v=>v.s===hand)))offer(hand)")
unique690("const bulky=a.q?.t==='gun'", "const bulky=a.q?.t==='piece706'||a.q?.t==='gun'")
span695(' const by=s=>itemCell651(K.at.find(e=>e.s===s)),arms=', '// --- a phone left behind', ''' return layout707(o,K,list,m,a)
}
'''+part('icons707.js')+'\n'+part('pockets707.js')+'\n'+part('layout707.js')+'\n'+part('drag707.js')+'\n')
unique690("return panel('Inventory',money(G.cash)+' · Carried by '+esc(p.f.name),`${loadMeter()}${mealCard514()}${slotPanel651(o)}<div class=\"more651\"><h3>More</h3></div>","""const grid=slotPanel651(o);
return panel('Inventory',`${esc(p.f.name)} · ${money(G.cash)}`,`${grid}<section class="more651" data-pane707="more" ${o.page707==='more'?'':'hidden'}>${loadMeter()}${mealCard514()}""")
unique690("'bag'))+'<hr>':''}`,btn('Back',back,'fill'),'slotPanel651','bag')", "'bag'))+'<hr>':''}</section>`,actions707(o)+btn('Back',back,'small back707'),'slotPanel651','bag')")
unique690('const s={who:{},box:{},left:{},wallets:{},cash:{}};', 'const s={who:{},box:{},left:{},wallets:{},cash:{},grid707:restore707(raw.grid707)};')
unique690("function chooseBox699(o,id){", "function chooseBox699(o,id){\n o.page707='box';if(o.scroll707)o.scroll707.box=0;")
unique690('tidy651();ensure652();stock706();const K=kit651();o.batch',"if(!o.page707&&o.box)o.intent707=o.box;tidy651();ensure652();stock706();const K=kit651();o.batch")
unique690("if(u.id==='bag')bind651(u.arg);", "if(u.id==='bag')bind651(u.arg);else if(el.inventory707)el.inventory707();")
unique690("const say651=(o,t)=>{o.result=t;", "const say651=(o,t)=>{if(o.placement707)o.placement707.ok=true;o.result=t;")
unique690("if(a.box&&a.type==='item')acts+=route699(o,a,m);", """if(a.box&&a.type==='item')acts+=route699(o,a,m);
 else if(a.box&&mobile707(a))acts+=route707(o,a,m);
 if(rotatable707(o,a))acts+=btn('Rotate',()=>rotate707(o,a.ref),'small',false,'reset180');
 acts+=btn('Clear',()=>cancel707(o),'small');""")
unique690("'Tap something, then tap where it goes. You can also drag it.'", "(innerWidth<830?'Select an item, then tap its destination.':'Drag to move or equip. Select an item for actions.')")
unique690("o.result||'Tap where it goes, or use a button.'", "o.result||''")
unique690("if(a.box)return;if(!safe651(m))return no('Leave this at home or in your own car, not here.');", "if(a.box)return;if(!safe651(m))return no('Choose a surface or container.');")
unique690("if(a.box)return;if(!safe651(m))return no('Leave cash at home or in your own car, not here.')", "if(a.box)return;if(!safe651(m))return no('Choose a surface or container.')")
unique690("const t=addSpot550(p.lot?p:freeFoot(localPoint(p,0,.6)),p.lot,bag,bagTypes[w].name+' · Yours');", "const t=addSpot550(p.lot?p:freeFoot(localPoint(p,0,.6)),p.lot,bag,bagTypes[w].name+' · Yours');carryGrid707(bagKey707(),'spot:'+t.id);")
unique690("unbox699(t,K);const v=places550().spots;", "unbox699(t,K);carryGrid707('spot:'+t.id,bagKey707());const v=places550().spots;")
unique690("if(transfer706(o,a,dest,m,no))return;", "if(restrict707(o,a,dest,m,no)||transfer706(o,a,dest,m,no))return;")
unique690("detach243($('panel'));leavePreview();ui=[];handlers=[];mini=null;", "$('panel').inventory707?.();detach243($('panel'));leavePreview();ui=[];handlers=[];mini=null;")
edit(286,'</style>',part('pack707.css')+'\n</style>')
