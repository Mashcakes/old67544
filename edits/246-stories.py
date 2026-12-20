# Each row of upper windows belongs to the same deed. Don't promote a
# landing to a second GPS stop, business, job or street entrance.
before(1411,part('stories246.js'))
edit(1496,'function catalogParcels(){\n applyRates73();','function catalogParcels(){\n applyRates73();\n for(const l of Object.values(L))if(!l.parent67&&l.front185?.house)register246(l);')
edit(1975,',...flats199];',',...flats199,...porches246];')
edit(1975,'function layout186(plan,flip,finish){\n const rm=G.room,available=', 'function layout186(plan,flip,finish,rm=G.room){\n const available=')
edit(1975,"const issue=G.house.some(id=>load184(G.people[id])?.home)?", "const issue=rm!==G?.room?'':G.house.some(id=>load184(G.people[id])?.home)?")
edit(1496,"g.property.deeds[l.id]='house';g.visited=[l.id];", "g.property.deeds[l.id]='house';g.visited=[l.id];\n furnish246(g,l);")
edit(1845,'flip=l?.extra&&l.seq%2;', 'flip=l?.flip246??(l?.extra&&l.seq%2);')
edit(1845,' return publicRooms[lot]=fs', ' if(l?.parent67)restoreFixtures246(l,fs);\n return publicRooms[lot]=fs')
edit(1496,"return {deeds,home:deeds[v?.home]==='house'?v.home:'home'}", "return {deeds,home:deeds[v?.home]==='house'?v.home:'home',fixtures246:readFixtures246(deeds,v?.fixtures246)}")
edit(1496,'l.up67&&G.house.some(id=>G.people[id]?.lot===l.up67)', 'G.house.some(id=>L[G.people[id]?.lot]?.parent67===l.id)')
edit(1496,'delete G.property.deeds[l.id];', 'delete G.property.deeds[l.id];for(const id of l.floors246||[]){delete publicRooms[id];if(G.property.fixtures246)delete G.property.fixtures246[id]}')
edit(1576,"const publicStop=l=>!l?.campus||l.id==='college'||enrolled();", "const publicStop=l=>!l?.parent67&&(!l?.campus||l.id==='college'||enrolled());")
# Reuse the existing action clock, scene and access token in both directions.
section(1411,'function floorLink67(){','const canTour67=',part('stairs246.js'))
edit(789,"if(l.parent67)return 'Main floor';", "if(l.parent67)return l.level246>1?'Downstairs':'Main floor';")
edit(2999,"a.push(['v','Upstairs',stairs67])", "a.push(['v','Upstairs',up246])")
edit(1889,"if(q.live?.stairs67)return footPath(a,door,a.lot);", "if(q.live?.stairs67)return stairPath246(a);")
edit(1889,' if(!other&&q.floor102)return playPose102(a,q);',' if(!other&&q.floor102)return playPose102(a,q);\n if(!other&&q.live?.stairs67)return stairPose246(a,q);')
edit(1964,"btn('Leave',exitLot,'',false,'exit')+(p.lot===homeId()?", "(L[p.lot].parent67?btn('Downstairs',stairs67,'',!!p.q.length,'home'):btn('Leave',exitLot,'',false,'exit'))+(L[p.lot].parent67?btn('Floor plans',()=>openFloors246(L[p.lot]),'primary',false,'map'):p.lot===homeId()?")
# Only the main room is editable; fittings on other levels belong to their
# address. Meter them and keep their repairs when the player moves or reloads.
edit(1892,"p.lot===homeId()||holdsKey(p.lot)","residing246(p.lot)||holdsKey(p.lot)")
edit(1889,"if(!q.elapsed&&p.lot===homeId()&&!['repair'", "if(!q.elapsed&&residing246(p.lot)&&!['repair'")
edit(1889,"try{if(p.lot===homeId()&&q.option!=='repair'", "try{if(residing246(p.lot)&&q.option!=='repair'")
edit(1889,"else finishFurn(q,f);returnSeat244(q)", "else{finishFurn(q,f);if(q.where===p.lot&&L[p.lot]?.parent67&&ownerKey(L[p.lot]))keepFixture246(f)}returnSeat244(q)")
edit(1904,'home=p.lot===homeId()', 'home=residing246(p.lot)')
edit(1969,"${home?btn('Repair · 1 spare part'", "${home||L[p.lot].parent67&&ownerKey(L[p.lot])?btn('Repair · 1 spare part'")
edit(1969,"'spark')+btn('Move or sell'", "'spark')+(home?btn('Move or sell'")
edit(1969,"'fill',false,'build'):''}","'fill',false,'build'):''):''}")
edit(947,"function fault114(k){\n if(!p?.lot||p.lot!==homeId())return '';", "function fault114(k){\n if(!p?.lot||!residing246(p.lot))return '';")
edit(1963,"if(a.lot===homeId()&&!a.sleeping", "if(residing246(a.lot)&&!a.sleeping")
edit(1963,"a.q?.[0]?.kind!=='bed')home=true;", "!['bed','bed2'].includes(a.q?.[0]?.kind))home=true;")
# Address drawings and reversible relocation, without erasing custom builds.
after(1965,part('directory246.js'))
edit(1496,'titleHeader(l)+addressInfo73(l)+','titleHeader(l)+addressInfo73(l)+floorCard246(l)+')
edit(2179,'if(inside&&l.up67)body+=floorLink67();','if(inside&&l.up67)body+=floorLink67();else if(l.floors246&&(l.parcel||inside))body+=floorCard246(l);')
edit(1975,'body+=`<div class="layouts186">', '''const home=homeLot();if(home.match246!=null)body+=btn('Fit to '+esc(home.front185.name)+' frontage',()=>{Object.assign(o,{index:home.match246,flip:home.flip246,finish:true});redraw()},'fill',false,'home');
 body+=`<div class="layouts186">''')
