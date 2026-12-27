# Bind the existing Build & Buy catalog to the actual occupied home floor.
# An upstairs room stays in fitted262. Don't swap the household's G.room,
# create a second inventory, or overwrite a work order by opening the menu.
before(1975,'''function room528(){
 if(!build?.upper528)return G.room;
 return G.property.fitted262?.[build.upper528]||build.original528
}
function saveRoom528(rm){
 const id=build.upper528;
 if(!id){G.room=rm;return}
 (G.property.fitted262??={})[id]=rm;
 if(G.property.fixtures246)delete G.property.fixtures246[id];
 delete publicRooms[id]
}
function desks528(){if(build.upper528)docks391(build.upper528,room528());else reconcile300()}
function visitBuild528(id){
 if(p.lot===id)return openBuild();
 if(residing246(p.lot))return climb246(id,openBuild);
 open262(id)
}
function layouts528(){
 const id=build.upper528;
 if(!id)return show('plans186');
 const site=L[id];show('plumb262',{floor262:id,layout391:name391(site)==='Study & guest room'?0:5,reflect391:+!!site.flip246})
}''')
line(1976,"if(!residing246(p.lot)){openMap(homeId());return}")
edit(1977,"residentSteps.clear();build={tab:","""const upper528=p.lot===homeId()?'':p.lot;
 if(upper528&&(!hasAccess(L[p.lot])||G.access?.forced||!['house','let'].includes(G.property.deeds[homeId()])))return toast('You need access to this home to build here.');
 const rm=upper528?survey262(upper528):G.room;
 const original528=upper528?{fs:rm.fs,stock:rm.stock,tiles:rm.tiles,wall:rm.wall,floor:rm.floor}:null;
 residentSteps.clear();build={upper528,original528,tab:""")
edit(1977,'floor:G.room.floor,wall:G.room.wall','floor:rm.floor,wall:rm.wall')
edit(1965,"'F',()=>open262(r.id),'fill',false,'build'", "'F',()=>visitBuild528(r.id),'fill',false,'build'")
edit(1968,'home=p.lot===homeId();','home=residing246(p.lot);')
for block528 in [1966,1969]:edit(block528,'openBuild();build.sel=o.i;redraw()', "openBuild();if(current()?.id==='build'){build.sel=o.i;redraw()}")
edit(3029,"p.lot===homeId()?' · <kbd>B</kbd> Build'", "residing246(p.lot)?' · <kbd>B</kbd> Build'")
edit(1475,'s=G.room.stock[b.stock],f=G.room.fs[b.sel]', 's=room528().stock[b.stock],f=room528().fs[b.sel]')
edit(1475,"hint=$('plan-hint'),fs=G.room.fs,b=build", "hint=$('plan-hint'),fs=room528().fs,b=build")
edit(1963,'const a=G.room.fs,pt=String.fromCharCode', 'const a=room528().fs,pt=String.fromCharCode')
edit(1579,"u.place300?.startsWith('desk:home:')", "u.place300?.startsWith('desk:'+(build?.upper528||'home')+':')")
edit(1979,'room:clone(G.room)','room:clone(room528())')
edit(1980,'buildUndo.push(buildSnap());','buildUndo.push(buildSnap());if(build.upper528)saveRoom528(room528());')
edit(1983,'G.room=s.room;', 'saveRoom528(s.room);')
edit(1985,'reconcile300();', 'desks528();const floor528=build.upper528||homeId();')
line(1986,'''for(let a of [...people(),...guests])if((a.lot===floor528||guests.includes(a))&&!stairs489.has(a)&&indoorBlocked(a.x,a.z,.29,floor528))Object.assign(a,spacedPoint(freeIndoor(a.x,a.z,floor528),floor528,a));''')
for block528 in [1989,1991,1994,1998,2007,2008,2011]:edit(block528,'G.room','room528()')
edit(2015,'rm.tiles.fill(-1)','rm.tiles.fill(b.upper528?b.floor:-1)')
edit(2015,"if(b.tab==='decor')html+=finishSamples303()", "if(b.tab==='decor'&&!b.upper528)html+=finishSamples303()")
edit(2016,"panel('Build & Buy',homeLot().n+", "panel('Build & Buy',floorLabel257(L[p.lot])+")
edit(2016,"btn('Layouts',()=>show('plans186')", "btn('Layouts',layouts528")
edit(2016,"entry:'Exterior',stock:", "...(b.upper528?{}:{entry:'Exterior'}),stock:")
edit(2016,"if(f.k==='desk')reconcile300();", "if(f.k==='desk')desks528();")
