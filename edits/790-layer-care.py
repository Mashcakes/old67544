# Keep numeric tailoring IDs intact. Layers have permanent inventory IDs and
# never need fake copies in rack96. Old saves do not receive a fresh starter kit.
unique690('function stock727(s){',part('starter790.js')+'\nfunction stock727(s,starting=false){')
unique690('function chapter758(g,o,id){', 'function chapter758(g,o,id){\n newChapter790.add(g.people[id]);')
unique690('transfer756(g,g2);opening724(g2,true);','transfer756(g,g2);newChapter790.add(g2.people.me);opening724(g2,true);')
unique690('settle756(g,loaded);stock727(things652());', 'settle756(g,loaded);stock727(things652(),!loaded||newChapter790.has(p));')
unique690('${cut.space} L folded', '${cut.space} L${foldable790({t:"layer727",k:q.k})?" · "+cut.space/2+" L folded":""}')
unique690("Included at move-in. ${separate?'Your other outfit is stored at home.':'Extra layers go over your full outfit.'} Change pieces later in Inventory.", "${separate?'Your other outfits stay at home.':'Wear extra layers over your full outfit.'} Your starting wardrobe includes spares based on your background.")
unique690(' refresh727()\n}\nfunction weather727', ' if(starting)starter790(s);\n refresh727()\n}\nfunction weather727')
unique690('function readLinen79(v){',part('care790.js')+'\nfunction readLinen79(v){')
unique690(r'if(!/^\d{1,6}$/.test(k)||+k>999999||!t)continue;', r'if(!t||!/^\d{1,6}$/.test(k)&&!/^L:[\w:@-]{1,40}$/.test(k))continue;')
# Only validate layer references after the inventory has been read, never
# against the previous world which is still running during readState.
unique690('if(a.rack96)for(const id of Object.keys(a.linen79.pieces))if(!a.rack96.look.some(x=>x.id===+id))delete a.linen79.pieces[id];restoreLoad184(a,v.linen79?.load184);','')
unique690('g.slots651=restore651(raw.slots651,g);', '''g.slots651=restore651(raw.slots651,g);
for(const a of Object.values(g.people))if(a.linen79){
 for(const id in a.linen79.pieces)if(isLayer790(id)?!layerObj790(a,id,g):a.rack96&&!piece97(a,+id))delete a.linen79.pieces[id];
 restoreLoad184(a,(raw.people?.[a.id]||(a.id==='me'?raw:null))?.linen79?.load184,g)
}
''')
unique690('function restoreLoad184(a,v){','function restoreLoad184(a,v,g=G){')
unique690('filter(k=>Number.isInteger(k)&&k!==worn96(a)&&piece97(a,k)&&washPiece79(a,k)).slice(0,4);', '''filter(k=>washPiece79(a,k)&&(isLayer790(k)?!!layerObj790(a,k,g)&&!worn727(layerObj790(a,k,g)):Number.isInteger(k)&&!!piece97(a,k)&&(a.base706||k!==worn96(a)))).slice(0,16);''')
unique690('if(!restore727(g,s,q,o))continue}', 'if(!restore727(g,s,q,o))continue;q.condition=int(o.condition,100,0,100);if(o.wet790>0&&worn727(q))q.wet790=num(o.wet790,0,0,100)}')
unique690('if(own(L,o.hot||\'\'))q.hot=o.hot;seen.add(q.id);s.objs.push(q)', '''if(o.folded790===true&&foldable790(q)&&!worn727(q))q.folded790=true;
  if(own(L,o.hot||''))q.hot=o.hot;seen.add(q.id);s.objs.push(q)''')
unique690('function layer182(a,id=worn96(a)){', '''function layer182(a,id=worn96(a)){
 if(isLayer790(id)){const q=layerObj790(a,id);if(q)return fiber790(q)}else id=+id;''')
unique690('function linenName96(id){const t=', '''function linenName96(id){
 if(isLayer790(id)){
  const q=layerObj790(p,id);if(!q)return 'Layer';
  const copies=things652().objs.filter(v=>layer727(v)&&v.own===p.id&&v.k===q.k);
  return cuts727[q.k].name+(copies.length>1?' · '+(copies.indexOf(q)+1)+'/'+copies.length:'')
 }
 const t=''')