edit(1551,'<h2>Living in the hills</h2>', '''<h2>Getting around a house</h2><p>Choose Floor plans in a property listing or All objects. Each tab shows the furniture on that level. Use the stairs inside, or press V to go up and E by the landing to go down. Only the main floor is editable. Moving keeps your furniture. In Build & Buy → Layouts, fit the room to the new frontage to preview a change before paying.</p><h2>Living in the hills</h2>''')
# The stair run is in a return outside the fixed editable grid. Respect the
# reserved center aisle, the home's actual garage side and the cutaway wall.
section(2493,'function landing67(l){','function estateMap67(',part('landing246.js'))
edit(2698,'box(0,0,s*d*.5,w,.22+(high?2.8:0),.15,col);', '''if(s===1&&L[p.lot].floors246?.length>1){
 const width=(w-1.61)/2;for(const side of [-1,1])box(side*(width+1.61)/2,0,d*.5,width,high?3.02:.22,.15,col)
}else box(0,0,s*d*.5,w,.22+(high?2.8:0),.15,col);''')
edit(2700,'if(s>0||!home&&theme', 'if(L[p.lot]?.parent67)windows246(L[p.lot],w,d,s);else if(s>0||!home&&theme')
edit(2705,"else if(wall104(-1)&&theme!=='theater'", "else if(!L[p.lot]?.parent67&&wall104(-1)&&theme!=='theater'")
edit(2693,':L[p.lot].room199?.[1]??th[1];',':L[p.lot].tiles246?.[j*11+i]??L[p.lot].room199?.[1]??th[1];')
edit(2689,"wall=a.shared?'#a09589':'#d7cec5'", "wall=a.shared?'#a09589':blend(homeLot().front185?.wall||'#d7cec5','#fff3e6',.61)")
edit(2689,"if(front){tr(0,d+.638,PI);doorSection216", "if(!a.shared&&back)gear246(homeLot(),w,d);\n if(front){tr(0,d+.638,PI);doorSection216")
edit(286,'</style>',part('stories246.css')+'\n</style>')