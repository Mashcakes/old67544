# The inventory owns the clothes. The wardrobe's folded outfit is a separate,
# explicit override; an empty stack must work even before the first clock tick.
unique690('function base349(){return !!(p&&G?.dress349?.owner===p.id&&p.f.age>=18&&!p.ward&&!detained(p))}', '''const eligible776=a=>a.f.age>=18&&!a.ward&&!detained(a);
const upper776=v=>v.coat||v.mid||v.top||v.baseTop,lower776=v=>v.bottom||v.tights||v.underwear;
function empty776(a=p){
 if(!a?.base706||!G?.slots651?.objs||!G.house.includes(a.id))return false;
 const v=equipped727(a);
 return !upper776(v)&&!lower776(v)&&eligible776(a)
}
function base349(){
 const d=G?.dress349;
 return !!(p&&d?.owner===p.id&&!d.inventory776&&eligible776(p))||empty776(p)
}
// Keep the existing observer / warning record. Never move or generate clothes
// here: the actual inventory transfer (including pockets) has already finished.
function sync776(){
 if(empty776()){
  const d=G.dress349??=readDress349(G,{owner:p.id});d.inventory776=true
 }else if(G.dress349?.inventory776)foldBack349()
}''')
unique690('coverTop=privacy&&!v.coat&&!v.mid&&!v.top&&!v.baseTop,coverBottom=privacy&&!v.bottom&&!v.tights&&!v.underwear;', 'coverTop=privacy&&!upper776(v),coverBottom=privacy&&!lower776(v);')
# Older inventory saves with the outfit already stowed get their initial
# separates in storage, not silently equipped during the one-time upgrade.
unique690("'highrise':'trunks','lin'])add652(make727(k,at727(k)));", "'highrise':'trunks','lin'])add652(make727(k,p.base706?shelve711(cuts727[k].space):at727(k)));")
unique690('return {owner:a.id,notice:num(v.notice,0,0,time)', 'return {owner:a.id,inventory776:!!v.inventory776,notice:num(v.notice,0,0,time)')
unique690('stock727(things652());portfolio733()', 'stock727(things652());sync776();portfolio733()')
unique690('stock727(things652());G.points=residentCard()', 'stock727(things652());sync776();G.points=residentCard()')
unique690('refresh727();kit651();o.pick=\'\';o.layers727=true;', 'refresh727();sync776();kit651();o.pick=\'\';o.layers727=true;')
unique690('if(wear){stow727(where,true);foldBack349()}', 'if(wear){stow727(where,true);if(!empty776())foldBack349()}')
unique690('add652({...q,at:wear?at727(q.k):where.at});refresh727();kit651();', 'add652({...q,at:wear?at727(q.k):where.at});refresh727();sync776();kit651();')
unique690("if(base349())return no('Get dressed before changing individual layers.');", "if(base349()&&!empty776())return no('Get dressed before changing individual layers.');")
unique690("if(look&&base349()){if(!putting)return no('Get dressed first.');foldBack349()}", "if(look&&base349()&&!putting)return no('Get dressed first.');")
unique690('if(look){delete p.base706;restorePockets706(item);', 'if(look){foldBack349();delete p.base706;restorePockets706(item);')
unique690("}else if(look)p.base706=true;else{p.f.shoes=bare458;delete p.f.pair96}", "}else if(look)p.base706=true;else{p.f.shoes=bare458;delete p.f.pair96}\n if(look)sync776();")
unique690('const t=fit245(id),old=worn96(p);foldBack349();if(old===id)return;', 'const t=fit245(id),old=worn96(p);if(!p.base706)foldBack349();if(old===id&&!p.base706)return;')
unique690('   delete p.base706\n  }\n  if(v){if(k', '   delete p.base706;sync776()\n  }\n  if(v){if(k')
# Use the same actor, core334 mesh and camera mosaic as the old wardrobe.
# Don't feed the synthetic running outfit or the fitting-room lining to it.
unique690('''// A location for each existing copy, not a second wardrobe. The layer left
// after taking off an outfit is an opaque running tee and shorts, with a
// single waistband pocket. The privacy / mosaic action stays separate.''', '''// Keep the lining for partially dressed looks and protected profiles.
// An empty adult stack uses the actual actor, not a synthetic outfit.''')
unique690('return a.base706?{...f,look:67,try334:null,', 'return a.base706&&!empty776(a)?{...f,look:67,try334:null,')
unique690("const self349=act!=='preview'&&!f.onScreen56&&p&&(p.f===f||faceActors.get(f)===p)&&base349();", """const preview776=act==='preview'&&(current()?.id==='bag'||current()?.arg?.motion709);
 const actor776=!f.onScreen56&&p&&(preview776?p:act==='preview'?null:f===p.f?p:faceActors.get(f));
 const stack776=actor776&&empty776(actor776);
 const self349=stack776||!!actor776&&actor776===p&&base349();""")
