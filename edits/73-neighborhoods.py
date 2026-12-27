# Profiles are applied to existing parcels, not new entries in the door list.
# Population, deeds and custom home furniture continue to use their saved IDs.
after(790,part('profiles73.js'))
edit(790,'const fringeName=(i,j)=>j===-9?',"const fringeName=(i,j)=>i===-9&&j>=4&&j<=7?'Millhaven':i===-4&&j>=4?'Redwood Cut':i===-9&&(j===-6||j===-7)?'Arroyo Heights':j===-9?")
edit(1576,'const cityStyles={',"""const cityStyles={
 'Millhaven':['Freight depots & factory stores','#eaa869','#624d44',-9,5.6],
 'Redwood Cut':['Canal warehouses & worker housing','#92c5c3','#345357',-4,6.2],
 'Arroyo Heights':['Hillside pool homes','#91d4a3','#34594c',-9,-6.5],""")
edit(1496,"base*local*local*(.89+(l.seq%13)*.03)", "base*local*local*localRates73(area).land*(.89+(l.seq%13)*.03)")
edit(1496,"(use==='let'?.012:use==='shop'?.023:0)","(use==='let'?.012*localRates73(l.parcel.area).rent:use==='shop'?.023:0)")
edit(1654,'Math.round(rnd(88,169)+a.skills.social*2)',"Math.round((rnd(88,169)+a.skills.social*2)*wageArea73(d.work))")
edit(1496,'function catalogParcels(){','function catalogParcels(){\n applyRates73();')
edit(1496,'let body=titleHeader(l)+','let body=titleHeader(l)+addressInfo73(l)+')
edit(2198,'<p>${about}</p><h3>Recent reports</h3>','<p>${about}</p>${districtInfo73(name)}<h3>Recent reports</h3>')
edit(2198,'${places.filter(l=>publicStop(l)&&district(l.x,l.z)===name)', '${places.concat(worksites73(name)).filter(l=>publicStop(l)&&district(l.x,l.z)===name)')
edit(790,'function serviceSearch(l){return [',"function serviceSearch(l){return [l.style73||'',works73[l.id]?'warehouse industrial freight factory local shift work packing':'',")
edit(2179,"if(l.countyStyle)body+=countyHouseInfo(l);", "if(l.countyStyle)body+=countyHouseInfo(l);if(works73[l.id])body+=jobTile73(l,inside);")
edit(2453,'function buildingTone(x,z,l,c){','function buildingTone(x,z,l,c){\n if(l.extra&&!l.quick&&!l.court67){const accent=localColor73(l,x,z);if(accent)return accent}')
edit(2453,"if(l.parent67)return l.seq%2?", "if(l.style73&&['loft','residence'].includes(l.template))return roomTone73(l);if(l.parent67)return l.seq%2?")
after(2491,'blockStyle73(l,x,z,w,d,h,kind,face,c);')
before(2453,part('facades73.js'))
edit(1551,'<h2>Coastal weather</h2>','<h2>Neighborhoods</h2><p>On the map, open Districts to compare typical home prices, rents, pay and reported activity. Visit Millhaven’s freight businesses or Redwood Cut’s distribution floor to work a short shift. Arrive on foot during business hours. Your choices affect your pay.</p><h2>Coastal weather</h2>')
edit(286,'</style>',part('profiles73.css')+'\n</style>')