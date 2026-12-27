# Work in location coordinates. The pier in particular already contributes
# its height in the actor marks; the street renderer mustn't add it twice.
edit(1580,'function cut200(m,c){',part('continuity223.js')+'\nfunction cut200(m,c){')
edit(2554,'y+(x>437&&onPier({x,z})?.163:0)+(act===\'rider\'||grade88||swim?0:walkHeight126(x,z,p&&x===p.x&&z===p.z&&under126(p))),f.height*scale);',"f.onScreen56?y:y+(x>437&&onPier({x,z})?.163:0)+(act==='rider'||grade88||swim?0:walkHeight126(x,z,p&&x===p.x&&z===p.z&&under126(p))),f.height*scale);")
edit(2554,'if(!pose&&y<.12&&!seated&&!swim&&y>=0)disc(', 'if(!f.onScreen56&&!pose&&y<.12&&!seated&&!swim&&y>=0)disc(')
edit(2554,'if(look213&&silverDraw207)neck213(look213,Y,f.height);', '''if(look213&&silverDraw207)neck213(look213,Y,f.height);
 else if(f.onScreen56?.sight223)turnHead223(f.onScreen56.sight223,x,z,y,Y,f.height);''')
edit(2597,'expressFace(f,Y,face);','if(f.onScreen56?.sight223)face.gaze+=f.onScreen56.sight223.gaze;expressFace(f,Y,face);')
edit(1580,'const mouth=spoken?Sound.mouth210(m,c,spoken[2]):null;', '''const mouth=i===c.i&&m.clock192?Sound.mouth210(m,c,spoken?.[2]??(m.clock192[c.beat+1]-m.clock192[c.beat])*m.seconds191*.88):null;''')
edit(1580,'f.onScreen56={mouth,prop111:a.prop111,', 'f.onScreen56={mouth,sight223:eyeline223(m,c,marks,i),prop111:a.prop111,')
edit(1580,'const k=d.power*(d.side===side?1:d.bold?.7:.18);','const k=d.power*(d.side===side?.87:d.bold?.44:.075)*(.61+.39*sin(PI*d.beat));')
edit(1580,"city('bus1',k?1.64:-.86,1.67,.038)", "k?city('bus1',8.24,1.29,PI):city('bus1',-.86,1.67,.038)")
edit(2421,'const count=Math.min(spots.length,(day?3:2)+Number(busyHour())*2+(b.unit%2));','const count=b.picture223?2:Math.min(spots.length,(day?3:2)+Number(busyHour())*2+(b.unit%2));')
edit(1580,"inside('walt',.09):front('gasPort',k?-3.6:.98)","inside('walt',-.35,1.25):{...front('gasPort',k?-1.8:1.23),z:L.gasPort.entry.z+5.29}")
edit(1580,' const assets=[];markers=[];tr();\n for(const chunk of chunks)', ' const assets=[];markers=[];tr();\n if(!opening&&!m.spot208)traffic223(m,q,s);\n for(const chunk of chunks)')
edit(1580,"}else if(q.id==='bus1'){", "}else if(q.id==='bus1'&&!s.act){")
edit(1580,"  a.reaction=c.emotion==='happy'", "  if(!m.lines)continuity223(m,s,a,i);\n  a.reaction=c.emotion==='happy'")
edit(1580,"else if(k==='radio'){box(x,Y", "else if(k==='snapshot223'){box(x,Y,z,.168,.19,.016,ivory);for(const i of [-1,1]){box(x,Y+.044,z+i*.009,.143,.134,.01,'#334964');box(x+.019,Y+.077,z+i*.015,.041,.082,.01,'#e4b286')}}\n else if(k==='radio'){box(x,Y")
edit(1580,"if(m.spot208){const a=furnPos(f);if(abs(a.x)<1.73", "if(!m.spot208&&crossMark223(f,q))continue;\n  if(m.spot208){const a=furnPos(f);if(abs(a.x)<1.73")
edit(1580,'disc(d*.252,.795,.052,.149,.149,\'#fff0cb\');cylinder(d*.35,.793,-.261,.076,.147,','disc(d*.324,.791,.097,.117,.117,\'#fff0cb\');cylinder(d*.164,.789,-.355,.067,.148,')
edit(1580,"   box(0,.788,-.305,.092,.19,.106,'#df5943');cylinder(0,.97,-.305,.038,.051,'#ece0cf',7)",'''   if(!m.lines&&m.id===2)pie223();
   else{box(0,.788,-.305,.092,.19,.106,'#df5943');cylinder(0,.97,-.305,.038,.051,'#ece0cf',7)}''')
# Safer lenses for short screens and mixed-height two shots. The room wall
# still bounds the dolly; widen the lens rather than moving through it.
edit(1580,'const f=cl(len*w*1.87/(abs(b.x-a.x)+.85),.91,s.first?1.88:2.13);', '''const f=cl(len*w*1.77/(abs(b.x-a.x)+.94),.64,s.first?1.88:2.13);''')
edit(1580,'cl(h*.55-(H<480?.121:.035),.78,1.13)', 'cl(h*.56+(portrait?-.122:0),.87,1.24)')
edit(1580,'d.height*.698,d.z,side*(Math.atan2(dx,dz)-.058),.105,len,2.39', 'd.height*.717,d.z,side*(Math.atan2(dx,dz)-.058),.105,len,Math.min(2.39,w*2.51)')
edit(1580,'head-len*(H<481?.261:tight?.322:.317)', 'head-len*(tight?.282:.264)')
# Don't reuse the last actor’s eye pose during a new shot, or the last
# actor's mouth envelope after scrubbing to a different line while paused.
edit(680,'if(held191()&&m.lip210!=null)return m.lip210;', 'if(held191()&&m.lip210!=null&&m.lipBeat223===c.beat)return m.lip210;m.lipBeat223=c.beat;')
edit(1580,'m.holdBeat194=null;m.lastFrame=undefined;', 'm.holdBeat194=null;m.lip210=null;m.lastFrame=undefined;')
