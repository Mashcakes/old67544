# Equip the same copy the wardrobe, dye shop, wear and wash cycles already
# own. An unworn garment has a location; its pockets travel with that copy.
before(2423,part('gear706.js'))
unique690('a.f=profile(v.f||v.profile||a.f);a.lot=', 'a.f=profile(v.f||v.profile||a.f);if(v.base706===true)a.base706=true;a.lot=')
unique690('function pocketSize(f){', 'function pocketSize(f){\n if(typeof p!==\'undefined\'&&p?.f===f&&p.base706)return 1;')
unique690('const careLook=(a,f=a.f)=>rememberActor(a,', 'const careLook=(a,f=baseLayer706(a))=>rememberActor(a,')
unique690('const chosen=match96(editModel,\'look\');if(chosen?.id!==worn96(p)', '''const denied706=farWear706(editModel);if(denied706)return toast(denied706);
 const chosen=match96(editModel,'look');if(chosen?.id!==worn96(p)''')
unique690('if(!hair&&!styleKeys.some(k=>', 'if(!p.base706&&!hair&&!styleKeys.some(k=>')
unique690('if(changed183||!service)foldBack349();for(const k of styleKeys)', 'if(changed183||!service){foldBack349();changed706(f)}for(const k of styleKeys)')
unique690(" hangOld183(p);paintItem96(p.f,'look',t);", " const reach706=farWear706({...p.f,look:t.model,copy96:t.id});if(reach706)return toast(reach706);hangOld183(p);changed706({...p.f,look:t.model,copy96:t.id});paintItem96(p.f,'look',t);")
# Books, clothing, hardware, charge cards and keys share the same storage
# endpoints. Keep the existing totals for shopping and lending authoritative.
unique690("const printLoad363=()=>Object.values(G?.leaf363?.[p?.id]?.entries||{}).filter(e=>e.loan?.print).length;", "const printLoad363=()=>Object.entries(G?.leaf363?.[p?.id]?.entries||{}).filter(([k,e])=>e.loan?.print&&printHere706(k)).length;")
unique690('const printed=!!l?.print||!!desk363();', 'const printed=!!l?.print&&printHere706(b.key)||!!desk363();')
unique690('if(!e?.loan||e.loan.print&&!desk)return false;\n  delete e.loan', '''if(!e?.loan||e.loan.print&&(!desk||!printHere706(k)))return false;
  if(e.loan.print){const copy=print706(k);if(copy)drop652(copy)}delete e.loan''')
unique690('bag===G?.inv&&G.modern&&p?load300()+printLoad363():0', 'bag===G?.inv&&G.modern&&p?load300()+printLoad363()+bulk706():0')
unique690('bagTypes[G.carry.wear].space-load300()-printLoad363()', 'bagTypes[G.carry.wear].space-load300()-printLoad363()-bulk706()')
unique690("if(a.type==='cash')return 0;\n if(a.q?.t==='gun')", "if(a.type==='cash')return 0;\n if(a.q?.t==='piece706')return pieceSize706(a.q);\n if(a.q?.t==='gun')")
unique690('for(const q of s.objs||[])if(q.at===k&&q.t!==\'furn\')n+=space699({q});', "for(const q of s.objs||[])if(q.at===k&&q.t!=='furn')n+=space699({q});\n for(const t of G.places550?.spots||[])if(t.holder706===k&&t.pack)n+=bagSize706(t);")
unique690("const weigh652=o=>small664(o)?", "const weigh652=o=>o.t==='piece706'?pieceWeight706(o):o.t==='print706'?1.2:small664(o)?")
unique690("const real651=key=>key==='shelf'||", "const real651=key=>key.startsWith('lining:')?!!coat706(key):key==='shelf'||")
unique690('function where651(key){', '''function where651(key){
 if(key.startsWith('lining:'))return 'In the pockets of '+esc(pieceName706(coat706(key)));''')
