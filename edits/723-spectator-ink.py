# Both the broadcast desk and the stand use the same HUD glass. The score,
# count and timing still come directly from the live match.
unique690('<strong>${esc(source)} · ${esc(c.who)}</strong><span>${esc(c.line)}</span>', '''<strong>${esc(m.source369==='Venue'&&!m.playing?c.who:source+' · '+c.who)}</strong><span>${esc(c.line)}</span>''')
# Explicitly mark a drive program, not the damage, key or light readout.
unique690('class="${easy&&!word?\'easy645\':\'\'}"${easy?', 'class="${word?\'\':easy?\'easy645\':\'program723\'}"${easy?')
edit(286,'</style>',part('spectator723.css')+'\n</style>')
