# Day and night belong to the map surface, not the shell behind it.
# Keep the actual prices, colours on the map and place keys for search.
def unique690(old,new):
    rows=[n for n,s in enumerate(src) if old in s]
    assert len(rows)==1 and src[rows[0]].count(old)==1, (old[:94],rows)
    edit(rows[0]+1,old,new)
unique690('Gas ${unitLabel(l)} &nbsp; · &nbsp; EV ${unitLabel(l,true)}</span></div></div>', 'Gas&nbsp;${unitLabel(l)} &nbsp; · &nbsp; EV&nbsp;${unitLabel(l,true)}</span></div></div>')
unique690('class="box selected-dest pump-detail">${fuelHeader(l,true)}<div class="between"><small>${Math.round(routeLen(base,l))} m by road', 'class="box selected-dest pump-detail" data-brand690="${l.brand}">${fuelHeader(l,true)}<div class="between"><small>${usDistance44(Math.round(routeLen(base,l)))} by road')
unique690('class="bullet" data-stop-key="${key354(a)}"', '''class="bullet" data-stop-key="${key354(a)}"${a===l?' data-here690':''}${mapGroup==='fuel'?' data-fuel690':''}''')
unique690('class="zone-legend">${zoneBands.map(([n,c])=>`<span style="color:${c}">', 'class="zone-legend">${zoneBands.map(([n,c])=>`<span data-level690="${n}" style="color:${c}">')
unique690('<small style="color:${zoneBand(n)[1]}">${zoneBand(n)[0]}', '<small data-level690="${zoneBand(n)[0]}" style="color:${zoneBand(n)[1]}">${zoneBand(n)[0]}')
edit(286,'</style>',part('badges690.css')+'\n</style>')
