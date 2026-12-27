# Keep the number of every original style and every existing physical copy.
# The stored house set uses the normal wear, mending, sizing and drying rules.
edit(811,'!legacy&&i>=74','!legacy&&i>=74&&i<78')
edit(816,'const styleGoods={look:',"const robe245=wardrobe.length;wardrobe.push(['Cotton robe & lounge set','Unisex',38]);\nconst styleGoods={look:")
edit(790,'const heavy=[0,2,3,6,8,14,20,21,25,34,35,38,40,41,43,46,47,49,52,74,76]', 'const heavy=[0,2,3,6,8,14,20,21,25,34,35,38,40,41,43,46,47,49,52,74,76,78]')
after(1741,part('changing245.js'))
edit(1741," if(stale183(p)>.16)b+=", " if(spa)b+=layersLink245();\n if(stale183(p)>.16)b+=")
edit(1741,'function garment184(t){\n const [c,b,r]=t.colors;', '''function garment184(t){
 const [c,b,r]=t.colors;
 if(t.model===robe245)return `<svg class="hanger184" viewBox="0 0 52 56" aria-hidden="true"><path d="M18 3h16l14 8-2 23-8-1V19l3 33H11l3-33v14l-8 1-2-23Z" fill="${c}" stroke="#ffffff73" stroke-linejoin="round"/><path d="M20 4l6 12 6-12Z" fill="${b}"/><path d="M19 4l9 17M33 4 21 27l1 24M6 30h8m24 0h8" stroke="${r}" fill="none" stroke-width="2"/><path fill="${r}" d="M13 25h26v3H13zm9 2h3l4 11h-3z"/></svg>`;''')
edit(1741,"Choose a dry spare before washing this outfit.","Change into your robe or another dry outfit to wash this one.")
edit(1535,"${poseQuick(o)}${btn('Save outfit'", "${poseQuick(o)}${o.owned&&canDress245()?btn('Change clothes',()=>show('layers245'),'small',!!p.q.length,'shirt'):''}${btn('Save outfit'")
edit(1889,"if(f.k==='toilet')return otherDefaults(p.f)+'<small>Includes washing up after use.</small>';", """if(f.k==='toilet')return otherDefaults(p.f)+'<small>Includes washing up after use.</small>'+btn('Use only · wash hands separately',()=>queueFurn(roomFurniture().indexOf(f),'use',{manual245:true}),'fill',f.condition<=0,'clock');""")
edit(1889,"if(['mirror','sink','vanity'].includes(f.k))html+=groomLink();", "if(canDress245()&&(bath123(f.k)||['mirror','vanity'].includes(f.k)))html+=layersLink245(bath123(f.k)?f:null);\n if(['mirror','sink','vanity'].includes(f.k))html+=groomLink();")
edit(1927,"if(k==='toilet')washAfter(p,q);", """if(k==='toilet'&&!q.extra?.manual245)washAfter(p,q);
if(bath123(k)&&q.extra?.out245!=null)putOn245(q.extra.out245);""")
# Transitional layers only affect the render copy. An interrupted change never
# equips the robe or clears a stain. A toilet no longer creates a room divider.
section(1889,'function privacy123(m){','function towelRack123(m){',part('cloth245.js'))
section(1889,' if(wc){\n  f.shoes=a.f.shoes;', ' if(!bath||u<.116||u>.915)return;', ''' if(wc)return adjust245(a,f,m);
 if(bath&&u>.915&&q.extra?.out245!=null){
  const t=piece97(a,q.extra.out245)||q.extra.robe245;
  if(t&&!damp183(washPiece79(a,t.id)))paintItem96(f,'look',t)
 }
''')
edit(1889," else if(k==='toilet')privacy123(m);", " else if(k==='toilet')bathroom245(m);")
edit(1889,'relax||tieBack?{...styl}:styl','relax||tieBack||q.changing?{...styl}:styl')
edit(1889,' dress123(a,f,m,q);',''' dress123(a,f,m,q);
 if(!other&&q.changing&&q.kind==='styleUp'&&q.changing.copy96!==worn96(a))changeLayers245(a,f,m,q);
 else if(!other&&washing&&bath123(q.kind)&&m.f&&m.u>.135&&m.u<.906)folded245(a.f,m,true);''')
edit(1889,"if(q.kind==='styleUp')return v<.52?'Adjust outfit':'Check the fit';", "if(q.kind==='styleUp')return q.changing&&q.changing.copy96!==worn96(p)?v<.17?'Remove outerwear':v<.41?'Fold clothes':v<.63?'Base layers':v<.86?'Get dressed':'Check the fit':v<.52?'Adjust outfit':'Check the fit';")
edit(2554,'let dress=has(5,9,12,13,27,36,42,44,48,55,58)', 'let dress=has(5,9,12,13,27,36,42,44,48,55,58,78)')
edit(2554,'75:.426}[lk]', '75:.426,78:.383}[lk]')
edit(2554,'   if(has(15,25))box(','''   if(f.cuff245&&!region120?.loss)gather245(f,knee,foot,wide*thick);
   if(has(15,25))box(''')
edit(2554,'if(f.spa123)wrap123(f,hip,waist,wide,should,shoulder,seated);', "if(f.spa123||lk===robe245)wrap123(f,hip,waist,wide,should,shoulder,seated||lk===robe245);\n if(lk===robe245&&!simple)robeTrim245(f,waist,wide,seated);")
edit(286,'</style>',part('changing245.css')+'''
.layers245 .dressing245{padding:15px;border:1px solid #94aacc38;border-radius:15px}.layers245 .dressing245 .row184{display:flex;align-items:center;gap:14px}.layers245 .dressing245 .hanger184{flex:none;width:49px;height:54px;filter:drop-shadow(1px 5px 4px #0209155c)}.layers245 .row184>span{display:grid;gap:4px}.layers245 .row184 small{font-size:12px;color:#c9cddb;line-height:1.4}.layers245 .row184 strong{font-size:15px;line-height:1.3}.layers245 .move245{flex-wrap:wrap}
</style>''')