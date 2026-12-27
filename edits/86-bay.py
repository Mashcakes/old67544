# Expand the simulation around the existing contour. Freshwater pools and
# the pier retain their separate collision, save and rescue behavior.
edit(790,'OUTER_LIMIT=507,SWIM_LINE=15,RESCUE_ZONE=30','OUTER_LIMIT=536,SWIM_LINE=44,RESCUE_ZONE=65')
edit(790,"[28,'#27687a'],[15,'#31888d'],[6,'#60a9a1']", "[62,'#27687a'],[SWIM_LINE,'#31888d'],[12,'#60a9a1']")
edit(790,'ctx.lineTo(465,465)', 'ctx.lineTo(WATER_EDGE+SWIM_LINE,WATER_EDGE+SWIM_LINE)')
edit(790,'for(let t=WORLD_MIN;t<=429;t+=4)draw(pt(t,SWIM_LINE)', 'for(let t=WORLD_MIN;t<450;t+=4)draw(surfBand(east,t,SWIM_LINE)')
edit(790,'air:tempNow(),water:Math.round(21+sin(G.day*.36)*1.3+sin((G.h-10)*PI/12)*1.7)', 'air:tempNow(),water:Math.round(20+solar85(now()-144).season*3.7+sin((G.h-10)*PI/12)*.62)')
edit(790,'${s.air}° air &nbsp; · &nbsp; ${s.water}° water','${usTemp44()} air &nbsp; · &nbsp; ${G.modern.miles===false?s.water+\'°C\':Math.round(s.water*1.8+32)+\'°F\'} water')
edit(790,'Stay inside the yellow buoys. Sharks patrol deeper water.', 'Yellow buoys · ${usDistance44(SWIM_LINE)} offshore. ${tide85().name}.')
edit(790,"()=>enterSurf(l),'',noSwim);", "()=>enterSurf(l),'',noSwim);body+=bayLink86(l);")
edit(790,"if(l.id==='boathouse'){\n  if(p.lot==='boathouse'", "if(!beach)body+=bayLink86(l);\n if(l.id==='boathouse'){\n  if(p.lot==='boathouse'")
edit(790,'function enterSurf(l){','function enterSurf(l,kit=\'swim\'){')
edit(790,'closeAll();coastalView(l);walkTarget=', 'closeAll();resetSurf();surf.kit=kit;surf.site=l.id;surf.tripAt=now();coastalView(l);walkTarget=')
edit(790,'shoreAt(alongCoast(l))+8);camPitch=.21;',"shoreAt(alongCoast(l))+(kit==='board'?21:kit==='tank'?14:8));camPitch=.21;")
edit(790,"()=>{pay(32,'Beach cleanup');", "()=>{restoreBay86(l);pay(32,'Beach cleanup');")
edit(790,'function rideHome(hurt,cause){\n if(surf.rescue)return;', 'function rideHome(hurt,cause){\n if(surf.rescue)return;\n surf.depth=surf.aim=0;surf.ride86=null;surf.kit=\'swim\';')
edit(790,'swimSites.find(id=>dist(p,L[id])<62)', 'swimSites.find(id=>dist(p,L[id])<83)')
edit(790,'if(surf.laps>8){wish(\'exercise\');',"if(surf.laps>8){recordExercise(surf.kit==='board'?'Surfing':surf.kit==='tank'?'Reef dive':'Ocean swim',cl(now()-(surf.tripAt??now()-.14),.04,3),Math.round(surf.laps*.31));wish('exercise');")
edit(790,"if(!surf.wet){surf.wet=true;hudTimer=0;toast('Yellow buoys", "if(!surf.wet){surf.tripAt??=now();surf.wet=true;hudTimer=0;if(!board86())toast('Yellow buoys")
edit(790,"e.elapsed>6.8", "e.elapsed>10")
edit(790,"Object.assign(a,freeFoot(localPoint(p,1.72,0)));a.a=angle(a,p)","a.a=angle(a,p)")
edit(790,'if(d<5.9){surf.deep=false;return}', "if(d<5.9){if(surf.ride86)land86(true);surf.deep=false;surf.depth=surf.aim=0;return}")
section(790,' const moving=surf.position&&dist(p,surf.position)', '\n}\nfunction coastHints', ' bayTick86(dt,d,b)')
edit(790,"if(swimming())return (surf.warning?'Shark activity · Return to shore':surf.returning?'Swimming back to shore':'Swimming · '+Math.ceil(SWIM_LINE-seaDistance(p))+' m inside the buoys')+' · '+Math.round(p.bio.stamina)+'% stamina';",'if(swimming())return waterTip86();')
section(790," return [['e',surf.returning?",'\n}\nfunction directSwim', ' return waterKeys86()')
edit(790,"function serviceSearch(l){return [", "function serviceSearch(l){return [swimSites.includes(l.id)?'ocean water surfboard surfing scuba dive free diving reef nature species tides bay swim beach buoy':'',")
edit(790,'Use the Swim ashore prompt to turn back.', 'Use Swim ashore to turn back. Bay activities at any of the three beaches include day rentals for surfing and scuba. Paddle out and press Catch wave as a white crest reaches the board. Steer with A and D. When swimming, Dive for a short breath dive, or descend farther with a tank. Locate moving animals, then use Observe to record them in your field notes. The air meter triggers an automatic ascent. Cleaning beaches helps nursery habitat; catches reduce the local fish population.')
edit(2049,'const hit=cl(Math.floor(Math.random()*2.5+skillTier', 'const hit=cl(Math.floor(Math.random()*(.75+1.82*bay86().fish)+skillTier')
edit(2049,"if(hit){addItem('fish',hit);", "if(hit){const c=bay86();c.fish=Math.max(.085,c.fish-.038*hit);addItem('fish',hit);")
after(2049,part('bay86.js'))
after(1027,'g.bay86=readBay86(raw.bay86,g.day);')
after(1188,'advanceBay86();')
# Replace only the repeated wakes/vessels and fin rows. Keep the rescue skiff.
section(2435,' const time=worldTime,rough=G.weather===\'Rain\',phase=rough?time*1.48:time;', ' const d=seaDistance(p);if(d>0){', ' const time=worldTime;surface86(time);')
edit(2435,'tr(q.x,q.z,a,.078+.095*sin(worldTime*1.7+n));disc', 'tr(q.x,q.z,a,.118+.095*sin(worldTime*1.7+n),.79+.059*mod(n,6));disc')
edit(2435,'tr(q.x,q.z,a,.027);let sway=', 'tr(q.x,q.z,a,.027-.75*(1-(q.up??1)));let sway=')
edit(2435,'function activeCoast(){',part('swell86.js')+'\n'+part('diving86.js')+'\nfunction activeCoast(){')
edit(2435,'shade=1+.018*sin(i*1.86+k*2);','shade=1+.018*sin((u+.5)*.085+k*.74)+.012*sin(u*.389+k*2);')
edit(2435,"'#25a0af','#248da8','#247e9d','#246e91','#226588'", "'#2caeb3','#259eae','#218ea3','#247f9d','#236d8b'")
edit(2766,'if(bout53()&&!watching)', 'if(!watching&&surf?.depth>.33&&!surf.rescue&&seaDistance(p)>4&&!p.ride)return diveRender86();if(bout53()&&!watching)')
edit(2795,'if(sea>0)humanoid(p.f,', "if(sea>0&&surf.kit==='board'&&swimming()&&!poolFor(p))drawBoard86();else if(sea>0)humanoid(p.f,")
edit(2554,"let swim=act==='swim';", "const diving=act==='dive86',riding=act==='surf86';let swim=act==='swim'||diving;")
edit(2554,'if(sportRig68){leanPose+=', '''if(riding){roll-=cl(surf.ride86?.drift||0,-1,1)*.18;leanPose=.158}
 if(diving)leanPose=1.07+.036*sin(phase);
 if(sportRig68){leanPose+=''' )
