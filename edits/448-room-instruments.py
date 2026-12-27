# A seated player must still be able to tap the TV. On a narrow room
# view, dock the original Map control on the time row, above the cutaway.
edit(3018,'readGauges443();',"$('hud').classList.toggle('room448',!!p.lot);readGauges443();")
edit(516,'<canvas id="radar"', '<span id="map448" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5L9 2 15 5 21 2V19L15 22 9 19 3 22ZM9 2V19M15 5V22"/></svg>City map</span><canvas id="radar"')
edit(3013,"${esc(l.length>19?l.slice(0,17)+'…':l)}",'<span title="${esc(l)}">${esc(l)}</span>')
edit(286,'</style>',part('room448.css')+'\n</style>')