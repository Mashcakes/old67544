# Separates are unique things, not a second wardrobe. Keep the old numbered
# sets, shoe rack, linings, accessories, store till and fitting-room clock.
before(2423,part('layers727.js')+'\n'+part('counter727.js')+'\n'+part('fabric727.js'))
unique690('if(typeof p!==\'undefined\'&&p?.f===f&&p.base706)return 1;', "if(typeof p!=='undefined'&&p?.f===f&&p.base706)return pockets727(equipped727(p).bottom)||1;")
unique690('function layer182(a,id=worn96(a)){return fabric248(piece97(a,id),a.f.look)}', '''function layer182(a,id=worn96(a)){
 const base=fabric248(piece97(a,id),a.f.look);
 return arguments.length===1&&a===p&&!base349()?weather727(a,base):base
}''')
unique690('const s=things652(),rack=rack96();closetStock711(s,rack);', 'const s=things652(),rack=rack96();closetStock711(s,rack);stock727(s);')
unique690('restoreRadio384();', 'restoreRadio384();\nif(!watching)stock727(things652());')
unique690('G.active=id;p=G.people[id];G.points=residentCard().points;', 'G.active=id;p=G.people[id];stock727(things652());G.points=residentCard().points;')
unique690('const s=raw.slots651;if(!s)return;const w=s.wallets?.[id];', 'const s=raw.slots651;if(!s)return;s.kit727=arr(s.kit727).filter(v=>v!==id);const w=s.wallets?.[id];')
unique690('restore652(raw,s,g);s.locks714=', 'restore652(raw,s,g);s.kit727=arr(raw.kit727).filter(id=>g.house.includes(id)).slice(0,24);s.locks714=')
unique690('seen.has(o.id)||!at(o.at))continue;', "seen.has(o.id)||!at(o.at)&&!address727(o))continue;")
unique690("else if(o.t==='piece706'||o.t==='print706'){", "else if(o.t==='layer727'){if(!restore727(g,s,q,o))continue}\n  else if(o.t==='piece706'||o.t==='print706'){")
unique690(" if(q.k==='look'){\n  let space=7;", " if(q.k==='look')readLining727(q,o,7);\n return true\n}\nfunction readLining727(q,o,space){")
unique690(" }\n return true\n}\nfunction readWear706(k){","}\nfunction readWear706(k){")
unique690("v.t==='piece706'&&v.k==='look'&&lining706(v)===k", "(v.t==='piece706'&&v.k==='look'||pockets727(v))&&lining706(v)===k")
unique690("if(q.t==='piece706'&&q.k==='look'&&q.own===p.id&&(on652(q)||keys.has(q.at)))", "if((q.t==='piece706'&&q.k==='look'||pockets727(q)&&!worn727(q))&&q.own===p.id&&(on652(q)||keys.has(q.at)))")
unique690("const pocketCap706=q=>q.k==='look'?", "const pocketCap706=q=>pockets727(q)||(q.k==='look'?")
unique690("pocketSize({look:piece706(q)?.model}):0;", "pocketSize({look:piece706(q)?.model}):0);")
unique690('const pieceName706=q=>{const t=piece706(q);', "const pieceName706=q=>{if(q.t==='layer727')return cuts727[q.k].name;const t=piece706(q);")
unique690("move651(o,'obj:'+v.id,'wear706:look')", "move651(o,'obj:'+v.id,pockets727(v)?'wear706:bottom':'wear706:look')")
unique690("btn('Wear outfit',()=>{const v=m.coat706", "btn(pockets727(m.coat706)?'Wear bottoms':'Wear outfit',()=>{const v=m.coat706")
unique690("if(on652(o)){const a=spot652(o);if(a!=='wallet'", "if(on652(o)){if(worn727(o))continue;const a=spot652(o);if(a!=='wallet'")
unique690("if(o.t==='piece706')return pieceName706(o);", "if(o.t==='piece706'||o.t==='layer727')return pieceName706(o);")
unique690("const icon652=o=>({piece706:'shirt'", "const icon652=o=>({layer727:'shirt',piece706:'shirt'")
unique690('const sub652=o=>o.t===', "const sub652=o=>o.t==='layer727'?detail727(o):o.t===")
unique690('const weigh652=o=>o.t===', "const weigh652=o=>o.t==='layer727'?weight727(o):o.t===")
unique690("if(a.q?.t==='piece706')return pieceSize706(a.q);", "if(a.q?.t==='layer727')return bulk727(a.q);\n if(a.q?.t==='piece706')return pieceSize706(a.q);")
unique690(" if(q?.t==='gun'&&long664(q.k))return [1,3];", " if(q?.t==='layer727'){const n=cuts727[q.k].space;return n>2?[2,2]:n===2?[2,1]:[1,1]}\n if(q?.t==='gun'&&long664(q.k))return [1,3];")
unique690("function mesh706(q,y){", "function mesh706(q,y){\n if(q.t==='layer727'){folded727(q,y);return true}")
unique690("function icon707(a){", "function icon707(a){\n if(a.q?.t==='layer727')return icon727(a.q);")
# Moves from all sources go through the same validation as a pointer drop.
unique690(" if(put&&m?.coat706&&(a.type==='gear706'", """ if(q?.t==='layer727'&&(wear||worn727(q))){equip727(o,a,dest,m,no);return true}
 if(put&&m?.coat706&&(a.type==='gear706'""")