unique690('const clothes727=outfit727(f,act,pose,base334);', '''// Accessory slots do not imply a shirt or shorts. Keep the real pieces.
 const clothes727=stack776&&!f.private123?equipped727(actor776):outfit727(f,act,pose,base334);''')
unique690(' if(clothes727)trim727(clothes727,waist,should,waistW,wide,simple);\n }\n veil304=0;', ' }\n veil304=0;\n if(clothes727)trim727(clothes727,waist,should,waistW,wide,simple);')
unique690('tread=self349?0:pose?.heel334??heelGain(f)', 'tread=self349&&!stack776?0:pose?.heel334??heelGain(f)')
unique690('if(whole||f.shoes===bare458){', 'if(whole&&!stack776||f.shoes===bare458){')
unique690('const feet=self&&base349()?bare458:f.shoes', 'const feet=self&&base349()&&!empty776()?bare458:f.shoes')
unique690("let holder=$('preview');if(!activePreview||!holder)return;", "let holder=$('preview');if(!activePreview||!holder)return;block328=0;")
unique690("humanoid(f,0,0,ccAngle,0,0,0,1,'preview');renderMeshes([finishMesh(true)])", "humanoid(f,0,0,ccAngle,0,0,0,1,'preview');renderMeshes([finishMesh(true)]);develop328()")
# The folded wardrobe shortcut can restore its reserved outfit. A player who
# physically stowed everything must be able to wear any reachable piece.
unique690("const t=linenName96(worn96(p));foldBack349();closeAll();", "if(empty776())return show('bag',{layers727:true,page707:'gear'});\n const t=linenName96(worn96(p));foldBack349();closeAll();")
unique690("active?'Clothes set aside · '+esc(linenName96(worn96(p)))", "empty776()?'Base model · Mosaic on':active?'Clothes set aside · '+esc(linenName96(worn96(p)))")
unique690('why=blocked349(),f=p.f,d=G.dress349,h=surroundings182(p);', 'why=blocked349(),f=p.f,d=G.dress349||{},h=surroundings182(p);')
unique690("${active?'Your outfit is folded and ready to put back on.'", "${empty776()?'Wear an outfit or individual pieces from your inventory.':active?'Your outfit is folded and ready to put back on.'")
unique690("${active?'Set aside':'Wearing'}</small><h3>${esc(linenName96(worn96(p)))}", "${empty776()?'Clothing layers':active?'Set aside':'Wearing'}</small><h3>${empty776()?'Base model':esc(linenName96(worn96(p)))}")
unique690("const note=p.bio.wet>45?'Wet fabric", "const note=base349()?'Base model · Mosaic on':!layers.length&&!p.base706?'Outfit still equipped':p.bio.wet>45?'Wet fabric")
unique690('Clothing layers <small>${items.length} worn</small>', "Clothing layers <small>${!items.length&&!p.base706&&!base349()?'Outfit on':items.length+' worn'}</small>")
unique690("equip('look','gear706:look',p.base706?'Separates':'Outfit')", "equip('look','gear706:look',p.base706&&!empty776()?'Separates':'Outfit')")
unique690("p.base706?(cuts727[equipped727(p).bottom?.k]?.name||'Waistband')", "empty776()?'On you':p.base706?(cuts727[equipped727(p).bottom?.k]?.name||'Waistband')")
unique690("timeFact('Clothing',esc(readWear706('look')?.name||'Base layer'))", "timeFact('Clothing',base349()?'Base model · Mosaic on':esc(readWear706('look')?.name||'Separates'))")
unique690('const base=fabric248(piece97(a,id),a.f.look);', 'const base=fabric248(piece97(a,id),a.f.look);\n if(arguments.length===1&&empty776(a))return {...base,warmth:0};')
unique690('if(a===p&&base349())return true;', 'if(a===p?base349():empty776(a))return true;')
