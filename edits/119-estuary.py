# The last road is also the eastern seawall. Reserve it before baking the
# final river segment so neither the bed nor a reed occupies a traffic lane.
before(2453,part('estuary119.js'))
edit(2453,'b=i===8?457:road(i+1)-10.83','b=road(i+1)-10.83')
edit(2453,'tr();if(i>-8)crossing87(road(i),i);','tr();if(i>-8)crossing87(road(i),i);if(i===8)inlet119();')
edit(2453,"for(let x=road(-8)+11;x<454;x+=3)ctx.lineTo(x,riverZ87(x));", "for(let x=road(-8)+11;x<451;x+=3)ctx.lineTo(x,riverZ87(x));")
edit(2453,"if(big&&s>.65&&s<2.31)","mapInlet119(ctx,s);if(big&&s>.65&&s<2.31)")
edit(2435,'for(let i=0;i<5;i++){\n   const u=side*bayOffset(i);', 'for(let i=east&&!index?2:0;i<5;i++){\n   const u=side*bayOffset(i);')
edit(2435,'for(let i=-4;i<=4;i++)flat(0,-.023,i*1.6,3.3,.77', 'for(let i=-4;i<=4;i++)flat(east&&!index?-17.45:0,-.023,i*1.6,3.3,.77')
edit(2179,'x>451||abs(road(street(x))-x)<11.3','x>449||x>road(9)-10.9||abs(road(street(x))-x)<11.3')
# Keep the corner and jetty fixed. Change the contour, not just a painted
# band: wading, fishing, dry sand, routes, dive locations and buoys agree.
edit(790,'WATER_EDGE+(1.5*sin(t*.055)', 'WATER_EDGE+(2.38+1.5*sin(t*.055)')
edit(790,'let b=p.bio,east=eastSide(p),t=Math.min(443,alongCoast(p));', '''let b=p.bio,east=eastSide(p),t=Math.min(443,alongCoast(p));
 if(east&&abs(t-riverZ87(444.5))<15)t=riverZ87(444.5)+Math.sign(t-riverZ87(444.5)||1)*15;''')
edit(790,'let e=surf.rescue;if(p.ride||p.lot)', '''let e=surf.rescue;
 if(surf.fin){surf.fin.phase='away';watchFin119(dt,seaDistance(p),eastSide(p))}
 if(p.ride||p.lot)''')
edit(2435,'const tide=tide85();tr();','const tide=tide85();inletFlow119(time,tide);tr();')
edit(790,'Yellow buoys · ${usDistance44(SWIM_LINE)} offshore. ${tide85().name}.', 'Yellow buoys · ${usDistance44(SWIM_LINE)} offshore. ${tide85().name}. Sharks patrol beyond the swim area.')
edit(790,'Locate moving animals, then use Observe', 'Stay inside the yellow buoys. Offshore sharks sometimes close in on swimmers. Turn back when warned. You can spot dolphin pods from the surface. Locate moving animals, then use Observe')
edit(2435,'quad(pick(x,lo,.039)', "quad(pick(x,lo,.024),pick(y,hi,.024),pick(y,1.43,.016),pick(x,1.43,.016),'#98d8bf',.97+.03*sin(time+x),.25);\n  quad(pick(x,lo,.039)")
edit(2435,'for(const q of finRoutes86(east))if(visible(q,5))oceanFin(q,q.a,time,dist(q,p)<13);', '''for(const q of sharks119(east))if(q.up>0&&visible(q,5))oceanFin(q,q.a,time,dist(q,p)<13);
  for(const v of pods119(east))if(visible(v,4)&&v.depth<.37)dolphin119(v,time,true);''')
