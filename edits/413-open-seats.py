# An open seat is a place to sit, not just a shortcut to a broadcast.
# Reuse the city's existing outdoor draw, court occupants and clock, and
# promote the seat to the regular live viewer only at actual kickoff.
after(2179,part('openSeats413.js'))
edit(1889,'function queueTick(dt){', 'function queueTick(dt){\n if(bench413())return rest413(bench413(),dt);')
edit(2958,'const onScreen56=!!isBroadcast43()', 'const onScreen56=!!bench413()||!!isBroadcast43()')
edit(2766,'else if(lens121)angle121(lens121);else trackShot95();', 'else if(lens121)angle121(lens121);else if(bench413())view413(bench413());else trackShot95();')
edit(2795,'&&camMode===1&&!swimming()', '&&camMode===1&&!bench413()&&!swimming()')
edit(2797,'else if(check207)ink2.clearRect', 'else if(check207||bench413())ink2.clearRect')
edit(2778,'for(let l of places.concat(subways280))if(!(leagueIds.includes(l.id)&&leagueInTown(l.id))', 'const venue413=bench413()?.f.id;for(let l of places.concat(subways280))if(l.id!==venue413&&!(leagueIds.includes(l.id)&&leagueInTown(l.id))')
edit(3012,'if(liveMatch()){matchHUD();', 'if(liveMatch()||bench413()){matchHUD();')
edit(2179,'function matchHUD(){', 'function matchHUD(){\n if(bench413())return hud413(bench413());')
edit(3037,'if(liveMatch()&&matchInput(k))return;', "if(bench413()&&k!=='escape')return benchKey413(bench413(),k);if(liveMatch()&&matchInput(k))return;")
edit(3105,'dialogue||deciding()||live128()||liveMatch()', 'dialogue||deciding()||live128()||liveMatch()||bench413()')
edit(3105,'const m410=liveMatch();', 'const m410=liveMatch()||bench413();')
edit(3116,"if(liveMatch()?.seat409)return matchInput('h');", "if(bench413())return benchKey413(bench413(),'h');if(liveMatch()?.seat409)return matchInput('h');")
edit(3128,'const m=liveMatch();if(m?.seat409)', 'const m=liveMatch()||bench413();if(m?.seat409)')
edit(2179,'<div class="note409">', '''${here&&!on&&seatOpen413(f)?btn('Sit here',()=>sit413(f,level),'grow',!ok,'eye'):''}
 <div class="note409">''')
edit(1551,'Pick a bench or a higher row, drag to look around, or tap the view to hide the controls.', 'Pick a bench or a higher row, drag to look around, or tap the view to hide the controls. Sit here lets you watch the grounds between games. When a game begins you keep your row. Wait for start advances time instead.')
