after(2179,part('bleachers409.js'))
edit(286,'</style>',part('terrace409.css')+'\n</style>')
# A gate can grant access to the venue feed without changing club or athlete eligibility.
edit(1580,'!ota172()||onLeagueSite(f.id)', '!ota172()||watchSite409(f.id)')
edit(2179,'const inPerson=onLeagueSite(f.id)', 'const inPerson=watchSite409(f.id)')
edit(2179,"if(onLeagueSite(f.id))return 'Venue';", "if(watchSite409(f.id))return 'Venue';")
edit(2179,"done=status==='final',near=onLeagueSite(f.id)", "done=status==='final',near=watchSite409(f.id)")
edit(2179,'leagueIds.some(onLeagueSite)','leagueIds.some(watchSite409)')
edit(2179,"${near?`<button ${action(()=>show('matchDesk'", "${onLeagueSite(f.id)?`<button ${action(()=>show('matchDesk'")
edit(2179,'<div class="arena-menu">${atClub141(id)}','<div class="arena-menu">${seatLink409(f)}${atClub141(id)}')
edit(2179,'${primary}${second}</div><div class="venue369">', '${primary}${second}${near&&!done&&f.day===G.day?btn352(nearStand409(f.id)?\'Choose seats\':\'Find seats\',()=>show(\'seats409\',{id:f.id}),\'\',blocked,\'eye\'):\'\'}</div><div class="venue369">')
edit(2179,'function watchLeague(f,repeat=false,fromStart=false){','function watchLeague(f,repeat=false,fromStart=false,level=null){')
edit(2179,' const rights=rights172(f);', ''' const onsite=!repeat&&watchSite409(f.id),local=onsite&&!fromStart;
 if(onsite&&inside409(f.id,p))return show('seats409',{id:f.id});
 const stand=local&&nearStand409(f.id);
 if(stand&&!ready409())return toast('Finish your current activity and put equipment away first.');
 if(level!==null&&!stand)return toast('Step closer to the seats.');
 const seat=stand?seat409(stand,level??preferred409(f)):null;
 const rights=rights172(f);''')
edit(2179,'()=>beginLeague(f,false,repeat,fromStart))','()=>beginLeague(f,false,repeat,fromStart,seat))')
edit(2179,'function beginLeague(f,playing,repeat,fromStart=false){','function beginLeague(f,playing,repeat,fromStart=false,seat409=null){')
edit(2179,'const m={f,source369,start,playing,repeat,','const m={f,source369,seat409,start,playing,repeat,')
edit(2179,'if(!liveMatch())return;\n if(rate>1)', '''if(!liveMatch())return;
 if(seat409){saveRow409(m);camYaw=p.a=angle(p,seat409.s.center);camHold=2;stride113=null;resetKeys()}
 if(rate>1)''')
edit(2179,'v.passed=q.duration*frac;advance(part);if(m.remote)',"v.passed=q.duration*frac;advance(part);if(m.seat409)recover198(part,'sit',{});if(m.remote)")
edit(3009,'return a','return standPrompts409(a)')
edit(2809,'cartLabel52();','if(opt.bubbles)label409();cartLabel52();')
edit(2816,'l=>dist(l,p)<45&&doorMark76(l)===l','l=>dist(l,p)<45&&doorMark76(l)===l&&!(banks409[l.id]&&leagueInTown(l.id))')
edit(2969,'row390=walkTarget.row390;', 'row390=walkTarget.row390,stands409=walkTarget.stands409;')
edit(2969,'else if(inspect)atBay212(inspect);', 'else if(stands409)atAisle409(stands409);else if(inspect)atBay212(inspect);')
edit(2188,'let q=freeFoot(position);Object.assign(p,q);p.a=actual?.v<0&&actual!==L.glasshouse?PI:0;', '''const entry409=actual&&event409(l.id)&&dist(actual,l)<1?stand409(l.id,l):null;
 let q=freeFoot(entry409?drop409(entry409):position);Object.assign(p,q);p.a=entry409?angle(q,entry409.center):actual?.v<0&&actual!==L.glasshouse?PI:0;''')
edit(1327,'coords(doorMark76(L[G.pin.id]))','coords(walkMark409(L[G.pin.id]))')
edit(2985,'?doorMark76(L[G.pin.id]):G.pin','?walkMark409(L[G.pin.id]):G.pin')
edit(1576,"lot:t?.l?.id||'',supplies:true", "lot:t?.l?.id||'',row409:t?.row409,supplies:true")
edit(1576,"if(id==='fixture')return show('gameDay',{id:w.lot});", "if(id==='fixture')return show(nearStand409(w.lot)?'seats409':'gameDay',{id:w.lot,level:w.row409});")
edit(1576,'if(l&&!p.lot&&distanceToLot(p,l)>14||l&&p.lot&&p.lot!==l.id)',"if(l&&!p.lot&&distanceToLot(p,l)>14&&!(o.target131==='fixture'&&nearStand409(l.id))||l&&p.lot&&p.lot!==l.id)")
edit(1551,'GameDay opens at the current game clock.', 'GameDay opens at the current game clock. At a live venue, walking and running keep the play at normal speed. Use the seating prompt by the stands or choose Find seats on the venue board. Stay outside the lines and follow event staff to the aisle. Pick a bench or a higher row, drag to look around, or tap the view to hide the controls.')