section(2435,'function finRoutes86(east){','function bayBoat86(',part('pelagic119.js')+'\n')
edit(2435,'if(dist(q,p)<26)rows.push({...q,kind,depth:depth+.73*cos(a*2),a:e?a+PI/2:-a,r:n})', '''if(dist(q,p)<26){
   const face=e?-a-PI/2:-a+PI,avoid=cl((3.9-dist(p,q))*.43,0,1)*cl(1-abs(surf.depth-depth)/3.46,0,1)*Number(kind<3);
   const yaw=face+ad(face,angle(p,q))*avoid;
   const rise=kind===4?4.04*easeBody(portion(sin(t*.29+n*33),.43,1)):0;
   rows.push({...q,x:q.x+sin(yaw)*avoid*1.55,z:q.z-cos(yaw)*avoid*1.55,kind,depth:Math.max(.23,depth+.73*cos(a*2)-rise),a:yaw,r:n})
  }''')
edit(2435,'for(const v of reefActors86())if(visible(v,2.8))fish86(v,t);','''for(const v of reefActors86())if(visible(v,2.8))fish86(v,t);
 for(const v of pods119(eastSide(p)))if(visible(v,3.4)&&dist(p,v)<33)dolphin119(v,t,false);
 for(const v of sharks119(eastSide(p)))if(visible(v,4)&&dist(p,v)<31)reefShark119(v,t);''')
edit(2049,'const data={day:int(v?.day,day,0,day),grass:', 'const data={activity119:num(v?.activity119,0,0,(day+1)*24),sector119:num(v?.sector119,0,-2100,460),east119:!!v?.east119,day:int(v?.day,day,0,day),grass:')
edit(2049,'marks:int(n?.marks,0,0,63),', 'dolphin119:!!n?.dolphin119,fins119:int(n?.fins119,0,0,9999),marks:int(n?.marks,0,0,63),')
edit(2049,"if(tab==='water'){\n  if(near)","if(tab==='water'){\n  b+=notice119(l);if(near)")
edit(2049,"if(tab==='species'){\n  b+=", "if(tab==='species'){\n  b+=pelagicNotes119(you);b+=")
edit(2049,"const v=speciesHere86();if(!v)return toast", "const v=speciesHere86();if(!v&&nearPod119())return logPod119();if(!v)return toast")
edit(2049,"if(!surf.returning)a.push(board86()?", "if(nearPod119())a.push(['x','Observe dolphins',logPod119]);if(!surf.returning)a.push(board86()?")
edit(2049,"if(sub86())return (near?", "if(surf.fin?.phase==='approach')return 'Shark approaching · swim ashore';\n if(!near&&nearPod119())return 'Bottlenose dolphins · Observe';\n if(sub86())return (near?")
edit(2049,"if(d<SWIM_LINE-.5){surf.warning=false;return}", "if(d<SWIM_LINE-.5){surf.warning=false;surf.beyond119=0;if(surf.fin)watchFin119(dt,d,east);return}")
edit(2049,'if(d>SWIM_LINE+3&&finRoutes86(east).some(q=>q.up>.41&&dist(q,p)<1.84))rideHome(true)', 'watchFin119(dt,d,east)')
edit(790,"const distress=hurt?'Shark encounter'", "const distress=hurt?'Shark bite'")
edit(790,"if(hurt){let damage=Math.round(rnd(17,25));p.hp=Math.max(0,p.hp-damage);", "if(hurt){let damage=Math.round(rnd(17,25));p.hp=Math.max(1,p.hp-damage);")
edit(790,"shake=opt.shake?.51:0;Sound.play('crash')", "shake=opt.shake?.32:0;Sound.play('wash119')")
edit(790,"surf.deep=false;surf.depth=surf.aim=0;return", "surf.deep=false;surf.depth=surf.aim=0;surf.fin=null;return")
# The mix follows gameplay, not menu time. Every looping source has one
# gain, disconnects through the existing master, and respects Mute.
before(700,part('ambience119.js'))
edit(701,"if(k==='win'", "if(foley119(k))return;\n if(k==='win'")
after(716,'environment119(active,T);')