unique690("const key651=m=>!m?'':m.id.startsWith('bench:')", "const key651=m=>!m?'':m.coat706?m.id:m.id.startsWith('bench:')")
unique690('function name652(o){', '''function name652(o){
 if(o.t==='piece706')return pieceName706(o);
 if(o.t==='print706')return edition363(o.k).title;''')
unique690("const icon652=o=>({id:'file'", "const icon652=o=>({piece706:'shirt',print706:'book',id:'file'")
unique690("const sub652=o=>o.t==='wallet'?", "const sub652=o=>o.t==='piece706'?pieceInfo706(o):o.t==='print706'?'Library copy · 1 L · Due '+short227(item363(o.k)?.loan?.due||G.day):o.t==='wallet'?")
unique690("if(!ref)return null;if(ref.startsWith('unit699:'))", "if(!ref)return null;if(ref.startsWith('gear706:'))return readWear706(ref.slice(8));if(ref.startsWith('parcel706:'))return parcel706(o,ref);if(ref.startsWith('unit699:'))")
unique690("if(toBox&&!m)return no('Nothing in reach to put this in.');", """if(toBox&&!m)return no('Nothing in reach to put this in.');
 if(transfer706(o,a,dest,m,no))return;""")
unique690("if(!['pocket','bag'].includes(t))return no('It goes in a pocket or the bag.');\n  if(t==='bag'", "if(!['pocket','bag','hand'].includes(t))return no('Choose a hand, a pocket or your bag.');\n  if(t==='bag'")
unique690("if(!toBox&&!['pocket','bag'].includes(t))return no('It goes in a pocket or the bag.');", "if(!toBox&&!['pocket','bag','hand'].includes(t))return no('Choose a hand, a pocket or your bag.');")
unique690("else{if(!['pocket','bag'].includes(t))return no('It goes in a pocket or the bag.');", "else{if(!['pocket','bag','hand'].includes(t))return no('Choose a hand, a pocket or your bag.');")
unique690("if(a.box!==toBox){const list=sources550(o.car),me=list[0];n=Math.min(n,a.box?allowance550(m,me,a.k):allowance550(me,m,a.k))}", "if(a.box!==toBox){const list=sources550(o.car),me=list[0];if(a.box&&t==='hand')me.cap+=liters(a.k)*n+Math.max(0,usedSpace(G.inv)-me.cap);n=Math.min(n,a.box?allowance550(m,me,a.k):allowance550(me,m,a.k))}")
unique690("let acts=['pack','packup','obj','worn','bagat','fix'].includes(a.type)?acts652(o,a,m):'';", "let acts=actions706(o,a,m)??(['pack','packup','obj','worn','bagat','fix'].includes(a.type)?acts652(o,a,m):'');")
unique690('tidy651();ensure652();const K=kit651();o.batch', 'tidy651();ensure652();stock706();const K=kit651();o.batch')
unique690("return t==='hand'&&!haul652()||t==='pocket'&&slotNo651(s)<pocketCount651()||t==='bag'&&bagRoom651()>0", "return t==='hand'&&!haul652()&&!held706(s)||t==='pocket'&&slotNo651(s)<pocketCount651()||t==='bag'&&G.carry.wear!=='none'")
unique690("if(K[t]!=='bag'&&!live651(K[t])||K[t]==='bag'&&!live651('bag:0'))", "if(!K[t].startsWith('hand:')&&K[t]!=='bag'&&!live651(K[t])||K[t]==='bag'&&!live651('bag:0'))")
unique690("if(a!=='wallet'&&a!=='hands'&&!live651(a==='bag'?'bag:0':a))", "if(a!=='wallet'&&a!=='hands'&&!a.startsWith('hand:')&&!live651(a==='bag'?'bag:0':a))")
# Bags are containers, not just a capacity buff. Keep contents together when
# setting one down or leaving it on a worktop, home shelf or in a trunk.
unique690(" if(load300()||printLoad363())return toast('Take the laptop, phones and library books out first.');", '')
unique690(" const d=G.modern.phones[id];if(K.phone==='bag'", " packDevices706(s,key);\n const d=G.modern.phones[id];if(K.phone==='bag'")
unique690('if(load300()>bagTypes[k].space)return;', 'if(load300()+printLoad363()+bulk706()>bagTypes[k].space)return;')
unique690('const spotNear550=t=>!t.fixed&&inReach550(t,2.28);', 'const spotNear550=t=>!t.fixed&&!t.holder706&&inReach550(t,2.28);')
unique690('if(!t?.pack||!spotNear550(t))return;', "if(!t?.pack||!(t.holder706?sources550().some(m=>key651(m)===t.holder706):spotNear550(t)))return;")
unique690("if(t.pack&&t.lot===p.lot&&dist(t,p)<32)", "if(t.pack&&!t.holder706&&t.lot===p.lot&&dist(t,p)<32)")
unique690("...(pack652?{pack:pack652,color:isColor(r.color)?r.color:''}:{})", "...(pack652?{pack:pack652,color:isColor(r.color)?r.color:'',holder706:holderKey706(r.holder706)}:{})")
unique690("cap:96,bin:{}});\n return list\n}\nfunction allowance550", "cap:96,bin:{}});\n reach706(list);return list\n}\nfunction allowance550")
unique690("if(!from||!to||from.id===to.id||from.bin===to.bin||!own(ITEMS,k)", "if(!from||!to||from.id===to.id||from.bin===to.bin||to.coat706&&liters(k)>1||!own(ITEMS,k)")
unique690("if(m.spot?.pack)out.push({ref:'packup:'", "if(key)for(const t of G.places550?.spots||[])if(t.pack&&t.holder706===key)out.push(bagParcel706(t));\n if(m.spot?.pack)out.push({ref:'packup:'")
unique690('if(mesh699(o,y,c)){tr();return}', 'if(mesh706(o,y)||mesh699(o,y,c)){tr();return}')
unique690("for(const id in s.port699)if(s.port699[id]===base+'1')group.push", "for(const t of G.places550?.spots||[])if(t.pack&&t.holder706===base+'1')group.push({t:'pack706',k:t.pack});\n for(const id in s.port699)if(s.port699[id]===base+'1')group.push")
# Save validation never trusts a name, a location or an arbitrary amount
# supplied by a UI control. Rejoin the rack by owner + slot + copy ID.
unique690("const at=v=>typeof v==='string'&&v.length<90&&(", "const at=v=>typeof v==='string'&&v.length<90&&(/^lining:[\\w@-]{1,40}$/.test(v)||")
unique690(':(wallet|bag|hands|pocket:[0-6])$', ':(wallet|bag|hands|hand:[lr]|pocket:[0-6])$')
unique690('for(const o of arr(raw.objs).slice(0,400))','for(const o of arr(raw.objs).slice(0,1600))')
unique690("else if(o.t==='junk'&&own(junk664,o.k))q.k=o.k;", """else if(o.t==='piece706'||o.t==='print706'){
   if(!restorePiece706(g,s,q,o))continue
  }else if(o.t==='junk'&&own(junk664,o.k))q.k=o.k;""")
unique690("k.length<80&&/^(shelf|car:", "k.length<80&&/^(lining:[\\w@-]{1,40}|shelf|car:")
unique690("place=(x,d)=>x==='bag'||slot(x)&&x.startsWith('pocket')?x:d", "place=(x,d)=>x==='bag'||slot(x)&&!x.startsWith('bag:')?x:d")
unique690("h+=clutterDebug699(o,quick);", "h+=gearDebug706(quick)+clutterDebug699(o,quick);")
unique690('inventory shelves surfaces clutter cloth mitt loose objects', 'inventory clothing shoes outfit equipment gear wear remove spatial grid pockets shelves surfaces clutter cloth mitt loose objects')
