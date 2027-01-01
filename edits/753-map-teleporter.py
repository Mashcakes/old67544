# Replace the one-district Debug panel. Borrow the actual city cartography,
# but not the phone's selected place, panning, GPS route or battery state.
before(2423,part('teleporter753.js'))
edit(286,'</style>',part('teleporter753.css')+'\n</style>')
unique690(" juniper553:['Juniper','map','Valley housing & county road','juniper cut road gps motor court community trailer park mesa palms dry creek larkspur row starter homes',debug553],\n",'')
for name in ['debug553','debug748']:
 i=next(i for i,s in enumerate(src) if 'function '+name+'(){' in s)
 a=src[i].index('function '+name+'(){');b=src[i].index('\n}',a)
 src[i]=src[i][:a]+src[i][b+2:]
unique690('const modules371={',"""const modules371={""")
unique690(" identity543:['Identity & voice'", """ teleport753:['Teleporter','map','Map, addresses & coordinates','teleport jump travel anywhere gps pin county map place destination location waypoint coordinates juniper valley homes',teleporter753],
 identity543:['Identity & voice'""")
unique690("['slots685','device','cycle687','mods688','hud689'].filter", "['teleport753','slots685','device','cycle687','mods688','hud689'].filter")
unique690(" const seek=$('seek371');if(!seek)return;", " const seek=$('seek371');if(!seek)return;\n if($('atlas753'))bind753(o);")
unique690("<h3>Location</h3>${select('Teleport destination'", "<h3>Location</h3>${action371(jump685(o,'teleport753','Open teleporter'))}${select('Teleport destination'")
unique690("if(scene)finishScene();forgetHello();closeAll();visitAt(l);banner(l.n,'Relocated · '+clock(G.h),1300)","travel753(point753(l),false)")
