# Supervised, non-injury point scoring is a fitness activity. It has no
# inventory, loadout or police effects and never targets people in town.
after(1411,part('club53.js')+'\n'+part('ring53.js'))
edit(512,'<section id="match-hud"','<section id="round53" aria-label="Light sparring" hidden></section><section id="match-hud"')
edit(1579,"tab==='plan'?trackLink():''", "tab==='plan'?clubTile53()+trackLink():''")
edit(2179,'body+=quietVenue52(l,inside,open)', 'if(inside&&open&&clubSite53())body+=clubTile53();body+=quietVenue52(l,inside,open)')
edit(2993,'quietPrompts52(a);',"quietPrompts52(a);if(clubSite53()&&!p.q.length&&!a.some(v=>v[0]==='b')&&!G.heat)a.unshift(['b','Light sparring',()=>show('club53')]);")
edit(2993,'if(liveMatch()||isBroadcast43())return [];', 'if(liveMatch()||isBroadcast43()||bout53())return [];')
edit(2965,'if(move>.12&&!liveMatch())','if(move>.12&&!liveMatch()&&!bout53())')
edit(3037,'if(isBroadcast43()&&screenKey43(k))return;', 'if(bout53()&&ringInput53(k))return;if(isBroadcast43()&&screenKey43(k))return;')
edit(3105,'||liveMatch()||isBroadcast43()', '||liveMatch()||bout53()||isBroadcast43()')
edit(1654,'if(v.beacon)watchProgress43(q,progress);', 'if(v.bout53&&!ringProgress53(q))return;if(v.beacon)watchProgress43(q,progress);')
edit(1654,'if(v.fixturePlay||!q.elapsed)return null;', 'if(v.bout53||v.fixturePlay||!q.elapsed)return null;')
edit(3025,'matchHUD();','matchHUD();ringHUD53();')
edit(2766,'if(isBroadcast43())return', 'if(bout53()&&!watching)return drawRing53(bout53());if(isBroadcast43())return')
edit(2554,'const top=[xx*.79,should+.018,0]', "if(act==='round53')clubHands53(side,elbow,hand,bob,wide);\n  const top=[xx*.79,should+.018,0]")
edit(2554,'oval(hand[0],hand[1]-.021,hand[2],.065,.086,.067,skin,6);', "if(act==='round53')glove53(elbow,hand);else oval(hand[0],hand[1]-.021,hand[2],.065,.086,.067,skin,6);")
edit(2554,'foot[1]+=poseLift;',"if(act==='round53'){foot[2]+=side*.138;knee[2]+=side*.064-.052}\n  foot[1]+=poseLift;")
# A shove is a distinct street interaction. De-escalating can end it without
# an automatic injury, and the incident can still be recorded and reported.
edit(1576,"if(s.style==='shove'){let injury=reply==='talk'&&loss?9:4;p.hp=Math.max(1,p.hp-injury);p.bio.injury=Math.max(p.bio.injury,injury*.42);hurt=true}", """if(s.style==='shove'){
  const poise=p.headspace?.poise??50,steady=cl((p.bio.stamina+poise)/200,.1,1);
  const safe=reply==='talk'&&!loss||Math.random()<.13+.48*steady+(r.friend?.16:0);
  if(!safe){const injury=reply==='talk'&&loss?8:4;p.hp=Math.max(1,p.hp-injury);p.bio.injury=Math.max(p.bio.injury,injury*.42);hurt=true}
  else {moodlet('calm','I got out of a tense situation without getting hurt.',3,38,p,true);practice51(p,0,.56)}
  p.bio.stamina=Math.max(0,p.bio.stamina-3);s.resolvedCalm=safe
 }""")
edit(1576,"s.style==='shove'?'Got away'", "s.style==='shove'?s.resolvedCalm?'Separated safely':'Got away'")
edit(1551,'<h2>Quiet movement</h2>', '<h2>Light sparring</h2><p>Visit Iron Tide Gym or Westhaven Recreation for supervised, non-injury point rounds. Use Fitness to find a session. Choose a call on each beat, watch both energy bars and time your selection in the gold band. Finishing adds to your activity log. Leaving early keeps time and energy already spent.</p><h2>Quiet movement</h2>')
edit(286,'</style>',part('club53.css')+'\n</style>')