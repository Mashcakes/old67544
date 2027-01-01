# Sitting quietly is not driving. Only subscription review gets the same
# single, settled, unarmed seat exception as watching on a handset.
unique690('function signIssue358(){', 'function signIssue358(subscription704=false){')
unique690('if(!safeHere219()||G.access?.forced||G.heat||G.accident)', 'if(!safeHere219()&&!(subscription704&&seat244()&&!p.armed&&!inFacility())||G.access?.forced||G.heat||G.accident)')
unique690('const u=handUnit(pc359()),why=signIssue358()||', 'const u=handUnit(pc359()),why=signIssue358(true)||')
before(2423,part('playback704.js'))
unique690('g.slots651=restore651(raw.slots651,g);','g.slots651=restore651(raw.slots651,g);if(raw.play704)read704(g,raw.play704);')
unique690('if(G.orders702?.length)clock702();','if(G.orders702?.length)clock702();if(G.play704?.length)advance704(dt);')
unique690("'radio640','parts646','orders702','waste373'", "'radio640','parts646','orders702','play704','waste373'")
unique690(' }else delete G.cool[setKey482(f)];', ''' }else{
  drop704(tv704(f));if(Sound.tv146(f))Sound.listen(0);
  delete G.cool[setKey482(f)];delete G.cool[setKey482(f)+'h']
 }''')
unique690('if(!show){pixels496(f,face);return}', 'if(!show){pixels496(f,face);return}')
unique690(' const ch=watching496(f),frame=Math.floor(worldTime*4),slot=ch<0?0:slot100(ch).slot;', ''' const run=find704(tv704(f));
 if(run?.kind==='sport')return court704(run,face);
 const ch=run?.kind==='video'?(program43(run.key).series?3:1):run?.kind==='air'?run.ch:watching496(f),frame=run?.kind==='video'&&run.paused?Math.floor(run.at*5400):Math.floor(worldTime*4),slot=run?.kind==='video'?Math.floor(run.at*24)+hash652(run.key)%97:ch<0?0:slot100(ch).slot;''')
unique690('every=film?4.5:2.6,scene=Math.floor(worldTime/every)+slot*31+ch*7','every=film?4.5:2.6,scene=Math.floor(frame/(4*every))+slot*31+ch*7')
unique690('const go=n=>{o.channel=n;if(n>=0&&n<5)rememberChannel100(f,n);', 'const go=n=>{o.channel=n;if(n>=0&&n<5){drop704(tv704(f));rememberChannel100(f,n)}')
unique690("${btn('Leave on',back,'small')}<button aria-label=\"Power off\"", "${btn('Leave',()=>leaveGuide704(f,here),'small')}<button aria-label=\"Power off\" title=\"Turn off TV\"")
unique690('${seatNote244(f)}${body}${here>=0?guideSound294(o,f)', '${card704(tv704(f),f)}${seatNote244(f)}${body}${here>=0?guideSound294(o,f)')
# Remember the exact device before startStep closes the phone / TV window.
unique690(' prepare191(take,o);', ' prepare191(take,o);take.out704=output704(take.device,take.set244);')
unique690(' q.total=data.seconds||cl(4.65+h*2.1,5.4,14);startStep(q)', ''' q.total=data.seconds||cl(4.65+h*2.1,5.4,14);startStep(q);
 if(p.q.includes(q)){
  const b=data.beacon,f=b?.air100?roomFurniture()[b.air100.index]:b?.set244||data.fixturePlay?.set704;
  const out=f?tv704(f):b?.out704||data.fixturePlay?.out704;
  if(out){drop704(out);if(f){power482(f,true);if(Sound.tv146(f))Sound.listen(0)}}
 }''')
unique690(" if(k==='x'||k==='g'){\n  stopScreen56();if(k==='x'", """ if(k==='l'||k==='g'){
  stopScreen56();if(setWorks100(f)){if(k==='g')power482(f,false);else tune704(f,a.ch)}
  return true
 }
 if(k==='x'){
  stopScreen56();if(k==='x'""")
unique690("${button(' ','Finish')}${button('g','Power off')}","${button(' ','Finish')}${button('l','Leave')}${button('g','Turn off')}")
unique690('wake191(m);const w=viewer189(),voice=m.series?', """wake191(m);
 if(k==='l'||k==='g'){
  stopScreen56();if(k==='l')parkFilm704(m);else if(m.set244&&setWorks100(m.set244))power482(m.set244,false);
  return true
 }
 const w=viewer189(),voice=m.series?""")
