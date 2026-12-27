# Garment history is keyed by owned copy, not the catalog look number.
# Legacy timer-only pieces, including fresh dyes, finish on the old clock.
before(1741,part('fabric183.js'))
edit(1741,'pieces[k]={use:num(t.use,0,0,96),spot:', 'pieces[k]={...readPiece183(t),use:num(t.use,0,0,96),spot:')
edit(1741,'function linenClock79(dt){','function linenClock79(dt,sleep=null){')
edit(1741,'const a=G.people[k];if(!a||a.dead||a.down)continue;\n  const z=recordOf(a),v=linen79(a)', '''const a=G.people[k];if(!a||a.dead)continue;
  tickRack183(a,dt);if(a.down)continue;
  const z=recordOf(a),v=linen79(a)''')
edit(2423,'unitClock(dt,sleep);linenClock79(dt);','unitClock(dt,sleep);linenClock79(dt,sleep);')
section(1741,'   const was=item.use;item.use=Math.min(96,','  }\n  if(!z||!periodToday(a)', '   soil183(a,item,dt,sleep===a);')
edit(1741,'const worn79=t=>!!(t&&(t.spot||t.use>=8));', 'const worn79=t=>!!(t&&(t.spot||t.use>=8||t.odor183>=30));')
section(1741,'function pieceLabel79(t){','function laundryLink79()', '''function pieceLabel79(t){
 if(damp183(t))return t?.track183==='line'&&airMix72()[2]>.14?'Rain on line':'Dry in '+spanLabel(Math.max(.016,t.until-now()));
 return t?.treated?'Treated · wash next':t?.spot?'Stained':t?.odor183>=65?'Musty':t?.use>=24||t?.odor183>=45?'Needs a wash':worn79(t)?'Worn':'Fresh'
}''')
edit(1741,"if(k==='conditioner')p.bio.wet=0;",'')
edit(1926,"{p.bio.wet=0;p.bio.exposure=", "{p.bio.exposure=")
edit(1496,"if(!shop&&!salon&&!atShelf()&&!(l?.dorm&&holdsKey(l.id)))return homeId();", "if(!shop&&!salon&&!inHome70()&&!(l?.dorm&&holdsKey(l.id))&&!(l?.template==='laundry'&&serviceOpen(l)))return homeId();")
edit(1535,"if(chosen&&washPiece79(p,chosen.id)?.until>now())", "if(chosen&&damp183(washPiece79(p,chosen.id)))")
edit(1535,'  for(const k of styleKeys)p.f[k]=clone(f[k]);','''  const changed183=worn96(p)!==(f.copy96??f.look);
  if(changed183)hangOld183(p);
  for(const k of styleKeys)p.f[k]=clone(f[k]);''')
edit(1535,"p.bio.wet=0;p.freshLookUntil=now()+8;advance(duration);if(!washPiece79(p,worn96(p))?.spot)moodlet('confident','A fresh new look.',5,33);", "advance(duration);if(changed183)freshLook183(p);")
edit(1535,'w?.spot||w?.until>now()', 'w?.spot||damp183(w)||soilLevel183(w)>.34')
edit(1535,'${wardrobeSpace(f)}${creation?',"${wardrobeSpace(f)}${creation||!match96(f,'look')?'':' '+pieceGuide183(match96(f,'look').id)}${creation?")
edit(816,'function outfitRemark(a,r){if(!(p.freshLookUntil', 'function outfitRemark(a,r){if(stale183(p)>.05||!(p.freshLookUntil')
edit(1115,"  if(b.wet>45)add(", "  const load183=stale183(a);if(load183>.2)add('uncomfortable','I need a clean change of clothes.',load183*34,'Clothing');\n  if(b.wet>45)add(")
edit(1654,'const variable=to.need?.hygiene<24?-6:0;', 'const variable=(to.need?.hygiene<24?-6:0)-stale183(to)*5;')
edit(1654,'const initial=r.trust;gain=Math.min(repeat?0:gain,', 'const initial=r.trust,wear183=d.phone?0:closeWear183(a);gain=Math.min(repeat?0:gain*(1-wear183*.29),')
edit(1654,"+(love&&!repeat&&gain?'  +'+love+' romance':'');", "+(love&&!repeat&&gain?'  +'+love+' romance':'')+(wear183>.38&&gain?' · Clothes need washing':'');")
edit(1654,'changeRel(a,gain,love);changeNeed({social:9,fun:4});', 'changeRel(a,gain*(1-closeWear183(a)*.29),love);changeNeed({social:9,fun:4});')
# Apply damp shading to the draw colors only. Do not mutate the swatch or
# allocate a new actor in the facial animation map.
edit(2554,' const skin=f.pal.skin,shirt=f.pal.shirt,pants=f.pal.pants,hair=', ''' const rain183=act==='preview'||f.spa123?0:cl((faceActors.get(f)?.bio?.wet||0)*.0037,0,.37);
 const skin=f.pal.skin,shirt=rain183?tint(f.pal.shirt,1-rain183):f.pal.shirt,pants=rain183?tint(f.pal.pants,1-rain183*.91):f.pal.pants,hair=''' )
edit(1837,'${climateLink182()}${televisionLink43()}','${climateLink182()}${laundryLink79()}${televisionLink43()}')
edit(1595,'${comfortLink182()}${p.lot?careShortcuts()', '${comfortLink182()}${laundryLink79()}${p.lot?careShortcuts()')
edit(1650," if(b.nutrition<30)return 'Meals", " if(stale183(p)>.34)return 'A wash is overdue. Changing into a clean spare helps with comfort, hygiene and close conversations.';\n if(b.nutrition<30)return 'Meals")