unique690('function wearDown97(a,n,id){const t=piece97(a,id);', '''function wearDown97(a,n,id){
 if(isLayer790(id)){const q=layerObj790(a,id);if(q)q.condition=cl((q.condition??100)-Math.max(1,Math.round(n)),0,100);return}
 const t=piece97(a,id);''')
unique690('soilLevel183(a.linen79?.pieces?.[worn96(a)]):0}', 'soilStack790(a):0}')
unique690('if(worn79(t)){a.freshLookUntil=0;if(a===p&&soilLevel183(t)>.36)', 'if(worn79(t)||soilStack790(a)>.25){a.freshLookUntil=0;if(a===p&&soilLevel183(t)>.36)')
region711('function soil183(a,item,h,sleep){',' const dirty=soilLevel183(item),irritation=',part('wear790.js')+'\n')
unique690('const dirty=soilLevel183(item),irritation=', 'const irritation=')
unique690('if(fit||dirty||item.spot)changeNeed({hygiene:-h*irritation*2.48,comfort:-h*(fit+irritation*3.26+(item.spot?.55:0))', 'if(fit||dirty||marked)changeNeed({hygiene:-h*irritation*2.48,comfort:-h*(fit+irritation*3.26+(marked?.55:0))')
unique690('const z=recordOf(a),v=linen79(a),item=v.pieces[worn96(a)]??={use:0};', '''const z=recordOf(a),v=linen79(a),layers=equipped727(a),set=a.base706?null:v.pieces[worn96(a)]??={use:0};
  dampLayers790(a,layers,dt);''')
unique690('if(a===p&&cheats.fresh218){item.use=0;item.odor183=0}else if(!setAside335(a))soil183(a,item,dt,sleep===a)', '''if(a===p&&cheats.fresh218){for(const k of stack790(a)){const item=v.pieces[k];if(item)item.use=item.odor183=0}}
   else if(!setAside335(a))soil183(a,set,dt,sleep===a,layers)''')
unique690('if(v.exposure+1e-6<delay||item.spot||setAside335(a))continue;', '''const inner=layers.underwear||layers.tights||layers.bottom,affected=inner?careID790(inner):a.base706?null:worn96(a);
  if(affected==null||v.exposure+1e-6<delay||setAside335(a))continue;
  const item=v.pieces[affected]??={use:0};if(item.spot)continue;''')
unique690("flow+' flow · Your '+wardrobe[a.f.look][0]+' needs a wash.", "flow+' flow · Your '+linenName96(affected)+' needs a wash.")
unique690('if(a.bio.wet>.5)hang183(a,worn96(a),', 'if(a.base706)return;\n if(a.bio.wet>.5)dampLayers790(a,equipped727(a),0);\n if(a.bio.wet>.5)hang183(a,worn96(a),')
unique690("toast('Outfit stained · check Self-care')", "toast('Clothing stained · check Self-care')")
unique690('if(!t.damp183||t.busy184||+id===worn96(a))continue;', 'if(!t.damp183||t.busy184||isOn790(a,id))continue;')
unique690('rackRate183(a,+id,t.track183)','rackRate183(a,id,t.track183)')
unique690("'Your outfit is dry and ready to wear.':ready+' outfits are dry and ready to wear.'", "'One piece is dry and ready to wear.':ready+' pieces are dry and ready to wear.'")
unique690('const item=piece97(a,+k);if(item)pieces.push(item.colors);','const colors=colors790(a,k);if(colors)pieces.push(colors);')
unique690('piece97(a,v.ids[i%v.ids.length])?.colors[i%2]', 'colors790(a,v.ids[i%v.ids.length])?.[i%2]')
unique690('if(!atTill&&pockets727(q))storePockets706(q);', 'unwear790(q);if(!atTill&&pockets727(q))storePockets706(q);')
unique690('if(v.cells)storePockets706(q);', 'unwear790(q);if(v.cells)storePockets706(q);')
unique690("for(const q of displaced727('look'))q.at=me652(where[cuts727[q.k].slot]);", "for(const q of displaced727('look')){unwear790(q);q.at=me652(where[cuts727[q.k].slot])}")
unique690('stow727(plan);q.at=at727(q.k);refresh727();','stow727(plan);delete q.folded790;q.at=at727(q.k);refresh727();')
unique690('if(fit727(q))return no(fit727(q));', '''const care=washPiece79(p,careID790(q));
  if(damp183(care))return no(pieceLabel79(care));
  if(fit727(q))return no(fit727(q));''')
