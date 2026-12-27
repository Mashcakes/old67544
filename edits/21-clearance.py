# Keep lot IDs and the stream of seeded building dimensions unchanged.
# Move the interaction points with their landmarks (also for existing GPS pins).
after(790,"""const wingOffset=39.6,plazaParks=[L.park,L.ridge,L.southpark,L.courtyard];
for(const [l,s] of [[L.station,-1],[L.benchHall,1]]){l.u=wingOffset*s;l.x=center(l.i)+l.u;l.v=1}
for(const l of plazaParks){l.v=9.6;l.z=center(l.j)+l.v}""")
after(1091,"""for(const point of [g.pin,g.rideJob?.dest,...(g.task?.steps||[])]){
 const l=L[point?.id];if(!l)continue;
 if(plazaParks.includes(l)&&Math.hypot(point.x-l.x,point.z-center(l.j))<1||
    (l===L.station||l===L.benchHall)&&Math.abs(Math.abs(point.x-center(l.i))-34)<1&&Math.abs(point.z-l.z)<1)Object.assign(point,coords(l))
}
for(const id of g.house){
 const a=g.people[id];if(!a||a.lot||a.ride||a.ward)continue;
 const park=plazaParks.find(l=>Math.hypot(a.x-l.x,a.z-center(l.j))<6.3);
 if(park)Object.assign(a,coords(park))
}""")
edit(2188,'p.a=actual?.v<0?PI:0;', 'p.a=actual?.v<0&&actual!==L.glasshouse?PI:0;')
edit(2522,'building(x+t*34,z-21,14,20','building(x+t*wingOffset,z-21,13.2,20')
edit(2522,'box(x+t*10,.1,l.z-3,1.4,5,.95', 'propBounds(x+t*10,l.z-3,1.4,.95,5.1);box(x+t*10,.02,l.z-3,1.4,5.08,.95')
edit(2530,'for(let t=0;t<5;t++){let X=x-36+t*16','for(let offset of cargoRow){let X=x+offset')
edit(2531,'if(j===8){box','if(j===8){propBounds(x-38,z-33,2,2,28);box')
edit(2541,'tree3(X+9,z+zz*39','tree3(X+xx*14.5,z+zz*42.6')
edit(2543,'xx*43','xx*45.4')
edit(2485,'box(x,.05,Z+side*.7,4.1,.16,1.7','box(x,.015,Z+side*.7,4.1,.042,1.7')
# Use the striped parking bays rather than the sidewalk or two stalls at once.
edit(984,'L.office.z+11,PI*.78','L.office.z+10,PI')
edit(985,'L.office.x-9,L.office.z+12,-PI*.73','L.office.x-11,L.office.z+10,PI')
edit(986,'L.office.x-24,L.office.z+2,PI/2','L.office.x-23,L.office.z+10,PI')
edit(987,'L.taxi.z-5','L.taxi.z+8')
edit(988,'L.clinic.x+8,L.clinic.z+4','L.clinic.x+7,L.clinic.z+7')
edit(989,'L.post.z+4','L.post.z-8')
edit(991,'L.race.z-5','L.race.z+8')
edit(993,'L.office.x-5.5,L.office.z+9,-PI*.96','L.office.x-5,L.office.z+10,PI')
# Small props participate in the existing spatial grid, not the atlas building layer.
edit(2382,'solids.push(o)',"if(environment!=='scenery')solids.push(o)")
after(2443,"propBounds(x,z,.45,.45,h);")
after(2448,"propBounds(x,z,.44,.44,h*.74);")
after(2451,"propBounds(x,z,.19,.19,5.92);")
after(2510,"for(const [w,d] of [[11.9,4.1],[10.6,6.6],[8.55,8.55],[6.6,10.6],[4.1,11.9]])propBounds(x,z,w,d,.69);propBounds(x,z,.74,.74,3.4);")
line(2511,"const place=spacedScenery(x,z,true);for(let f=0;f<19;f++){const [X,Z]=place(r(9,42)*(f%2?1:-1),r(9,41)*(f%3?1:-1));tree3(X,Z,r(4,8),r)}")
line(2512,"for(let f of [-1,1])for(let a of [-1,1])streetBench(x+f*10,z+a*5,3,.7,a);")
line(2515,"const place=spacedScenery(x,z,false,ls.includes(L.boathouse));for(let n=0;n<5;n++){const [X,Z]=place(r(-40,40),r(-39,39));palm3(X,Z,r(6,10),r)}")
line(2516,"for(let n=0;n<4;n++){const [X,Z]=place(r(-33,32),r(-31,30));propBounds(X,Z,.135,.135,2.1);cylinder"+src[2515].split(';cylinder',1)[1])
# Keep returned pedestrians off the new scenery as well as the original buildings.
edit(2842,'if(!p.lot&&!car())Object.assign(p,freeFoot(p));',"for(const a of [...walkers,...people()])if(!a.lot&&!a.ride&&!a.gone&&!a.ward&&!a.dead&&!canStand(a,.31))Object.assign(a,freeFoot(a));")
# Entrance rings follow the available pavement. The wooden pier is above the sand.
edit(2554,'),y,f.height*scale);', '),y+(x>437&&onPier({x,z})?.163:0),f.height*scale);')
edit(2778,'ring(l.x,.085,l.z,1.7,.105,l.col,22,.8);ring(l.x,.09,l.z,1.93,.034,l.col,22,1)',"let tight=l.entry&&dist(l,l.entry)<1||l.id.startsWith('bus'),r=tight?1.04:1.7,y=onPier(l)?.244:.085;ring(l.x,y,l.z,r,.105,l.col,22,.8);ring(l.x,y+.005,l.z,r+.23,.034,l.col,22,1)")
edit(2780,'let r=G.task',"let l=L[target.id],deck=onPier(target)?.163:0,small=l&&(l.id.startsWith('bus')||l.entry&&dist(target,l.entry)<1);let r=small?1.07:deck?1.94:G.task")
edit(2780,'target.x,.108','target.x,deck+.108')
edit(2780,'target.x,.114','target.x,deck+.114')
# Do not display a building's hidden entrance through the back of another building.
after(2800,"if(!force&&!p.lot){const [x,y,z]=CAM.eye,n=Math.ceil(Math.hypot(q.x-x,q.z-z)/.62);for(let i=1;i<n;i++){const t=i/n;if(solid(mix(x,q.x,t),mix(z,q.z,t),0,mix(y,h,t)))return}}")
edit(2801,'y=a.y-ht','y=Math.max(2,a.y-ht)')
edit(2802,'abs(m.x-x)<(m.w+w)*.46&&abs(m.y-y)<ht*.8','abs(m.x-x)<(m.w+w)*.5+2&&m.y<y+ht+5&&m.y+m.h+5>y')
edit(2816,'places.filter(l=>dist(l,p)<45)', 'places.filter(l=>dist(l,p)<45&&(l.forecourt||!l.entry||dist(l,l.entry)<=7||dist(p,l.entry)>=21))')
edit(2215,"[2,1.61,'WESTGATE']", "[.45,3.06,'WESTGATE']")
edit(2215,"[7,2,'ORCHARD HILL']", "[6.03,2.02,'ORCHARD HILL']")
# Pin centers stay geographically exact. Only shrink neighboring markers at overview scale.
replace_section(2217,'for(let l of places)if(!l.forecourt',"if(big&&mapGroup==='reports')reportDots", """const stops=places.filter(l=>publicStop(l)&&(!big||mapGroup!=='outer'&&(mapVisible(l)||l.id===mapPick?.id)&&(!l.campus||l.id==='college'||mapGroup==='campus'||mapZoom>=2.2||mapPick===l)));
if(big)mapTransform.stops=stops;
for(const l of stops)if(!l.forecourt)dot(l,l.col,big?pinSize(l,stops,s,12):9,l.symbol);""")
edit(2217,"for(const l of fuelStops)if(!big||mapGroup!=='outer'&&(mapVisible(l)||l===mapPick))drawPumpDot(ctx,X,l,big);", "for(const l of stops)if(l.forecourt)drawPumpDot(ctx,X,l,big,big?pinSize(l,stops,s,13):10);")
edit(2222,"dot(mapPick,'#fff4cf',16,", "dot(mapPick,'#fff4cf',stops.includes(mapPick)?pinSize(mapPick,stops,s,16):16,")
edit(2234,':places.filter(mapVisible)).sort', ':m.stops.slice()).sort')
edit(2234,'16:18/Math.min(2.6,mapZoom)', '16:Math.max(15/m.s,18/Math.min(2.6,mapZoom))')
# Reuse the fitted hair in world, salon, character creation and vehicle views.
edit(801,"'Beard'","'Brushed back'")
setlines(2601,2614,'hair3(f,Y,sw,simple);')
edit(2742,'let tall=f.hair===12||f.hair===14;', 'let tall=hairRise(f)>.3;')
before(2800,"if(q.f?.height&&!q.down)h=Math.max(h,(1.59+hairRise(q.f))*q.f.height+.2+(onPier(q)?.163:0)-(q.seated?.39:0)+(q.platform||0));")
