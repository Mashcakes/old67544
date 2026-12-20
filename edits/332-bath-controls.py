# Use the same Build, wardrobe and repair callbacks as the other appliances.
# Only plumbed fixtures use the mixer and cleaning controls.
before(1966, part('controls332.js'))
after(1968,'if(plumbing331(f))return panel332(f,o,d,home);')
edit(1965,"tile(FURN[f.k][7],objectName(f),hint+", "tile(FURN[f.k][7],fixtureName332(f),hint+")
edit(1741,"()=>show('layers245',{bath})", "()=>show('layers245',{bath,setup332:bath?prefs332(current()?.arg):null})")
edit(1741,"return queueFurn(idx,'use',{out245:id", "return queueFurn(idx,'use',{...o.setup332,out245:id")
edit(1741,"btn('Rewear current outfit',()=>queueFurn(roomFurniture().indexOf(o.bath))", "btn('Rewear current outfit',()=>queueFurn(roomFurniture().indexOf(o.bath),'use',o.setup332)")
edit(1889,"['mirror','sink','vanity','shower','stylist'].includes(f.k)","['mirror','sink','vanity','shower','shower2','stylist'].includes(f.k)")
edit(1889,"if(k==='toilet')return [[.721,.854]];", "if(k==='clean331')return [[.115,.22],[.67,.805]];\n if(k==='toilet')return [[.721,.854]];")
edit(1889,"case 'washer':case 'clean':case 'wall':", "case 'clean331':kind='wipe';tilt=(f.k==='sink'?.19:.49)*sit;roll=.072*beat*sit;break;\n case 'washer':case 'clean':case 'wall':")
edit(1889,"case 'wipe':elbow=", """case 'wipe':if(m?.action==='clean331'){
   const reach=m.f.k==='sink'?.992:m.f.k==='shower'?.69+.29*c:.564;
   hand=[s*.094+.18*b,reach,-.557-.097*c];elbow=[side*.295,reach+.213,-.234];prop='towel';break
  }
  elbow=""")
edit(1889,"if(q.kind==='sink')return v<.24?", "if(q.kind==='clean331')return v<.23?'Wet cloth':v<.669?'Scrub surfaces':v<.808?'Rinse':'Wipe dry';\n if(q.kind==='sink')return v<.24?")
edit(1889,"if(v.cycle?.item&&!G.inv[v.cycle.item])", "if(q.kind==='clean331'&&!dirty332(f))return 'Already clean.';\n if(v.cycle?.item&&!G.inv[v.cycle.item])")
edit(1889,'g.hot331=Math.max(0,warm331()-warm);useMeter114(0,litres);', '''g.hot331=Math.max(0,warm331()-warm);useMeter114(0,litres);
    if(q.kind!=='clean331')spot332(q,litres);''')
edit(1889,'const v=q.flow331,c=v?.cycle;if(!c)return base;', """const v=q.flow331,c=v?.cycle;if(!v)return base;
 const clean=cleanFactor332(q.station);
 if(!c)return base.hygiene?{...base,hygiene:Math.round(base.hygiene*clean)}:base;""")
edit(1889,'return {...c.effects,comfort:Math.round(c.effects.comfort*mix(', 'return {...c.effects,hygiene:Math.round(c.effects.hygiene*clean),comfort:Math.round(c.effects.comfort*clean*mix(')
# Residue follows a purchased fixture through storage, renovation and reload.
for n in [906,1042]:edit(n,'...machine218(f),','...machine218(f),...surface332(f),')
edit(1411,'...(k.endsWith(":lamp")?', '...(/:(toilet|shower2?|sink)$/.test(k)?[num(v[2],0,0,100)]:k.endsWith(":lamp")?')
edit(1411,"spec[fixtureId246(f)]=[f.condition,f.upgrade,...(f.k==='lamp'?", "spec[fixtureId246(f)]=[f.condition,f.upgrade,...(plumbing331(f)?[f.dirt332||0]:f.k==='lamp'?")
edit(1411,"[f.condition,f.upgrade]=v;if(f.k==='lamp')", "[f.condition,f.upgrade]=v;if(plumbing331(f))f.dirt332=v[2]||0;else if(f.k==='lamp')")
edit(2652,"if(!f.prop&&k==='sink'){", "if(plumbing331(f))details332(f);\nif(!f.prop&&k==='sink'){")
edit(1551,'Warm water recovers while the power is on.', 'Warm water recovers while the power is on. The exhaust fan dries the air for 45 city minutes. Wipe down fixtures when residue builds up. This is separate from repairing a broken fixture.')
edit(286,'</style>',part('controls332.css')+'\n</style>')