edit(2554,'if(sportRig68)runLeg68', '''if(riding){knee=[side*.182,.445,-.25-side*.091];foot=[side*.211,.095,-side*.178]}
  if(sportRig68)runLeg68''')
edit(2554,'if(sportRig68)playArm68', '''if(riding){elbow=[side*.49,1.22+side*.14,-.14];hand=[side*.741,1.14+side*.16+.15*sin(phase),-.32]}
  if(sportRig68)playArm68''')
edit(2554,'if(!swim&&!seated&&!fallen&&(preview', '''if(diving){
  box(0,1.534+bob,-.211,.359,.15,.066,'#213144');box(0,1.556+bob,-.246,.311,.093,.019,'#73bcca',.25);
  if(surf.kit==='tank'){
   cylinder(0,.791+bob,.264,.131,.61,'#ffb94d',10,.131,.17);cylinder(0,1.394+bob,.264,.131,.077,'#e8da9d',10,.047,.19);
   for(const k of [.88,1.264])cylinder(0,k+bob,.264,.138,.051,'#202f3e',10);
   link([0,1.43,.265],[.237,1.42,.05],.023,'#172d3b');link([.237,1.42,.05],[0,1.436,-.246],.023,'#172d3b')
  }
 }
 if(!riding&&!swim&&!seated&&!fallen&&(preview''')
edit(2745,'let c=car(),drop=', "if(surf.ride86)return camera({x:p.x,y:.91,z:p.z},p.a+.23,.196,6.32,1.76);\nlet c=car(),drop=")
edit(2962,"if(surf.rescue){rescueTick(dt)}else if(exchange)","if(surf.rescue){rescueTick(dt)}else if(surf.ride86&&!p.ride&&!p.lot){rideWave86(dt,lr)}else if(exchange)")
edit(2973,'if(inSurf())speed=swimmerSpeed(swimmingDepth(p),sprint);', "if(inSurf())speed=swimmerSpeed(swimmingDepth(p),sprint)*(surf.kit==='board'?1.31:surf.kit==='tank'?1.08:1);")
edit(2820,'rainSheet72(g,state);', 'rainSheet72(g,state);if(swimming()&&!poolFor(p)&&!surf.rescue)bayGauge86(g);')
edit(286,'</style>',part('bay86.css')+'\n</style>')