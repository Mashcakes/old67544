# One block already reserved for foot traffic. No new parcel IDs, routing or
# collisions across either the long mews or the shortcut through its center.
edit(2453,'  flat(0,.054,0,15.7,5.83,\'#c2ab8b\');',"  flat(0,.054,0,15.7,5.83,'#c2ab8b');if(i===-4&&j===2)creekBed154(x,z);")
before(2453,part('beds154.js'))
edit(2179,'return {observed127:', '''return {basin154:num(v?.basin154,.36,0,1),cover154:num(v?.cover154,.51,.1,1),trapped154:num(v?.trapped154,0,0,1),
  yield154:int(v?.yield154,0,0,day),roots154:num(v?.roots154,0,0,(day+4)*24),share154:int(v?.share154,0,0,day),observed127:''')
edit(2179,' f.moisture=cl(f.moisture+', ''' // Retention depends on available capacity before rain. Dry days drain
 // the basin into the soil. This runs once per day in advanceBay86.
 const runoff=wet?.85:.022,held=Math.min(runoff,1-f.basin154);
 f.trapped154=held*f.cover154;f.basin154=cl(f.basin154+held-(wet?.137:.27),0,1);
 f.cover154=cl(f.cover154+(f.basin154<.09?-.039:.012),.1,1);
 v.waste=cl(v.waste-f.trapped154*.033,0,.96);
 f.moisture=cl(f.moisture+''')
edit(2179,'drawHabitat127(time);','drawHabitat127(time);if(L.creek154&&dist(p,L.creek154)<63)creekWater154();')
edit(790,"if(k==='recreation')return !!(l.green87", "if(k==='recreation')return !!(l.id==='creek154'||l.green87")
edit(790,"function serviceSearch(l){return", "function serviceSearch(l){if(l.id==='creek154')return 'community seed exchange gardening volunteer native plants food swap storm drain park';return")
edit(2179,' if(L[o.id]?.green87)'," if(o.id==='creek154')return creekPage154();\n if(L[o.id]?.green87)")
edit(2179,'body+=fieldNotes127(l,near);',"body+=fieldNotes127(l,near)+tile('pin','Creek Walk rain garden','Community stand · noon to 6 PM',()=>show('place',{id:'creek154'}));")
after(2179,part('creek154.js'))