unique690("if(putting&&a.box&&m?.private)robbed662(m);\n if(look&&old)", """if(putting&&look&&!old){const plan=exchange727('look',item,a.box?m:null);if(plan.why)return no(plan.why);stow727(plan)}
 if(putting&&a.box&&m?.private)robbed662(m);
 if(look&&old)""")
unique690("  if(k==='look')delete p.base706;\n  if(v)", """  if(k==='look'){
   if(!old&&p.base706)stow727(exchange727('look',v,sources550().find(m=>at699(v||{},m)),true));
   delete p.base706
  }
  if(v)""")
unique690(" if(q.t==='piece706')return (q.k==='look'&&o.bath711?", " if(q.t==='layer727')return actions727(o,a,m,go,store,take,hand,openPocket);\n if(q.t==='piece706')return (q.k==='look'&&o.bath711?")
unique690("to.startsWith('wear706:')&&(a.q?.t==='piece706'||", "to.startsWith('wear706:')&&(a.q?.t==='layer727'||a.q?.t==='piece706'||")
unique690('function findWear711(o,slot){', "function findWear711(o,slot){\n if(own(slots727,slot))return find727(o,slot);")
unique690('${avatar707(o)}<h4 class="cap707">Hands', '${avatar707(o)}${grid727(o)}<h4 class="cap707">Hands')
unique690("p.base706?'Waistband':esc(wardrobe[p.f.look][0])", "p.base706?(cuts727[equipped727(p).bottom?.k]?.name||'Waistband'):esc(wardrobe[p.f.look][0])")
unique690("p.base706?'Base layer':'Outfit'", "p.base706?'Separates':'Outfit'")
unique690("(!G.rideJob?p.f:driverOf(c)).pal.skin", "(!G.rideJob&&equipped727(p).gloves?.c)||(!G.rideJob?p.f:driverOf(c)).pal.skin")
unique690("const slot=s=>slotType651(s)==='bag'&&s.includes(':')?", "const slot=s=>slotType651(s)==='wear727'?slots727[s.split(':')[1]]+' · Worn':slotType651(s)==='bag'&&s.includes(':')?")
unique690("quick('Reflow grids',reset,'bag'),btn('Find clothes'", "quick('Reflow grids',reset,'bag'),btn('Clothing layers',()=>show('bag',{layers727:true,page707:'gear'}),'small',inFacility(),'shirt'),btn('Find clothes'")
# Only apparel counters sell separates. Do not expose the tab at the salon,
# the pool, the creator, or a private wardrobe.
unique690("}:{clothes:'Try on',color:'Colors'},tab,v=>", "}:o.swimShop?{clothes:'Try on',color:'Colors'}:{clothes:'Try on',layers727:'Layers',color:'Colors'},tab,v=>")
unique690("if(!creation&&(o.salon712||o.motion709||o.swimShop))html='';", "if(!creation&&(o.salon712||o.motion709||o.swimShop))html='';\n if(!creation&&shopping727(o))return html+rail727(o);")
unique690("function order712(f,o,spare=false){", "function order712(f,o,spare=false){\n if(shopping727(o))return order727(o);")
unique690('function packPlan712(plan,wear,f){', "function packPlan712(plan,wear,f){\n if(plan.lines[0]?.k==='layer727')return pack727(plan.lines[0].q,wear);")
unique690('  if(wear&&k===\'look\'){\n   if((f.wear110', "  if(wear&&k==='look'){\n   for(const q of displaced727('look'))needs.push([cuts727[q.k].slot,cuts727[q.k].space]);\n   if((f.wear110")
unique690('function pay712(f,lines,where,wear){', "function pay712(f,lines,where,wear){\n if(lines[0]?.k==='layer727')return pay727(lines[0].q,where,wear);")
unique690("if(k==='look'){if(old)hangOld183(p);delete p.base706;foldBack349()}", "if(k==='look'){if(old)hangOld183(p);for(const q of displaced727('look'))q.at=me652(where[cuts727[q.k].slot]);refresh727();delete p.base706;foldBack349()}")
unique690('motion?previewBadge(f):salon?', 'shopping727(o)?esc(cuts727[sample727(o).k].name):motion?previewBadge(f):salon?')
unique690("sub,'',receipt,change+(spare?", "sub,'',receipt+(shopping727(o)?label727(o):''),change+(spare?")
unique690("if(wear&&p.q[0]?.kind==='styleUp')setChange336(p.q[0],f)", "if(wear&&p.q[0]?.kind==='styleUp')setChange336(p.q[0],shopping727(o)?{...p.f}:f)")
# Feed the same clothing stack to the avatar canvas, fitting room and city.
unique690('f,G.carry.wear,G.carry.colors,p.base706,!!base349()', 'f,G.carry.wear,G.carry.colors,p.base706,equipped727(p),!!base349()')
unique690("if(current().id==='look'&&salonOpen96())f=look241(f);", "if(current().id==='look'&&shopping727(current().arg))f=baseLayer706(p);else if(current().id==='look'&&salonOpen96())f=look241(f);")
unique690(" const rain183=act==='preview'||whole", " const clothes727=outfit727(f,act,pose,base334);\n const rain183=act==='preview'||whole")
unique690(" const skin=f.pal.skin,shirt=rain183?tint(f.pal.shirt,1-rain183):f.pal.shirt,pants=rain183?tint(f.pal.pants,1-rain183*.91):f.pal.pants,", " const fabricTop=clothes727?.shirt||f.pal.shirt,fabricLeg=clothes727?.pants||f.pal.pants;\n const skin=f.pal.skin,shirt=rain183?tint(fabricTop,1-rain183):fabricTop,pants=rain183?tint(fabricLeg,1-rain183*.91):fabricLeg,")
unique690("wide=frameWidth(f),lk=whole?null:f.look,has=", "wide=frameWidth(f),lk=whole?null:clothes727?.separate?-2:f.look,has=")
unique690(' if(base334){skirt=false;bare=whole', ''' if(clothes727?.separate){
  const k=clothes727.lower;skirt=k==='pleats'||k==='midi';bare=skirt||clothes727.short;if(skirt)hem=hip-(k==='midi'?.53:.294);
 }
 if(clothes727?.upper){sleeveless=clothes727.sleeves===0;light=clothes727.sleeves===1}
 if(base334){skirt=false;bare=whole''')