unique690("const out=tool('x','prev','Leave'),headline=", "const out=tool('x','prev','Back to Beacon')+tool('l','','Leave','Leave'),headline=")
unique690("${tool('options191','gear','Playback settings')}</div>", "${tool('options191','gear','Playback settings')}${tool('g','',m.device==='tv'?'Turn off':'Stop playback',m.device==='tv'?'Turn off':'Stop')}</div>")
# GameDay uses the same media controls in a seat, never on the playing field.
unique690("if(gamePhase(f)!==(repeat?'final':'live')||p.q.length||!canTravel()", "if(gamePhase(f)!==(repeat?'final':'live')||p.q.length&&!canSit704(f)||!canTravel()")
unique690(' const blocked=!canTravel()||!!p.ride||!!p.q.length;\n let body=', ' const blocked=!canTravel()||!!p.ride||!!p.q.length&&!canSit704(f);\n let body=')
unique690('function beginLeague(f,playing,repeat,fromStart=false,seat409=null){\n if(p.q.length||p.ride||!canTravel()||G.accident)return;', '''function beginLeague(f,playing,repeat,fromStart=false,seat409=null,resume704=null){
 const seat=!playing&&!seat409&&canSit704(f);
 if(p.q.length&&!seat||p.ride||!canTravel()||G.accident)return;''')
unique690('start=playing||repeat||fromStart?0:cl((now()-f.start)/f.hours,0,1),len=', 'start=resume704?resume704.at:playing||repeat||fromStart?0:cl((now()-f.start)/f.hours,0,1),len=')
unique690('const hours=repeat?.5:f.hours*(1-start);\n const source369=sourceOf369(f,playing);', 'const hours=(repeat?.5:f.hours)*(1-start);\n const source369=resume704?.source||sourceOf369(f,playing);')
unique690(" const data={category:'match',title:d.name,outdoors:!p.lot,fixturePlay:m,seconds:m.seconds};", """ if(onAir568(m)){
  if(source369==='TV')m.set704=selectedTV244({tuner82:true});
  m.out704=output704(source369==='TV'?'tv':source369==='Computer'?'pc':'phone',m.set704)
 }
 const data={category:'match',title:d.name,outdoors:!p.lot,fixturePlay:m,seconds:m.seconds,seat244:!!seat};""")
unique690("if(k==='x'){const q=p.q.shift();if(m.f.mode==='pro')", "if(k==='x'||k==='g'&&onAir568(m)){const q=p.q.shift();if(m.f.mode==='pro')")
unique690("if(left>0)advance(left);resetKeys();hudTimer=0;matchHUD();toast(m.seat409?", """if(left>0)advance(left);returnSeat244(q);resetKeys();hudTimer=0;matchHUD();
 if(m.out704&&onAir568(m)){
  if(k==='x')parkSport704(m);else if(m.set704&&setWorks100(m.set704))power482(m.set704,false);
  return true
 }
 toast(m.seat409?""")
unique690("if(m.remote&&handUnit().data.charge<1){matchInput('x')", "if(m.remote&&handUnit().data.charge<1){matchInput('g')")
unique690("${b('x','Leave','Leave')}</div></div>${m.clean410?", "${b('x','Leave','Leave')}${m.out704?b('g',m.set704?'Turn off':'Stop',m.set704?'Turn off':'Stop playback'):''}</div></div>${m.clean410?")
# A background player stays in its own shell. Keep full desktop windows,
# home screen pages and chat threads free of an extra floating game HUD.
unique690("const player=player225(u),faders=", "const player=card704(key686(u))||player225(u),faders=")
unique690('let html=hero190(o,f,f===d.pending[0]?', "let html=card704(output704(where190(o)))+hero190(o,f,f===d.pending[0]?")
unique690(" if(native)return frame352(o,'gameday369 prop353','GameDay',b,tabs);", " b=card704(output704(pc?'pc':tv?'tv':'phone'))+b;\n if(native)return frame352(o,'gameday369 prop353','GameDay',b,tabs);")
swap654("${!frame&&!o.start83?stick268(u,o):''}${frame}","${!frame&&!o.start83?stick268(u,o)+card704(key686(u)):''}${frame}",2)
unique690("  if(r<8.5&&(!p.ride||abs(car()?.s||0)<2))return say(b,'nearby',b.words[i],actor.f,b.warm?'happy':'',cl(.86-r*.079,.18,.84),i)\n }\n return null", """  if(r<8.5&&(!p.ride||abs(car()?.s||0)<2))return say(b,'nearby',b.words[i],actor.f,b.warm?'happy':'',cl(.86-r*.079,.18,.84),i)
 }
 return G.play704?.length?audio704(say):null""")
unique690("u.data.off370=true;delete G.cool['seen482_'", "u.data.off370=true;drop704(key686(u));delete G.cool['seen482_'")
unique690(" return h+addDevice686(o,quick)", " return h+debug704(quick)+addDevice686(o,quick)")
unique690('maps appearance palette light dark mode labels theme fuel stations cable', 'beacon live tv television background playback films game day sports screens maps appearance palette light dark mode labels theme fuel stations cable')
edit(286,'</style>',part('playback704.css')+'\n</style>')
