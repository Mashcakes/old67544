# A second, voluntary career. Keep the day job, varsity team, public
# fixtures, house members, wardrobes, match RNG and earlier save slots.
edit(1092,'g.league=readLeague(g,raw.league);', '''g.league=readLeague(g,raw.league);g.spirit128=readSquads128(g,raw.spirit128);''')
edit(1267,'settleFixtures();eveningClock();', 'settleFixtures();if(G.spirit128)callsClock128();eveningClock();')
edit(1576,'const shoot=myCall55();if(shoot?.day===day)', '''const cheer=G.spirit128?.[p.id]?.book;
 if(cheer?.day===day){const c=call128(day,cheer.kind);add('cheer128','Pulse · '+c.title,'trophy',c.hour-.5,c.hour+.05,L[c.site].n+' · set at '+usClock44(c.hour),()=>show('spirit128',{page:'calls'}),c.site,'due')}
 const shoot=myCall55();if(shoot?.day===day)''')
edit(1646,"acting:'Acting',record:'Pay & hours'", "acting:'Acting',cheer:'Cheer',record:'Pay & hours'")
edit(1646,"if(v==='acting')return show('roles43');", "if(v==='acting')return show('roles43');if(v==='cheer')return show('spirit128');")
edit(790,"function serviceSearch(l){return [", "function serviceSearch(l){return [sites128.includes(l.id)?'cheer cheerleading cheerleader pulse spirit squad gymnastics tryouts halftime':'',")
edit(2147,"if(id==='gym'){out+=trainingLink()", "if(id==='gym'){out+=link128()+trainingLink()")
edit(1826,"let opts='',u=G.uni,id=l.id,near=inside||id in sportNames;", "let opts='',u=G.uni,id=l.id,near=inside||id in sportNames;\n if(sites128.includes(id))opts+=link128();")
edit(1826,'+info+travel+venueLeague(id)', '+info+link128()+travel+venueLeague(id)')
edit(2179,"if(leagueDefs[l.id])h+=venueLeague(l.id);", "if(l.id==='stadium')h+=link128();if(leagueDefs[l.id])h+=venueLeague(l.id);")
edit(2179,"let b=leagueTitle()+tabs({today:'Today'", "let b=leagueTitle()+link128()+tabs({today:'Today'")
edit(3003,"if(l===L.libertyTrack&&!c", "if(!c&&!G.heat&&!p.q.length&&trainingFloor128()&&!a.some(v=>v[0]==='b'))a.push(['b','Cheerleading',()=>show('spirit128')]);\nif(l===L.libertyTrack&&!c")
edit(1551,'<h2>Río Palma</h2>', '''<h2>Palmera Pulse · cheerleading</h2><p>Work → Cheer opens the squad desk. Try the guided eight-count anywhere, then audition at Westgate Fieldhouse, Iron Tide or a marked sports ground. Choose your uniform, position and training partner under Squad. Rehearse a supported set before bringing it to a game. Book one appearance a day, check the calendar and arrive in person. These calls never replace a day job or varsity team.</p><p>After the count-in, tap the lit pad as its ring closes or use the four number keys. One motion per cue. Try Coach pace for longer windows or Step for a grounded routine. Pause to review the controls. Leaving a paid set ends the booking without pay.</p><h2>Río Palma</h2>''')
after(2179,'\n'.join(part(k) for k in ['squad128.js','club128.js','count128.js','floor128.js']))
# Keep gameplay in the queue; the same playhead drives camera, sound,
# judging and time accounting. Never let the regular Skip control score it.
edit(1654,'function liveProgress(q,dt){','function liveProgress(q,dt){\n if(q.live.pulse128)return countStep128(q,dt);')
edit(1889,'function skipStep(){const q=p.q[0];', 'function skipStep(){const q=p.q[0];if(q?.live?.pulse128)return;')
edit(2958,'const onScreen56=!!isBroadcast43()||!!liveMatch();','const onScreen56=!!isBroadcast43()||!!liveMatch()||!!live128();')
edit(2965,'if(move>.12&&!liveMatch()', 'if(move>.12&&!live128()&&!liveMatch()')
edit(2985,'const active=liveMatch();','const active=liveMatch()||live128();')
edit(2993,'if(liveMatch()||isBroadcast43()', 'if(live128()||liveMatch()||isBroadcast43()')
edit(2766,'if(bout53()&&!watching)', 'if(!watching&&live128())return screen128(live128());if(bout53()&&!watching)')
edit(3012,'if(liveMatch()){matchHUD();',"if(live128()){hud128();hudTimer=0;return}if(!$('pulse128').hidden)hud128();if(liveMatch()){matchHUD();")
edit(3037,"if(bout53()&&ringInput53(k))return;", "if(live128())return input128(k);if(bout53()&&ringInput53(k))return;")
edit(3105,'deciding()||liveMatch()||bout53()', 'deciding()||live128()||liveMatch()||bout53()')
edit(3107,'||isBroadcast43()||exchange||G.surrender', '||live128()||isBroadcast43()||exchange||G.surrender')
edit(3148,'playing&&p&&liveMatch()?.speed===1?.119:.055','playing&&p&&(liveMatch()?.speed===1||live128())?.119:.055')
edit(3151,'times=game&&rate?game.speed:rate;', 'times=game&&rate?game.speed:live128()&&rate?1:rate;')
edit(3159,'if(!ui.length&&!liveMatch())', 'if(!ui.length&&!live128()&&!liveMatch())')
edit(719,'const available=!state.pause&&(station||show)', 'const available=!live128()&&!state.pause&&(station||show)')
edit(701,'if(foley119(k))return;', '''if(typeof k==='string'&&k.startsWith('pulse128:')){beat128(k.slice(9));return}
 if(foley119(k))return;''')