unique690("flatShoe=f.shoes===5,shorts=!base334&&has(", "flatShoe=f.shoes===5,shorts=clothes727?.short||!base334&&has(")
unique690('else if(shorts)link(start,[x0,knee[1]+.048,knee[2]],.127*wide,pants,.113*wide,7);', '''else if(shorts){
    const end=clothes727?.short?start.map((n,i)=>mix(i===1?hip+.033:n,knee[i],clothes727.length)):[x0,knee[1]+.048,knee[2]];
    link(start,end,.127*wide,pants,.113*wide,7)
   }''')
# Limit the privacy effect to the uncovered layer. Preserve the fitting-room
# curtain, full-cover action and the off-screen inventory camera independently.
unique690('const mask304=self349?level304(', 'const mask304=self349||clothes727?.coverBottom?level304(')
unique690('if(!whole&&pose?.cover285!==2)veil304=0;\n form.top148=true;const front=', '''if(!whole&&pose?.cover285!==2)veil304=clothes727?.coverTop?level304({x,y,z,privacy304:1}):0;
 form.top148=true;const front=''')
unique690('bodyEye108=false;sportRig68=null;tr();\n  if(glReady){gl.bindFramebuffer(gl.FRAMEBUFFER,lab.frame);', 'bodyEye108=false;sportRig68=null;block328=0;tr();\n  if(glReady){gl.bindFramebuffer(gl.FRAMEBUFFER,lab.frame);')
unique690("humanoid(f,0,0,PI+.135,0,0,0,1,'preview');renderMeshes([finishMesh(true)]);", "humanoid(f,0,0,PI+.135,0,0,0,1,'preview');renderMeshes([finishMesh(true)]);develop328();")
unique690('grade88,bodyEye108,sportRig68];\n exposing209=true;','grade88,bodyEye108,sportRig68,block328];\n exposing209=true;')
unique690('grade88,bodyEye108,sportRig68]=restore;', 'grade88,bodyEye108,sportRig68,block328]=restore;')
unique690("let thick=(!base334&&has(17,18,22,25,43,47,51)?1.12:1)*form.leg;", "let thick=(!base334&&has(17,18,22,25,43,47,51)?1.12:clothes727?.width||1)*form.leg;")
unique690('  if(visible726(region120,wrapping726,side<0?4:5)', '''  if(clothes727&&!region120?.loss)legs727(clothes727,side,x0,hip,knee,foot,wide,bare,high,shorts,skirt,simple);
  if(visible726(region120,wrapping726,side<0?4:5)''')
