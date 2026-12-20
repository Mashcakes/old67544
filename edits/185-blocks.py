# Layer regional finishes onto the existing parcels. The grid generator's
# RNG, plot bounds, door, curb cut, road leg and address order stay intact.
before(2453,part('yards185.js'))
edit(2454,'if(l.extra&&l.i!==-9',"finish185(l,x,z,kind);\nif(l.extra&&l.i!==-9")
edit(2453,'function buildingTone(x,z,l,c){', '''function buildingTone(x,z,l,c){
 if(l.front185?.house)return l.front185.wall;''')
edit(790,"4.46,3.04,.097,'#898885'", "4.46,3.04,.097,l.front185?.door||'#898885'")
edit(790,"4.37,.048,.026,'#636462'", "4.37,.041,.026,l.front185?tint(l.front185.door,.68):'#636462'")
edit(2435,"const trim=['#46615a','#964c3e','#544659','#455676'][style],light=up?'#f0e0be':'#d5c2a6';", "const trim=l.front185?.trim||['#46615a','#964c3e','#544659','#455676'][style],light=l.front185?.sash||(up?'#f0e0be':'#d5c2a6');")
edit(2435,"fill=housing?['#673e36'", "fill=l.front185?.house?l.front185.trim:housing?['#673e36'")
edit(2435,"if(style%2){box(0,3.1", "if(style%2||l.front185?.gable){box(0,3.1")
edit(2491,'sideWall89(l,x,z,w,d,h,kind,c);','sideWall89(l,x,z,w,d,h,kind,c);if(l.front185)yard185(l,w,d,h,face,c,n,rows);')
# Draw trim only within the nearby cells, not into every distant city mesh.
before(2453,part('frontdoors185.js'))
edit(2772,'warningLights();activeCoast();','neighborhood185();warningLights();activeCoast();')
# The radar and full screen map use the same lot metadata as the mesh.
before(2200,part('parcels185.js'))
edit(2200,'quarterMap67(ctx,s,big,cx,cz,w/s);','quarterMap67(ctx,s,big,cx,cz,w/s);plots185(ctx,s,big,cx,cz,w/s);')
edit(2198,'if(mapPick?.parcel)focusOn(mapPick,3.5);',"if(mapPick?.front185?.house)focusOn(mapPick,5.6);else if(mapPick?.parcel)focusOn(mapPick,3.5);")
edit(2198,'function focusOn(l,zoom){','function focusOn(l,zoom=mapZoom||1){')
edit(2238,"if(l.chapter||l.north||l.villa||l.quick||l.court67)focusOn(l,5.3);", "if(l.front185?.house)focusOn(l,Math.max(mapZoom,5.6));else if(l.chapter||l.north||l.villa||l.quick||l.court67)focusOn(l,5.3);")
edit(2198,'let area=district(l.x,l.z);return `<br><small>${esc(area)}', 'let area=district(l.x,l.z);return `<br><small>${esc(area)}${address185(l)}')