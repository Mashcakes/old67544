# A seat is a listener, not an emitter. Keep the exhaust behind the rear
# axle and the engine ahead of the dash as the listener looks around.
before(700,part('cabinAudio461.js'))
edit(719,'const d=driving?.id===c.id?driving:null,cabin=', 'const d=!G.rideJob&&driving?.id===c.id?driving:null,cabin=')
edit(719,"bank.block=tone439(bank,s.ev?'sine':'triangle',.073);", "bank.block=tone439(bank,s.ev?'sine':'triangle',.073);\n  if(!s.ev)bank.head461=tone439(bank,1.46,0,1.973);")
section(719,' if(!s.manual){\n  const factor=cabin?.67:1,pressure=', ' const rumble=road.rough?', ''' const cab=axis461(c,cabin);
 if(!s.manual)power461(rack,road,a,cab,cabin,t,reset);''')
edit(719,'road.side*.41-.15','cab.wheel')
edit(719,'road.wet*1115,road.hiss);','road.wet*1115,road.hiss,cab.tires);')
edit(719,'sin(t*3.1)*37,road.wind);','sin(t*3.1)*37,road.wind,cab.front*.44);')
edit(719,'cl((c.slip||0)*2.5,-.7,.7),.03','cl((c.slip||0)*2.5*cab.right+cab.tires,-.7,.7),.046')
edit(719,'if(!reset&&rack.gear&&a.gear!==rack.gear&&a.running&&!s.ev&&!s.manual&&v>2){','if(!reset&&rack.gear&&a.gear!==rack.gear&&a.running&&!s.ev&&!s.manual&&v>2&&t>(rack.latch461||0)){\n  rack.latch461=t+.28;')
edit(719,'brush221(253,.054,.118,-.08,0,69,.82,rack.out);brush221(553,.096,.13,.12,.02,0,.87,rack.out)', 'brush221(217,.036,.118,cab.front*.51,0,69,.82,rack.out);brush221(553,.069,.13,cab.front*.47,.017,0,.87,rack.out)')
edit(719,'const pan=c.hazards?0:blinking(c)*.26;click80=pulse;', 'const pan=cab.front*.66+(c.hazards?0:blinking(c)*.228*cab.right);click80=pulse;')
# A shut door removes road and intake brightness; nearby cars stay beyond
# the glass. Arrival time and obstruction of short sounds track the source.
section(700,' const cabin=personal&&camMode===1&&!isOpenRide(c),far=', ' const big=trail44(c)', ''' const cabin=personal&&camMode===1&&!isOpenRide(c),far=p.lot?.21:!personal&&near?camMode===1?.29:.62:1;
 const wall=personal||range<3?1:wall441({pos:ear},pos);
 const volume=personal?1:far*wall*cl(1-range/48,0,1)/(1+.006*range*range)*(watching?.72:1);
 const point=personal&&contact&&hit?.point435?sin(angle(near||p,pos)-camYaw):side;
 const track=personal?axis461(near||c,cabin):null;
 const front=k==='horn'||k==='start'||k==='off'||k==='select';
 const pan=personal?front?track.front:contact&&hit?.point435?point*.61:
   (k==='open'||k==='close')?track.right*side*.66+track.tail*(exchange?.rear454?.27:-.21):track.right*point*.47:sin(angle(ear,pos)-camYaw)*.85;
 const out=target440(personal),r=kitFor221().random;
 const tone=(f,g,len,delay=0,end=0,offset=0,q=.83)=>brush221(f*(end||personal?1:Math.sqrt(wall)/(1+range*.016)),g*volume,len,pan+offset,delay+range/343,end,q,out);''')
edit(700,"const scale=cabin?1:.64,dt=worldTime-r.geo;", "const scale=cabin?.93:.48,dt=worldTime-r.geo,axis=axis461(c,cabin);")
edit(700,'pass?712:878,scale*.087,.368,-a*.36','pass?712:878,scale*.072,.368,axis.front*.7-a*.29*axis.right')
edit(700,'pass?1081:1381,scale*.058,.287,a*.31,.131','pass?1081:1381,scale*.052,.287,axis.front*.7+a*.26*axis.right,.131')
edit(700,'hit(197,scale*.037,.081,-a*.31,0,101)', 'hit(197,scale*.027,.081,axis.front*.7-a*.21*axis.right,0,101)')
edit(700,'pan=road.side*.53;', 'pan=road.side*.53*cos(c.a-camYaw);')
edit(700,"if(r.speed440>1.45&&road.v<.48&&s.heavy&&c.braking", "if(road.v>1.45)r.rolling461=true;\n if(r.rolling461&&road.v<.48&&s.heavy&&c.braking")
edit(700,'r.speed440=road.v;\n if(distMoved', 'if(road.v<.48)r.rolling461=false;\n r.speed440=road.v;\n if(distMoved')
edit(700,"if(reset||dt<0||dt>.58||distMoved>13){r.wipe=null;", "if(reset||dt<0||dt>.58||distMoved>13){r.rolling461=false;r.wipe=null;")