unique690(".084*wide,.065,.147,skin,8);", ".084*wide,.065,.147,clothes727?.socks?.c||skin,8);")
unique690(".082*wide,.038,.069,skin,7);", ".082*wide,.038,.069,clothes727?.socks?.c||skin,7);")
unique690('topColor=whole?skin:lk===17?', 'topColor=whole?skin:clothes727?.upper?clothes727.upper.c:lk===17?')
unique690('pleat=has(7,12,19,27,37,44,50,75)', "pleat=clothes727?.lower==='pleats'||has(7,12,19,27,37,44,50,75)")
unique690(' if(has(0,2,3,4,5,6,7,8,9,10,11,13,14,16,17,18,19,20,21,22,23,25,28,29)){', ''' if(clothes727?.upper)torso727(clothes727,wide,hip,waist,waistW,should,shoulder,seated,simple);
 else{
 if(has(0,2,3,4,5,6,7,8,9,10,11,13,14,16,17,18,19,20,21,22,23,25,28,29)){''')
unique690(' }\n veil304=0;\n if(!bodyEye108||f.onScreen56){', ''' }
 if(clothes727)trim727(clothes727,waist,should,waistW,wide,simple);
 }
 veil304=0;
 if(!bodyEye108||f.onScreen56){''')
unique690("  let sleeve=lk===0?", "  let sleeve=clothes727?.sleeve|| (lk===0?")
unique690("blend(shirt,'#c16b44',.38):lk===17?topColor:shirt;", "blend(shirt,'#c16b44',.38):lk===17?topColor:shirt);")
unique690('else hand148(hand,elbow,side,wide,skin);', 'else hand148(hand,elbow,side,wide,clothes727?.gloves?.c||skin);')
unique690('  if(has(0,11,23))link([xx,should-.05,-.078]', '''  if(clothes727&&!simple)arm727(clothes727,top,elbow,hand,wide,sleeveWidth);
  if(!clothes727?.upper&&has(0,11,23))link([xx,should-.05,-.078]''')
unique690('if(pose?.helmet)riderHelmet(f,Y,pose);else if(!kit568){', '''const hat727=!pose?.helmet&&!kit568&&clothes727?.head;
if(hat727)cap727(hat727,f,Y,pose,simple);else if(pose?.helmet)riderHelmet(f,Y,pose);else if(!kit568){''')
unique690('if(!simple&&!pose?.helmet&&!kit568&&f.hair!==-1)hairFinish', 'if(!simple&&!hat727&&!pose?.helmet&&!kit568&&f.hair!==-1)hairFinish')
edit(286,'</style>',part('layers727.css')+'\n</style>')