before(700,part('drums128.js'))
# Poses live only on copies of the active kit. Reuse the actual player's
# face, body, accessibility rig, limbs and clothing meshes.
edit(2554,'+breath-hush*.164+poseLift', '+breath-hush*.164-(f.pulse128?.dip||0)+poseLift')
edit(2554,'if(sportRig68){leanPose+=sportRig68.bend;', 'if(f.pulse128){leanPose=f.pulse128.lean;roll=f.pulse128.roll}if(sportRig68){leanPose+=sportRig68.bend;')
edit(2554,'if(sportRig68)runLeg68(side,knee,foot);', 'if(f.pulse128)feet128(f.pulse128,side,knee,foot);if(sportRig68)runLeg68(side,knee,foot);')
edit(2554,'if(!skirt||hem<hip&&hem>knee[1]+.015||seated)', 'if(f.pulse128||!skirt||hem<hip&&hem>knee[1]+.015||seated)')
edit(2554,'if(shorts)link(start,[x0,knee[1]+.048,knee[2]],.127*wide,pants,.113*wide,7);', '''if(f.pulse128&&(shorts||skirt))link(start,knee.map((v,i)=>mix(start[i],v,.67)),.126*wide,pants,.112*wide,7);
   else if(shorts)link(start,[x0,knee[1]+.048,knee[2]],.127*wide,pants,.113*wide,7);''')
edit(2554,'else if(!skirt||hem>foot[1]-.05||leap||seated)', 'else if(f.pulse128||!skirt||hem>foot[1]-.05||leap||seated)')
edit(2554,'let q0=knee;if(skirt&&!seated&&hem<knee[1]-.025)', 'let q0=knee;if(skirt&&!seated&&!f.pulse128&&hem<knee[1]-.025)')
edit(2554,"if(f.photo121&&f.photo121.pose!=='Still')", "if(f.pulse128){e=f.pulse128.lock>.24?'focused':'happy';force=.52+.36*f.pulse128.hit}\n if(f.photo121&&f.photo121.pose!=='Still')")
edit(2554,'if(sportRig68)playArm68(side,elbow,hand,bob,wide);', 'if(f.pulse128)arms128(f.pulse128,side,elbow,hand,bob,wide);if(sportRig68)playArm68(side,elbow,hand,bob,wide);')
edit(2554,'if(f.spa123)wrap123(f,hip,waist,wide,should,shoulder,seated);', 'if(f.pulse128)trim128(f,hip,waist,wide,should);if(f.spa123)wrap123(f,hip,waist,wide,should,shoulder,seated);')
edit(512,'<section id="match-hud"', '<section id="pulse128" hidden aria-label="Palmera Pulse · Live routine"></section><section id="match-hud"')
edit(286,'</style>',part('spirit128.css')+'\n</style>')