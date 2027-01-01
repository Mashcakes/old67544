# Keep the catalog, fitting-room curtain, preview renderer, style services and
# receipt book. Only the creator offers all appearance controls together.
region711('function bagOption248(quote){','function previewBadge(f){', '')
region711('function changeLook(){','function wardrobeLink(){',part('counters712.js')+'\n')
region711('V.look=o=>{','function groomLink(){',part('fitting712.js')+'\n')
unique690('if(!cost)return dressGrid711();rack96();', '''if(!cost)return dressGrid711();
 const target=L[current()?.arg?.id];
 if(!p.lot&&target?.entry&&['outfit','salon'].includes(target.template))enterLot(target.id);
 if(!clothShop96()&&!salonOpen96()&&p.lot!=='boathouse'&&!poolDesk())return toast('Visit the counter during opening hours.');
 ensure652();stock706();rack96();''')
unique690('show(\'look\',{cost,styleTab:salon?',"show('look',{cost,salon712:!!salon,store712:p.lot,styleTab:salon?")
unique690("id==='salon'?'Visit the stylist':'Update your wardrobe'", "id==='salon'?'Visit the stylist':'Fitting room'")
unique690("'Haircut & color · $40'", "'Cuts, color & beard styling'")
unique690("const note=shop?(t?'Owned':money(price))", "const note=shop?(equipped706('look')?.model===id&&(!active||sameColor96(equipped706('look'),f,'look'))?'Wearing':money(price))")
unique690("if(k==='shoes'&&i===bare458)return [[i,n]];", "if(k==='shoes'&&i===bare458)return creation||f.shoes===bare458?[[i,n]]:[];")
unique690("const have=!creation&&wearingOwned(k,i);if(o.owned&&!creation&&!have)return [];", """const have=!creation&&wearingOwned(k,i);if(o.owned&&!creation&&!have)return [];
  if(!creation&&!o.owned&&!colorSlots96[k]&&i&&have&&i!==wearingPiece(p.f,k))return [];""")
unique690("creation||o.owned||!c?'':have?' · Owned':' · '+money(c)","creation||o.owned||!c?'':i===wearingPiece(p.f,k)&&!(k==='look'&&p.base706)?' · Wearing':' · '+money(c)")
unique690('Shoes off. Your pairs stay in the wardrobe.', 'Bare feet.')
region711(" if(!creation&&tab==='clothes')html+=`<div class=\"catalog-mode\">", " if(tab==='clothes'){", " if(!creation&&(o.salon712||o.motion709||o.swimShop))html='';\n")
unique690("{clothes:'Outfit',color:'Colors',head:salonOpen96()?'Styling':'Grooming',motion:'Motion'}", "{clothes:'Try on',color:'Colors'}")
unique690("+item('Outfit','look',sec)+item('Footwear','shoes')+shoeNote(f,creation)+", "+item('Outfit','look',sec)+(o.swimShop?'':item('Footwear','shoes')+shoeNote(f,creation)+")
unique690("${item('Wrist','wrist')}</div>`;", "${item('Wrist','wrist')}</div>`+(creation?'':item('Eyewear','glasses')));")
unique690('if(!creation)html+=fitSelector110(f,o,refresh)+closetChips96(o,f,refresh);else{', "if(!creation)html+=fitSelector110(f,o,refresh)+(o.swimShop?colorRows(f,colorSlots96.look,refresh):'');else{")
unique690("${creation||!match96(f,'look')?'':' '+pieceGuide183(match96(f,'look').id)}",'')
unique690("}else if(!creation)html+=palette96(f,o,refresh);else html+=colorRows(f,", "}else if(!creation)html+='<h3>Fabric & footwear</h3>'+colorRows(f,f.shoes===bare458?colorSlots96.look:['shirt','pants','accent','shoes'],refresh);else html+=colorRows(f,")
unique690("if(tab==='color'&&!o.swimShop)html+=finishes166(f,refresh);", "if(tab==='color'&&!o.swimShop)html+=finishes166(creation?f:finishPreview712(f),refresh);")
# Salon controls do not include glasses or links to other specialists.
region711('  html+=serviceCard241(f,refresh)', ' return html\n}', """  html+=serviceCard241(f,refresh)+`<div class="stack services96">${tile('spark','Waxing','Face and body',()=>show('care96'))}</div>`
 }
""")
# The finish is attached to the physical accessory when unworn.
unique690("add652({t:a.slot,v:a.v,own:p.id,at});wear652(a.slot,0);", "add652({t:a.slot,v:a.v,own:p.id,at,finish712:p.f[finishKey712[a.slot]]||''});p.f[finishKey712[a.slot]]='';wear652(a.slot,0);")
unique690("const old=wearing652(q.t);wear652(q.t,q.v);if(old)q.v=old;else drop652(q);", "const old=wearing652(q.t),key=finishKey712[q.t],color=p.f[key];wear652(q.t,q.v);p.f[key]=q.finish712||'';if(old){q.v=old;q.finish712=color||''}else drop652(q);")
unique690("q.v=int(o.v,0,0,20);if(!q.v)continue", "q.v=int(o.v,0,0,20);if(!q.v)continue;if(isColor(o.finish712||''))q.finish712=o.finish712")
edit(286,'</style>',part('fitting712.css')+'\n</style>')
