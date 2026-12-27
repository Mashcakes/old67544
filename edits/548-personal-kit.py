# Keep legacy locker keys. Existing purchases, crew stock, license terms and
# attempts still pass through the same gear and dispatch checks.
edit(1576,'// Fictional equipment cards. Effects are simple arcade actions; there are no\n// real-world models, injury ballistics, ammunition or component simulations.',part('kit548.js'))
edit(1576,"Prism pulse pistol',desc:'Amber pulse effect',col:'#ffa553'", "Graylock C9',desc:'Compact pistol · polymer frame',col:'#d8e3ee'")
edit(1576,"Halo ray gun',desc:'Twin rings of light',col:'#a6b4ff'", "Westbridge Six',desc:'Service revolver · satin steel',col:'#c9d2dc'")
edit(1576,"Ghost ray gun',desc:'Violet pulse effect',col:'#bb90fc'", "Rook K',desc:'Unregistered handgun',col:'#e7ac86'")
edit(1576," echo:{name:'Echo glove'", " marl:{name:'Marlowe Field 12',desc:'Sporting shotgun · walnut stock',col:'#f2c495',fee:630,tier:2,icon:'star'},\n ridge:{name:'Ridgeway Scout',desc:'Sporting rifle · trail finish',col:'#c1d9ba',fee:810,tier:2,icon:'star'},\n echo:{name:'Echo glove'")
edit(1576,'Includes sport gear and both licensed guns','Includes sport gear and licensed firearms')
edit(1576,' for(const k of regulated)out.stock[k]=', ' out.kit548=readKit548(v.kit548);\n for(const k of regulated)out.stock[k]=')
edit(1576,"f.stock[k]++;f.choice=k}","f.stock[k]++;if(parts548[k]){delete (f.kit548??={})[k];item548(k)}f.choice=k}")
edit(1576,'<p>${d.desc}</p><div class="flex">${btn(current?', '<p>${d.desc}</p>${rack548(k,false)}<div class="flex">${btn(current?')
edit(1576,'${d.desc} · ${papers[d.tier].name}</p><div class="flex">', '${d.desc} · ${papers[d.tier].name}</p>${rack548(k,true)}<div class="flex">')
edit(1576,'H toggles combat mode. Middle click makes a gesture without an attack. Drag to turn. Touch controls also have a Gesture button.', 'H to equip or holster. Tap or click to act. Reload from your kit or try again when empty. A reload takes time. Middle click or Gesture does not attack.')
edit(2413,"const pulse515=k=>k==='prism'||k==='halo'||k==='ghost';",'const pulse515=k=>own(parts548,k);')
edit(2413,'if(strike515||worldTime-(p.lastMove??-2)<.62)return;', 'if(strike515||worldTime-(p.lastMove??-2)<(parts548[k]?.pace||.62))return;\n if(parts548[k]&&!fire548(k))return;')
edit(2413," if(p.bio.stamina<5){toast('Catch your breath.');return}"," if(!parts548[k]&&p.bio.stamina<5){toast('Catch your breath.');return}")
edit(2413,'hit=nearestAhead(pulse?21:2.4,point);','hit=target548(k,point);')
edit(2413," Sound.play('swing');result515(k,hit)"," Sound.play(pulse?'shot548:'+k:'swing');result515(k,hit)")
edit(2413," if(k!=='fists')puff", " if(pulse)heard548();\n if(!pulse&&k!=='fists')puff")
edit(2413,"q.hp=cl(q.hp-4,0,100);q.braking=true;changeHeat(1,'Vehicle vandalism',{vehicle:q});Sound.play('action');return", "q.hp=cl(q.hp-(pulse?7:4),0,100);q.braking=true;if(pulse)vehicle548(q);else{changeHeat(1,'Vehicle vandalism',{vehicle:q});Sound.play('action')}return")
edit(2413,"hurtCivilian(q,pulse?25:k==='fists'?12:17)","hurtCivilian(q,pulse?parts548[k].impact:k==='fists'?12:17)")
edit(2413,"changeHeat(k==='fists'?1:2,item.slot!=null?", "changeHeat(pulse?3:k==='fists'?1:2,pulse?'Assault with a firearm':item.slot!=null?")
edit(2413,"}else if(pulse){stress(2);changeHeat(1,item.slot!=null?'Illegal equipment incident':'Public disturbance')}","}else if(pulse){stress(2);changeHeat(2,'Firearm discharge')}")
edit(2413," return worldTime-(p.lastMove??-2)<.34?'reach':'ready'", " if(parts548[armedWeapon()])return 'ready';\n return worldTime-(p.lastMove??-2)<.34?'reach':'ready'")
edit(2554,"if(armedWeapon()!=='fists')oval(elbow[0]", "if(!parts548[armedWeapon()]&&armedWeapon()!=='fists')oval(elbow[0]")
edit(2554,"  if(aid527)grip527(","  if(act==='ready'&&f===p?.f&&parts548[armedWeapon()])hold548(armedWeapon(),side,elbow,hand,should);\n  if(aid527)grip527(")
edit(701,"if(typeof k==='string'&&k.startsWith('pulse128:'))",part('kitAudio548.js')+"\nif(typeof k==='string'&&k.startsWith('pulse128:'))")
edit(2743,"!!focusInView(closeKit515()?2.4:14,null,!closeKit515())", "!!(parts548[armedWeapon()]?target548(armedWeapon()):focusInView(closeKit515()?2.4:14,null,!closeKit515()))")
edit(2743,"worldTime-(p.lastMove??-2)<.62||p.bio.stamina<5", "worldTime-(p.lastMove??-2)<(parts548[armedWeapon()]?.pace||.62)||!!busy548()||!parts548[armedWeapon()]&&p.bio.stamina<5")
edit(2985,'if(strike515||flinch515)advance515(dt);', 'if(strike515||flinch515)advance515(dt);if(reloading548)tick548();')
edit(3017,"esc(moves[armedWeapon()].name)+' · H'", "esc(moves[armedWeapon()].name)+ammo548()")
edit(2992,' const list=prompts498()||prompts0498();', ''' const list=prompts498()||prompts0498();
 if(p?.armed&&parts548[armedWeapon()]&&!p.q.length&&!playerStop()&&!dialogue&&!exchange&&!inFacility()&&!G.surrender&&!G.rideJob&&!swimming()){
  const k=armedWeapon(),t=item548(k);
  if(!busy548()&&t.reserve&&t.left<parts548[k].cap&&!(parts548[k].long&&car())){
   const at=list.findIndex(v=>v[0]==='r');
   if(at<0||list[at][1]==='Gear & licenses')return [['r','Reload',()=>reload548(k)],...list.filter((v,i)=>i!==at)]
  }
 }''')
edit(1475," patrol547:['Patrol'", " gear548:['Personal kit','star','Gear, permits & ammunition','firearm ammunition ammo gun pistol revolver rifle condition reload magazine firearm license inventory',kitDebug548],\n patrol547:['Patrol'")
edit(286,'</style>',part('kit548.css')+'\n</style>')
