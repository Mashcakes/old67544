# Medical treatment isn't a permanent change of address. Discharged walkers
# rejoin their existing sidewalk, and only the named patients use the door.
before(2423,part('outpatient76.js'))
edit(2423,'if(!r.foot||a.dead||a.gone)return;', 'if(!r.foot||a.dead||a.gone)return;\n if(clinicLoop76(r.foot)){if(a.witnessKey)returnWalk76(a);if(r.foot[7])a.atRest=a.gone=true;delete r.foot;return}')
edit(2423,'if(a.wid!=null||a.witnessKey){a.gone=false;delete G.local.custody[a.wid];delete G.casualties[a.wid];a.hp=r?.well||78;', '''if(a.wid!=null||a.witnessKey){a.gone=false;delete G.local.custody[a.wid];delete G.casualties[a.wid];a.hp=r?.well||78;
  if(where==='clinic'){returnWalk76(a);return}''')
edit(2423,"a.flavor='Just released';Object.assign(a,freeFoot(L[where].entry||L[where]))", "a.flavor='Just released';Object.assign(a,where==='clinic'?dischargeDoor76(a):freeFoot(L[where].entry||L[where]))")
edit(2423,"a.motion=a.moving=0;a.seated=false;a.ride=0;a.path=a.target=null;", "crossers.delete(a);a.motion=a.moving=0;a.seated=false;a.ride=0;a.path=a.target=null;")
edit(1826,'weights@7,4 table@8,1 disco@2,5','weights@7,4 table@7,1 disco@2,5')
edit(1826,'disco@4,2 bed2@8,6 plant@10,6','disco@4,2 bed2@7,6 plant@10,6')
edit(1826,'stage@4,0 lens@0,0 speakers@8,0 tv@9,1','stage@4,0 lens@0,0 speakers@9,0 tv@9,1')
edit(1845,'bed@8,0 toilet@10,2 sink@10,3 phone@6,1','bed@8,1 toilet@10,2 sink@10,3 phone@6,1')
edit(1845,'washer@0,6 yoga@4,6 divider@7,0,1','washer@0,6 yoga@3,6 divider@7,0,1')
edit(1845,'bed@8,0 bed@8,5 sink@10,4,1','bed@8,0 bed@8,6 sink@10,4,1')
# Avoid object spreads of an entire profile on every step of every walker.
edit(2924,'let q={...a};q[k]=cl(a[k]+a.dir*sp*dt', 'let q={x:a.x,z:a.z};q[k]=cl(a[k]+a.dir*sp*dt')
# Markers are positioned at the door, not at a vehicle pickup anchor.
# Keep the original lot coordinates for routing, service windows and saves.
edit(2217,'!l.forecourt)dot(l,','!l.forecourt)dot(doorMark76(l),')
edit(2222,'dot(mapPick,','dot(doorMark76(mapPick),')
edit(2179,'const pins=stops.map(l=>{const [x,y]=X(l.x,l.z);', 'const pins=stops.map(l=>{const t=doorMark76(l),[x,y]=X(t.x,t.z);')
edit(2234,'.sort((a,b)=>dist(a,q)-dist(b,q))[0],under=', '.sort((a,b)=>dist(doorMark76(a),q)-dist(doorMark76(b),q))[0],under=')
edit(2234,'if(n&&dist(n,q)<(sportNames', 'if(n&&dist(doorMark76(n),q)<(sportNames')
edit(1576,'(dist(l,v)*s-3)', '(dist(doorMark76(l),doorMark76(v))*s-3)')
edit(1327,'if(G.pin)return{...G.pin,label:', 'if(G.pin)return{...G.pin,...(!car()&&L[G.pin.id]?coords(doorMark76(L[G.pin.id])):{}),label:')
edit(2985,'dist(p,G.pin)<4', 'dist(p,!car()&&L[G.pin.id]?doorMark76(L[G.pin.id]):G.pin)<4')
edit(2778,'for(let l of places)if(dist(l,p)<52', 'for(let l of places)if(doorMark76(l)===l&&dist(l,p)<52')
edit(2778,'(l.extra||dist(l,l.entry)>7)&&dist(p,l.entry)<34', '(l.extra||doorMark76(l)!==l)&&dist(p,l.entry)<48')
edit(2816,'(l.forecourt||!l.entry||dist(l,l.entry)<=7||dist(p,l.entry)>=21)', 'doorMark76(l)===l')
edit(2816,'(l.extra||dist(l,l.entry)>7)&&dist(p,l.entry)<21', '(l.extra||doorMark76(l)!==l)&&dist(p,l.entry)<(l.extra?21:45)')
edit(2816,":'Closed',()=>distanceToLot(p,l)<8?show('place',{id:l.id}):openMap(l.id),32)", ":'Closed',()=>distanceToLot(p,l)<8?show('place',{id:l.id}):openMap(l.id),l.extra?32:50)")
edit(2210,'if(big)drawTurf(ctx,s);','if(big)drawTurf(ctx,s);frontage76(ctx,s,big,cx,cz,w/s);')
edit(2179,'if(i<9)ctx.fillText((addresses','if(i<9&&(s>4.2||mod(i+j,2)===0))ctx.fillText((addresses')
edit(2179,'if(j<9){ctx.save();ctx.translate(x+streetSize', 'if(j<9&&(s>4.2||mod(i+j,2)===1)){ctx.save();ctx.translate(x+streetSize')
# The canopy columns used local offsets even when a previous wing left a
# transform. Reserve the middle path for the door instead of a parking bay.
edit(2522,'propBounds(x+t*10,l.z-3','tr();propBounds(x+t*10,l.z-3')
line(2525,"for(let side of [-1,1])for(let h=0;h<6;h++)flat(x+side*(2.5+h*5.48),.033,z+35,.1,8,'#ddd0b3');")
after(2526,"if(k==='H')mercyWalk76(l,x,z);")