# Share the washer, tap, cost, utilities, timer and dryer with tailored sets.
unique690('count=Math.max(0,ids.length-1),s=supply218()', 'count=Math.max(0,loadSize790(ids)-1),s=supply218()')
unique690('n+cl(.87*l.uptake/l.speed,.34,1.76)', 'n+(l.kg??cl(.87*l.uptake/l.speed,.34,1.76))')
unique690("ids.length>d.slots||mass>d.kg?'Split the load · '+d.kg+' kg, '+d.slots+' outfits max'", "loadSize790(ids)>d.slots||mass>d.kg?'Split the load · '+d.kg+' kg, '+d.slots+' slots max'")
unique690('${d.slots} outfits max','${d.slots} load slots')
unique690('(f.lint218||0)+17+v.ids.length*9','(f.lint218||0)+17+Math.ceil(loadSize790(v.ids,a)*9)')
unique690("const issue=!ids.length?'Select an outfit':ids.length>4?'Up to four outfits':ids.includes(worn96(p))&&mode!=='soak'?'Change into a spare first':!p.lot?", "const issue=!ids.length?'Select clothing':loadSize790(ids)>4?'Split this load':!p.lot?")
unique690("!transfer&&group.some(t=>t.busy184)?'Unload first':mode==='soak'", "!transfer&&group.some(t=>t.busy184)?'Unload first':checkCare790(ids,mode,transfer)|| (mode==='soak'")
unique690("'Not enough time before closing':spec.reason||fault114(f.k);", "'Not enough time before closing':spec.reason||fault114(f.k));")
unique690('const rack=rack96();if(!ids.every(k=>rack.look.some(item=>item.id===k))||new Set(ids).size!==ids.length)return;', 'if(!ids.every(k=>hasPiece790(p,k))||new Set(ids).size!==ids.length)return;')
unique690("selected.some(k=>!piece97(p,k)||k===worn96(p)&&mode!=='soak')", "checkCare790(selected,mode,transfer,true)")
unique690('clearDrum184(p,v,dest);if(v.home)G.room.clean=', 'clearDrum184(p,v,dest);if(dry)for(const id of v.ids)foldOne790(object790(p,id));if(v.home)G.room.clean=')
unique690("toast(dry?'Folded · ready to wear'", "toast(dry?'Dry load put away'")
unique690("pieceLabel79(washPiece79(p,worn96(p)))+' · '+n+' to wash'", "n+' to wash · '+stack790(p).length+' equipped'")
# The existing laundry shortcuts must act on the same pieces as the machines.
unique690('const pieces=()=>rack96().look.map(v=>v.id),slot=k=>linen79(p)', '''const pieces=()=>rack96().look.map(v=>v.id).concat(things652().objs.filter(q=>q.own===p.id&&layer727(q)).map(careID790)),slot=k=>linen79(p)''')
unique690('Outfits · ${pieces().length} owned','Clothing · ${pieces().length} owned')
unique690("quick('Clean all outfits'", "quick('Clean all clothes'")
unique690("quick('Dry all outfits',()=>{p.bio.wet=0;all(dry)}", "quick('Dry all clothes',()=>{p.bio.wet=0;for(const q of Object.values(equipped727(p)))delete q.wet790;all(dry)}")
unique690('()=>all((t,k)=>piece97(p,k).condition=100)', '()=>all((t,k)=>hasPiece790(p,k).condition=100)')
unique690("quick('Soil spare outfits',()=>all((t,k)=>{if(k!==worn96(p))", "quick('Soil spare clothes',()=>all((t,k)=>{if(!isOn790(p,k))")
unique690("quick('Add stain',()=>Object.assign(slot(worn96(p)),{spot:true,treated:false}),'water')", "quick('Add stain',()=>Object.assign(slot(stack790(p)[0]),{spot:true,treated:false}),'water',!stack790(p).length)")
unique690('for(const k of v.ids){dry(slot(k));clean(slot(k))}', 'for(const k of v.ids){dry(slot(k));clean(slot(k));foldOne790(object790(p,k))}')
