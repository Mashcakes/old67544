# Only change the layers of the existing map. Reuse its world transform,
# pointer handling, markers, filter catalogue and GPS destination objects.
before(2200,part('atlas153.js'))
edit(2200,"mapBelt88(ctx,s,big,cx,cz,w/s);mapCircles89(ctx,s,big);mapStreet94(ctx,s,cx,cz,w/s);", "mapCircles89(ctx,s,big);mapStreet94(ctx,s,cx,cz,w/s);if(big)streetLayer153(ctx,s,cx,cz,w/s);mapBelt88(ctx,s,big,cx,cz,w/s);")
# The former generic labels were underneath the curved street overlays.
section(2179,' const streetSize=cl(8.8*ctx.canvas.width','\n}\nfunction avenueName(', '')
edit(2200,"ctx.strokeStyle='#89909a';ctx.lineWidth=big?2.4:1", "ctx.strokeStyle=big?'#92a6ae88':'#89909a';ctx.lineWidth=big?1.6:1")
edit(2200,"ctx.fillStyle='#4e565e';ctx.fillRect(WORLD_MIN", "ctx.fillStyle=big?'#50606d':'#4e565e';ctx.fillRect(WORLD_MIN")
edit(2200,"big&&mapGroup==='outer'?'#0e172f4a':'#252d39';for(let o of solids)", "big?mapGroup==='outer'?'#0e172f4a':s<.94?'#1a293647':'#24323d9d':'#252d39';if(!big||s>.76||mapGroup!=='all')for(let o of solids)")
edit(1576,"k==='R'?'#3f554f':k==='D'?'#384659':k==='I'?'#4b4650':'#484555'", "k==='R'?'#3a584f':k==='D'?'#364856':k==='I'?'#514b52':'#414959'")
edit(1576,"ctx.strokeStyle='#f5cd91a1';ctx.lineWidth=big?2.7/s:.8;", "if(!big){ctx.strokeStyle='#f5cd91a1';ctx.lineWidth=.8;")
edit(1576,'ctx.lineTo(road(n),428)}ctx.stroke();','ctx.lineTo(road(n),428)}ctx.stroke()}')
edit(2179,"'recreation'].includes(mapGroup);\n if(!themed&&s<1.51", "'recreation','all'].includes(mapGroup);\n if(!themed&&s<1.51")
edit(2179,"if(!mapVisible(l)||l.id!=='dealer'", "if(mapGroup==='all'&&placed.length>=8)break;\n  if(!mapVisible(l)||mapGroup!=='all'&&l.id!=='dealer'")
edit(2179,'Number(b.l===mapPick)-Number(a.l===mapPick)', 'Number(b.l===mapPick)-Number(a.l===mapPick)||(mapGroup===\'all\'?Math.hypot(a.x-w/2,a.y-h/2)-Math.hypot(b.x-w/2,b.y-h/2):0)')
edit(2179,'v+height/2<h&&\n   !pins.some', 'v+height/2<h&&(mapGroup!==\'all\'||u+sz/2<w-280||v+height/2<h-71)&&\n   !pins.some')
edit(2211,"ctx.lineJoin='round';if(big&&mapGroup==='transit135')", "ctx.lineJoin='round';if(big&&flowOn153())paintTraffic153(ctx,s,cx,cz,w/s);if(big&&mapGroup==='transit135')")
edit(2214,"if(big&&!atlasLayer()", "if(big&&mapGroup!=='all'&&!atlasLayer()")
edit(2217,'if(big)mapTransform.stops=stops;', '''const survey153=big&&mapGroup==='all';
if(big)mapTransform.stops=stops;
if(survey153)markers153(ctx,stops,X,w,s,g,base,dot);''')
edit(2217,'for(const l of stops)if(!l.forecourt)dot', 'if(!survey153)for(const l of stops)if(!l.forecourt)dot')
edit(2217,'for(const l of stops)if(l.forecourt)drawPumpDot','if(!survey153)for(const l of stops)if(l.forecourt)drawPumpDot')
edit(2217,"if(big&&!own(serviceFilters,mapGroup)","if(big&&!flowOn153()&&!own(serviceFilters,mapGroup)")
edit(2219,'if(big)labelLandmarks(ctx,X,stops,s,w,h);', 'if(big&&!mapTransform.groups153&&!flowOn153())labelLandmarks(ctx,X,stops,s,w,h);')
edit(2219,"if(a!==p&&!a.lot", "if((!survey153||mapZoom>2.6||G.house.includes(a.id))&&a!==p&&!a.lot")
edit(2222,'if(big&&mapPick&&!atlasLayer())dot', 'if(survey153)scale153(ctx,w,s);\nif(big&&mapPick&&!atlasLayer())dot')
edit(2222,"stops.includes(mapPick)?pinSize(mapPick,stops,s,16):16", "survey153?22:stops.includes(mapPick)?pinSize(mapPick,stops,s,16):16")
edit(2234,'if(selectMapLabel(m,q)||selectAtlas(q,m))return;', 'if(expand153(m,q)||selectMapLabel(m,q)||selectAtlas(q,m))return;')
edit(2238,"else if(mapZoom>1.4)focusOn(l,mapZoom);redraw", "else if(mapGroup==='all')focusOn(l,Math.max(3.25,mapZoom));else if(mapZoom>1.4)focusOn(l,mapZoom);redraw")
edit(2198,"mapGroup=permittedLayer(group)?group:'all';", "current().arg.flow153=false;mapGroup=permittedLayer(group)?group:'all';")
edit(2238,'</canvas><div class="actions">', '</canvas><div class="actions controls153">')
edit(2238,"mapOff={x:0,z:0};mapDraw($('bigmap'),true)},'small')}</div></div>", "mapOff={x:0,z:0};mapDraw($('bigmap'),true)},'small')}${trafficSwitch153(o)}</div></div>")
edit(2238,'<div>${selected}${!canTravel()', '<div>${flowKey153()}${selected}${!canTravel()')
edit(2238,'Choose a marker or tap a building to see its entrance. Zoom to see local addresses.', "${flowOn153()?'Tap a street or building to set a destination.':mapGroup==='all'?'Tap a number to zoom in, or choose a marker or building.':'Choose a marker or tap a building to see its entrance.'}")
edit(2238,"btn('Center on me',()=>{mapOff=", "btn('Center',()=>{mapOff=")
edit(2238,"tag(Math.round(routeLen(base,l))+' m','gold')", "tag(usDistance44(Math.round(routeLen(base,l))),'gold')")
edit(2238,"freeBays(a)+' open · '+Math.round(dist(a,base)):saleView()?money(a.parcel.price)+' · '+Math.round(dist(a,base)):mapGroup==='fuel'?unitLabel(a,electric(car()))+' · '+Math.round(routeLen(base,a)):Math.round(dist(a,base)))+'m'", "freeBays(a)+' open · ':saleView()?money(a.parcel.price)+' · ':mapGroup==='fuel'?unitLabel(a,electric(car()))+' · ':'')+usDistance44(Math.round(mapGroup==='fuel'?routeLen(base,a):dist(a,base)))")
edit(2408,"Math.round(dist(a,nxt))+'m'", "usDistance44(Math.round(dist(a,nxt)))")
# Overhead cross-street blades and U.S.-style rectangular speed plaques.
edit(2453,'// Opposing crosswalk with a buff', '''const cross=streetName153(i,j,d%2===1).toUpperCase();
  box(6.588,5.468,k,2.57,.642,.077,'#e4ede3');box(6.588,5.507,k+.049,2.49,.565,.046,'#166452');
  facadeType(6.588,5.79,k+.084,cross,2.34,.298,'#f2faed',.74);
  // Opposing crosswalk with a buff''')
section(2453,"box(0,1.65,0,1.074,1.28,.09,",'\n  tr();for(let a of [-1,1])', '''box(0,1.49,0,1.07,1.49,.084,'#e2e4df');box(0,1.534,.048,1.004,1.398,.035,'#272c31');box(0,1.564,.073,.943,1.337,.033,'#f5f2e8');
  facadeType(0,2.725,.108,'SPEED',.84,.191,'#242729',.21);facadeType(0,2.466,.108,'LIMIT',.763,.182,'#242729',.21);facadeType(0,1.985,.108,String(Math.round(localLimit(q)/1.609344)),.75,.57,'#242729',.15);''')
edit(286,'</style>',part('atlas153.css')+'\n</style>')