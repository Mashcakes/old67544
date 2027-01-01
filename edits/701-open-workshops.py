# Cut actual doorways in the two existing buildings. The player's vehicle is
# always the road entity. Only the inspection camera and preview materials change.
span695('let bay658=null,wait658=null;', 'const tabs658=', part('shops701.js')+'\n')
unique690('function renderBay658(){'+part('bay655.js').split('function renderBay658(){')[1], '')
unique690('addSolid(x,z,w,d,h);registerFace87(l,h,face);', '''if(l.id==='paint'||l.id==='service'){
 // Preserve the district generator's random stream for the next address.
 r(1.1,2.4);if(kind!=='I')for(let n=0;n<2*Math.floor((h-base)/3.3)*Math.max(2,Math.floor(w/4.3));n++)r();
 return workshop701(l,face)
}
addSolid(x,z,w,d,h);registerFace87(l,h,face);''')
unique690('for(let o of list)if(abs(o.x-x)<ex+o.w/2&&abs(o.z-z)<ez+o.d/2)', 'for(let o of list)if(!(o.gate701&&o.gap701>CAR[c.type].h+.18)&&abs(o.x-x)<ex+o.w/2&&abs(o.z-z)<ez+o.d/2)')
unique690('tick652();tick657();tick658();', 'tick652();tick657();tick658(dt);')
unique690('drawStationPrices();drawSignalLights();','drawStationPrices();drawSignalLights();draw701();')
unique690('function drive(c,dt,fw,lr){','function drive(c,dt,fw,lr){\n apron701(c,dt);')
unique690('let lock=(isOpenRide(c)?.47:.65)', 'apron701(c,0);let lock=(isOpenRide(c)?.47:.65)')
unique690("if(current()?.id==='bay658'&&bay658){renderBay658();return}","const inspection701=current()?.id==='bay658'&&!p.lot&&bay658?.c;\nif(inspection701)camera701(inspection701,bay658);")
unique690("if(!watching&&p.q[0]?.live?.fair297&&view298(p.q[0]))return;", "if(!watching&&!p.lot&&camMode!==1&&camera701(car()||p))return;\nif(!watching&&p.q[0]?.live?.fair297&&view298(p.q[0]))return;")
unique690('||(camMode===1&&!exchange||lens121?.seat237)&&v===c)continue;vehicle(v,simple58(v,46))}', '''||!inspection701&&(camMode===1&&!exchange||lens121?.seat237)&&v===c)continue;
 if(v===inspection701){const o=bay658.o||{};vehicle({...v,col:o.col||v.col,build:{...rig(v),wheel:o.rim??rig(v).wheel}},false)}
 else vehicle(v,simple58(v,46))}''')
unique690('if(c&&(camMode===1&&!exchange||lens121?.seat237)&&!watching&&!isOpenRide(c))insideCar62', 'if(!inspection701&&c&&(camMode===1&&!exchange||lens121?.seat237)&&!watching&&!isOpenRide(c))insideCar62')
unique690("const c=G.cars.find(a=>a.id===o.id);if(!c)return V.vehicles();\n if(!bay658||bay658.c!==c)bay658={c,yaw:-.62,pitch:.17,zoom:1,start:-99};", "const c=G.cars.find(a=>a.id===o.id);if(!c)return V.vehicles();\n if(!bay658||bay658.c!==c)bay658=view701(c);")
unique690("btn('Drive out',closeAll,'grow')+foot,'bay658'", "btn('Back to bay',closeAll,'grow')+foot,'bay658'")
unique690("names658[id][1]+' · '+money(G.cash)", "'Bay '+(lane701(c)?.lane||1)+' · '+names658[id][1]+' · '+money(G.cash)")
unique690("return p.lot?shops646.includes(p.lot)&&dist(outside(),c)<22:shops646.some(id=>dist(p,L[id].entry)<18)&&(p.ride===c.id||dist(p,c)<=13)", """const b=lane701(c);return !!b?.set&&serviceOpen(b.l)&&!p.lot&&(p.ride===c.id||dist(p,c)<=13)""")
unique690("'Bring the car up to the shop.'", "lane701(c)?.set?'The shop is closed.':'Drive through an open shutter and stop between the painted lines.'")
unique690("function atWorkshop(c){return shop647(c)||", "function atWorkshop(c){return shop647(c)||!inside701(c)&&")
unique690('function leftParked(c){','function leftParked(c){\n if(inside701(c)){delete parkingBook().parked[c.id];return}')
unique690('function enterLot(id,force=false,invited=false){',"function enterLot(id,force=false,invited=false){\n if(shops646.includes(id)&&!p.lot)return show('reception701',{id});")
unique690("add('car','Bring the car into the bay','Paint, wheels, parts and repairs',()=>open658(v658,'paint',true),!v658||isOpenRide(v658));add('tool','Service desk','Estimates, repairs and build sheet',openGarage,!c)","add('car',v658?'Inspect your car':'Garage bays',v658?'Finishes, parts and repairs':'Opening hours and where to park',()=>v658?open658(v658):show('reception701',{id}));add('tool','Service desk','Estimates, repairs and build sheet',openGarage,!v658)")
unique690("return panel('Tessa Respray','Service desk", "return panel(names658[shop658(c)][0],'Service desk")
unique690(' h+=debug700(c,quick);',' h+=debug700(c,quick)+debug701(c,quick);')
unique690('vehicle car modifications upgrades tuning', 'vehicle car modifications upgrades shop bay garage doors key ignition bypass work order repair tuning')
edit(286,'</style>',part('shops701.css')+'\n</style>')
