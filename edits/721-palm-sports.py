# Retain fixture identities (including saved scores, bets and replays). The
# title broadcast and in-game feed draw from the same clock and club colors.
before(2423,part('clubs721.js'))
unique690("  const name=x=>esc(f.names[x]);\n  const detail=over?", "  const detail=over?")
unique690("box.innerHTML=`<div><b>${name(0)}</b><strong>${s.score[0]} : ${s.score[1]}</strong><b>${name(1)}</b></div><small>${over?'Final':s.timer+' · '+detail}</small>`", "box.innerHTML=score721(f,s,over,detail)")
unique690("+'|'+s.pitchNo+'|'+over+'|'+f.id;", "+'|'+s.pitchNo+'|'+over+'|'+f.id+'|'+f.names.join('/')+'|'+s.index;")
unique690("'#148280':side?'#235db2':'#d95631',pants:side?", "'#148280':f.mode==='public'?club721(f.names[side],side)[1]:side?'#235db2':'#d95631',pants:side?")
unique690('''  const team=i=>`<div class="team568 t${i}${side===i?' has568':''}"><b>${esc(f.names[i])}</b>''', '''  const team=i=>`<div class="team568 t${i}${side===i?' has568':''}" style="${colors721(f.names[i],i)}">${crest721(f.names[i],i)}<b>${esc(f.names[i])}</b>''')
unique690('''function jerseyBadge(n,i){return `<span class="team-logo side-${i}">${esc(n.replace(/[^A-Za-z]+/g,'').slice(0,2).toUpperCase())}</span>`}''', '''function jerseyBadge(n,i){return `<span class="team-logo side-${i}" style="${colors721(n,i)}">${crest721(n,i)}</span>`}''')
edit(286,'</style>',part('sports721.css')+'\n</style>')
