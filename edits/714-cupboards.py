# The upper cabinets already have a model and an on/off switch. Give each
# a third, separate compartment; pins 0 and 1 keep their existing meaning.
before(2423,part('entry714.js')+'\n'+part('cupboards714.js'))
unique690('function enterLot(id,force=false,invited=false){','function enterLot(id,force=false,invited=false,release714=false){')
unique690('if(id===homeId()&&!force&&!invited&&lockedOut652())', 'if(id===homeId()&&!force&&!invited&&!release714&&lockedOut652())')
unique690(" },pay?'Call locksmith · $95':'Wait 2 hours');", """ },pay?'Call locksmith · $95':'Wait 2 hours');
 if(current()?.id==='confirm'){current().arg.door714=homeLot();redraw(true)}""")
unique690("btn('Cancel',back)+btn(esc(o.label),o.fn,'primary'),'narrow','help');", "btn('Cancel',back)+(o.door714?btn('Attempt bypass',()=>doorGame714(o.door714,true),'',false,'key'):'')+btn(esc(o.label),o.fn,'primary'),'narrow','help');")
unique690("confirmBox('Force entry?',l.n+", "confirmBox('Attempt bypass?',l.n+")
unique690("()=>enterLot(l.id,true),'Force entry')", "()=>doorGame714(l,false),'Match pulses')")
unique690("btn('Force entry',()=>requestForce(l)","btn('Attempt bypass',()=>requestForce(l)")
unique690(' return furniture550[f.k]||(own(FURN,f.k)?[0,3]:[0,0])', ''' const caps=furniture550[f.k]||(own(FURN,f.k)?[0,3]:[0,0]);
 if(!upper714(f,loading))return caps;
 return [...caps,f.k==='fridge'?18:f.k==='sink'&&f.wc381?10:28]''')
# Validate third bins from both fixed objects and movable furniture.
unique690(r':\d{1,2}:[01]$/.test(r.fixed)',r':\d{1,2}:[012]$/.test(r.fixed)')
swap654(r'at\|[\w-]+\|\w+\|\d{1,2}\|\d{1,2}\|[01]',r'at\|[\w-]+\|\w+\|\d{1,2}\|\d{1,2}\|[012]',3)
unique690(' restore652(raw,s,g);s.closet711=', ''' restore652(raw,s,g);s.locks714=[...new Set(arr(raw.locks714).filter(k=>key(k)&&k.startsWith('at|')))].slice(0,96);s.closet711=''')
unique690("objectName(f)+' · '+(kind?'Surface':inside)+' '+where,icon:kind?'home':closet711(f)?'shirt':'box'", "kind===2?upperName714(f)+' · '+objectName(f)+' '+where:objectName(f)+' · '+(kind?'Surface':inside)+' '+where,icon:kind===1?'home':closet711(f)?'shirt':'box'")
unique690("(key.endsWith('|1')?', on top':', inside')", "(key.endsWith('|1')?', on top':key.endsWith('|2')?', upper cabinet':', inside')")
unique690("caps.forEach((cap,kind)=>{if(cap)fs.push(piece550(f,i,kind,cap))})", "caps.forEach((cap,kind)=>{if(cap&&!locked714(f,kind))fs.push(piece550(f,i,kind,cap))})")
unique690(' show(\'bag\',{box:intent.key})', """ const kind=Number(intent.key.split(':').pop());
 if(locked714(intent.f,kind))return unlock714(intent.f,kind);
 show('bag',{box:intent.key})""")
unique690("(i?'Surface':closet711(f)?'Wardrobe':'Storage')+' · '+volume550(m)+'/'+cap+' L'", "(locked714(f,i)?'Unlock '+compartment714(f,i):compartment714(f,i)+' · '+volume550(m)+'/'+cap+' L')")
unique690("!!p.q.length&&!seat244(),i?'home':'box')", "!!p.q.length&&!seat244(),locked714(f,i)?'key':i===1?'home':'box')")
unique690("${paths713(o,list)}\n <div class=\"bar707\">", "${paths713(o,list)}${lockedRows714()}\n <div class=\"bar707\">")
unique690("${wardrobe711(m)?closetActions711(o,m):''}","${wardrobe711(m)?closetActions711(o,m):''}${secureButton714(m)}")
unique690("()=>{buildRemember();f.bare217=!f.bare217;redraw(true)}", "()=>{if(!f.bare217&&occupied714(f,2))return toast('Empty and unlock the cabinet first.');buildRemember();f.bare217=!f.bare217;redraw(true)}")
unique690(" if(except>=0&&pinned217(fs[except]))", """ if(except>=0&&sealedFixture714(fs[except])){placementIssue='Unlock this piece before moving it.';return false}
 if(except>=0&&pinned217(fs[except]))""")
unique690("f&&b.tab!=='decor'&&!pinned217(f)?", "f&&b.tab!=='decor'&&!pinned217(f)&&!sealedFixture714(f)?")
unique690(" if(pinned217(f))return '<p>Unload this washer before moving it.</p>';", " if(sealedFixture714(f))return '<p>Unlock storage before moving this piece.</p>';\n if(pinned217(f))return '<p>Unload this washer before moving it.</p>';")
unique690("return group371('Nearby storage','Real containers", "return debug714()+group371('Nearby storage','Real containers")
unique690('glove box trunk boot cabin cargo shelves surfaces', 'glove box trunk boot cabin cargo lockers locked door key bypass cupboard cabinet shelves surfaces')
